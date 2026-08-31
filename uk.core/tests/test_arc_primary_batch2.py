from __future__ import annotations

from nts.arc.i18n import I18NText
from nts.arc.layer.infra.data import JpaRepository
from nts.arc.layer.infra.data.entity import JpaEntity
from nts.arc.serialize import ObjectSerializer
from nts.arc.spring import BeanLocator
from nts.arc.spring.boot import ArcWebFilterOrder
from nts.arc.validate import ConstraintWebService
from nts.arc.web.app_context_filter import AppContextFilter
from nts.arc.context.app_context_filter import AppContextFilter as ContextAppContextFilter


def test_bean_locator_put_get():
    BeanLocator.clear()

    class Demo:
        value = 1

    demo = Demo()
    BeanLocator.put(Demo, demo)
    assert BeanLocator.get(Demo) is demo
    assert BeanLocator.find(Demo) is demo
    BeanLocator.clear()


def test_arc_web_filter_order_0_to_6():
    assert ArcWebFilterOrder.WEB_APP_ROUTING == 0
    assert ArcWebFilterOrder.APP_CONTEXT == 1
    assert ArcWebFilterOrder.SCOPED_CONTEXT == 2
    assert ArcWebFilterOrder.OBSERVABILITY == 3
    assert ArcWebFilterOrder.REQUEST_PREPROCESSOR == 4
    assert ArcWebFilterOrder.CSRF == 5
    assert ArcWebFilterOrder.SUB_SESSION == 6


def test_i18n_text_fallback():
    I18NText.setResources(None)
    assert I18NText.getText("Msg_Hello") == "Msg_Hello"
    msg = I18NText.main("Msg_X").addRaw("a").build().buildMessage()
    assert "Msg_X" in msg


def test_jpa_repository_persist_find():
    class SampleEntity(JpaEntity):
        def __init__(self, key: str, name: str) -> None:
            self.key = key
            self.name = name

        def getKey(self) -> str:
            return self.key

    repo = JpaRepository()
    entity = SampleEntity("e1", "alpha")
    repo.persist(entity)
    found = repo.find(SampleEntity, "e1")
    assert found is not None
    assert found.name == "alpha"
    repo.remove(entity)
    assert repo.find(SampleEntity, "e1") is None


def test_constraint_web_service_getlist_empty():
    ws = ConstraintWebService()
    assert ws.getlist() == []
    assert ws.getlist([]) == []
    assert ws.getList(None) == []


def test_object_serializer_roundtrip():
    payload = {"a": 1, "b": ["x", "y"]}
    raw = ObjectSerializer.toBytes(payload)
    assert ObjectSerializer.restore(raw) == payload
    b64 = ObjectSerializer.toBase64(payload)
    assert ObjectSerializer.restore(b64) == payload


def test_app_context_filter_reexport():
    assert AppContextFilter is ContextAppContextFilter
