const STRUCTURE_DIR = "assets/alcohol/structures-v2";
const SCENE_DIR = "assets/alcohol/scenes-v3";
const VERIFIED_DATE = "2026-07-23";

function compound(id, cid, formula, condensed, tag, carbons, ohPosition, common = "") {
  return {
    id,
    name: id,
    cid,
    formula,
    condensed,
    tag,
    carbons,
    ohPosition,
    common,
    image: `${STRUCTURE_DIR}/${id}.png`,
    sourceUrl: `https://pubchem.ncbi.nlm.nih.gov/compound/${cid}`,
    verified: VERIFIED_DATE,
  };
}

export const COMPOUNDS = [
  compound("methanol", 887, "CH4O", "CH3OH", "basic", 1, 1, "methyl alcohol"),
  compound("ethanol", 702, "C2H6O", "CH3CH2OH", "basic", 2, 1, "ethyl alcohol"),
  compound("propan-1-ol", 1031, "C3H8O", "CH3CH2CH2OH", "position", 3, 1, "1-propanol"),
  compound("propan-2-ol", 3776, "C3H8O", "CH3CH(OH)CH3", "position", 3, 2, "isopropanol"),
  compound("butan-1-ol", 263, "C4H10O", "CH3(CH2)3OH", "position", 4, 1, "1-butanol"),
  compound("butan-2-ol", 6568, "C4H10O", "CH3CH(OH)CH2CH3", "position", 4, 2, "2-butanol"),
  compound("pentan-1-ol", 6276, "C5H12O", "CH3(CH2)4OH", "position", 5, 1),
  compound("pentan-2-ol", 22386, "C5H12O", "CH3CH(OH)CH2CH2CH3", "position", 5, 2),
  compound("pentan-3-ol", 11428, "C5H12O", "CH3CH2CH(OH)CH2CH3", "position", 5, 3),
  compound("hexan-1-ol", 8103, "C6H14O", "CH3(CH2)5OH", "position", 6, 1),
  compound("hexan-2-ol", 12297, "C6H14O", "CH3CH(OH)(CH2)3CH3", "position", 6, 2),
  compound("hexan-3-ol", 12178, "C6H14O", "CH3CH2CH(OH)CH2CH2CH3", "position", 6, 3),
  compound("heptan-1-ol", 8129, "C7H16O", "CH3(CH2)6OH", "position", 7, 1),
  compound("heptan-2-ol", 10976, "C7H16O", "CH3CH(OH)(CH2)4CH3", "position", 7, 2),
  compound("heptan-3-ol", 11520, "C7H16O", "CH3CH2CH(OH)(CH2)3CH3", "position", 7, 3),
  compound("heptan-4-ol", 11513, "C7H16O", "CH3(CH2)2CH(OH)(CH2)2CH3", "position", 7, 4),
  compound("octan-1-ol", 957, "C8H18O", "CH3(CH2)7OH", "position", 8, 1),
  compound("octan-2-ol", 20083, "C8H18O", "CH3CH(OH)(CH2)5CH3", "position", 8, 2),
  compound("octan-3-ol", 11527, "C8H18O", "CH3CH2CH(OH)(CH2)4CH3", "position", 8, 3),
  compound("octan-4-ol", 11515, "C8H18O", "CH3(CH2)2CH(OH)(CH2)3CH3", "position", 8, 4),
  compound("nonan-1-ol", 8914, "C9H20O", "CH3(CH2)8OH", "position", 9, 1),
  compound("2-methylpropan-1-ol", 6560, "C4H10O", "(CH3)2CHCH2OH", "branch", 3, 1, "isobutanol"),
  compound("2-methylpropan-2-ol", 6386, "C4H10O", "(CH3)3COH", "branch", 3, 2, "tert-butanol"),
  compound("2-methylbutan-1-ol", 8723, "C5H12O", "CH3CH2CH(CH3)CH2OH", "branch", 4, 1),
  compound("3-methylbutan-1-ol", 31260, "C5H12O", "(CH3)2CHCH2CH2OH", "branch", 4, 1, "isoamyl alcohol"),
  compound("3-methylbutan-2-ol", 11732, "C5H12O", "CH3CH(OH)CH(CH3)CH3", "branch", 4, 2),
  compound("2-methylbutan-2-ol", 6405, "C5H12O", "(CH3)2C(OH)CH2CH3", "branch", 4, 2),
  compound("2-methylpentan-1-ol", 7745, "C6H14O", "HOCH2CH(CH3)CH2CH2CH3", "branch", 5, 1),
  compound("3-methylpentan-1-ol", 11508, "C6H14O", "HOCH2CH2CH(CH3)CH2CH3", "branch", 5, 1),
  compound("4-methylpentan-1-ol", 12296, "C6H14O", "HOCH2CH2CH2CH(CH3)CH3", "branch", 5, 1),
  compound("2-methylpentan-2-ol", 11543, "C6H14O", "(CH3)2C(OH)CH2CH2CH3", "branch", 5, 2),
  compound("3-methylpentan-2-ol", 11261, "C6H14O", "CH3CH(OH)CH(CH3)CH2CH3", "branch", 5, 2),
  compound("4-methylpentan-2-ol", 7910, "C6H14O", "CH3CH(OH)CH2CH(CH3)CH3", "branch", 5, 2),
  compound("3-methylpentan-3-ol", 6493, "C6H14O", "CH3CH2C(OH)(CH3)CH2CH3", "branch", 5, 3),
  compound("2-ethylbutan-1-ol", 7358, "C6H14O", "HOCH2CH(CH2CH3)CH2CH3", "branch", 4, 1),
  compound("2-methylhexan-1-ol", 43858, "C7H16O", "HOCH2CH(CH3)CH2CH2CH2CH3", "branch", 6, 1),
  compound("3-methylhexan-1-ol", 25793, "C7H16O", "HOCH2CH2CH(CH3)CH2CH2CH3", "branch", 6, 1),
  compound("4-methylhexan-1-ol", 98346, "C7H16O", "HOCH2CH2CH2CH(CH3)CH2CH3", "branch", 6, 1),
  compound("5-methylhexan-1-ol", 12331, "C7H16O", "HOCH2CH2CH2CH2CH(CH3)CH3", "branch", 6, 1),
  compound("2-methylhexan-2-ol", 12240, "C7H16O", "CH3C(OH)(CH3)CH2CH2CH2CH3", "branch", 6, 2),
  compound("3-methylhexan-2-ol", 16835, "C7H16O", "CH3CH(OH)CH(CH3)CH2CH2CH3", "branch", 6, 2),
  compound("4-methylhexan-2-ol", 123156, "C7H16O", "CH3CH(OH)CH2CH(CH3)CH2CH3", "branch", 6, 2),
  compound("5-methylhexan-2-ol", 12323, "C7H16O", "CH3CH(OH)CH2CH2CH(CH3)CH3", "branch", 6, 2),
  compound("2-methylhexan-3-ol", 12040, "C7H16O", "CH3CH(CH3)CH(OH)CH2CH2CH3", "branch", 6, 3),
  compound("3-methylhexan-3-ol", 11708, "C7H16O", "CH3CH2C(OH)(CH3)CH2CH2CH3", "branch", 6, 3),
  compound("2-ethylpentan-1-ol", 123424, "C7H16O", "HOCH2CH(CH2CH3)CH2CH2CH3", "branch", 5, 1),
  compound("3-ethylpentan-1-ol", 641005, "C7H16O", "HOCH2CH2CH(CH2CH3)CH2CH3", "branch", 5, 1),
  compound("2,2-dimethylpropan-1-ol", 6404, "C5H12O", "(CH3)3CCH2OH", "multi", 3, 1, "neopentyl alcohol"),
  compound("2,3-dimethylbutan-1-ol", 29656, "C6H14O", "HOCH2CH(CH3)CH(CH3)CH3", "multi", 4, 1),
  compound("2,3-dimethylbutan-2-ol", 11670, "C6H14O", "CH3C(OH)(CH3)CH(CH3)CH3", "multi", 4, 2),
  compound("3,3-dimethylbutan-2-ol", 10045, "C6H14O", "CH3CH(OH)C(CH3)2CH3", "multi", 4, 2),
  compound("2,4-dimethylpentan-3-ol", 11752, "C7H16O", "CH3CH(CH3)CH(OH)CH(CH3)CH3", "multi", 5, 3),
  compound("3,3-dimethylpentan-2-ol", 177084, "C7H16O", "CH3CH(OH)C(CH3)2CH2CH3", "multi", 5, 2),
  compound("2,2-dimethylbutan-1-ol", 14454, "C6H14O", "HOCH2C(CH3)2CH2CH3", "multi", 4, 1),
  compound("3,3-dimethylbutan-1-ol", 12233, "C6H14O", "HOCH2CH2C(CH3)2CH3", "multi", 4, 1),
  compound("2,2-dimethylpentan-1-ol", 16911, "C7H16O", "HOCH2C(CH3)2CH2CH2CH3", "multi", 5, 1),
  compound("2,3-dimethylpentan-1-ol", 25006, "C7H16O", "HOCH2CH(CH3)CH(CH3)CH2CH3", "multi", 5, 1),
  compound("2,4-dimethylpentan-1-ol", 22749, "C7H16O", "HOCH2CH(CH3)CH2CH(CH3)CH3", "multi", 5, 1),
  compound("3,3-dimethylpentan-1-ol", 4220190, "C7H16O", "HOCH2CH2C(CH3)2CH2CH3", "multi", 5, 1),
  compound("3,4-dimethylpentan-1-ol", 110906, "C7H16O", "HOCH2CH2CH(CH3)CH(CH3)CH3", "multi", 5, 1),
];

