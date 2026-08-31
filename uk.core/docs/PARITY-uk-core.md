# PARITY — former Java uk.core → Python `backend/src/`

Historical checklist. Live SoT = **`backend/src/`** (`uk.be/` removed; Java `uk.core` deleted Mandate B3).

Status legend: **done** (usable port/stub with logic) · **stub** (package scaffold / empty `__init__`) · **missing** (no Python package yet).

Namespace rule: no `__init__.py` on folders named exactly `nts`, `uk`, `ctx`, `ffr`, `func`.

| Package | Status |
|---|---|
| `application` | done |
| `application.config` | done |
| `application.config.web` | done |
| `application.web` | stub |
| `application.web.advice` | done |
| `application.web.api` | done |
| `application.web.navigation` | done |
| `application.web.navigation.dto` | done |
| `application.web.navigation.programs` | done |
| `nts.arc` | stub |
| `nts.arc.application` | done |
| `nts.arc.bean` | done |
| `nts.arc.collection` | done |
| `nts.arc.config` | done |
| `nts.arc.constants` | missing |
| `nts.arc.context` | done |
| `nts.arc.diagnose` | done |
| `nts.arc.diagnose.observability` | done |
| `nts.arc.diagnose.performance` | done |
| `nts.arc.diagnose.performance.responsetime` | done |
| `nts.arc.diagnose.performance.responsetime.aggregate` | done |
| `nts.arc.diagnose.performance.responsetime.aggregate.logfile` | done |
| `nts.arc.diagnose.rewrite` | done |
| `nts.arc.diagnose.stopwatch` | done |
| `nts.arc.diagnose.stopwatch.concurrent` | done |
| `nts.arc.diagnose.stopwatch.embed` | done |
| `nts.arc.enums` | done |
| `nts.arc.error` | done |
| `nts.arc.file` | done |
| `nts.arc.file.archive` | done |
| `nts.arc.file.archive.zip` | done |
| `nts.arc.file.mime` | done |
| `nts.arc.i18n` | done |
| `nts.arc.i18n.format` | done |
| `nts.arc.i18n.resource` | done |
| `nts.arc.i18n.resource.container` | done |
| `nts.arc.i18n.resource.data` | done |
| `nts.arc.i18n.resource.web` | done |
| `nts.arc.i18n.resource.web.webapi` | done |
| `nts.arc.layer` | stub |
| `nts.arc.layer.app` | stub |
| `nts.arc.layer.app.command` | done |
| `nts.arc.layer.app.file` | done |
| `nts.arc.layer.app.file.storage` | done |
| `nts.arc.layer.dom` | done |
| `nts.arc.layer.dom.domainevent` | done |
| `nts.arc.layer.dom.domainevent.internal` | done |
| `nts.arc.layer.infra` | stub |
| `nts.arc.layer.infra.data` | done |
| `nts.arc.layer.infra.data.command` | done |
| `nts.arc.layer.infra.data.entity` | done |
| `nts.arc.layer.infra.data.entity.type` | done |
| `nts.arc.layer.infra.data.helper` | done |
| `nts.arc.layer.infra.data.jdbc` | done |
| `nts.arc.layer.infra.data.query` | done |
| `nts.arc.layer.infra.file` | stub |
| `nts.arc.layer.infra.file.storage` | done |
| `nts.arc.layer.infra.file.temp` | done |
| `nts.arc.layer.ws` | done |
| `nts.arc.layer.ws.exception` | done |
| `nts.arc.layer.ws.json` | done |
| `nts.arc.layer.ws.json.serializer` | done |
| `nts.arc.layer.ws.preprocess` | done |
| `nts.arc.layer.ws.preprocess.filters` | done |
| `nts.arc.misc` | done |
| `nts.arc.primitive` | done |
| `nts.arc.primitive.constraint` | done |
| `nts.arc.primitive.validator` | done |
| `nts.arc.reflection` | stub |
| `nts.arc.scoped` | done |
| `nts.arc.scoped.request` | done |
| `nts.arc.scoped.request.cdi` | done |
| `nts.arc.scoped.session` | done |
| `nts.arc.scoped.session.cdi` | done |
| `nts.arc.security` | done |
| `nts.arc.security.csrf` | done |
| `nts.arc.security.csrf.internal` | done |
| `nts.arc.serialize` | done |
| `nts.arc.serialize.json` | done |
| `nts.arc.spring` | done |
| `nts.arc.spring.boot` | stub |
| `nts.arc.spring.boot.properties` | stub |
| `nts.arc.system` | done |
| `nts.arc.task` | done |
| `nts.arc.task.concurrent` | done |
| `nts.arc.task.data` | done |
| `nts.arc.task.entity` | done |
| `nts.arc.task.internal` | done |
| `nts.arc.task.parallel` | done |
| `nts.arc.task.parallel.internal` | done |
| `nts.arc.task.schedule` | done |
| `nts.arc.task.schedule.cron` | done |
| `nts.arc.task.schedule.internal` | done |
| `nts.arc.task.schedule.internal.config` | done |
| `nts.arc.task.schedule.job` | done |
| `nts.arc.task.schedule.job.jobdata` | done |
| `nts.arc.task.schedule.produce` | done |
| `nts.arc.task.tran` | done |
| `nts.arc.task.webapi` | done |
| `nts.arc.text` | done |
| `nts.arc.time` | done |
| `nts.arc.time.calendar` | done |
| `nts.arc.time.calendar.period` | done |
| `nts.arc.time.calendar.seek` | done |
| `nts.arc.time.clock` | done |
| `nts.arc.time.japanese` | done |
| `nts.arc.time.minutesbased` | done |
| `nts.arc.time.secondsbased` | done |
| `nts.arc.util` | done |
| `nts.arc.util.range` | done |
| `nts.arc.util.value` | done |
| `nts.arc.validate` | done |
| `nts.arc.web` | done |
| `nts.arc.web.app` | done |
| `nts.arc.web.communicate` | done |
| `nts.arc.web.communicate.async` | done |
| `nts.arc.web.communicate.typedapi` | done |
| `nts.arc.web.dev` | done |
| `nts.arc.web.session` | done |

