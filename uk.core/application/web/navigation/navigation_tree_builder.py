"""application.web.navigation.NavigationTreeBuilder — Java parity (mega menu DTO)."""
from __future__ import annotations

from typing import TYPE_CHECKING, Any

if TYPE_CHECKING:
    from application.web.navigation.dto import NavigationTreeDto

# programId → (pName, pPath) — from ProgramsManager.java
_PROGRAMS: dict[str, tuple[str, str]] = {
    "FUNC001A": ("Máy tính / Thư viện Công thức", "/view/fml/001/a"),
    "CF001A": ("Bảng điều khiển Dòng tiền", "/view/cf/001/a"),
    "CF002A": ("Dự báo Dòng tiền", "/view/cf/002/a"),
    "CF003A": ("Báo cáo Lưu chuyển Tiền tệ (B03)", "/view/cf/003/a"),
    "CF004A": ("Phòng ngừa Rủi ro Tỷ giá", "/view/cf/004/a"),
    "CF101A": ("Cấu hình Nguồn dữ liệu Dòng tiền", "/view/cf/101/a"),
    "CF102A": ("Kịch bản Dự báo Dòng tiền", "/view/cf/102/a"),
    "CF103A": ("TCTD được cấp phép giao dịch phái sinh ngoại hối", "/view/cf/103/a"),
    "SYS101A": ("Doanh nghiệp & chế độ BCTC", "/view/sys/101/a"),
    "SYS102A": ("Thuế suất mô hình", "/view/sys/102/a"),
    "SYS103A": ("Tài khoản ngân hàng", "/view/sys/103/a"),
    "SYS104A": ("Phân quyền màn hình", "/view/sys/104/a"),
    "SYS105A": ("Kỳ phân tích & báo cáo", "/view/sys/105/a"),
    "SYS106A": ("Ngôn ngữ & định dạng", "/view/sys/106/a"),
    "DATA001A": ("Trung tâm & Ma trận sẵn sàng dữ liệu", "/view/data/001/a"),
    "DATA002A": ("Bộ BCTC (B01 / B02 / B03)", "/view/data/002/a"),
    "DATA003A": ("Tiền mặt & Sao kê ngân hàng", "/view/data/003/a"),
    "DATA004A": ("Công nợ mở (Phải thu / Phải trả)", "/view/data/004/a"),
    "DATA005A": ("Giả định vận hành phục vụ dự báo", "/view/data/005/a"),
    "DATA006A": ("Nạp lịch sử đa kỳ (bulk)", "/view/data/006/a"),
    "DATA101A": ("Kết nối nguồn & lịch nạp", "/view/data/101/a"),
    "DATA102A": ("Mapping chỉ tiêu & quy tắc validate", "/view/data/102/a"),
    "DATA103A": ("Ngưỡng stale & cảnh báo thiếu field", "/view/data/103/a"),
    "GOV001A": ("Chốt số kỳ phân tích", "/view/gov/001/a"),
    "FORM101A": ("Quản lý Biến số Hệ thống", "/view/form/101/a"),
    # HOME001A — legacy programId (nav tree fe_shape test expects this)
    "HOME001A": ("Trung tâm điều hành & Radar rủi ro", "/view/hom/001/a"),
    # HOM001A — correct derived programId from screenId HOM001_A (sync/orphan test)
    "HOM001A": ("Trung tâm Ra quyết định Tài chính", "/view/hom/001/a"),
    "CFO001A": ("Phân tích Dupont (ROE)", "/view/cfo/001/a"),
    "CFO002A": ("Đánh giá Sức khỏe Tài chính (Z-Score)", "/view/cfo/002/a"),
    "CFO003A": ("Thẩm định Dự án Đầu tư", "/view/cfo/003/a"),
    "CFO004A": ("Buồng Chỉ huy Chiến lược", "/view/cfo/004/a"),
    "CFO005A": ("Huy động vốn & Hạn mức tín dụng Ngân hàng", "/view/cfo/005/a"),
    "CFO006A": ("Thẩm định M&A", "/view/cfo/006/a"),
    "CFO007A": ("So sánh ngành & Benchmark", "/view/cfo/007/a"),
    "CFO008A": ("Hoạch định tăng trưởng & Dự phóng", "/view/cfo/008/a"),
    "CFO009A": ("Cổ tức, Mua lại cổ phần & Phát hành", "/view/cfo/009/a"),
    "CFO010A": ("CAPEX & Tài sản cố định", "/view/cfo/010/a"),
    "CFO011A": ("Lịch sử Gọi vốn & Cơ cấu Sở hữu", "/view/cfo/011/a"),
    "CFO101A": ("Tham số WACC & CAPM", "/view/cfo/101/a"),
    "CFO102A": ("Cam kết Tín dụng (Covenant)", "/view/cfo/102/a"),
    "CFO103A": ("Sổ hạn mức TCTD", "/view/cfo/103/a"),
    "CFO104A": ("Tham số VB15 / M&A", "/view/cfo/104/a"),
    "APAR001A": ("Phải thu (AR)", "/view/apar/001/a"),
    "APAR002A": ("Phải trả (AP)", "/view/apar/002/a"),
    "APAR003A": ("Tồn kho & CCC", "/view/apar/003/a"),
    "APAR004A": ("Hoá đơn (Invoice Capture)", "/view/apar/004/a"),
    "APAR101A": ("Hạn mức tín dụng khách hàng", "/view/apar/101/a"),
    "FUNC002A": ("Mô hình Kinh tế lượng (Econometrics)", "/view/fml/002/a"),
    "CBM000A": ("Mục lục mô hình", "/view/cbm/000/a"),
    "CBM001A": ("P&L / CF / BS / Định giá (Pilot)", "/view/cbm/001/a"),
    "CBM002A": ("Nhu cầu & Doanh thu", "/view/cbm/002/a"),
    "CBM003A": ("Chi phí hoạt động", "/view/cbm/003/a"),
    "CBM004A": ("Vốn & Vốn lưu động", "/view/cbm/004/a"),
    "CBM005A": ("Định giá & Tỷ số", "/view/cbm/005/a"),
    "CBM006A": ("Nhân sự & Công tác", "/view/cbm/006/a"),
    "CBM101A": ("Giả định mô hình CBM", "/view/cbm/101/a"),
    "SBIZ001A": ("Sản phẩm & chi phí", "/view/sbiz/001/a"),
    "SBIZ002A": ("Hồ sơ doanh nghiệp", "/view/sbiz/002/a"),
    "SBIZ003A": ("Đơn vị & danh mục", "/view/sbiz/003/a"),
    "SBIZ004A": ("Danh mục nguyên liệu", "/view/sbiz/004/a"),
    "SBIZ005A": ("Nhà cung cấp & kênh bán", "/view/sbiz/005/a"),
    "SBIZ009A": ("Điểm hòa vốn", "/view/sbiz/009/a"),
    # Dev SoT — UI label tiếng Việt; không hiện mã DEMO001 trên UI
    "DEMO001A": ("Thư viện thành phần (Demo)", "/view/demo/001/a"),
    # Batch A screens
    "SET003A": ("Cài đặt Thông báo", "/view/set/003/a"),
    "SET004A": ("Cài đặt Bảo mật", "/view/set/004/a"),
    "UID002A": ("Period Selector (Component)", "/view/uid/002/a"),
}

