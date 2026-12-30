// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

interface IPool {
    function deposit(uint256 assets, address receiver) external returns (uint256);
    function asset() external view returns (address);
}

/// @title SubscriptionRegister
/// @notice The register of who subscribed to a series, on what terms, and what
///         their money funded. It is deliberately not the security itself. If an
///         ethical finance cooperative hosts the issue under Spanish cooperative
///         law, its títols participatius (participatory bonds) remain the
///         instrument and this contract keeps the record underneath them.
///
///         A subscription buys whole tickets of a fixed size. The coupon and the
///         term are fixed per series, so changing either opens a new series
///         rather than rewriting the terms of subscriptions already taken.
///
///         The certificate is non-transferable. It records a subscription and is
///         never a claim on any building: residents of the housing funded here
///         hold a right of use they cannot sell on.
contract SubscriptionRegister is ERC721, Ownable {
    using SafeERC20 for IERC20;

    struct Series {
        string ref;
        uint256 ticketSize; // in asset units (EURC, 6 decimals)
        uint16 couponBps; // paid to the subscriber
        uint32 termSeconds;
        bool open;
    }

    struct Subscription {
        uint16 seriesId;
        address operator;
        uint96 tickets;
        uint64 subscribedAt;
        uint64 maturesAt;
        uint16 couponBps;
        uint256 principal;
    }

    /// @notice A drawdown by a housing cooperative, recorded so a subscription
    ///         can show what it funded. Written by the pool's governor.
    struct Drawdown {
        uint256 commonsId;
        uint256 amount;
        uint64 at;
    }

    IPool public immutable pool;
    IERC20 public immutable asset;

    uint16 public nextSeriesId = 1;
    uint256 public nextCertificateId = 1;

    mapping(uint16 => Series) public series;
    mapping(uint256 => Subscription) public subscriptions; // certificateId => subscription
    mapping(address => uint256[]) private _certificatesOf;
    Drawdown[] public drawdowns;

    /// @notice Addresses allowed to record drawdowns (the governor of the pool).
    mapping(address => bool) public isRecorder;

    event SeriesOpened(uint16 indexed seriesId, string ref, uint256 ticketSize, uint16 couponBps, uint32 termSeconds);
    event SeriesClosed(uint16 indexed seriesId);
    event Subscribed(
        uint256 indexed certificateId,
        uint16 indexed seriesId,
        address indexed operator,
        uint96 tickets,
        uint256 principal,
        uint64 maturesAt
    );
    event DrawdownRecorded(uint256 indexed commonsId, uint256 amount, uint64 at);
    event RecorderSet(address indexed recorder, bool allowed);

    error SeriesNotOpen();
    error NoTickets();
    error NotRecorder();
    error NonTransferable();

    constructor(address initialOwner, address pool_)
        ERC721("Retorn Subscription Certificate", "RETORN")
        Ownable(initialOwner)
    {
        pool = IPool(pool_);
        asset = IERC20(IPool(pool_).asset());
    }

    // --- Series ---------------------------------------------------------------

    function openSeries(
        string calldata ref,
        uint256 ticketSize,
        uint16 couponBps,
        uint32 termSeconds
    ) external onlyOwner returns (uint16 id) {
        id = nextSeriesId++;
        series[id] = Series({
            ref: ref,
            ticketSize: ticketSize,
            couponBps: couponBps,
            termSeconds: termSeconds,
            open: true
        });
        emit SeriesOpened(id, ref, ticketSize, couponBps, termSeconds);
    }

    function closeSeries(uint16 seriesId) external onlyOwner {
        series[seriesId].open = false;
        emit SeriesClosed(seriesId);
    }

    function setRecorder(address recorder, bool allowed) external onlyOwner {
        isRecorder[recorder] = allowed;
        emit RecorderSet(recorder, allowed);
    }

    // --- Subscribing ----------------------------------------------------------

    /// @notice Subscribe for `tickets` whole tickets of the series. The asset is
    ///         pulled from the caller and deposited into the pool, with the pool
    ///         shares going to the caller, so the register never holds the money.
    ///         A certificate is minted recording the terms as they stand today.
    function subscribe(uint16 seriesId, uint96 tickets) external returns (uint256 certificateId) {
        Series memory s = series[seriesId];
        if (!s.open) revert SeriesNotOpen();
        if (tickets == 0) revert NoTickets();

        uint256 principal = uint256(tickets) * s.ticketSize;
        asset.safeTransferFrom(msg.sender, address(this), principal);
        asset.forceApprove(address(pool), principal);
        pool.deposit(principal, msg.sender);

        certificateId = nextCertificateId++;
        uint64 nowTs = uint64(block.timestamp);
        subscriptions[certificateId] = Subscription({
            seriesId: seriesId,
            operator: msg.sender,
            tickets: tickets,
            subscribedAt: nowTs,
            maturesAt: nowTs + uint64(s.termSeconds),
            couponBps: s.couponBps,
            principal: principal
        });
        _certificatesOf[msg.sender].push(certificateId);
        _safeMint(msg.sender, certificateId);

        emit Subscribed(certificateId, seriesId, msg.sender, tickets, principal, nowTs + uint64(s.termSeconds));
    }

    // --- What a subscription funded ------------------------------------------

    function recordDrawdown(uint256 commonsId, uint256 amount) external {
        if (!isRecorder[msg.sender] && msg.sender != owner()) revert NotRecorder();
        drawdowns.push(Drawdown({commonsId: commonsId, amount: amount, at: uint64(block.timestamp)}));
        emit DrawdownRecorded(commonsId, amount, uint64(block.timestamp));
    }

    function drawdownCount() external view returns (uint256) {
        return drawdowns.length;
    }

    /// @notice The buildings a subscription helped fund: every drawdown made
    ///         while that subscription was standing in the pool. A subscription
    ///         cannot claim a building bought before it was made.
    function fundedCommonsOf(uint256 certificateId) external view returns (uint256[] memory ids) {
        Subscription memory sub = subscriptions[certificateId];
        uint256 n;
        for (uint256 i; i < drawdowns.length; ++i) {
            if (drawdowns[i].at >= sub.subscribedAt) ++n;
        }
        ids = new uint256[](n);
        uint256 j;
        for (uint256 i; i < drawdowns.length; ++i) {
            if (drawdowns[i].at >= sub.subscribedAt) {
                ids[j++] = drawdowns[i].commonsId;
            }
        }
    }

    function certificatesOf(address operator) external view returns (uint256[] memory) {
        return _certificatesOf[operator];
    }

    /// @notice Coupon owed over the full term, simple and non-compounding, which
    ///         is how these cooperative issues are quoted.
    function couponOverTerm(uint256 certificateId) external view returns (uint256) {
        Subscription memory sub = subscriptions[certificateId];
        Series memory s = series[sub.seriesId];
        return (sub.principal * sub.couponBps * s.termSeconds) / (10_000 * 365 days);
    }

    // --- Non-transferable -----------------------------------------------------

    function _update(address to, uint256 tokenId, address auth) internal override returns (address) {
        address from = _ownerOf(tokenId);
        if (from != address(0) && to != address(0)) revert NonTransferable();
        return super._update(to, tokenId, auth);
    }
}