export const CONCEPT_EXAMPLES = [
  { id: "ethane", name: "ethane", cid: 6324, formula: "C2H6", condensed: "CH3CH3", isAlcohol: false },
  { id: "methoxymethane", name: "methoxymethane", cid: 8254, formula: "C2H6O", condensed: "CH3OCH3", isAlcohol: false },
  { id: "ethanal", name: "ethanal", cid: 177, formula: "C2H4O", condensed: "CH3CHO", isAlcohol: false },
  { id: "propan-2-one", name: "propan-2-one", cid: 180, formula: "C3H6O", condensed: "CH3COCH3", isAlcohol: false },
  { id: "ethene", name: "ethene", cid: 6325, formula: "C2H4", condensed: "CH2=CH2", isAlcohol: false },
  { id: "ethanoic-acid", name: "ethanoic acid", cid: 176, formula: "C2H4O2", condensed: "CH3COOH", isAlcohol: false },
].map((item) => ({
  ...item,
  image: `${STRUCTURE_DIR}/${item.id}.png`,
  sourceUrl: `https://pubchem.ncbi.nlm.nih.gov/compound/${item.cid}`,
  verified: VERIFIED_DATE,
}));

export const COMPOUND_MAP = Object.fromEntries(
  [...COMPOUNDS, ...CONCEPT_EXAMPLES].map((item) => [item.id, item]),
);

export const ITEMS = {
  hint: { name: "Hint Card", thai: "การ์ดตัดช้อยส์", price: 10, stock: 6, icon: "sparkles", description: "ลบชื่อผิดออก 1 ตัวเลือก" },
  food: { name: "Heart Food", thai: "ขนมหัวใจ", price: 30, stock: 3, icon: "cookie", description: "ฟื้นหัวใจ 1 ดวง สูงสุด 5" },
  guard: { name: "Guard Charm", thai: "เครื่องรางป้องกัน", price: 34, stock: 1, icon: "shield", description: "ป้องกันดาเมจครั้งถัดไปทั้งหมด" },
  lens: { name: "Scholar Lens", thai: "เลนส์นักปราชญ์", price: 30, stock: 1, icon: "search", description: "แสดงคำเตือนกฎที่ควรตรวจ โดยไม่เฉลยชื่อ" },
  double: { name: "Double Coin", thai: "เหรียญสะท้อน", price: 9, stock: 2, icon: "coins", description: "รางวัลคำตอบถูกครั้งถัดไป x2" },
  time: { name: "Time Vial", thai: "ขวดต่อเวลา", price: 25, stock: 3, icon: "clock", description: "เพิ่มเวลาโจทย์ปัจจุบัน 8 วินาที" },
  cleanse: { name: "Cleanse Salt", thai: "เกลือชำระสถานะ", price: 24, stock: 1, icon: "cleanse", description: "ล้าง Shock และดาเมจสะสม" },
  reset: { name: "Reset Sigil", thai: "ตราเปลี่ยนโจทย์", price: 32, stock: 1, icon: "retry", description: "เปลี่ยนเป็นโครงสร้างใหม่โดยไม่เสีย HP" },
  weapon1: { name: "Nomen Blade I", thai: "ดาบเนมเมน I", price: 130, stock: 1, icon: "sword", equipment: true, unlockArc: 2, level: 1, slot: "weapon", description: "เพิ่มดาเมจทุกคำตอบถูก 1" },
  weapon2: { name: "Nomen Blade II", thai: "ดาบเนมเมน II", price: 190, stock: 1, icon: "swords", equipment: true, unlockArc: 4, level: 2, slot: "weapon", requires: "weapon1", description: "อัปเกรดดาเมจเพิ่มรวม 2" },
  armor1: { name: "Hydroxyl Armor I", thai: "เกราะไฮดรอกซิล I", price: 140, stock: 1, icon: "shield-check", equipment: true, unlockArc: 3, level: 1, slot: "armor", description: "ลดดาเมจที่ได้รับทุกครั้ง 1" },
  armor2: { name: "Hydroxyl Armor II", thai: "เกราะไฮดรอกซิล II", price: 180, stock: 1, icon: "shield-check", equipment: true, unlockArc: 4, level: 2, slot: "armor", requires: "armor1", description: "เริ่มแต่ละ battle ด้วย barrier 1 ชั้น" },
  chrono: { name: "Chrono Compass", thai: "เข็มทิศเวลา", price: 110, stock: 1, icon: "clock", equipment: true, unlockArc: 3, slot: "chrono", description: "เพิ่มเวลาเริ่มต้นของทุกโจทย์ 3 วินาที" },
};

