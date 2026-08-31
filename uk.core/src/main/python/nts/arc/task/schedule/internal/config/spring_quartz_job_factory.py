"""nts.arc.task.schedule.internal.config.SpringQuartzJobFactory.

Java resolves Job beans via Spring BeanLocator. Python: optional bean_factory
callable/map, else instantiate the job class.
"""
from __future__ import annotations

from typing import Any, Callable, Optional


class SpringQuartzJobFactory:
    def __init__(self, bean_factory: Any = None) -> None:
        self.bean_factory = bean_factory

    def newJob(self, bundle, scheduler=None) -> Any:
        job_detail = getattr(bundle, "jobDetail", None) or getattr(bundle, "getJobDetail", lambda: None)()
        job_class = None
        if job_detail is not None:
            job_class = getattr(job_detail, "jobClass", None) or getattr(
                job_detail, "getJobClass", lambda: None
            )()
        if job_class is None:
            job_class = getattr(bundle, "jobClass", None) or getattr(bundle, "getJobClass", lambda: None)()
        if job_class is None:
            raise RuntimeError("No job class on TriggerFiredBundle")

        bean = self._resolve(job_class)
        if bean is not None:
            return bean
        return job_class() if callable(job_class) else job_class

    def _resolve(self, job_class: Any) -> Optional[Any]:
        factory = self.bean_factory
        if factory is None:
            try:
                from nts.arc.spring.bean_locator import BeanLocator  # type: ignore

                return BeanLocator.get(job_class)
            except Exception:
                return None
        if callable(factory):
            try:
                return factory(job_class)
            except Exception:
                return None
        if isinstance(factory, dict):
            return factory.get(job_class)
        getter = getattr(factory, "get", None)
        if callable(getter):
            try:
                return getter(job_class)
            except Exception:
                return None
        return None
