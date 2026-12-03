// Modular Reading Data Aggregator
window.READING_LEVELS = [
  {
    key: "A2",
    labelEn: "A2 Elementary",
    labelAr: "المستوى الأساسي A2",
    targetCount: 10
  },
  {
    key: "B1",
    labelEn: "B1 Intermediate",
    labelAr: "المستوى المتوسط B1",
    targetCount: 20
  },
  {
    key: "B2",
    labelEn: "B2 Upper-Intermediate",
    labelAr: "المستوى فوق المتوسط B2",
    targetCount: 30
  }
];

window.READING_DATA = {
  A2: Array.isArray(window.READING_A2) ? window.READING_A2 : [],
  B1: Array.isArray(window.READING_B1) ? window.READING_B1 : [],
  B2: Array.isArray(window.READING_B2) ? window.READING_B2 : []
};
