import assert from 'node:assert/strict';
import test from 'node:test';
import { computeTenchusatsuVoid, computeTrueSolarTime, list2027SolarTerms } from '../src/index.mjs';

test('Seoul KST longitude offset is ~ -32 minutes', () => {
  const res = computeTrueSolarTime({ isoUtc: '2027-02-04T03:00:00Z', longitudeDeg: 126.98, tzOffsetHours: 9 });
  assert.equal(res.longitudeOffsetMinutes, -32.08);
  assert.ok(res.equationOfTimeMinutes < -10 && res.equationOfTimeMinutes > -16);
});

test('Tokyo JST longitude offset is ~ +18.76 minutes', () => {
  const res = computeTrueSolarTime({ isoUtc: '2027-06-21T03:00:00Z', longitudeDeg: 139.69, tzOffsetHours: 9 });
  assert.equal(res.longitudeOffsetMinutes, 18.76);
});

test('Tenchusatsu void branch calculation matches classical 60-Gapja table', () => {
  assert.deepEqual(computeTenchusatsuVoid({ dayStemBranch: '甲子' }).voidBranches, ['戌', '亥']);
  assert.deepEqual(computeTenchusatsuVoid({ dayStemBranch: '甲戌' }).voidBranches, ['申', '酉']);
  assert.equal(computeTenchusatsuVoid({ dayStemBranch: '甲戌' }).ja, '申酉天中殺');
});

test('2027 Lichun boundary is returned cleanly', () => {
  const terms = list2027SolarTerms();
  assert.equal(terms[0].nameZh, '立春');
  assert.equal(terms[0].utc, '2027-02-04T02:46:00Z');
});