## Priority batch (this pass)

| Package | Status | Notes |
|---|---|---|
| `nts.arc.context` | done | AppContext, UserContext, resolver/filter |
| `nts.arc.scoped` (+ request/session/cdi) | done | ScopedContext, ArcScopedValues, filters |
| `nts.arc.web.app` | done | WebAppId, routing filter, path strip |
| `nts.arc.security.csrf` (+ internal) | done | CsrfToken, NoCheck (never required) |
| `nts.arc.web.session` | done | HttpSubSession* in-memory |
| `nts.arc.layer.ws.exception` | done | ServerError family, VN-friendly messages |
| `nts.arc.time` | done | GeneralDate, GeneralDateTime, YearMonth + wires |
| `nts.arc.time.calendar` | done | DayOfWeek, DateInMonth, Year |
| `nts.arc.time.calendar.period` | done | GeneralPeriod, DatePeriod |
| `nts.arc.primitive` | done | PrimitiveValue* base types |
| `nts.arc.primitive.constraint` | done | IntegerRange, StringMaxLength stubs |
| `nts.arc.layer.dom` / domainevent | done | DomainObject + publish/subscribe |
| `nts.arc.layer.ws.json.serializer` | done | GeneralDate/Time ISO serialize |
| `nts.arc.task.tran` | done | AtomTask |
| `application.web.api` | done | ServerTime / LanguageChange / FileStorage |
| `application.web.navigation.dto` | done | Navigation*Dto + TreeBuilder |
| `application.web.advice` | done | WebExceptionHandler + ProblemDetails |

## PRIMARY batch 2

| Package | Status | Notes |
|---|---|---|
| `nts.arc.validate` | done | ConstraintWebService.getlist + PV registry/mapper |
| `nts.arc.spring` | done | BeanLocator dict get/put |
| `nts.arc.spring.boot` | stub | Config class shells + ArcWebFilterOrder 0–7 |
| `nts.arc.spring.boot.properties` | stub | ArcProperties dataclass shell |
| `nts.arc.task` | done | AsyncTask/Service/Status/Error(+Type) aligned to registry |
| `nts.arc.task.data` | done | AsyncTaskData, TaskDataSetter/Observer/Event |
| `nts.arc.task.internal` | done | DefaultAsyncTask* over in-memory registry |
| `nts.arc.layer.infra.data` | done | JpaRepository in-memory find/persist/remove |
| `nts.arc.layer.infra.data.command` | done | CommandProxy in-memory |
| `nts.arc.layer.infra.data.query` | done | QueryProxy.find |
| `nts.arc.layer.infra.data.entity` | done | JpaEntity / Tenant / ContractTenant |
| `nts.arc.i18n` | done | I18NText + parameters + I18NResources fallback |
| `nts.arc.i18n.resource.web.webapi` | done | LanguageWebService + I18NResourcesWebService stub |
| `nts.arc.bean` | done | SingletonBeansSoftCache |
| `nts.arc.serialize` (+ json) | done | ObjectSerializer / JsonMapping JSON wrappers |
| `nts.arc.web` AppContextFilter | done | Re-exports context.AppContextFilter |