export const SCENE_ART = {
  home: `${SCENE_DIR}/home-name-archive.webp`,
  "arc1-intro": `${SCENE_DIR}/arc1-hydroxyl-academy.webp`,
  "arc1-mira-courtyard": `${SCENE_DIR}/arc1-mira-courtyard.webp`,
  "arc1-mira-lab": `${SCENE_DIR}/arc1-mira-lab.webp`,
  "arc1-mira-garden": `${SCENE_DIR}/arc1-mira-garden.webp`,
  "arc1-boss": `${SCENE_DIR}/arc1-archive-inkwing.webp`,
  "shop-1": `${SCENE_DIR}/shop-1-academy.webp`,
  "arc2-intro": `${SCENE_DIR}/arc2-aeralis-intro.webp`,
  "arc2-breeze": `${SCENE_DIR}/arc2-breeze-slime.webp`,
  "arc2-bloom": `${SCENE_DIR}/arc2-bloomstalker.webp`,
  "arc2-sentry": `${SCENE_DIR}/arc2-windgear-sentry.webp`,
  "arc2-boss": `${SCENE_DIR}/arc2-galehorn.webp`,
  "shop-2": `${SCENE_DIR}/shop-2-aeralis.webp`,
  "arc3-intro": `${SCENE_DIR}/arc3-jadecrest-intro.webp`,
  "arc3-wisp": `${SCENE_DIR}/arc3-lantern-wisp.webp`,
  "arc3-drake": `${SCENE_DIR}/arc3-cliffscale-drake.webp`,
  "arc3-hunter": `${SCENE_DIR}/arc3-relic-hunter.webp`,
  "arc3-boss": `${SCENE_DIR}/arc3-sentinel.webp`,
  "shop-3": `${SCENE_DIR}/shop-3-jadecrest.webp`,
  "arc4-intro": `${SCENE_DIR}/arc4-amethyst-intro.webp`,
  "arc4-mask": `${SCENE_DIR}/arc4-stormglass-mask.webp`,
  "arc4-duelist": `${SCENE_DIR}/arc4-reed-duelist.webp`,
  "arc4-hound": `${SCENE_DIR}/arc4-thunderhound.webp`,
  "arc4-boss": `${SCENE_DIR}/arc4-raika.webp`,
  "secret-teapot": `${SCENE_DIR}/arc4-bureaucratic-teapot.webp`,
  "shop-4": `${SCENE_DIR}/shop-4-amethyst.webp`,
  "arc5-intro": `${SCENE_DIR}/arc5-embercrown-intro.webp`,
  "arc5-burrower": `${SCENE_DIR}/arc5-cindercrest-burrower.webp`,
  "arc5-totem": `${SCENE_DIR}/arc5-null-totem.webp`,
  "arc5-champion": `${SCENE_DIR}/arc5-furnace-champion.webp`,
  "shop-5": `${SCENE_DIR}/shop-5-embercrown.webp`,
  "arc5-boss": `${SCENE_DIR}/arc5-veyron.webp`,
  ending: `${SCENE_DIR}/ending-restored.webp`,
};

export const TRAINING_QUESTIONS = {
  identify: [
    { id: "identify-ethanol", kind: "identifyAlcohol", imageId: "ethanol", prompt: "โครงสร้างนี้เป็น alcohol หรือไม่?", answer: "เป็น alcohol", options: ["เป็น alcohol", "ไม่เป็น alcohol"], explanation: "มีหมู่ -OH ต่อกับคาร์บอนอิ่มตัว จึงเป็น alcohol" },
    { id: "identify-ether", kind: "identifyAlcohol", imageId: "methoxymethane", prompt: "โครงสร้างนี้เป็น alcohol หรือไม่?", answer: "ไม่เป็น alcohol", options: ["เป็น alcohol", "ไม่เป็น alcohol"], explanation: "ออกซิเจนคั่นระหว่างคาร์บอนและไม่มี -OH จึงเป็น ether" },
    { id: "identify-condensed-propanol", kind: "identifyAlcohol", imageId: "propan-1-ol", presentation: "condensed", prompt: "สูตรโครงสร้างแบบย่อนี้เป็น alcohol หรือไม่?", answer: "เป็น alcohol", options: ["เป็น alcohol", "ไม่เป็น alcohol"], explanation: "อ่านจากซ้ายไปขวาจะพบ CH2OH ที่ปลายโซ่ จึงมีหมู่ -OH และเป็น alcohol" },
  ],
  numbering: [
    { id: "number-near-oh", kind: "numberingDirection", imageId: "propan-1-ol", prompt: "ควรเริ่มนับโซ่หลักจากด้านใด?", answer: "ด้านที่ใกล้ -OH", options: ["ด้านที่ใกล้ -OH", "ด้านที่ไกล -OH", "ด้านใดก็ได้"], explanation: "หมู่ -OH ต้องได้เลขตำแหน่งต่ำที่สุด" },
    { id: "number-butanol", kind: "ohLocant", imageId: "butan-2-ol", prompt: "ตำแหน่งของ -OH ที่ถูกต้องคือเลขใด?", answer: "2", options: ["1", "2", "3", "4"], explanation: "นับจากด้านใกล้ -OH จะได้เลข 2" },
  ],
  branch: [
    { id: "parent-chain", kind: "parentLength", imageId: "2-methylpropan-1-ol", prompt: "โซ่หลักที่มี -OH มีคาร์บอนกี่อะตอม?", answer: "3", options: ["2", "3", "4", "5"], explanation: "โซ่หลักต้องมีคาร์บอนที่ต่อกับ -OH และยาว 3 อะตอม" },
    { id: "branch-position", kind: "substituentSet", imageId: "3-methylbutan-2-ol", prompt: "กิ่งที่ถูกต้องคือข้อใด?", answer: "3-methyl", options: ["2-methyl", "3-methyl", "2-ethyl", "ไม่มีกิ่ง"], explanation: "ให้ -OH ได้เลข 2 ก่อน จึงเหลือ methyl ที่ C-3" },
  ],
  repeat: [
    { id: "repeat-locants", kind: "substituentSet", imageId: "2,3-dimethylbutan-1-ol", prompt: "ชุดกิ่งที่ถูกต้องคือข้อใด?", answer: "2,3-dimethyl", options: ["2,3-dimethyl", "2-methyl", "3,4-dimethyl", "2,3-diethyl"], explanation: "มีกิ่ง methyl สองกิ่งที่ตำแหน่ง 2 และ 3" },
    { id: "repeat-prefix", kind: "substituentSet", imageId: "2,4-dimethylpentan-3-ol", prompt: "คำนำหน้า di- บอกอะไร?", answer: "มีกิ่งชนิดเดียวกัน 2 กิ่ง", options: ["มี -OH 2 หมู่", "โซ่หลักมี C 2 ตัว", "มีกิ่งชนิดเดียวกัน 2 กิ่ง", "กิ่งอยู่ตำแหน่ง 2 เท่านั้น"], explanation: "di- ใช้เมื่อมีกิ่งชนิดเดียวกันสองกิ่ง" },
  ],
  aeralis: [
    { id: "aeralis-oh", kind: "ohLocant", imageId: "pentan-2-ol", prompt: "เมื่อให้ -OH ได้เลขต่ำสุด ตำแหน่งคือข้อใด?", answer: "2", options: ["1", "2", "3", "4"], explanation: "-OH มีลำดับสำคัญกว่าตำแหน่งกิ่ง" },
    { id: "aeralis-parent", kind: "parentLength", imageId: "2-methylbutan-1-ol", prompt: "โซ่หลักที่มี -OH ยาวกี่คาร์บอน?", answer: "4", options: ["3", "4", "5", "6"], explanation: "โซ่หลักคือ butan-1-ol และมี methyl เป็นกิ่ง" },
  ],
  jadecrest: [
    { id: "jade-parent", kind: "parentLength", imageId: "2-ethylpentan-1-ol", prompt: "โซ่หลักที่มี -OH ยาวกี่คาร์บอน?", answer: "5", options: ["4", "5", "6", "7"], explanation: "ห้ามเลือกเส้นที่ยาวแต่ไม่ผ่านคาร์บอนซึ่งจับกับ -OH" },
    { id: "jade-branch", kind: "substituentSet", imageId: "3-ethylpentan-1-ol", prompt: "กิ่งที่เหลือหลังเลือกโซ่หลักคือข้อใด?", answer: "3-ethyl", options: ["2-ethyl", "3-ethyl", "3-methyl", "4-ethyl"], explanation: "โซ่หลัก pentan-1-ol เหลือ ethyl ที่ตำแหน่ง 3" },
  ],
  amethyst: [
    { id: "storm-repeat", kind: "substituentSet", imageId: "2,4-dimethylpentan-1-ol", prompt: "ชุดกิ่งที่ถูกต้องคือข้อใด?", answer: "2,4-dimethyl", options: ["2,3-dimethyl", "2,4-dimethyl", "3,4-dimethyl", "2,4-diethyl"], explanation: "กิ่ง methyl อยู่ที่ C-2 และ C-4" },
    { id: "storm-parent", kind: "parentLength", imageId: "3,3-dimethylpentan-1-ol", prompt: "โซ่หลักที่มี -OH ยาวกี่คาร์บอน?", answer: "5", options: ["4", "5", "6", "7"], explanation: "โซ่หลักที่ถูกต้องคือ pentan-1-ol" },
  ],
  ember: [
    { id: "ember-oh", kind: "ohLocant", imageId: "2-methylhexan-3-ol", prompt: "ตำแหน่ง -OH ที่ถูกต้องคือข้อใด?", answer: "3", options: ["1", "2", "3", "4"], explanation: "เลือกทิศที่ให้ -OH เลข 3 แล้วจึงตรวจตำแหน่งกิ่ง" },
    { id: "ember-branch", kind: "substituentSet", imageId: "3,4-dimethylpentan-1-ol", prompt: "ชุดกิ่งที่ถูกต้องคือข้อใด?", answer: "3,4-dimethyl", options: ["2,3-dimethyl", "2,4-dimethyl", "3,4-dimethyl", "3,4-diethyl"], explanation: "เมื่อเริ่มนับจาก -OH กิ่งอยู่ที่ 3 และ 4" },
  ],
};