# (group_value, group_title, [(sg_value, sg_title, [programIds...]), ...])
# Order = NAV-001 / N2: HOME → CF → APAR → CFO → DATA → GOV → SYS → FORM → FUNC → DEV
_GROUPS: list[tuple[int, str, list[tuple[int, str, list[str]]]]] = [
    (15, "Trang chủ", [(26, "Trung tâm điều hành", ["HOME001A", "HOM001A"])]),
    (
        9,
        "Dòng tiền",
        [
            (
                19,
                "Quản lý dòng tiền",
                ["CF001A", "CF002A", "CF003A", "CF004A", "CF101A", "CF102A", "CF103A"],
            )
        ],
    ),
    (
        16,
        "Công nợ",
        [(27, "Công nợ phải thu/phải trả", ["APAR001A", "APAR002A", "APAR003A", "APAR004A", "APAR101A"])],
    ),
    (
        14,
        "Phân tích CFO",
        [
            (
                24,
                "Phân tích CFO",
                [
                    "CFO001A",
                    "CFO002A",
                    "CFO003A",
                    "CFO004A",
                    "CFO005A",
                    "CFO006A",
                    "CFO007A",
                    "CFO008A",
                    "CFO009A",
                    "CFO010A",
                    "CFO011A",
                ],
            ),
            (25, "Tham số CFO", ["CFO101A", "CFO102A", "CFO103A", "CFO104A"]),
        ],
    ),
    (
        11,
        "Nguồn dữ liệu",
        [
            (
                21,
                "Nguồn dữ liệu",
                [
                    "DATA001A",
                    "DATA002A",
                    "DATA003A",
                    "DATA004A",
                    "DATA005A",
                    "DATA006A",
                    "DATA101A",
                    "DATA102A",
                    "DATA103A",
                ],
            )
        ],
    ),
    (12, "Chốt số & tuân thủ", [(22, "Chốt số kỳ phân tích", ["GOV001A"])]),
    (
        17,
        "Mô hình CBM",
        [
            (
                33,
                "Phân tích CBM",
                [
                    "CBM000A",
                    "CBM001A",
                    "CBM002A",
                    "CBM003A",
                    "CBM004A",
                    "CBM005A",
                    "CBM006A",
                ],
            ),
            (34, "Tham số CBM", ["CBM101A"]),
        ],
    ),
    (31, "Doanh nghiệp nhỏ", [(35, "Kinh tế vi mô", ["SBIZ002A", "SBIZ003A", "SBIZ004A", "SBIZ005A", "SBIZ001A", "SBIZ009A"])]),
    (
        10,
        "Hệ thống",
        [
            (
                20,
                "Cấu hình hệ thống",
                ["SYS101A", "SYS102A", "SYS103A", "SYS104A", "SYS105A", "SYS106A", "SET003A", "SET004A"],
            )
        ],
    ),
    (8, "Công thức", [(18, "Công thức", ["FORM101A"])]),
    (13, "Máy tính công thức", [(29, "Máy tính công thức", ["FUNC001A", "FUNC002A"])]),
    (18, "Dev", [(30, "Thư viện thành phần", ["DEMO001A"])]),
]