## PRIMARY batch 3

| Package | Status | Notes |
|---|---|---|
| `nts.arc.error` | done | ErrorMessageId, OptimisticLockException, ThrowableAnalyzer |
| `nts.arc.diagnose` (+ stopwatch/observability/rewrite/perf) | done | Stopwatch real timing; others thin usable |
| `nts.arc.i18n.format` | done | DateTimeTranscoder JP/US + FormatProvider/Def |
| `nts.arc.i18n.resource` (+ container/data/web) | done | PlatformI18nResources + Cis* shells + I18nScreenScriptBuilder |
| `nts.arc.security` | done | CSRF surface already present; package export filled |
| `application.config` / `.web` | done | PrimitiveValueClasspathScanner, WebStaticResourceConfiguration |
| `application.web.api` leftovers | done | HcShareFileWebService, ImageEditorWebService |
| `application.web.navigation.WebAppId` | done | Legacy navigation enum |
| `nts.arc.layer.app.command.JavaTypeResult` | done | record shell |
| `nts.arc.layer.app.file.storage` | done | FileStorage + StoredFileInfo |
| `nts.arc.layer.infra.data` leftovers | done | converters/helpers/jdbc/query wrappers |

## PRIMARY batch 4

| Package | Status | Notes |
|---|---|---|
| `nts.arc.file` (+ archive/zip/mime) | done | FileUtil/MimeTypeUtil real; ZipFileArchiver pack/extract |
| `nts.arc.util` (+ range/value) | done | Nullable/Range real; `Range` in `range_type.py` (clash with util.range pkg) |
| `nts.arc.web.communicate` (+ typedapi/async/dev) | done | HttpMethod/StatusCode real; clients/typedapi shells |
| `nts.arc.time` leftovers | done | clock, seek, japanese, minutes/seconds parsers, holders |
| `nts.arc.task.schedule` (+ quartz/cron/job) | done | DefaultJobScheduler in-memory shell + cron builder |
| `nts.arc.task.concurrent/entity/parallel` | done | shells |
| `nts.arc.layer.ws.preprocess` (+ filters/json) | done | RequestPreProcessor chain + Jackson/Enum serializers |
| `nts.arc.primitive` leftovers + validator | done | time/half/zero-padded PVs + constraint/validator set |

## PRIMARY batch 5

| Package | Status | Notes |
|---|---|---|
| `nts.arc.collection` | done | CollectionUtil partition/split; ListHashMap; KeyObjectHashMap; IteratorUtil |
| `nts.arc.text` | done | StringUtil/StringLength/IdentifierUtil/RegexUtil/KatakanaConverter |
| `nts.arc.enums` | done | EnumConstant + simplified EnumAdaptor |
| `nts.arc.system` | done | ArcRuntimeSettings env shell + ResponseTimeLog/ServerEnvironment |
| `nts.arc.reflection` | stub | attribute get/set shells (no Java MethodHandles) |
| `nts.arc.misc` | done | DeepClonable ABC |
| `nts.arc.application` / `nts.arc.config` | done | ApplicationInitializer + InitializeWhenDeploy |
| `nts.arc.layer.infra.file.temp` | done | ApplicationTemporaryFile(+Factory) |
| `nts.arc.layer.infra.file.storage` leftovers | done | DefaultFileStorage + repos/streams + FileGateWebService |
| `nts.arc.layer.ws.json.serializer` deserializers | done | GeneralDate(Time)Deserializer classes |
| `application.PlatformApplication` | done | class PlatformApplication.main() Django note |