const POOLS = {
  arc1: ["methanol", "ethanol", "propan-1-ol", "propan-2-ol", "butan-1-ol", "butan-2-ol"],
  arc2: ["propan-1-ol", "propan-2-ol", "butan-1-ol", "butan-2-ol", "pentan-1-ol", "pentan-2-ol", "pentan-3-ol", "2-methylpropan-1-ol", "2-methylpropan-2-ol", "2-methylbutan-1-ol", "3-methylbutan-1-ol", "3-methylbutan-2-ol"],
  arc3: ["hexan-1-ol", "hexan-2-ol", "hexan-3-ol", "2-methylbutan-2-ol", "2-methylpentan-1-ol", "3-methylpentan-1-ol", "4-methylpentan-1-ol", "2-methylpentan-2-ol", "3-methylpentan-2-ol", "4-methylpentan-2-ol", "3-methylpentan-3-ol", "2-ethylbutan-1-ol", "2-methylhexan-1-ol", "3-methylhexan-1-ol", "2-ethylpentan-1-ol", "3-ethylpentan-1-ol"],
  arc4: ["heptan-1-ol", "heptan-2-ol", "heptan-3-ol", "heptan-4-ol", "2,2-dimethylpropan-1-ol", "2,3-dimethylbutan-1-ol", "2,3-dimethylbutan-2-ol", "3,3-dimethylbutan-2-ol", "2,4-dimethylpentan-3-ol", "3,3-dimethylpentan-2-ol", "2,2-dimethylbutan-1-ol", "3,3-dimethylbutan-1-ol", "2,2-dimethylpentan-1-ol", "2,3-dimethylpentan-1-ol", "2,4-dimethylpentan-1-ol", "3,3-dimethylpentan-1-ol", "3,4-dimethylpentan-1-ol"],
  arc5: COMPOUNDS.filter((item) => item.carbons >= 5 && ["branch", "multi"].includes(item.tag)).map((item) => item.id),
};

function dialogue(id, arc, art, title, messages, extra = {}) {
  return { id, type: "dialogue", arc, art, title, messages, ...extra };
}

function lesson(id, arc, art, title, messages, focus) {
  return { id, type: "lesson", arc, art, title, messages, focus };
}

function training(id, arc, art, title, questions) {
  return {
    id,
    type: "battle",
    arc,
    art,
    title,
    training: true,
    reward: 6,
    enemy: { name: "แบบฝึกประจำพื้นที่", hp: questions.length, damage: 0, traitText: "ตอบผิดได้โดยไม่เสียหัวใจ" },
    trainingQuestions: questions,
  };
}

function event(id, arc, art, title, messages, prompt, options) {
  return { id, type: "event", arc, art, title, messages, prompt, options };
}

function battle(id, arc, art, name, config) {
  return {
    id,
    type: "battle",
    arc,
    art,
    title: name,
    reward: config.reward,
    timer: config.timer || 0,
    fullNamePool: config.pool,
    tutorial: Boolean(config.tutorial),
    retryOnWrong: Boolean(config.retryOnWrong),
    condition: config.condition,
    clearReward: config.clearReward,
    enemy: {
      name,
      hp: config.hp,
      damage: config.damage,
      boss: Boolean(config.boss),
      traitText: config.traitText,
      shield: config.shield || 0,
      armor: config.armor || 0,
      healEveryWrong: config.healEveryWrong || 0,
      timePenalty: config.timePenalty || 0,
      wrongDamageBoost: config.wrongDamageBoost || 0,
      parryEvery: config.parryEvery || 0,
      comboRequired: config.comboRequired || 1,
      sealItems: config.sealItems || [],
      phases: config.phases || [],
      quickTrial: config.quickTrial || null,
    },
  };
}

function shop(id, arc, art, title, body) {
  return { id, type: "shop", arc, art, title, body };
}

