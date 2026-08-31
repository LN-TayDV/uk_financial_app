"""nts.arc.task.parallel.internal.DefaultManagedParallelWithContext."""
from __future__ import annotations

import logging
import threading
from concurrent.futures import Executor, ThreadPoolExecutor
from typing import Callable, Collection, Optional, TypeVar

from nts.arc.context.app_context import AppContext, UserContext
from nts.arc.diagnose.thread_naming import ThreadNaming
from nts.arc.scoped.arc_scoped_values import ArcScopedValues
from nts.arc.scoped.request.request_context_provider import RequestContextProvider
from nts.arc.scoped.scoped_context import ScopedContext
from nts.arc.scoped.session.session_context_provider import SessionContextProvider
from nts.arc.system.arc_runtime_settings import ArcRuntimeSettings
from nts.arc.task.parallel.internal.parallel_with_managed_thread import ParallelWithManagedThread
from nts.arc.task.parallel.managed_parallel_with_context import ControlOption, ManagedParallelWithContext
from nts.arc.task.tran.dead_lock import DeadLock
from nts.arc.web.app.web_app_context import WebAppContext

log = logging.getLogger(__name__)

S = TypeVar("S")

_SHARED_EXECUTOR: Optional[ThreadPoolExecutor] = None


def _defaultExecutor() -> Executor:
    global _SHARED_EXECUTOR
    if _SHARED_EXECUTOR is None:
        size = ArcRuntimeSettings.getAsyncCorePoolSize()
        _SHARED_EXECUTOR = ThreadPoolExecutor(
            max_workers=max(1, size), thread_name_prefix="arcManagedExecutor"
        )
    return _SHARED_EXECUTOR


class DefaultManagedParallelWithContext(ManagedParallelWithContext):
    def __init__(self, executor: Executor | None = None) -> None:
        self.executor = executor or _defaultExecutor()

    def _forEachImpl(
        self,
        controlOption: ControlOption,
        sources: Collection[S],
        action: Callable[[S], None],
    ) -> None:
        if not sources:
            return

        request_parent_clone = RequestContextProvider.get().clone()
        session_parent_clone = SessionContextProvider.get().clone()
        user_context = AppContext.user()
        web_app_context = WebAppContext.current()
        caller_thread_name = threading.current_thread().name

        ParallelWithManagedThread.forEach(
            self.executor,
            sources,
            lambda source: self._runOne(
                controlOption,
                source,
                action,
                request_parent_clone,
                session_parent_clone,
                user_context,
                web_app_context,
                caller_thread_name,
            ),
        )

    def _runOne(
        self,
        controlOption: ControlOption,
        source: S,
        action: Callable[[S], None],
        request_parent_clone: ScopedContext,
        session_parent_clone: ScopedContext,
        user_context: UserContext,
        web_app_context,
        caller_thread_name: str,
    ) -> None:
        try:
            DeadLock.rerunOnDeadLock(
                controlOption,
                lambda: self._executeWithContext(
                    controlOption,
                    source,
                    action,
                    request_parent_clone,
                    session_parent_clone,
                    user_context,
                    web_app_context,
                    caller_thread_name,
                ),
            )
        except Exception as ex:
            log.error("EXCEPTION ON PARALLEL: %s", source, exc_info=ex)
            raise

    def _executeWithContext(
        self,
        controlOption: ControlOption,
        source: S,
        action: Callable[[S], None],
        request_parent_clone: ScopedContext,
        session_parent_clone: ScopedContext,
        user_context: UserContext,
        web_app_context,
        caller_thread_name: str,
    ) -> None:
        controlOption.delayRandom()
        naming = ThreadNaming.change(
            threading.current_thread().name + "@" + caller_thread_name
        )
        try:
            ArcScopedValues.runWith(
                request_parent_clone,
                session_parent_clone,
                user_context,
                web_app_context,
                lambda: action(source),
            )
        finally:
            naming.restore()
