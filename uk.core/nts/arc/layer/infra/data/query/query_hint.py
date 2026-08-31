"""nts.arc.layer.infra.data.query.QueryHint — EclipseLink/Hibernate hint builder (Java port)."""
from __future__ import annotations

from typing import Any, Mapping, MutableMapping, Optional, Set


class QueryHint:
    DEFAULT_CACHE_QUERY_RESULT = True
    DEFAULT_AUTO_SET_HINT = False
    DEFAULT_FETCH_SIZE = 256
    DEFAULT_CACHE_STATEMENT = True
    DEFAULT_CACHE_STATEMENT_SIZE = 256
    DEFAULT_CACHE_QUERY_RESULT_SIZE = 256
    DEFAULT_CACHE_USAGE = "CheckCacheThenDatabase"
    DEFAULT_BATCH_SIZE = 256
    DEFAULT_BATCH_TYPE = "IN"
    DEFAULT_BATCH_WRITE_TYPE = "JDBC"
    DEFAULT_BATCH_WRITE_SIZE = 256
    DEFAULT_FLUSH_MODE = False

    def __init__(self) -> None:
        self._hints: Set["QueryHint.HintInfo"] = set()

    @staticmethod
    def setDefaultHint(manager: Any, orDefault: Mapping[str, Any]) -> Any:
        if QueryHint.DEFAULT_AUTO_SET_HINT:
            if hasattr(manager, "setProperty"):
                manager.setProperty(
                    "jakarta.persistence.jdbc.fetchSize",
                    str(QueryHint.DEFAULT_FETCH_SIZE),
                )
            elif isinstance(manager, MutableMapping):
                manager["jakarta.persistence.jdbc.fetchSize"] = str(
                    QueryHint.DEFAULT_FETCH_SIZE
                )
            return manager
        for key, value in orDefault.items():
            if hasattr(manager, "setProperty"):
                manager.setProperty(key, value)
            elif isinstance(manager, MutableMapping):
                manager[key] = value
        return manager

    @staticmethod
    def build() -> "QueryHint":
        return QueryHint()

    def withCacheStatements(self, cache: bool) -> "QueryHint":
        self._hints.add(QueryHint.HintInfo("cacheStatement", cache))
        return self

    def withCacheStatementDefault(self) -> "QueryHint":
        return self.withCacheStatements(QueryHint.DEFAULT_CACHE_STATEMENT)

    def withFetchSize(self, size: int) -> "QueryHint":
        self._hints.add(QueryHint.HintInfo("org.hibernate.fetchSize", size))
        return self

    def withFetchSizeDefault(self) -> "QueryHint":
        return self.withFetchSize(QueryHint.DEFAULT_FETCH_SIZE)

    def withCacheQueryResult(self, size: int) -> "QueryHint":
        self._hints.add(
            QueryHint.HintInfo("queryResultsCache", QueryHint.DEFAULT_CACHE_QUERY_RESULT)
        )
        self._hints.add(QueryHint.HintInfo("queryResultsCacheSize", size))
        return self

    def withCacheQueryResultDefault(self) -> "QueryHint":
        return self.withCacheQueryResult(QueryHint.DEFAULT_CACHE_QUERY_RESULT_SIZE)

    def withCacheUsage(self, usage: str) -> "QueryHint":
        self._hints.add(QueryHint.HintInfo("cacheUsage", usage))
        return self

    def withCacheUsageDefault(self) -> "QueryHint":
        return self.withCacheUsage(QueryHint.DEFAULT_CACHE_USAGE)

    def withBatchQuery(self, typeOrFields: Any, size: Optional[int] = None, *fields: str) -> "QueryHint":
        if size is None and not fields:
            # withBatchQuery(String... fields)
            return self.withBatchQuery(
                QueryHint.DEFAULT_BATCH_TYPE, QueryHint.DEFAULT_BATCH_SIZE, *list(typeOrFields)
            ) if isinstance(typeOrFields, (list, tuple)) else self.withBatchQuery(
                QueryHint.DEFAULT_BATCH_TYPE, QueryHint.DEFAULT_BATCH_SIZE, typeOrFields
            )
        batch_type = str(typeOrFields)
        batch_size = int(size or QueryHint.DEFAULT_BATCH_SIZE)
        for field in fields:
            self._hints.add(QueryHint.HintInfo("batch", field))
        self._hints.add(QueryHint.HintInfo("batchType", batch_type))
        self._hints.add(QueryHint.HintInfo("batchSize", batch_size))
        return self

    def withBatchWrite(self, type_: str) -> "QueryHint":
        self._hints.add(QueryHint.HintInfo("batchWriting", type_ != "None"))
        return self

    def withBatchWriteDefault(self) -> "QueryHint":
        return self.withBatchWrite(QueryHint.DEFAULT_BATCH_WRITE_TYPE)

    def withFlushMode(self, type_: bool) -> "QueryHint":
        self._hints.add(QueryHint.HintInfo("flush", type_))
        return self

    def withFlushModeDefault(self) -> "QueryHint":
        return self.withFlushMode(QueryHint.DEFAULT_FLUSH_MODE)

    def withFullDefaultOptimizeOptionForFind(self) -> "QueryHint":
        return (
            self.withFlushModeDefault()
            .withFetchSizeDefault()
            .withCacheUsageDefault()
            .withCacheStatementDefault()
            .withCacheQueryResultDefault()
        )

    def withFullDefaultOptimizeOptionForChange(self) -> "QueryHint":
        return self.withFullDefaultOptimizeOptionForFind().withBatchWriteDefault()

    def complete(self) -> "QueryHint":
        return self

    def hints(self) -> Set["QueryHint.HintInfo"]:
        return set(self._hints)

    class HintInfo:
        def __init__(self, hint: str, value: Any) -> None:
            self.hint = hint
            self.value = str(value)

        def __hash__(self) -> int:
            return hash((self.hint, self.value))

        def __eq__(self, obj: object) -> bool:
            if not isinstance(obj, QueryHint.HintInfo):
                return False
            return self.hint == obj.hint and self.value == obj.value

        def __repr__(self) -> str:
            return f"HintInfo({self.hint}={self.value})"