export const SCENES = [
  dialogue("prologue", 1, "arc1-intro", "Hydroxyl Academy", [
    { side: "center", speaker: "ผู้บรรยาย", text: "Name Archive เคยเก็บภาษากลางของนักเคมีไว้ครบถ้วน จนคืนหนึ่ง Five Naming Seals ถูกแยกออกจากแกนกลาง" },
    { side: "left", speaker: "Professor Mira", text: "ฉันคือ Mira ผู้ดูแลตรา Hydroxyl และเธอคือ Apprentice คนสุดท้ายที่ Archive ยังเรียกหา" },
    { side: "left", speaker: "Professor Mira", text: "Dr. Veyron อดีตนักวิจัยของเราเชื่อว่าการลบกฎจะลบความกลัวของผู้เรียน แต่สิ่งที่หายไปพร้อมกฎคือความเข้าใจร่วมกัน" },
    { side: "right", speaker: "ผู้เล่น", text: "ฉันจะนำตราทั้งห้ากลับมา แล้วทำให้เขาเห็นว่ากฎสามารถเรียนรู้ได้" },
    { side: "left", speaker: "Professor Mira", text: "ก่อนเริ่ม ฉันควรบันทึกชื่อใครลงในภารกิจนี้?" },
  ], { askName: true, intro: true }),
  event("academy-oath", 1, "arc1-mira-courtyard", "คำปฏิญาณของ Apprentice", [
    { side: "left", speaker: "Professor Mira", text: "ยินดีที่ได้รู้จัก {playerName} ก่อนออกเดินทาง ฉันอยากรู้ว่าเธอมองกฎ IUPAC อย่างไร" },
  ], "เหตุผลสำคัญที่สุดของการใช้ชื่อ IUPAC คืออะไร?", [
    { id: "shared-language", label: "ทำให้ทุกคนเข้าใจโครงสร้างเดียวกัน", response: "ถูกต้อง กฎคือภาษากลาง ไม่ใช่กับดัก", correct: true, reward: { item: "hint", amount: 1 } },
    { id: "memorize", label: "เพื่อให้มีชื่อยาว ๆ ไว้ท่อง", response: "เราไม่ต้องท่องโดยไร้เหตุผล ลองมองกฎเป็นขั้นตอน", correct: false },
    { id: "mischief-oath", label: "เพื่อให้ข้อสอบดูน่ากลัวขึ้น", response: "คำตอบกวนใช้ได้ แต่ Archive จดไว้แล้วนะ", correct: false, mischief: 1 },
  ]),
  lesson("lesson-identify", 1, "arc1-mira-lab", "Step 1: Alcohol คืออะไร?", [
    { side: "left", speaker: "Professor Mira", text: "มองหาหมู่ hydroxyl หรือ -OH ที่ต่อกับคาร์บอนอิ่มตัว ชื่อสายหลักจะลงท้ายด้วย -ol" },
    { side: "left", speaker: "Professor Mira", text: "มี O ไม่ได้แปลว่าเป็น alcohol เสมอ ถ้า O คั่นคาร์บอนสองด้านจะเป็น ether" },
    { side: "left", speaker: "Professor Mira", text: "เราจะพบทั้งสูตรเส้นพันธะและสูตรโครงสร้างแบบย่อ สูตรย่อเขียนกลุ่มอะตอมต่อกันในบรรทัดเดียว เช่น CH3CH2OH ให้อ่านตามลำดับและมองหากลุ่ม OH" },
    { side: "left", speaker: "Professor Mira", text: "ถ้ามีวงเล็บ เช่น (CH3)2 ให้มองว่า CH3 แบบเดียวกันต่ออยู่สองกลุ่ม ส่วนสูตรเส้นพันธะให้ดูมุมและปลายเส้นเป็นตำแหน่งคาร์บอน" },
  ], ["สูตรเส้นพันธะ: มุมและปลายเส้นคือคาร์บอน", "สูตรย่อ: อ่านกลุ่มอะตอมจากซ้ายไปขวา", "หา OH แล้วตรวจว่าต่อกับคาร์บอน"]),
  training("train-identify", 1, "arc1-mira-lab", "แบบฝึก: มองหา -OH", TRAINING_QUESTIONS.identify),
  event("pip-satchel", 1, "arc1-mira-garden", "กระเป๋าสูตรของ Pip", [
    { side: "left", speaker: "Pip Fenn", text: "ช่วยด้วย! ลมพัดป้ายสูตรของฉันกระจายไปหมด ขวดนี้มี -OH แต่ฉันจำไม่ได้ว่าควรเก็บชั้นไหน" },
  ], "ควรทำอะไรเป็นขั้นแรกก่อนตั้งชื่อขวดนี้?", [
    { id: "find-oh", label: "หาหมู่ -OH และโซ่ที่มีหมู่นั้น", response: "ใช่เลย! ขนมหัวใจชิ้นนี้เป็นค่าช่วยเก็บป้าย", correct: true, reward: { item: "food", amount: 1 } },
    { id: "longest-any", label: "เลือกเส้นที่ดูยาวที่สุดทันที", response: "ต้องแน่ใจก่อนว่าโซ่นั้นมีคาร์บอนที่จับกับ -OH", correct: false },
    { id: "pip-tease", label: "ติดป้ายว่า “ของเหลวลึกลับ” ไปก่อน", response: "Pip หัวเราะ แต่ตราความกวนเรืองแสงขึ้นหนึ่งครั้ง", correct: false, mischief: 1 },
  ]),
  lesson("lesson-numbering", 1, "arc1-mira-courtyard", "Step 2: โซ่หลักและทิศทาง", [
    { side: "left", speaker: "Professor Mira", text: "เลือกโซ่ยาวที่สุดที่มีคาร์บอนซึ่งจับกับ -OH แล้วนับจากด้านที่ทำให้ -OH ได้เลขต่ำสุด" },
  ], ["โซ่หลักต้องมี -OH", "-OH ได้เลขต่ำที่สุด", "ค่อยพิจารณากิ่ง"]),
  training("train-numbering", 1, "arc1-mira-courtyard", "แบบฝึก: ทิศทางการนับ", TRAINING_QUESTIONS.numbering),
  lesson("lesson-branch", 1, "arc1-mira-garden", "Step 3: กิ่งและตำแหน่ง", [
    { side: "left", speaker: "Professor Mira", text: "CH3- คือ methyl และ CH3CH2- คือ ethyl ระบุตำแหน่งไว้หน้าชื่อกิ่ง" },
  ], ["หา -OH", "เลือกและนับโซ่", "ระบุตำแหน่งกิ่ง"]),
  training("train-branch", 1, "arc1-mira-garden", "แบบฝึก: อ่านกิ่ง", TRAINING_QUESTIONS.branch),
  lesson("lesson-repeat", 1, "arc1-mira-lab", "Step 4: กิ่งซ้ำ di- และ tri-", [
    { side: "left", speaker: "Professor Mira", text: "กิ่งชนิดเดียวกันสองกิ่งใช้ di- สามกิ่งใช้ tri- และต้องใส่เลขตำแหน่งทุกกิ่ง" },
  ], ["สองกิ่งใช้ di-", "สามกิ่งใช้ tri-", "คั่นเลขด้วยจุลภาค"]),
  training("train-repeat", 1, "arc1-mira-lab", "แบบฝึก: กิ่งหลายกิ่ง", TRAINING_QUESTIONS.repeat),
  battle("archive-inkwing", 1, "arc1-boss", "Archive Inkwing", { hp: 4, damage: 0, reward: 8, pool: POOLS.arc1, retryOnWrong: true, boss: true, tutorial: true, traitText: "Proofread: ตอบผิดไม่เสีย HP แต่ต้องลองชื่อเดิมใหม่" }),
  shop("shop-one", 1, "shop-1", "ร้านพกพาของ Kiran", "ตรา Hydroxyl กลับมาแล้ว เตรียมไอเทมก่อนออกสู่เมืองลม"),

  dialogue("arc2-intro", 2, "arc2-intro", "Arc 2: Aeralis Windtown", [
    { side: "center", speaker: "ผู้บรรยาย", text: "กังหันของ Aeralis หยุดพร้อมกัน เพราะป้าย locant บนแกนพลังงานถูกสลับทิศ" },
    { side: "left", speaker: "Liora Vane", text: "ฉันเป็นวิศวกรลม ถ้าเราเรียกชื่อสารผิด วาล์วจะส่งเชื้อเพลิงไปคนละท่อ ช่วยฉันคืน Locant Seal ที {playerName}" },
  ], { intro: true }),
  lesson("aeralis-lesson", 2, "arc2-intro", "บทเรียนของ Liora: Locant มาก่อนกิ่ง", [
    { side: "left", speaker: "Liora Vane", text: "แม้กิ่งจะดูใกล้กว่า ให้เลือกทิศที่ -OH ได้เลขต่ำสุดก่อนเสมอ" },
  ], ["หาโซ่ที่มี -OH", "ให้ -OH เลขต่ำสุด", "จึงอ่านกิ่ง"]),
  training("aeralis-training", 2, "arc2-intro", "แบบฝึกของ Liora", TRAINING_QUESTIONS.aeralis),
  event("liora-valve", 2, "arc2-intro", "วาล์วหมายเลขกลับด้าน", [
    { side: "left", speaker: "Liora Vane", text: "แผ่นเลขถูกลมหมุนกลับด้าน ถ้าเลือกหลักผิด กังหันจะยิ่งติดขัด" },
  ], "เมื่อตำแหน่งกิ่งกับ -OH แข่งขันกัน ควรให้สิ่งใดเลขต่ำกว่า?", [
    { id: "oh-priority", label: "ตำแหน่ง -OH", response: "วาล์วทำงานแล้ว รับ Time Vial นี้ไว้", correct: true, reward: { item: "time", amount: 1 } },
    { id: "branch-priority", label: "ตำแหน่งกิ่ง", response: "กิ่งสำคัญ แต่ -OH เป็นหมู่หลักของชื่อ alcohol", correct: false },
  ]),
  battle("breeze-slime", 2, "arc2-breeze", "Breeze Slime", { hp: 3, damage: 1, reward: 10, pool: POOLS.arc2, healEveryWrong: 2, traitText: "Elastic Memory: ตอบผิดครบ 2 ครั้งจะฟื้น HP 1" }),
  battle("zephyr-bloom", 2, "arc2-bloom", "Zephyr Bloomstalker", { hp: 4, damage: 1, shield: 1, reward: 10, pool: POOLS.arc2, traitText: "Root Shield: ต้องทำลาย shield 1 ชั้นก่อนลด HP" }),
  event("kiran-invoice", 2, "shop-2", "ใบเสร็จปลิวของ Kiran", [
    { side: "left", speaker: "Kiran", text: "ใบเสร็จฉันปลิวติดยอดกังหัน เธอจะช่วยเอาลงมาแบบไหนดี?" },
  ], "เลือกวิธีที่ปลอดภัยที่สุด", [
    { id: "stop-windmill", label: "หยุดกังหันก่อนแล้วใช้บันได", response: "รอบคอบดี รับ 16 เหรียญเป็นค่าแรง", correct: true, reward: { coins: 16 } },
    { id: "jump", label: "กระโดดคว้าให้เท่ที่สุด", response: "Kiran ดึงเธอกลับทัน และ Archive จดความกวนไว้อีกครั้ง", correct: false, mischief: 1 },
  ]),
  battle("windgear-sentry", 2, "arc2-sentry", "Windgear Sentry", { hp: 5, damage: 1, armor: 1, reward: 10, pool: POOLS.arc2, traitText: "Iron Shell: ลดดาเมจจากอาวุธ 1 แต่ไม่ต่ำกว่า 1" }),
  battle("galehorn", 2, "arc2-boss", "Galehorn Skywarden", { hp: 7, damage: 1, timer: 30, reward: 14, pool: POOLS.arc2, boss: true, traitText: "Tailwind Phase: เมื่อ HP ต่ำกว่า 4 เวลาลดและตอบผิดแล้วฟื้น HP", phases: [{ threshold: 3, timer: 22, healOnWrong: 1 }] }),
  shop("shop-two", 2, "shop-2", "ร้านลมเหนือ", "Locant Seal กลับมาแล้ว Nomen Blade I พร้อมขายก่อนขึ้นเขา"),

  dialogue("arc3-intro", 3, "arc3-intro", "Arc 3: Jadecrest Harbor", [
    { side: "center", speaker: "ผู้บรรยาย", text: "เรือสินค้าจอดค้างเต็มอ่าว เพราะฉลากสารที่ parent chain ผิดส่งยาไปคนละท่า" },
    { side: "left", speaker: "Archivist Yulan", text: "แผนที่ที่ยาวที่สุดไม่ใช่เส้นทางที่ถูกเสมอ โซ่หลักของ alcohol ต้องผ่านคาร์บอนที่จับกับ -OH" },
  ], { intro: true }),
  lesson("jadecrest-lesson", 3, "arc3-intro", "บทเรียนของ Yulan: โซ่หลักที่ถูกต้อง", [
    { side: "left", speaker: "Archivist Yulan", text: "อย่าตามเส้นที่ดูยาวที่สุดด้วยตา ให้ลากเส้นจากคาร์บอนของ -OH แล้วหาทางต่อเนื่องที่ยาวที่สุด" },
  ], ["เริ่มจากคาร์บอนของ -OH", "หาเส้นต่อเนื่องยาวที่สุด", "ส่วนที่เหลือคือกิ่ง"]),
  training("jadecrest-training", 3, "arc3-intro", "แบบฝึกแผนที่โซ่", TRAINING_QUESTIONS.jadecrest),
  event("ferry-ledger", 3, "arc3-intro", "บัญชีเรือของลุง Bo", [
    { side: "left", speaker: "ลุง Bo", text: "เรือสามลำเข้าท่าคนละเวลา ลำที่มาถึงก่อนต้องตรวจป้ายก่อน ไม่ใช่ลำที่ชื่อยาวที่สุด" },
  ], "ข้อมูลใดควรตรวจเป็นอันดับแรกในการตั้งชื่อ alcohol?", [
    { id: "functional-first", label: "ตำแหน่งหมู่ -OH", response: "ใช่ หลักสำคัญมาก่อนความยาวของคำ รับ Guard Charm ไป", correct: true, reward: { item: "guard", amount: 1 } },
    { id: "word-long", label: "ชื่อที่มีตัวอักษรยาวที่สุด", response: "ความยาวของคำไม่ได้บอกว่าโซ่หลักถูกต้อง", correct: false },
  ]),
  battle("jade-wisp", 3, "arc3-wisp", "Jade Lantern Wisp", { hp: 4, damage: 1, timer: 35, reward: 14, pool: POOLS.arc3, traitText: "Afterimage: โครงสร้างอาจถูกหมุน แต่การเชื่อมต่อไม่เปลี่ยน" }),
  battle("cliffscale", 3, "arc3-drake", "Cliffscale Drakelet", { hp: 5, damage: 1, timer: 32, shield: 2, reward: 14, pool: POOLS.arc3, traitText: "Jade Scales: มี shield 2 ชั้น" }),
  event("yulan-map", 3, "arc3-intro", "แผนที่ที่ขาดครึ่ง", [
    { side: "left", speaker: "Archivist Yulan", text: "Veyron ฉีกแผนที่ส่วนที่มี -OH ออกไป หากไม่เห็นส่วนนั้น เราตัดสิน parent chain ไม่ได้" },
  ], "ควรทำอย่างไรกับข้อมูลที่ไม่ครบ?", [
    { id: "verify-map", label: "หยุดและตรวจโครงสร้างฉบับเต็ม", response: "นั่นคือการ fact-check ที่ดี รับ Scholar Lens นี้", correct: true, reward: { item: "lens", amount: 1 } },
    { id: "guess-map", label: "เดาจากส่วนที่เหลือ", response: "ชื่อ IUPAC ต้องอาศัยโครงสร้างครบถ้วน", correct: false },
  ]),
  battle("relic-hunter", 3, "arc3-hunter", "Harbor Relic Hunter", { hp: 5, damage: 2, timer: 30, timePenalty: 5, reward: 14, pool: POOLS.arc3, traitText: "Lock-on: ตอบผิดแล้วโจทย์ถัดไปเสียเวลาเริ่มต้น 5 วินาที" }),
  battle("aureline", 3, "arc3-boss", "Aureline Stone Sentinel", { hp: 9, damage: 2, timer: 28, shield: 2, reward: 18, pool: POOLS.arc3, boss: true, traitText: "Stone Phase: shield 2 ชั้น และสร้าง shield ใหม่เมื่อ HP ต่ำกว่า 5", phases: [{ threshold: 4, timer: 22, shield: 1 }] }),
  shop("shop-three", 3, "shop-3", "คลังอุปกรณ์ Jadecrest", "Parent Seal ฟื้นแล้ว เกราะและ Chrono Compass พร้อมใช้งาน"),

  dialogue("arc4-intro", 4, "arc4-intro", "Arc 4: Amethyst Tide Isles", [
    { side: "center", speaker: "ผู้บรรยาย", text: "พายุทำให้เลขตำแหน่งบน Branch Seal แยกออกจากชื่อกิ่ง ผู้คนจึงอ่าน dimethyl เป็น methyl เพียงกิ่งเดียว" },
    { side: "left", speaker: "Keeper Amei", text: "ที่นี่ความผิดพลาดเพียงเลขเดียวเรียกสายฟ้าได้ จงอ่านทุก locant ช้า ๆ ก่อนตอบ" },
  ], { intro: true }),
  lesson("amethyst-lesson", 4, "arc4-intro", "บทเรียนของ Amei: กิ่งหลายตำแหน่ง", [
    { side: "left", speaker: "Keeper Amei", text: "รวมกิ่งชนิดเดียวกันด้วย di- หรือ tri- แต่ยังต้องเก็บเลขตำแหน่งของทุกกิ่งไว้ครบ" },
  ], ["ตรวจจำนวนกิ่ง", "รวมกิ่งชนิดเดียวกัน", "เก็บ locant ทุกตำแหน่ง"]),
  training("amethyst-training", 4, "arc4-intro", "แบบฝึกตราพายุ", TRAINING_QUESTIONS.amethyst),
  event("shrine-seal", 4, "arc4-intro", "ตราศาลเจ้าที่แตกร้าว", [
    { side: "left", speaker: "Keeper Amei", text: "ตรานี้มีเลขสองตัวแต่ชื่อกิ่งเพียงคำเดียว มันผิดหรือไม่?" },
  ], "ชื่อ 2,4-dimethyl... ใช้ di- เพราะเหตุใด?", [
    { id: "two-methyl", label: "มี methyl สองกิ่ง", response: "ถูกต้อง รับ Cleanse Salt สำหรับล้าง Shock", correct: true, reward: { item: "cleanse", amount: 1 } },
    { id: "two-oh", label: "มี -OH สองหมู่", response: "โจทย์ของเรายังเป็น monohydric alcohol", correct: false },
  ]),
  battle("stormglass-mask", 4, "arc4-mask", "Stormglass Mask", { hp: 5, damage: 2, timer: 24, timePenalty: 4, reward: 18, pool: POOLS.arc4, traitText: "Shock: ตอบผิดแล้วโจทย์ถัดไปเสียเวลา 4 วินาที" }),
  battle("reed-duelist", 4, "arc4-duelist", "Tempest Reed Duelist", { hp: 6, damage: 2, timer: 22, parryEvery: 3, reward: 18, pool: POOLS.arc4, traitText: "Parry: ปัดการโจมตีถูกครั้งที่ 3 ของแต่ละรอบ" }),
  event("customs-desk", 4, "shop-4", "ด่านศุลกากรของกาน้ำ", [
    { side: "center", speaker: "Bureaucratic Teapot", text: "แบบฟอร์มเดินทางขาดลายเซ็นสามช่อง กรุณาเลือกคำตอบที่มีประสิทธิภาพสูงสุด" },
  ], "จะผ่านด่านเอกสารนี้อย่างไร?", [
    { id: "complete-form", label: "กรอกข้อมูลให้ครบและตรวจซ้ำ", response: "เอกสารถูกต้อง กาน้ำประทับตราอย่างไม่เต็มใจ", correct: true, reward: { coins: 24 } },
    { id: "challenge-teapot", label: "ถามว่ากาน้ำมีใบอนุญาตพูดหรือยัง", response: "ฝาเดือดปุด ๆ ตราความกวนสว่างขึ้น", correct: false, mischief: 1 },
  ]),
  battle("thunderhound", 4, "arc4-hound", "Riftglass Thunderhound", { hp: 7, damage: 2, timer: 20, wrongDamageBoost: 1, reward: 18, pool: POOLS.arc4, traitText: "Pursuit: ตอบผิดติดกันจะเพิ่มดาเมจครั้งถัดไป 1" }),
  battle("raika", 4, "arc4-boss", "Raika, Tempest Regent", {
    hp: 12,
    damage: 2,
    timer: 20,
    shield: 2,
    reward: 24,
    pool: POOLS.arc4,
    boss: true,
    traitText: "Tempest Trial: shield 2 ชั้น เวลาเร็วขึ้น และเมื่อ HP เหลือ 4 จะมีคำถามสายฟ้า 5 วินาทีหลังทุกคำตอบ",
    phases: [{ threshold: 8, timer: 16, shield: 1 }, { threshold: 4, timer: 14, healOnWrong: 1 }],
    quickTrial: {
      threshold: 4,
      timer: 5,
      damage: 2,
      questions: [
        { prompt: "หลักใดต้องตรวจเป็นอันดับแรก?", answer: "โซ่หลักต้องมีคาร์บอนที่จับกับ -OH", options: ["เลือกโซ่ที่ยาวที่สุดโดยไม่สน -OH", "โซ่หลักต้องมีคาร์บอนที่จับกับ -OH", "เลือกกิ่งที่มีเลขต่ำสุดก่อน"] },
        { prompt: "หมู่ -OH ควรได้เลขตำแหน่งแบบใด?", answer: "ต่ำที่สุดเท่าที่เป็นไปได้", options: ["สูงที่สุดเพื่อเห็นชัด", "เท่าไรก็ได้", "ต่ำที่สุดเท่าที่เป็นไปได้"] },
        { prompt: "คำนำหน้า di- หมายถึงอะไร?", answer: "มีกิ่งชนิดเดียวกัน 2 กิ่ง", options: ["มี -OH 2 หมู่", "มีกิ่งชนิดเดียวกัน 2 กิ่ง", "โซ่หลักมี 2 คาร์บอน"] },
      ],
    },
  }),
  shop("shop-four", 4, "shop-4", "ร้านสุดท้ายก่อน Caldera", "Branch Seal กลับมาแล้ว อัปเกรดอุปกรณ์ก่อนเข้าสู่ห้องทดลอง"),
  battle("teapot", 4, "secret-teapot", "Bureaucratic Teapot", { hp: 5, damage: 1, reward: 30, pool: POOLS.arc4, condition: { flag: "mischief", min: 2 }, clearReward: { buff: "archiveWard" }, traitText: "บอสลับ: ชนะเพื่อรับ Archive Ward", boss: true }),

  dialogue("arc5-intro", 5, "arc5-intro", "Arc 5: Embercrown Caldera", [
    { side: "center", speaker: "ผู้บรรยาย", text: "ใต้ปล่องภูเขาไฟ Name Archive ส่วนสุดท้ายถูกต่อเข้ากับเครื่องลบชื่อของ Veyron" },
    { side: "left", speaker: "Tala Emberquill", text: "ฉันเคยช่วยเขาสร้างเครื่องนี้ เขาไม่ได้เกลียดความรู้ เขากลัวว่าตนเองจะอธิบายมันให้ใครเข้าใจไม่ได้" },
    { side: "right", speaker: "ผู้เล่น", text: "งั้นฉันจะพิสูจน์ด้วยการตรวจทีละขั้น แล้วเรียกชื่อทุกโครงสร้างให้ถูก" },
  ], { intro: true }),
  lesson("ember-lesson", 5, "arc5-intro", "บทเรียนของ Tala: Final Audit", [
    { side: "left", speaker: "Tala Emberquill", text: "ก่อนเลือกชื่อเต็ม ให้ตรวจในใจตามลำดับ: -OH, parent chain, ทิศนับ, กิ่ง และคำลงท้าย" },
  ], ["หา -OH", "เลือกโซ่และทิศ", "รวบรวมกิ่ง", "ตรวจชื่อเต็ม"]),
  training("ember-training", 5, "arc5-intro", "แบบฝึก Final Audit", TRAINING_QUESTIONS.ember),
  event("tala-trust", 5, "arc5-intro", "คำถามของ Tala", [
    { side: "left", speaker: "Tala Emberquill", text: "ถ้า Veyron ยอมรับว่าตนผิด เธอจะทำอย่างไร?" },
  ], "เป้าหมายของภารกิจนี้คืออะไร?", [
    { id: "restore-and-teach", label: "ฟื้น Archive และช่วยให้เขาเข้าใจกฎ", response: "นั่นคือคำตอบที่ Mira หวังไว้ รับ Guard Charm สำรอง", correct: true, reward: { item: "guard", amount: 1 } },
    { id: "humiliate", label: "ชนะเพื่อพิสูจน์ว่าเขาแย่กว่าเรา", response: "ชัยชนะโดยไม่เกิดความเข้าใจจะทำให้เรื่องเดิมเกิดอีก", correct: false },
  ]),
  battle("cindercrest", 5, "arc5-burrower", "Cindercrest Burrower", { hp: 7, damage: 2, timer: 18, shield: 3, reward: 22, pool: POOLS.arc5, traitText: "Obsidian Hide: shield 3 ชั้น" }),
  battle("null-totem", 5, "arc5-totem", "Obsidian Null Totem", { hp: 8, damage: 2, timer: 17, shield: 2, sealItems: ["hint", "lens"], reward: 22, pool: POOLS.arc5, traitText: "Null Field: Hint และ Lens ใช้ไม่ได้จน shield แตก" }),
  event("veyron-terminal", 5, "arc5-intro", "ประตูห้อง Null Archive", [
    { side: "left", speaker: "Tala Emberquill", text: "ประตูถามหลักการสุดท้าย มันไม่ได้ต้องการชื่อสาร แต่ต้องการเหตุผลที่เรายังเก็บกฎไว้" },
  ], "เหตุใดจึงต้องตรวจคำตอบกับฐานข้อมูล?", [
    { id: "fact-check", label: "เพื่อไม่เชื่อ AI หรือความจำทันที", response: "ประตูเปิดออก และ Tala เพิ่ม 30 เหรียญให้กองทุนฉุกเฉิน", correct: true, reward: { coins: 30 } },
    { id: "ai-perfect", label: "ไม่จำเป็น เพราะ AI ถูกเสมอ", response: "ประตูไม่เปิดจนกว่าจะยอมตรวจข้อมูลจากแหล่งอ้างอิง", correct: false },
  ]),
  battle("furnace-champion", 5, "arc5-champion", "Furnace Champion Arosh", { hp: 9, damage: 3, timer: 16, comboRequired: 2, reward: 22, pool: POOLS.arc5, traitText: "Duel Oath: ต้องตอบถูกต่อเนื่อง 2 ข้อจึงสร้างดาเมจ" }),
  dialogue("veyron-confrontation", 5, "arc5-intro", "The Null Archive", [
    { side: "left", speaker: "Dr. Veyron", text: "ผู้เรียนมองชื่อยาวเหล่านี้แล้วหวาดกลัว ข้าจึงจะเหลือเพียงหมายเลขเดียวให้ทุกสาร" },
    { side: "right", speaker: "ผู้เล่น", text: "ความสับสนแก้ด้วยการสอนทีละขั้น ไม่ใช่ลบภาษาที่ทุกคนใช้ร่วมกัน" },
    { side: "left", speaker: "Dr. Veyron", text: "เช่นนั้นจงเรียกชื่อให้ถูกภายใต้แรงกดดันของ Null Archive, {playerName}" },
  ]),
  shop("shop-final", 5, "shop-5", "คลังฉุกเฉินหน้า Null Archive", "Kiran ตามมาถึงประตูสุดท้าย เติมไอเทมและติดตั้งอุปกรณ์ให้พร้อมก่อนเผชิญหน้า Veyron"),
  battle("veyron", 5, "arc5-boss", "Dr. Veyron, the Null Alchemist", { hp: 18, damage: 3, timer: 20, reward: 30, pool: POOLS.arc5, boss: true, traitText: "Null Archive: phase 2 มี shield; phase 3 ต้องตอบถูกต่อเนื่อง 2 ข้อและตอบผิดแล้วฟื้น HP", phases: [{ threshold: 12, timer: 16, shield: 2 }, { threshold: 6, timer: 12, comboRequired: 2, healOnWrong: 1 }] }),
  dialogue("ending", 5, "ending", "Name Archive Restored", [
    { side: "center", speaker: "ผู้บรรยาย", text: "ชื่อสุดท้ายทำให้ Five Naming Seals เชื่อมกลับเข้าหากัน แสงจาก Archive ไหลผ่านเมืองทั้งห้า" },
    { side: "left", speaker: "Dr. Veyron", text: "ข้าพยายามลบสิ่งที่ตนอธิบายไม่ได้ แทนที่จะยอมกลับไปเรียนรู้มัน" },
    { side: "left", speaker: "Professor Mira", text: "ทำได้ดีมาก {playerName} เธอไม่ได้เดา แต่ตรวจ -OH โซ่หลัก ตำแหน่ง และกิ่งอย่างมีเหตุผล" },
    { side: "left", speaker: "Kiran", text: "ส่วนฉันได้เรียนรู้ว่าอย่าท้าทายกาน้ำที่ถือระเบียบศุลกากร" },
    { side: "right", speaker: "ผู้เล่น", text: "ภารกิจจบแล้ว แต่ทุกชื่อใหม่ยังต้องผ่านการ fact-check เสมอ" },
  ], { ending: true }),
];

export const TUTORIAL_STEPS = [
  { icon: "heart", title: "หัวใจ 5 ดวง", body: "ตอบผิดแล้วเสีย HP ตามดาเมจศัตรู หากหมดจะย้อนกลับต้น Arc ปัจจุบัน" },
  { icon: "coins", title: "เหรียญและสต็อก", body: "ตอบถูกเพื่อรับเหรียญ แต่สินค้าแต่ละชนิดซื้อได้จำกัดต่อร้าน" },
  { icon: "backpack", title: "ไอเทมและสถานะ", body: "ใช้ Hint, Lens, Food, Guard, Time Vial, Cleanse หรือ Reset Sigil ให้ตรงกับ trait" },
];
