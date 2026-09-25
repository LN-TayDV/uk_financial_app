# PyCharm — Python / Django (financial-app)

> Monorepo **Python + Django** (`uk.core`) + **Vue/FE** (`uk.vue`).  
> **Không** dùng Gradle/JDK — repo đã cấm `*.gradle*` (xem root `README.md`).

## Triệu chứng thường gặp

| Triệu chứng | Nguyên nhân |
|-------------|-------------|
| `.py` trắng, không highlight | File type = **Plain Text** hoặc chưa chọn Python interpreter |
| Interpreter **"Nothing to show"** | Chưa có `.venv` hoặc chọn sai `python.exe` |
| Import `nts.arc`, `application`, `config` đỏ | Thiếu **Sources Root** (PYTHONPATH ≠ runtime) |
| Popup **Import Gradle project?** | IDE nhầm JVM — **Cancel** (Gradle đã gỡ khỏi repo) |

---

## Paths (Windows)

| Mục | Path |
|-----|------|
| **Mở project** | `C:\Users\tay.dv_3si\Documents\Financial-app\financial-app\financial-app` |
| **Backend root** | `...\financial-app\uk.core` |
| **Interpreter (bắt buộc)** | `...\financial-app\uk.core\.venv\Scripts\python.exe` |
| **manage.py** | `...\financial-app\uk.core\manage.py` |
| **Django settings (dev)** | `config.settings.dev` |
| **Django settings (test/pytest)** | `config.settings.test` |

Runtime PYTHONPATH được mirror bởi `uk.core/pathsetup.py` — PyCharm cần mark **Sources Root** tương đương.

---

## Phase 1 — Virtualenv

```powershell
cd C:\Users\tay.dv_3si\Documents\Financial-app\financial-app\financial-app\uk.core

# Tạo nếu chưa có
python -m venv .venv
# hoặc: py -3.12 -m venv .venv

.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Verify (script tự động: `uk.core\scripts\verify-pycharm-env.ps1`):

```powershell
.\.venv\Scripts\python.exe -c "import django; print(django.get_version())"
.\.venv\Scripts\python.exe manage.py check
```

**Lưu ý:** `pathsetup.py` inject `sys.path` lúc chạy Django — không cần `pip install -e .` nếu đã mark Sources Root đúng.

---

## Phase 2 — Mở project

1. **File → Close Project**
2. **Open** folder: `...\financial-app\financial-app` (có `uk.core`, `uk.vue`, `uk.fn`)
3. **Không** mở folder cha `Documents\Financial-app` quá rộng
4. Popup **Gradle** → **Cancel / Don't import**
5. **Settings → Build, Execution, Deployment → Gradle** → unlink / tắt auto-import nếu còn

### Python interpreter

1. **File → Settings → Project: financial-app → Python Interpreter**
2. **Add Interpreter → Add Local Interpreter → Existing environment**
3. Chọn: `uk.core\.venv\Scripts\python.exe`
4. **OK → Apply**

Kết quả: danh sách packages (django, ninja, …) — không còn **Nothing to show**.

> Nếu Settings vẫn **Nothing to show** / Project SDK còn **Java**: `.idea/misc.xml` phải là `project-jdk-type="Python SDK"`.  
> Chạy sync: `uk.core\scripts\sync-pycharm-idea.ps1` rồi **Invalidate Caches**.  
> SDK name SoT: `Python 3.13 (uk.core/.venv)` (khớp version venv).

---

## Phase 3 — Sources Root (theo `pathsetup.py`)

Right-click folder → **Mark Directory as → Sources Root** (icon xanh):

### Bắt buộc

| Folder (relative to repo root) | Packages                                                 |
|--------------------------------|----------------------------------------------------------|
| `uk.core/`                     | `config`, `accounts`, `manage.py`, `pathsetup`           |
| `uk.core/`                     | `nts.arc.*`, `application.*` (Wave 1b: vẫn Maven-shaped) |

### FN bounded contexts (Wave 2+3)

Import: `from ffr.dom…` / `from func.ws…`. Sources Root = **`uk.fn/fn.ctx`** (một root):

```
uk.fn/fn.ctx/ffr/{ac,app,dom,infra,pub,pubimp,ws}/
uk.fn/fn.ctx/func/{app,dom,infra,pub,pubimp,ws}/
uk.fn/shr/                          # vẫn nts.* (không đổi Wave 3)
```

**Cách nhanh:** mark `uk.fn/fn.ctx` Sources Root — không mark từng layer trừ khi IDE yêu cầu.

### Exclude (optional — giảm index)

Right-click → **Mark Directory as → Excluded**:

- `uk.vue/**/node_modules`
- `**/dist`, `**/dist-runtime`
- `uk.vue/src/main/webapp/.tools`

**Không** exclude `uk.core/.venv` khỏi interpreter — chỉ exclude khỏi indexing nếu PyCharm chậm (venv vẫn là runtime env).

---

## Phase 4 — Django (PyCharm Professional)

**Settings → Languages & Frameworks → Django**

| Field | Value |
|-------|--------|
| Enable Django Support | ✅ |
| Django project root | `uk.core` |
| Settings | `config.settings.dev` |
| Manage script | `uk.core/manage.py` |

Test: gutter trên `manage.py` → **Run 'check'** → `System check identified no issues`.

### Run configuration mẫu — runserver

**Run → Edit Configurations → + → Django Server** (hoặc Python):

- Script: `manage.py`
- Parameters: `runserver 127.0.0.1:8082`
- Working directory: `uk.core`
- Environment: `DJANGO_SETTINGS_MODULE=config.settings.dev` (thường Django plugin tự set)

---

## Phase 5 — File type (nếu vẫn Plain Text)

1. Góc dưới phải status bar: nếu **Plain Text** → click → **Python**
2. **Settings → Editor → File Types → Python** — có pattern `*.py`
3. **Settings → Editor → File Types → Text** — **xóa** `*.py` nếu có
4. **File → Invalidate Caches → Invalidate and Restart**

---

## Phase 6 — pytest

**Run → Edit Configurations → + → Python tests → pytest**

| Field | Value |
|-------|--------|
| Target | `uk.core/tests` |
| Working directory | `uk.core` |
| Environment | `DJANGO_SETTINGS_MODULE=config.settings.test` |
| Interpreter | `.venv` |

CLI tương đương:

```powershell
cd uk.core
.\.venv\Scripts\python.exe -m pytest
```

Cấu hình pytest trong `uk.core/pyproject.toml` (`[tool.pytest.ini_options]`).

---

## Phase 7 — FE stack (độc lập)

PyCharm chỉ cần cho BE. FE vẫn chạy terminal:

```powershell
cd uk.core
.\.venv\Scripts\python manage.py runserver 127.0.0.1:8082

