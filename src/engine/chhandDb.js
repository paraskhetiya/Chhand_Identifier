/**
 * chhandDb.js — Complete database of Gujarati Chhands
 */

const GANA_TO_LG = {
  'ય': 'LGG', 'મ': 'GGG', 'ત': 'GGL', 'ર': 'GLG',
  'જ': 'LGL', 'ભ': 'GLL', 'ન': 'LLL', 'સ': 'LLG',
  'લ': 'L', 'ગા': 'G',
};

export function buildLGPatternFromGanas(ganaArray) {
  return ganaArray.map(g => GANA_TO_LG[g] || '').join('');
}

export const AKSHARMEL_CHHANDS = [
  { id: 'shikharini', name: 'શિખરિણી', nameEn: 'Shikharini', akshar: 17, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['ય','મ','ન','સ','ભ','લ','ગા'], yati: [6, 11],
    description: 'દરેક ચરણમાં ૧૭ અક્ષર. ગણ: ય, મ, ન, સ, ભ, લ, ગા.' },
  { id: 'mandakranta', name: 'મંદાક્રાન્તા', nameEn: 'Mandakranta', akshar: 17, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['મ','ભ','ન','ત','ત','ગા','ગા'], yati: [4, 10],
    description: 'દરેક ચરણમાં ૧૭ અક્ષર. ગણ: મ, ભ, ન, ત, ત, ગા, ગા.' },
  { id: 'prithvi', name: 'પૃથ્વી', nameEn: 'Prithvi', akshar: 17, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['જ','સ','જ','સ','ય','લ','ગા'], yati: [8],
    description: 'દરેક ચરણમાં ૧૭ અક્ષર. ગણ: જ, સ, જ, સ, ય, લ, ગા.' },
  { id: 'harini', name: 'હરિણી', nameEn: 'Harini', akshar: 17, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['ન','સ','મ','ર','સ','લ','ગા'], yati: [6, 10],
    description: 'દરેક ચરણમાં ૧૭ અક્ષર. ગણ: ન, સ, મ, ર, સ, લ, ગા.' },
  { id: 'shardulavikridit', name: 'શાર્દૂલવિક્રીડિત', nameEn: 'Shardulavikridit', akshar: 19, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['મ','સ','જ','સ','ત','ત','ગા'], yati: [12],
    description: 'દરેક ચરણમાં ૧૯ અક્ષર. ગણ: મ, સ, જ, સ, ત, ત, ગા.' },
  { id: 'sragdhara', name: 'સ્ત્રગ્ધરા', nameEn: 'Sragdhara', akshar: 21, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['મ','ર','ભ','ન','ય','ય','ય'], yati: [7, 14],
    description: 'દરેક ચરણમાં ૨૧ અક્ષર. ગણ: મ, ર, ભ, ન, ય, ય, ય.' },
  { id: 'vasantatilaka', name: 'વસંતતિલકા', nameEn: 'Vasantatilaka', akshar: 14, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['ત','ભ','જ','જ','ગા','ગા'], yati: [8],
    description: 'દરેક ચરણમાં ૧૪ અક્ષર. ગણ: ત, ભ, જ, જ, ગા, ગા.' },
  { id: 'malini', name: 'માલિની', nameEn: 'Malini', akshar: 15, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['ન','ન','મ','ય','ય'], yati: [8],
    description: 'દરેક ચરણમાં ૧૫ અક્ષર. ગણ: ન, ન, મ, ય, ય.' },
  { id: 'anushtup', name: 'અનુષ્ટુપ', nameEn: 'Anushtup', akshar: 8, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: [], yati: [4], isVariablePattern: true, totalCharan: 4,
    description: 'ચરણ દીઠ ૮ અક્ષર, ૪ ચરણ (કુલ ૩૨ અક્ષર). ૫મો લઘુ, ૬ઠો ગુરુ.' },
  { id: 'manhar', name: 'મનહર', nameEn: 'Manhar', akshar: 31, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: [], yati: [], isVariablePattern: true, charanAkshar: [8, 8, 8, 7],
    description: 'કુલ ૩૧ અક્ષર. ચાર ચરણ: ૮+૮+૮+૭.' },
  { id: 'indravajra', name: 'ઇન્દ્રવજ્રા', nameEn: 'Indravajra', akshar: 11, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['ત','ત','જ','ગા','ગા'], yati: [],
    description: 'દરેક ચરણમાં ૧૧ અક્ષર. ગણ: ત, ત, જ, ગા, ગા.' },
  { id: 'upendravajra', name: 'ઉપેન્દ્રવજ્રા', nameEn: 'Upendravajra', akshar: 11, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['જ','ત','જ','ગા','ગા'], yati: [],
    description: 'દરેક ચરણમાં ૧૧ અક્ષર. ગણ: જ, ત, જ, ગા, ગા.' },
  { id: 'upajati', name: 'ઉપજાતિ', nameEn: 'Upajati', akshar: 11, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: [], yati: [], isVariablePattern: true, isMixed: true,
    mixedFrom: ['indravajra', 'upendravajra'],
    description: 'દરેક ચરણમાં ૧૧ અક્ષર. ઇન્દ્રવજ્રા અને ઉપેન્દ્રવજ્રાનું મિશ્રણ.' },
  { id: 'shalini', name: 'શાલિની', nameEn: 'Shalini', akshar: 11, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['મ','ત','ગા','ગા'], yati: [4],
    description: 'દરેક ચરણમાં ૧૧ અક્ષર. ગણ: મ, ત, ગા, ગા.' },
  { id: 'bhujangi', name: 'ભુજંગી', nameEn: 'Bhujangi', akshar: 12, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['ય','ય','ય','ય'], yati: [],
    description: 'દરેક ચરણમાં ૧૨ અક્ષર. ગણ: ય, ય, ય, ય.' },
  { id: 'totak', name: 'તોટક', nameEn: 'Totak', akshar: 12, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['સ','સ','સ','સ'], yati: [],
    description: 'દરેક ચરણમાં ૧૨ અક્ષર. ગણ: સ, સ, સ, સ.' },
  { id: 'drutvilambit', name: 'દ્રુતવિલંબિત', nameEn: 'Drutvilambit', akshar: 12, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['ન','ભ','ભ','ર'], yati: [],
    description: 'દરેક ચરણમાં ૧૨ અક્ષર. ગણ: ન, ભ, ભ, ર.' },
  { id: 'vanshastha', name: 'વંશસ્થ', nameEn: 'Vanshastha', akshar: 12, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['જ','ત','જ','ર'], yati: [],
    description: 'દરેક ચરણમાં ૧૨ અક્ષર. ગણ: જ, ત, જ, ર.' },
  { id: 'indravansha', name: 'ઇન્દ્રવંશા', nameEn: 'Indravansha', akshar: 12, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['ત','ત','જ','ર'], yati: [],
    description: 'દરેક ચરણમાં ૧૨ અક્ષર. ગણ: ત, ત, જ, ર.' },
  { id: 'sragvini', name: 'સ્રગ્વિણી', nameEn: 'Sragvini', akshar: 12, type: 'aksharmel', typeGuj: 'અક્ષરમેળ',
    ganaPattern: ['ર','ર','ર','ર'], yati: [],
    description: 'દરેક ચરણમાં ૧૨ અક્ષર. ગણ: ર, ર, ર, ર.' },
];

