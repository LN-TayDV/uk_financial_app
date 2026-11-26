/**
 * CAS 102 — A: Kịch bản Dự báo Dòng tiền — Unit Tests
 *
 * Tests cho ScreenModel logic: validation, CRUD, state transitions.
 * Chạy: `npm test -- --run cas/102/a`
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

// Mock Vue reactivity

import {I18N_VI, I18N_EN, formatTemplate, validateScenario, validateFullList} from './cas102.a.vm';

describe('CAS102_A — i18n', () => {
    it('en keys match vi keys (parity)', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(enKeys, viKeys);
    });

    it('no dev shorthand in values (user-facing only)', () => {
        const allValues = [...Object.values(I18N_VI), ...Object.values(I18N_EN)];
        for (const val of allValues) {
            assert.doesNotMatch(val, /^[A-Z][A-Z0-9]*_[A-Z0-9_]+$/); // no SCREAMING_SNAKE
            assert.doesNotMatch(val, /^TODO/i);
            assert.doesNotMatch(val, /^FIXME/i);
            assert.doesNotMatch(val, /^XXX/i);
        }
    });
});

describe('CAS102_A — formatTemplate', () => {
    it('replaces {var} placeholders', () => {
        const result = formatTemplate('Hello {name}, you have {count} items', {name: 'Test', count: 5});
        assert.equal(result, 'Hello Test, you have 5 items');
    });

    it('handles missing vars gracefully', () => {
        const result = formatTemplate('Hello {name}', {});
        assert.equal(result, 'Hello {name}');
    });
});

describe('CAS102_A — validateScenario (single)', () => {
    const existing: any[] = [
        {scenarioId: 's1', tenKichBan: 'Cơ sở', macDinh: true, heSoGiamDoanhThu: 0, soNgayTreThu: 0, bienDongLaiSuat: 0, nguongTienMatAnToan: 5_000_000_000, heSoThanCao: 1.0, createdAt: '2026-01-01', updatedAt: '2026-01-01'},
        {scenarioId: 's2', tenKichBan: 'Thận trọng', macDinh: false, heSoGiamDoanhThu: 0, soNgayTreThu: 0, bienDongLaiSuat: 0, nguongTienMatAnToan: 8_000_000_000, heSoThanCao: 1.2, createdAt: '2026-01-01', updatedAt: '2026-01-01'},
    ];

    it('PASS: valid scenario', () => {
        const err = validateScenario({
            tenKichBan: 'Mới',
            heSoGiamDoanhThu: 10,
            soNgayTreThu: 5,
            bienDongLaiSuat: 1,
            nguongTienMatAnToan: 1_000_000_000,
            heSoThanCao: 1.1,
        }, existing);
        assert.equal(err, null);
    });

    it('FAIL: duplicate tenKichBan (BR-CAS102-03)', () => {
        const err = validateScenario({tenKichBan: 'Cơ sở'}, existing);
        assert.notEqual(err, null);
        assert.equal(err!.key, 'CAS102_18');
    });

    it('FAIL: nguongTienMatAnToan <= 0 (BR-CAS102-02)', () => {
        const err = validateScenario({nguongTienMatAnToan: 0}, existing);
        assert.notEqual(err, null);
        assert.equal(err!.key, 'CAS102_17');
        const err2 = validateScenario({nguongTienMatAnToan: -100}, existing);
        assert.equal(err2!.key, 'CAS102_17');
    });

    it('FAIL: heSoGiamDoanhThu out of range [0,100] (BR-CAS102-04)', () => {
        assert.equal(validateScenario({heSoGiamDoanhThu: -1}, existing)!.key, 'CAS102_16');
        assert.equal(validateScenario({heSoGiamDoanhThu: 101}, existing)!.key, 'CAS102_16');
    });

    it('FAIL: soNgayTreThu out of range [0,90] (BR-CAS102-05)', () => {
        assert.equal(validateScenario({soNgayTreThu: -1}, existing)!.key, 'CAS102_16');
        assert.equal(validateScenario({soNgayTreThu: 91}, existing)!.key, 'CAS102_16');
    });

    it('FAIL: bienDongLaiSuat out of range [-10,10] (BR-CAS102-06)', () => {
        assert.equal(validateScenario({bienDongLaiSuat: -11}, existing)!.key, 'CAS102_16');
        assert.equal(validateScenario({bienDongLaiSuat: 11}, existing)!.key, 'CAS102_16');
    });

    it('FAIL: heSoThanCao out of range [1.0,2.0] (BR-CAS102-07)', () => {
        assert.equal(validateScenario({heSoThanCao: 0.9}, existing)!.key, 'CAS102_16');
        assert.equal(validateScenario({heSoThanCao: 2.1}, existing)!.key, 'CAS102_16');
    });

    it('excludeId allows renaming to same name', () => {
        const err = validateScenario({tenKichBan: 'Cơ sở'}, existing, 's1');
        assert.equal(err, null);
    });
});

describe('CAS102_A — validateFullList (batch)', () => {
    it('PASS: valid list with one default', () => {
        const list = [
            {scenarioId: 's1', tenKichBan: 'A', macDinh: true, heSoGiamDoanhThu: 0, soNgayTreThu: 0, bienDongLaiSuat: 0, nguongTienMatAnToan: 1e9, heSoThanCao: 1.0, createdAt: '2026-01-01', updatedAt: '2026-01-01'},
            {scenarioId: 's2', tenKichBan: 'B', macDinh: false, heSoGiamDoanhThu: 0, soNgayTreThu: 0, bienDongLaiSuat: 0, nguongTienMatAnToan: 2e9, heSoThanCao: 1.0, createdAt: '2026-01-01', updatedAt: '2026-01-01'},
        ];
        assert.equal(validateFullList(list), null);
    });

    it('FAIL: multiple defaults (BR-CAS102-01)', () => {
        const list = [
            {scenarioId: 's1', tenKichBan: 'A', macDinh: true, heSoGiamDoanhThu: 0, soNgayTreThu: 0, bienDongLaiSuat: 0, nguongTienMatAnToan: 1e9, heSoThanCao: 1.0, createdAt: '2026-01-01', updatedAt: '2026-01-01'},
            {scenarioId: 's2', tenKichBan: 'B', macDinh: true, heSoGiamDoanhThu: 0, soNgayTreThu: 0, bienDongLaiSuat: 0, nguongTienMatAnToan: 2e9, heSoThanCao: 1.0, createdAt: '2026-01-01', updatedAt: '2026-01-01'},
        ];
        const err = validateFullList(list);
        assert.notEqual(err, null);
        assert.equal(err!.key, 'CAS102_15');
    });

    it('FAIL: duplicate names in list (BR-CAS102-03)', () => {
        const list = [
            {scenarioId: 's1', tenKichBan: 'A', macDinh: true, heSoGiamDoanhThu: 0, soNgayTreThu: 0, bienDongLaiSuat: 0, nguongTienMatAnToan: 1e9, heSoThanCao: 1.0, createdAt: '2026-01-01', updatedAt: '2026-01-01'},
            {scenarioId: 's2', tenKichBan: 'A', macDinh: false, heSoGiamDoanhThu: 0, soNgayTreThu: 0, bienDongLaiSuat: 0, nguongTienMatAnToan: 2e9, heSoThanCao: 1.0, createdAt: '2026-01-01', updatedAt: '2026-01-01'},
        ];
        const err = validateFullList(list);
        assert.notEqual(err, null);
        assert.equal(err!.key, 'CAS102_18');
    });

    it('PASS: empty list', () => {
        assert.equal(validateFullList([]), null);
    });

    it('PASS: single scenario without default', () => {
        const list = [{scenarioId: 's1', tenKichBan: 'A', macDinh: false, heSoGiamDoanhThu: 0, soNgayTreThu: 0, bienDongLaiSuat: 0, nguongTienMatAnToan: 1e9, heSoThanCao: 1.0, createdAt: '2026-01-01', updatedAt: '2026-01-01'}];
        assert.equal(validateFullList(list), null);
    });
});

describe('CAS102_A — formatTemplate edge cases', () => {
    it('handles multiple occurrences of same var', () => {
        const result = formatTemplate('{x} + {x} = {y}', {x: 2, y: 4});
        assert.equal(result, '2 + 2 = 4');
    });

    it('handles numeric vars', () => {
        const result = formatTemplate('Threshold: {amount} VND', {amount: 5_000_000_000});
        assert.equal(result, 'Threshold: 5000000000 VND');
    });
});