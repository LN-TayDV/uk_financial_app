# SCREEN ID MAP — review record filenames (canonical)

> **Nguồn SoT:** `resolve_screen_layout()` trong `.claude/skills/s7-screen-design/scripts/validate_spec_structure.py` — cùng bộ luật với validator §13 i18n prefix.
>
> - **singleton group** → `MODULE+NNN` (APA/001/a → `APA001`)
> - **sibling group** → `MODULE+NNN+VARIANT` (PFL/002/e → `PFL002E`)

**Review record filename = `<Screen ID>.md`**, tức `review/screens/APA001.md`, `review/screens/PFL002E.md`.
Không dùng `{CTX}-{NNN}` — 22/87 màn thuộc nhóm có nhiều variant sẽ đụng nhau (PFL/002 a–f → 6 màn cùng key `PFL-002`).

**Finding ID:** `UX-{SCREEN_ID}-{seq}` — ví dụ `UX-ACC001-01`, `UX-PFL002E-01`.

| Screen ID | Screen path | Review record |
|---|---|---|
| `ACC001` | `ACC/001/a` | `review/screens/ACC001.md` |
| `ACC002A` | `ACC/002/a` | `review/screens/ACC002A.md` |
| `ACC002B` | `ACC/002/b` | `review/screens/ACC002B.md` |
| `ACC002C` | `ACC/002/c` | `review/screens/ACC002C.md` |
| `ACC003` | `ACC/003/a` | `review/screens/ACC003.md` |
| `ACC005` | `ACC/005/a` | `review/screens/ACC005.md` |
| `ACC101` | `ACC/101/a` | `review/screens/ACC101.md` |
| `ACC102` | `ACC/102/a` | `review/screens/ACC102.md` |
| `ANL001` | `ANL/001/a` | `review/screens/ANL001.md` |
| `ANL002` | `ANL/002/a` | `review/screens/ANL002.md` |
| `APA001` | `APA/001/a` | `review/screens/APA001.md` |
| `APA002` | `APA/002/a` | `review/screens/APA002.md` |
| `APA003` | `APA/003/a` | `review/screens/APA003.md` |
| `APA101` | `APA/101/a` | `review/screens/APA101.md` |
| `APA102` | `APA/102/a` | `review/screens/APA102.md` |
| `AUTH001` | `AUTH/001/a` | `review/screens/AUTH001.md` |
| `CAS001` | `CAS/001/a` | `review/screens/CAS001.md` |
| `CAS002` | `CAS/002/a` | `review/screens/CAS002.md` |
| `CAS003` | `CAS/003/a` | `review/screens/CAS003.md` |
| `CAS101` | `CAS/101/a` | `review/screens/CAS101.md` |
| `CAS102` | `CAS/102/a` | `review/screens/CAS102.md` |
| `CFN001` | `CFN/001/a` | `review/screens/CFN001.md` |
| `CFN002` | `CFN/002/a` | `review/screens/CFN002.md` |
| `CFN003` | `CFN/003/a` | `review/screens/CFN003.md` |
| `CFN004` | `CFN/004/a` | `review/screens/CFN004.md` |
| `CFN101` | `CFN/101/a` | `review/screens/CFN101.md` |
| `CFN102` | `CFN/102/a` | `review/screens/CFN102.md` |
| `DAT001` | `DAT/001/a` | `review/screens/DAT001.md` |
| `DAT002` | `DAT/002/a` | `review/screens/DAT002.md` |
| `DAT003` | `DAT/003/a` | `review/screens/DAT003.md` |
| `DAT004` | `DAT/004/a` | `review/screens/DAT004.md` |
| `DAT005` | `DAT/005/a` | `review/screens/DAT005.md` |
| `DAT006` | `DAT/006/a` | `review/screens/DAT006.md` |
| `DAT007` | `DAT/007/a` | `review/screens/DAT007.md` |
| `DAT101` | `DAT/101/a` | `review/screens/DAT101.md` |
| `DAT102` | `DAT/102/a` | `review/screens/DAT102.md` |
| `DAT103` | `DAT/103/a` | `review/screens/DAT103.md` |
| `DAT104` | `DAT/104/a` | `review/screens/DAT104.md` |
| `DAT200` | `DAT/200/a` | `review/screens/DAT200.md` |
| `DAT201` | `DAT/201/a` | `review/screens/DAT201.md` |
| `DAT202` | `DAT/202/a` | `review/screens/DAT202.md` |
| `FRM001` | `FRM/001/a` | `review/screens/FRM001.md` |
| `FRM002` | `FRM/002/a` | `review/screens/FRM002.md` |
| `FRM101` | `FRM/101/a` | `review/screens/FRM101.md` |
| `FRM102` | `FRM/102/a` | `review/screens/FRM102.md` |
| `GOV001` | `GOV/001/a` | `review/screens/GOV001.md` |
| `GOV002` | `GOV/002/a` | `review/screens/GOV002.md` |
| `HOM001` | `HOM/001/a` | `review/screens/HOM001.md` |
| `ORD001` | `ORD/001/a` | `review/screens/ORD001.md` |
| `ORD002A` | `ORD/002/a` | `review/screens/ORD002A.md` |
| `ORD002B` | `ORD/002/b` | `review/screens/ORD002B.md` |
| `PFL001` | `PFL/001/a` | `review/screens/PFL001.md` |
| `PFL002A` | `PFL/002/a` | `review/screens/PFL002A.md` |
| `PFL002B` | `PFL/002/b` | `review/screens/PFL002B.md` |
| `PFL002C` | `PFL/002/c` | `review/screens/PFL002C.md` |
| `PFL002D` | `PFL/002/d` | `review/screens/PFL002D.md` |
| `PFL002E` | `PFL/002/e` | `review/screens/PFL002E.md` |
| `PFL002F` | `PFL/002/f` | `review/screens/PFL002F.md` |
| `SEC001` | `SEC/001/a` | `review/screens/SEC001.md` |
| `SEC002A` | `SEC/002/a` | `review/screens/SEC002A.md` |
| `SEC002B` | `SEC/002/b` | `review/screens/SEC002B.md` |
| `SEC003` | `SEC/003/a` | `review/screens/SEC003.md` |
| `SET001A` | `SET/001/a` | `review/screens/SET001A.md` |
| `SET001B` | `SET/001/b` | `review/screens/SET001B.md` |
| `SET001C` | `SET/001/c` | `review/screens/SET001C.md` |
| `SET001D` | `SET/001/d` | `review/screens/SET001D.md` |
| `SET002` | `SET/002/a` | `review/screens/SET002.md` |
| `SET003` | `SET/003/a` | `review/screens/SET003.md` |
| `SET004` | `SET/004/a` | `review/screens/SET004.md` |
| `SYS101` | `SYS/101/a` | `review/screens/SYS101.md` |
| `SYS102` | `SYS/102/a` | `review/screens/SYS102.md` |
| `SYS103` | `SYS/103/a` | `review/screens/SYS103.md` |
| `SYS104` | `SYS/104/a` | `review/screens/SYS104.md` |
| `SYS105` | `SYS/105/a` | `review/screens/SYS105.md` |
| `SYS106` | `SYS/106/a` | `review/screens/SYS106.md` |
| `TAX001` | `TAX/001/a` | `review/screens/TAX001.md` |
| `TAX002` | `TAX/002/a` | `review/screens/TAX002.md` |
| `TSX001A` | `TSX/001/a` | `review/screens/TSX001A.md` |
| `TSX001B` | `TSX/001/b` | `review/screens/TSX001B.md` |
| `TSX001C` | `TSX/001/c` | `review/screens/TSX001C.md` |
| `TSX002A` | `TSX/002/a` | `review/screens/TSX002A.md` |
| `TSX002B` | `TSX/002/b` | `review/screens/TSX002B.md` |
| `TSX003` | `TSX/003/a` | `review/screens/TSX003.md` |
| `TSX101` | `TSX/101/a` | `review/screens/TSX101.md` |
| `TSX102` | `TSX/102/a` | `review/screens/TSX102.md` |
| `UID001` | `UID/001/a` | `review/screens/UID001.md` |
| `UID002` | `UID/002/a` | `review/screens/UID002.md` |

---

**Tổng: 87 Screen ID — 87 unique — 0 collision.**

<!-- GENERATED by .claude/skills/s7-screen-design/scripts/gen_screenmap.py — re-run after any screen tree change -->