export const MATRAMEL_CHHANDS = [
  { id: 'dohro', name: 'દોહરો', nameEn: 'Dohro', type: 'matramel', typeGuj: 'માત્રામેળ',
    matraPerLine: [13, 11, 13, 11], totalMatra: 48,
    description: 'વિષમ ચરણમાં ૧૩, સમ ચરણમાં ૧૧ માત્રા. સમ ચરણનો અંત ગુરુ-લઘુ.' },
  { id: 'sorath', name: 'સોરઠ', nameEn: 'Sorath', type: 'matramel', typeGuj: 'માત્રામેળ',
    matraPerLine: [11, 13, 11, 13], totalMatra: 48,
    description: 'દોહરાનું ઉલટું. વિષમ ચરણમાં ૧૧, સમ ચરણમાં ૧૩ માત્રા.' },
  { id: 'chopai', name: 'ચોપાઈ', nameEn: 'Chopai', type: 'matramel', typeGuj: 'માત્રામેળ',
    matraPerLine: [15, 15, 15, 15], totalMatra: 60,
    description: 'દરેક ચરણમાં ૧૫ માત્રા. અંતે ગુરુ-ગુરુ અથવા ગુરુ-લઘુ-લઘુ.' },
  { id: 'harigit', name: 'હરિગીત', nameEn: 'Harigit', type: 'matramel', typeGuj: 'માત્રામેળ',
    matraPerLine: [28, 28], totalMatra: 56,
    description: 'દરેક ચરણમાં ૨૮ માત્રા. ૧૪ માત્રા પછી યતિ.' },
  { id: 'savaiya', name: 'સવૈયા', nameEn: 'Savaiya', type: 'matramel', typeGuj: 'માત્રામેળ',
    matraPerLine: [31, 31, 31, 31], totalMatra: 124, matraRange: [31, 32],
    description: 'દરેક ચરણમાં ૩૧ કે ૩૨ માત્રા. ૧૬ માત્રા પછી યતિ.' },
  { id: 'barvai', name: 'બરવૈ', nameEn: 'Barvai', type: 'matramel', typeGuj: 'માત્રામેળ',
    matraPerLine: [12, 7, 12, 7], totalMatra: 38,
    description: 'વિષમ ચરણમાં ૧૨, સમ ચરણમાં ૭ માત્રા.' },
];

// Compute lgPattern from ganas
AKSHARMEL_CHHANDS.forEach(c => {
  if (c.ganaPattern && c.ganaPattern.length > 0) {
    c.lgPattern = buildLGPatternFromGanas(c.ganaPattern);
  }
});

export const ALL_CHHANDS = [
  ...AKSHARMEL_CHHANDS,
  ...MATRAMEL_CHHANDS,
];
