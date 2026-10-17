# T06: FIX FKB STUB (8→43, 3→25)

**Độ khó:** ⭐ Cực dễ
**Thời gian:** 1 phút
**Yêu cầu:** T01 + T02 PASS
**Mục tiêu:** Copy file FKB đầy đủ từ workflow source vào prototype.

---

## NHIỆM VỤ

Từ output T02, phát hiện:
- `src\assets\data\metric_registry.json` có **8 entries** (stub)
- `src\assets\data\phase6_4_formula_registry.json` có **3 entries** (stub)
- File nguồn workflow: `.claude\workflows\step6\metric_registry.json` có **43 entries**
- File nguồn workflow: `.claude\workflows\step6\phase6_4_formula_registry.json` có **25 entries**

### Bước 1: Backup file cũ (an toàn)

```bash
cd .claude\screens\prototype
cp src\assets\data\metric_registry.json src\assets\data\metric_registry.json.bak
cp src\assets\data\phase6_4_formula_registry.json src\assets\data\phase6_4_formula_registry.json.bak
```

### Bước 2: Copy file mới

```bash
cp ..\..\workflows\step6\metric_registry.json src\assets\data\metric_registry.json
cp ..\..\workflows\step6\phase6_4_formula_registry.json src\assets\data\phase6_4_formula_registry.json
```

### Bước 3: Verify

```bash
cd .claude\screens\prototype
node -e "console.log('metric:', require('./src/assets/data/metric_registry.json').length, 'formula:', require('./src/assets/data/phase6_4_formula_registry.json').length)"
```

Phải in: `metric: 43 formula: 25`

### Bước 4: Re-run type check

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit
```

Nếu có lỗi mới về verificationStatus, **DỪNG** và ghi lỗi vào log. KHÔNG tự sửa. Tôi sẽ tạo task T07 riêng.

### Bước 5: Ghi kết quả

Ghi vào `logs\T06.txt`:
```
Copied metric_registry.json: 8 → 43
Copied phase6_4_formula_registry.json: 3 → 25
vue-tsc: <0 errors> hoặc <N errors: paste list>
Backup: src/assets/data/*.bak
```

**KHÔNG sửa JSON. KHÔNG đổi schema. CHỈ copy file.**
