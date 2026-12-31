// The mechanism in one picture. HTML and CSS, no image, no library, readable by
// a screen reader in the order the money and the evidence actually travel.
//
// Two things the diagram has to get right, because the copy depends on them:
// repayment goes back to the contributor as money, and the home does not; and
// verification is a separate arrow from a separate party.

export function FlowDiagram() {
  return (
    <figure className="sv-flow" aria-labelledby="flow-caption">
      <ol className="sv-flow-row">
        <Node
          step="1"
          title="Tourism businesses"
          body="Commit capital for a fixed period, in euros, under an instrument issued by a licensed issuer."
        />
        <Arrow label="capital" />
        <Node
          step="2"
          title="Standing pool"
          body="Money in place before a particular building comes up, because a pool assembled afterwards arrives too late."
        />
        <Arrow label="allocation, once approved" />
        <Node
          step="3"
          title="Community acquisition"
          body="A housing organisation buys an eligible building, with the decision held by tenants and housing providers."
        />
        <Arrow label="stewardship on the title" />
        <Node
          step="4"
          title="Homes held out of the market"
          body="Residents hold a right of use they cannot sell on. No contributor holds any interest in the building."
          last
        />
      </ol>

      <div className="sv-flow-returns">
        <p className="sv-flow-return">
          <span className="sv-flow-return-label">Repayment</span>
          Usage fees and agreed financing arrangements repay the pool, which repays contributors in
          money. Subject to viability, and not guaranteed.
        </p>
        <p className="sv-flow-return">
          <span className="sv-flow-return-label">Verification</span>
          An independent verifier, who is neither the pool nor the housing organisation, checks the
          evidence and only then can an outcome credential be issued.
        </p>
      </div>

      <figcaption id="flow-caption" className="sv-faint text-[0.8rem] mt-5">
        Capital travels left to right. Repayment travels back as money. Ownership of the homes never
        travels back.
      </figcaption>
    </figure>
  );
}

function Node({
  step,
  title,
  body,
  last,
}: {
  step: string;
  title: string;
  body: string;
  last?: boolean;
}) {
  return (
    <li className={`sv-flow-node${last ? " sv-flow-node--end" : ""}`}>
      <span className="sv-label">Step {step}</span>
      <h3 className="text-[1.05rem] mt-2">{title}</h3>
      <p className="sv-muted text-[0.88rem] leading-relaxed mt-2">{body}</p>
    </li>
  );
}

function Arrow({ label }: { label: string }) {
  return (
    <li className="sv-flow-arrow" aria-hidden="true">
      <span className="sv-flow-arrow-line" />
      <span className="sv-flow-arrow-label">{label}</span>
    </li>
  );
}
