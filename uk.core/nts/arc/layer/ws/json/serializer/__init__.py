"""nts.arc.layer.ws.json.serializer — GeneralDate / GeneralDateTime ISO wire helpers."""
from nts.arc.layer.ws.json.serializer.general_date_deserializer import GeneralDateDeserializer
from nts.arc.layer.ws.json.serializer.general_date_serializer import GeneralDateSerializer
from nts.arc.layer.ws.json.serializer.general_date_time_deserializer import (
    GeneralDateTimeDeserializer,
)
from nts.arc.layer.ws.json.serializer.general_date_time_serializer import GeneralDateTimeSerializer


def serializeGeneralDate(value):
    return GeneralDateSerializer.serialize(value)


def deserializeGeneralDate(text):
    return GeneralDateDeserializer.deserialize(text)


def serializeGeneralDateTime(value):
    return GeneralDateTimeSerializer.serialize(value)


def deserializeGeneralDateTime(text):
    return GeneralDateTimeDeserializer.deserialize(text)


__all__ = [
    "GeneralDateDeserializer",
    "GeneralDateSerializer",
    "GeneralDateTimeDeserializer",
    "GeneralDateTimeSerializer",
    "deserialize_general_date",
    "deserialize_general_date_time",
    "serialize_general_date",
    "serialize_general_date_time",
]
