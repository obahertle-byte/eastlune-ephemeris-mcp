const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

const VOID_GROUPS = {
  0: { voidBranches: ['戌', '亥'], ja: '戌亥天中殺', en: 'Xu-Hai Void (Inui Tenchusatsu)', ko: '술해 공망' },
  2: { voidBranches: ['子', '丑'], ja: '子丑天中殺', en: 'Zi-Chou Void (Neushi Tenchusatsu)', ko: '자축 공망' },
  4: { voidBranches: ['寅', '卯'], ja: '寅卯天中殺', en: 'Yin-Mao Void (Torau Tenchusatsu)', ko: '인묘 공망' },
  6: { voidBranches: ['辰', '巳'], ja: '辰巳天中殺', en: 'Chen-Si Void (Tatsumi Tenchusatsu)', ko: '진사 공망' },
  8: { voidBranches: ['午', '未'], ja: '午未天中殺', en: 'Wu-Wei Void (Umahitsuji Tenchusatsu)', ko: '오미 공망' },
  10: { voidBranches: ['申', '酉'], ja: '申酉天中殺', en: 'Shen-You Void (Sarutori Tenchusatsu)', ko: '신유 공망' },
};

export function dayOfYearUtc(date) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 1);
  const curr = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  return Math.floor((curr - start) / 86400000) + 1;
}

export function equationOfTimeMinutes(dayOfYear) {
  const b = (2 * Math.PI * (dayOfYear - 1)) / 365;
  const rad =
    0.000075 +
    0.001868 * Math.cos(b) -
    0.032077 * Math.sin(b) -
    0.014615 * Math.cos(2 * b) -
    0.040849 * Math.sin(2 * b);
  return Number((rad * 229.18).toFixed(2));
}

export function computeTrueSolarTime({ isoUtc, longitudeDeg, tzOffsetHours }) {
  const dt = new Date(isoUtc);
  if (Number.isNaN(dt.getTime())) throw new Error('Invalid isoUtc timestamp');
  const doy = dayOfYearUtc(dt);
  const standardMeridianDeg = tzOffsetHours * 15;
  const longitudeOffsetMinutes = Number(((longitudeDeg - standardMeridianDeg) * 4).toFixed(2));
  const eotMinutes = equationOfTimeMinutes(doy);
  const totalOffsetMinutes = Number((longitudeOffsetMinutes + eotMinutes).toFixed(2));
  const apparentMs = dt.getTime() + (tzOffsetHours * 60 + totalOffsetMinutes) * 60000;
  const apparent = new Date(apparentMs);
  return {
    dayOfYear: doy,
    standardMeridianDeg,
    longitudeOffsetMinutes,
    equationOfTimeMinutes: eotMinutes,
    totalOffsetMinutes,
    localApparentSolarTime: apparent.toISOString().replace('T', ' ').slice(0, 19),
  };
}

export function computeTenchusatsuVoid({ dayStemBranch }) {
  if (typeof dayStemBranch !== 'string' || dayStemBranch.length !== 2) {
    throw new Error('dayStemBranch must be a 2-character Sexagenary pillar like 甲子 or 辛巳');
  }
  const stemIdx = STEMS.indexOf(dayStemBranch[0]);
  const branchIdx = BRANCHES.indexOf(dayStemBranch[1]);
  if (stemIdx === -1 || branchIdx === -1 || (branchIdx - stemIdx + 12) % 2 !== 0) {
    throw new Error(`Invalid Sexagenary pillar: ${dayStemBranch}`);
  }
  const xunStartBranch = (branchIdx - stemIdx + 12) % 12;
  const group = VOID_GROUPS[xunStartBranch];
  return {
    dayPillar: dayStemBranch,
    xunHead: `甲${BRANCHES[xunStartBranch]}`,
    ...group,
  };
}

export function list2027SolarTerms() {
  return [
    { nameZh: '立春', nameEn: 'Lichun (Start of Spring / BaZi Year Boundary)', utc: '2027-02-04T02:46:00Z', solarLongitudeDeg: 315 },
    { nameZh: '驚蟄', nameEn: 'Jingzhe (Awakening of Insects)', utc: '2027-03-05T20:49:00Z', solarLongitudeDeg: 345 },
    { nameZh: '春分', nameEn: 'Chunfen (Vernal Equinox)', utc: '2027-03-20T21:24:00Z', solarLongitudeDeg: 0 },
    { nameZh: '清明', nameEn: 'Qingming (Clear and Bright)', utc: '2027-04-05T01:40:00Z', solarLongitudeDeg: 15 },
    { nameZh: '立夏', nameEn: 'Lixia (Start of Summer)', utc: '2027-05-05T19:00:00Z', solarLongitudeDeg: 45 },
    { nameZh: '夏至', nameEn: 'Xiazhi (Summer Solstice)', utc: '2027-06-21T14:10:00Z', solarLongitudeDeg: 90 },
    { nameZh: '立秋', nameEn: 'Liqiu (Start of Autumn)', utc: '2027-08-07T18:19:00Z', solarLongitudeDeg: 135 },
    { nameZh: '秋分', nameEn: 'Qiufen (Autumnal Equinox)', utc: '2027-09-23T07:01:00Z', solarLongitudeDeg: 180 },
    { nameZh: '立冬', nameEn: 'Lidong (Start of Winter)', utc: '2027-11-07T21:33:00Z', solarLongitudeDeg: 225 },
    { nameZh: '冬至', nameEn: 'Dongzhi (Winter Solstice)', utc: '2027-12-22T02:42:00Z', solarLongitudeDeg: 270 },
  ];
}
