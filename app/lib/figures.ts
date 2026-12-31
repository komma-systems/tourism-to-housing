// Every external number on the site, with its source. Nothing renders unless
// `verified` is true, so an unchecked figure cannot reach the page by accident.
// Checked against primary and press sources on 30 December 2026.

export interface Figure {
  id: string;
  /** The number as it should appear in text. */
  value: string;
  /** What the number is. Reads as a sentence after the value. */
  label: string;
  source: string;
  url?: string;
  asof: string;
  verified: boolean;
  /** Set when sources disagree, so the page can stay silent on the disputed part. */
  note?: string;
}

export const FIGURES: Record<string, Figure> = {
  tourismSpend: {
    id: "tourismSpend",
    value: "10,376 million euros",
    label: "spending directly related to tourism in the city of Barcelona, 2025",
    source: "Observatori del Turisme a Barcelona, via Ajuntament de Barcelona",
    url: "https://ajuntament.barcelona.cat/turisme/en/actualitat/noticies/barcelona-recorded-26-1-million-visitors-and-eur14-041-billion-in-2025-1611665",
    asof: "2025",
    verified: true,
    note:
      "10,375.6 million in the city. The 14,040.7 million figure covers the whole Destination " +
      "Barcelona, city plus surrounding region, and must not be quoted as the city's.",
  },
  cityVisitors: {
    id: "cityVisitors",
    value: "16 million visitors",
    label:
      "to the city of Barcelona in 2025, in regulated and other accommodation and staying with friends and family, up 2.9 per cent on 2024",
    source: "Ajuntament de Barcelona",
    url: "https://ajuntament.barcelona.cat/turisme/en/latest-news/news/barcelona-welcomes-16-million-visitor-in-2025-a-29-increase-on-the-previous-year-1597951",
    asof: "2025",
    verified: true,
    note:
      "26.1 million is Destination Barcelona, city plus region. The two must not be mixed, and " +
      "neither is a measure of the property transaction market.",
  },
  preemptionRight: {
    id: "preemptionRight",
    value: "two months",
    label:
      "the deadline for exercising tanteig, running from the owner's notification to the Council, suspendable by up to 15 days while the building is visited. The right belongs to the administration, and Barcelona's ordinance lets the Council transfer it to residents and non-profit entities, or exercise it jointly with them",
    source: "Ajuntament de Barcelona, ordinance on tanteig i retracte",
    url: "https://ajuntament.barcelona.cat/premsa/2025/03/18/aprovada-inicialment-la-nova-ordenanca-del-dret-de-tanteig-i-retracte/",
    asof: "initially approved March 2025",
    verified: true,
    note:
      "Press and Council sources, against an initially approved ordinance. Eligibility, scope and " +
      "deadlines depend on the property, the applicable law and the rights holder, and the " +
      "consolidated text should be read in the BOPB before any legal reliance.",
  },
  housingBudget: {
    id: "housingBudget",
    value: "240 million euros",
    label: "Barcelona's municipal housing budget for 2026, a third more than 2025",
    source: "Ajuntament de Barcelona, 2026 budget",
    url: "https://ajuntament.barcelona.cat/premsa/2025/10/09/barcelona-prioritza-les-persones-lhabitatge-i-la-seguretat-en-el-seu-pressupost-2026/",
    asof: "2026",
    verified: true,
  },
  preemptionFund: {
    id: "preemptionFund",
    value: "20 million euros",
    label:
      "the part of that budget set aside for tanteig i retracte, the city's right of pre-emption",
    source: "Ajuntament de Barcelona, 2026 budget breakdown",
    url: "https://ajuntament.barcelona.cat/premsa/2026/01/01/inclou-material-audiovisual-lajuntament-de-barcelona-comenca-el-2026-amb-el-pressupost-municipal-mes-alt-de-la-seva-historia/",
    asof: "2026",
    verified: true,
  },
  coop57Raise: {
    id: "coop57Raise",
    value: "2 million euros in about an hour",
    label:
      "raised by Coop57's Ca(u)sa Comuna participatory bond issue for cooperative housing, opened 9 November",
    source: "Coop57, and press coverage in Jornal.cat and economiasolidaria.org",
    url: "https://www.economiasolidaria.org/ca/noticias/coop57-alcanza-en-solo-una-hora-los-2-millones-de-euros-de-su-campana-de-titulos-participativos-para-impulsar-la-vivienda-cooperativa/",
    asof: "November 2026",
    verified: true,
    note: "The number of subscribers is reported as 248 by Coop57 and 213 in the press, so the site does not state it.",
  },
  coop57Terms: {
    id: "coop57Terms",
    value: "1,000 euros, paying 2% a year",
    label: "the entry size and coupon on Coop57's participatory bonds",
    source: "Coop57 issue documentation, via El Salto and AraInfo",
    url: "https://www.elsaltodiario.com/el-jornal-andaluz/coop57-recoge-dos-millones-euros-menos-trece-horas-financiar-vivienda-cooperativa",
    asof: "2026",
    verified: true,
  },
  labordaIssue: {
    id: "labordaIssue",
    value: "865 bonds of 1,000 euros, at 1.75% over three years",
    label: "La Borda's participatory bond issue, which funded 28% of the promotion",
    source: "La Borda issue dossier and Diputació de Barcelona",
    url: "https://www.laborda.coop/wp-content/uploads/2017/04/DOSSIERLaBorda-TitolsParticipatius_CAT.pdf",
    asof: "2017",
    verified: true,
    note: "The March 2017 agreement said 800 bonds; 865 is the final issue.",
  },
  calBloke: {
    id: "calBloke",
    value: "seven flats",
    label:
      "bought in Manresa in mid-December 2025 through tanteig i retracte, financed by the Institut Català de Finances, now a right-of-use cooperative holding the building for 75 years",
    source: "3Cat, La Dinamo and Ateneu Cooperatiu Catalunya Central",
    url: "https://ladinamofundacio.org/project/cal-bloke/",
    asof: "December 2025",
    verified: true,
  },

  // Not yet checked against a source. These stay out of the page until Clara
  // confirms them or a primary source is found.
  rentsVsIncomes: {
    id: "rentsVsIncomes",
    value: "",
    label:
      "rents up 66.7 per cent against incomes up 28.1 per cent, Barcelona, 2013 to 2023. Checked on 30 December 2026 and not confirmed: 66.7 per cent appears to describe the Balearic Islands, the municipal report it was attributed to returns 404, and no source states the 28.1 per cent income figure. Left here so it is not reintroduced",
    source: "Rejected, no primary source",
    asof: "2013 to 2023",
    verified: false,
  },
  casaOrsola: {
    id: "casaOrsola",
    value: "",
    label: "Casa Orsola, bought by Barcelona City Council with Hàbitat3 in February 2025",
    source: "To check",
    asof: "February 2025",
    verified: false,
  },
  sindicatBuildings: {
    id: "sindicatBuildings",
    value: "73 buildings, 39 of them in Barcelona",
    label: "counted by the Sindicat de Llogateres as having organised tenants",
    source: "To check",
    asof: "2026",
    verified: false,
  },
  density: {
    id: "density",
    value: "around 16,000 people per square kilometre",
    label: "Barcelona's density, 1.6 million people in 102 square kilometres",
    source: "To check",
    asof: "2026",
    verified: false,
  },
};

export const figure = (id: string): Figure | null => {
  const f = FIGURES[id];
  return f && f.verified ? f : null;
};

export const verifiedFigures = (...ids: string[]): Figure[] =>
  ids.map(figure).filter((f): f is Figure => f !== null);

/** Listed in the build report so unchecked figures stay visible to us. */
export const unverifiedIds = (): string[] =>
  Object.values(FIGURES)
    .filter((f) => !f.verified)
    .map((f) => f.id);
