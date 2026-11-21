from __future__ import annotations

import zipfile
from io import BytesIO
from pathlib import Path

from nts.arc.file.archive.archive_format import ArchiveFormat
from nts.arc.file.archive.extract_status import ExtractStatus
from nts.arc.file.archive.file_archiver import FileArchiver
from nts.arc.file.mime.file_util import FileUtil
from nts.arc.file.mime.mime_type_util import MimeTypeUtil
from nts.arc.task.schedule.cron.cron_schedule import CronSchedule
from nts.arc.task.schedule.internal.default_job_scheduler import DefaultJobScheduler
from nts.arc.task.schedule.job.job_key_spec import JobKeySpec
from nts.arc.task.schedule.job_schedule_options import JobScheduleOptions
from nts.arc.time.clock.clock_hour_minute import ClockHourMinute
from nts.arc.time.minutesbased.minutes_based_time_parser import MinutesBasedTimeParser
from nts.arc.util.nullable import Nullable
from nts.arc.util.range_type import Range
from nts.arc.web.communicate.http_method import HttpMethod
from nts.arc.web.communicate.http_status_code import HttpStatusCode


def test_file_util_is_zip_and_mime_detect(tmp_path: Path):
    zpath = tmp_path / "sample.zip"
    with zipfile.ZipFile(zpath, "w") as zf:
        zf.writestr("a.txt", "hello")
    assert FileUtil.isZip(zpath, "sample.zip") is True
    assert FileUtil.isZip(zpath, "sample.txt") is False
    assert MimeTypeUtil.detect("report.pdf") in ("application/pdf", "application/octet-stream")
    assert FileUtil.NoCheck.size(zpath) > 0


def test_file_archiver_zip_roundtrip(tmp_path: Path):
    src = tmp_path / "src"
    src.mkdir()
    (src / "note.txt").write_text("parity", encoding="utf-8")
    archive = tmp_path / "out.zip"
    dest = tmp_path / "dest"
    archiver = FileArchiver.create(ArchiveFormat.ZIP)
    archiver.pack(src, archive)
    status = archiver.extract(archive, dest)
    assert status is ExtractStatus.SUCCESS
    assert ExtractStatus.SUCCESS.code == 0
    found = list(dest.rglob("note.txt"))
    assert found and found[0].read_text(encoding="utf-8") == "parity"


def test_util_nullable_and_range():
    assert Nullable.of(None).isNull()
    assert Nullable.of(3).map(lambda x: x * 2).get() == 6
    r = Range.between(1, 5)
    assert r.contains(3)
    assert not r.contains(9)
    assert r.overlappedBy(Range.between(4, 8))


def test_web_communicate_http_status_and_method():
    assert HttpMethod.GET.value == "GET"
    assert HttpStatusCode.acceptAny() == "***"
    assert HttpStatusCode.matchesCodes("2**", "200")
    assert HttpStatusCode.matchesCodes("404,500", "500")
    assert not HttpStatusCode.matchesCodes("4**", "200")


def test_time_clock_and_minutes_parser():
    clock = ClockHourMinute.hm(1, 30)
    assert clock.v() == 90
    assert MinutesBasedTimeParser.parse("1:30") == 90
    assert MinutesBasedTimeParser.format(90) == "1:30"


def test_schedule_job_scheduler_shell():
    scheduler = DefaultJobScheduler()
    key = JobKeySpec.of("job-a", "batch4")
    opts = JobScheduleOptions.builder(key, object, CronSchedule.of("0 0 * * * ?")).build()
    scheduler.scheduleOptions(opts)
    assert key in scheduler._jobs
    scheduler.unschedule(key)
    assert key not in scheduler._jobs