class NavigationTreeBuilder:
    """Java NavigationTreeBuilder.build() parity."""

    @staticmethod
    def buildDto() -> NavigationTreeDto:
        from application.web.navigation.dto import (
            NavigationGroupDto,
            NavigationLinkDto,
            NavigationMasterDto,
            NavigationSubGroupDto,
            NavigationTreeDto,
        )

        masters = [NavigationMasterDto(id="m-0", title="Financial (FN)")]
        groups: list[NavigationGroupDto] = []
        sub_groups: list[NavigationSubGroupDto] = []
        links: list[NavigationLinkDto] = []
        links_by_sub: dict[str, list[str]] = {}

        for g_val, g_title, subs in _GROUPS:
            group_id = f"g-{g_val}"
            groups.append(NavigationGroupDto(id=group_id, masterId="m-0", title=g_title))
            for sg_val, sg_title, prog_ids in subs:
                sg_id = f"sg-{sg_val}"
                sub_groups.append(NavigationSubGroupDto(id=sg_id, groupId=group_id, title=sg_title))
                link_ids: list[str] = []
                for pid in prog_ids:
                    name, path = _PROGRAMS.get(pid, (pid, f"/view/{pid.lower()}"))
                    links.append(NavigationLinkDto(id=pid, label=name, path=path))
                    link_ids.append(pid)
                links_by_sub[sg_id] = link_ids

        return NavigationTreeDto(
            masters=masters,
            groups=groups,
            subGroups=sub_groups,
            links=links,
            linksBySubGroup=links_by_sub,
        )

    @staticmethod
    def build() -> dict[str, Any]:
        return NavigationTreeBuilder.buildDto().toDict()