cd uk.vue\src\main\webapp
npm run uk -- run --build
```

Browser: `http://127.0.0.1:8085/nts.uk.fn.web/view/home/001/a/`

---

## Validation checklist

- [ ] Status bar: **Python 3.x** (`uk.core\.venv`)
- [ ] Syntax highlight: `class`, `def`, `import` khác màu string
- [ ] Không còn **Plain Text** trên tab `.py`
- [ ] `from config.api import api` resolve (sau mark `uk.core`)
- [ ] `from application.web...` resolve (sau mark `uk.core`)
- [ ] `from nts.uk.ctx...` resolve (sau mark fn.ctx roots)
- [ ] **Run** `manage.py check` → OK
- [ ] **pytest** (optional) → pass hoặc known failures only
- [ ] Không link Gradle project

---

## Chỉ làm BE?

Có thể **Open** riêng folder `uk.core` thay vì cả monorepo — mark ít Sources Root hơn (`uk.core` + `src/main/python`), nhưng import cross-module `ffr.*` / `func.*` sẽ đỏ trừ khi add content root `uk.fn/fn.ctx` thủ công.

---

## Gradle đã gỡ

Repo không còn `gradlew`, `build.gradle.kts`, `gradle/`. Nếu PyCharm vẫn hỏi Gradle → Cancel + Invalidate Caches.

---

## Phase 8 — Exclude folders (Project tree gọn)

**Right-click → Mark Directory as → Excluded** (hoặc Settings → Project Structure):

| Folder | Why |
|--------|-----|
| `.claude/archive` | Legacy Java docs, HTML walkthroughs |
| `uk.vue/**/node_modules` | Vendor |
| `**/__pycache__`, `**/.pytest_cache` | Python cache |
| `uk.vue/**/dist`, `**/dist-runtime` | FE build output |

Giữ **un-excluded:** `uk.core`, `uk.fn`, `uk.vue/src`, `docs/`, `_tools/`.

Canonical interpreter: **`uk.core\.venv`** (not root `.venv` unless using `_tools` shim only).
