// Facts about the school, in one place. Every value here comes from the
// school's own records: the old website's copy, the dashboard's fee schedule,
// payment methods and uniform price list. Nothing is invented; facts the
// school has not given yet are null and show as a marked blank.

export const SCHOOL = {
  name: "Edumax Global College",
  short: "Edumax",
  motto: "Igniting Innovation",
  founded: 2024,
  address: "Budiriro Cabs Stand No. 21899",
  landmark: "near Big Save Supermarket, Harare",
  phones: ["0771 503 198", "0774 880 751"],
  whatsapp: "263771503198",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Budiriro+Cabs+Stand+21899+Harare",
  /** The office's opening hours have not been given yet. */
  officeHours: null as string | null,
};

export const intakeYear = 2027;

export const FEES = {
  oLevel: { label: "Form 1 to 4", perTerm: 180, instalments: 3 },
  /** A Level, per term: the sciences, and the commercials and arts. */
  aLevelSciences: { label: "Lower and Upper 6, Sciences", perTerm: 220 },
  aLevelCommercialsArts: { label: "Lower and Upper 6, Commercials and Arts", perTerm: 200 },
  /** The 2027 boarding fee is still to be confirmed by the school. */
  boarding: null as number | null,
};

export const PAYMENT_METHODS = ["Cash", "EcoCash", "Swipe", "Bank transfer", "ZIPIT"];

export const STREAMS = [
  { name: "Pure Sciences", subjects: ["Mathematics", "Physics", "Chemistry", "Biology"], for: "Medicine, engineering and the sciences", fee: FEES.aLevelSciences.perTerm },
  { name: "Business Sciences", subjects: ["Accounting", "Business Studies", "Economics", "Management"], for: "Business, finance and starting a company", fee: FEES.aLevelCommercialsArts.perTerm },
  { name: "Humanities", subjects: ["Geography", "History", "English Literature", "Divinity"], for: "Law, teaching, writing and public life", fee: FEES.aLevelCommercialsArts.perTerm },
];

/** The three future skills the school leads with. */
export const FUTURE_SKILLS = [
  { key: "coding", name: "Coding", line: "Real code and real websites, built in the computer lab." },
  { key: "ai", name: "Artificial intelligence", line: "How AI tools work, and how to use them well." },
  { key: "robotics", name: "Robotics", line: "Sensors, motors and code, learnt by building machines." },
] as const;

/** Uniform prices from the school's uniform shop, per piece. */
export const UNIFORM_PRICES: Record<string, number> = {
  "White shirt": 6, Tie: 5, Blazer: 30, "Half jersey": 10, "Normal jersey": 15, "Sports shorts": 6,
  Tracksuit: 25, "Golf T-shirt": 8, Cap: 5, "Satchel or sports bag": 20, "Lunch bag": 10, "Lab coat": 10,
  "Sun hat": 5, Trousers: 6, "Straw hat": 15, Skirt: 5,
};

/** The full sets the shop sells, piece and quantity. */
export const UNIFORM_SETS: Record<"Boys" | "Girls", [string, number][]> = {
  Boys: [["Blazer", 1], ["White shirt", 2], ["Trousers", 2], ["Tie", 1], ["Half jersey", 1], ["Normal jersey", 1], ["Sun hat", 1],
    ["Tracksuit", 1], ["Golf T-shirt", 1], ["Sports shorts", 1], ["Cap", 1], ["Satchel or sports bag", 1], ["Lunch bag", 1], ["Lab coat", 1]],
  Girls: [["Blazer", 1], ["White shirt", 2], ["Skirt", 2], ["Tie", 1], ["Half jersey", 1], ["Normal jersey", 1], ["Straw hat", 1],
    ["Tracksuit", 1], ["Golf T-shirt", 1], ["Sports shorts", 1], ["Cap", 1], ["Satchel or sports bag", 1], ["Lunch bag", 1], ["Lab coat", 1]],
};

export const setTotal = (set: "Boys" | "Girls") =>
  UNIFORM_SETS[set].reduce((sum, [piece, qty]) => sum + UNIFORM_PRICES[piece] * qty, 0);

export const whatsappLink = (text: string) =>
  `https://wa.me/${SCHOOL.whatsapp}?text=${encodeURIComponent(text)}`;
