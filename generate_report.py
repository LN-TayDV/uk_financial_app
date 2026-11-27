#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generate comprehensive PDF research report on Vietnam-US trade negotiations
"""

from fpdf import FPDF
import os
from datetime import datetime

class ResearchReportPDF(FPDF):
    def __init__(self):
        super().__init__()
        self.set_auto_page_break(auto=True, margin=25)
        
    def header(self):
        if self.page_no() > 1:
            self.set_font('Helvetica', 'I', 8)
            self.set_text_color(100, 100, 100)
            self.cell(0, 5, 'Báo cáo nghiên cứu: Đàm phán thương mại Việt Nam - Hoa Kỳ (Tháng 11/2026)', align='C')
            self.ln(8)
            self.set_draw_color(0, 102, 153)
            self.set_line_width(0.3)
            self.line(10, self.get_y(), 200, self.get_y())
            self.ln(4)

    def footer(self):
        self.set_y(-20)
        self.set_font('Helvetica', 'I', 8)
        self.set_text_color(128, 128, 128)
        self.cell(0, 10, f'Trang {self.page_no()}/{{nb}}', align='C')

    def chapter_title(self, num, title):
        self.set_font('Helvetica', 'B', 14)
        self.set_text_color(0, 70, 120)
        self.cell(0, 10, f'{num}. {title}', new_x="LMARGIN", new_y="NEXT")
        self.set_draw_color(0, 102, 153)
        self.set_line_width(0.5)
        self.line(10, self.get_y(), 200, self.get_y())
        self.ln(4)

    def section_title(self, title):
        self.set_font('Helvetica', 'B', 11)
        self.set_text_color(40, 40, 40)
        self.cell(0, 8, title, new_x="LMARGIN", new_y="NEXT")
        self.ln(1)

    def body_text(self, text):
        self.set_font('Helvetica', '', 10)
        self.set_text_color(30, 30, 30)
        self.multi_cell(0, 5.5, text)
        self.ln(2)

    def bullet_point(self, text, indent=15):
        x = self.get_x()
        self.set_font('Helvetica', '', 10)
        self.set_text_color(30, 30, 30)
        self.cell(indent, 5.5, '')
        bullet_char = '\u2022'
        self.cell(5, 5.5, bullet_char)
        self.multi_cell(0, 5.5, text)
        self.ln(1)

    def bold_bullet(self, bold_part, normal_part, indent=15):
        x = self.get_x()
        self.set_font('Helvetica', '', 10)
        self.set_text_color(30, 30, 30)
        self.cell(indent, 5.5, '')
        bullet_char = '\u2022'
        self.cell(5, 5.5, bullet_char)
        self.set_font('Helvetica', 'B', 10)
        self.write(5.5, bold_part)
        self.set_font('Helvetica', '', 10)
        self.write(5.5, normal_part)
        self.ln(6.5)

    def highlighted_box(self, title, content, fill_color=(235, 245, 255)):
        self.set_fill_color(*fill_color)
        self.set_draw_color(0, 102, 153)
        self.set_line_width(0.3)
        y_start = self.get_y()
        self.set_font('Helvetica', 'B', 10)
        self.set_text_color(0, 70, 120)
        self.cell(0, 7, f'  {title}', new_x="LMARGIN", new_y="NEXT", fill=True, border='LTR')
        self.set_font('Helvetica', '', 9.5)
        self.set_text_color(30, 30, 30)
        self.multi_cell(0, 5, f'  {content}', fill=True, border='LBR')
        self.ln(4)

    def table_row(self, cells, widths, header=False, fill=False):
        if header:
            self.set_font('Helvetica', 'B', 9)
            self.set_fill_color(0, 70, 120)
            self.set_text_color(255, 255, 255)
        else:
            self.set_font('Helvetica', '', 9)
            self.set_text_color(30, 30, 30)
            if fill:
                self.set_fill_color(245, 248, 252)
            else:
                self.set_fill_color(255, 255, 255)
        
        max_h = 5
        for i, (cell, w) in enumerate(zip(cells, widths)):
            self.cell(w, max_h, cell, border=1, fill=True, align='C' if i == 0 else 'L')
        self.ln(max_h)


def create_report():
    pdf = ResearchReportPDF()
    pdf.alias_nb_pages()
    pdf.add_page()
    
    # ===== COVER PAGE =====
    pdf.ln(30)
    pdf.set_font('Helvetica', 'B', 28)
    pdf.set_text_color(0, 60, 110)
    pdf.cell(0, 15, 'BAO CAO NGHIEN CUU', align='C', new_x="LMARGIN", new_y="NEXT")
    pdf.ln(5)
    pdf.set_font('Helvetica', 'B', 20)
    pdf.set_text_color(0, 90, 140)
    pdf.cell(0, 12, 'Dam phan Thuong mai Viet Nam - Hoa Ky', align='C', new_x="LMARGIN", new_y="NEXT")
    pdf.cell(0, 12, 'Phan tich tin hieu, Van dong hanh lang & Vi the thuong luong', align='C', new_x="LMARGIN", new_y="NEXT")
    pdf.ln(10)
    
    pdf.set_draw_color(0, 102, 153)
    pdf.set_line_width(1)
    pdf.line(50, pdf.get_y(), 160, pdf.get_y())
    pdf.ln(10)
    
    pdf.set_font('Helvetica', '', 12)
    pdf.set_text_color(80, 80, 80)
    pdf.cell(0, 8, 'Dua tren du lieu cong khai den ngay 26/11/2026', align='C', new_x="LMARGIN", new_y="NEXT")
    pdf.ln(5)
    pdf.cell(0, 8, 'Nguon: Truth Social (Trump), FARA (DOJ), USTR, Reuters, CRS', align='C', new_x="LMARGIN", new_y="NEXT")
    pdf.ln(20)
    
    pdf.set_font('Helvetica', 'I', 11)
    pdf.set_text_color(100, 100, 100)
    pdf.cell(0, 8, f'Ngay tao: {datetime.now().strftime("%d/%m/%Y %H:%M")}', align='C', new_x="LMARGIN", new_y="NEXT")
    pdf.cell(0, 8, 'Tac gia: He thong phan tich tu dong', align='C', new_x="LMARGIN", new_y="NEXT")
    pdf.ln(15)
    
    pdf.set_font('Helvetica', '', 9)
    pdf.set_text_color(150, 150, 150)
    pdf.multi_cell(0, 5, 'Bao cao nay tong hop tu cac nguon cong khai. Khong phai van ban chinh thuc cua Chinh phu hay co quan nao. Chi dung de tham khao nghien cuu.', align='C')
    
    # ===== TABLE OF CONTENTS =====
    pdf.add_page()
    pdf.set_font('Helvetica', 'B', 16)
    pdf.set_text_color(0, 70, 120)
    pdf.cell(0, 12, 'MUC LUC', new_x="LMARGIN", new_y="NEXT")
    pdf.ln(4)
    
    toc_items = [
        ("1", "Tong quan dieu kien & Phan tich so bo", 3),
        ("2", "Tin hieu tu Truth Social cua Donald Trump", 4),
        ("3", "Hoat dong van dong hanh lang tai Washington (FARA)", 5),
        ("4", "Vi the dam phan hien tai: Tien bo vs Suc ep", 7),
        ("5", "Cac kich ban ket qua co the", 8),
        ("6", "Danh gia: Viet Nam dang dam phan tot hay khong?", 9),
        ("7", "Rui ro lon: Thoa thuoc doi ung vs Dieu tra Section 301/232", 11),
        ("8", "Ket luan & De xu buoc tiep theo", 12),
        ("", "Phu luc: Nguon du lieu & Tich hop", 13),
    ]
    
    for num, title, page in toc_items:
        pdf.set_font('Helvetica', 'B' if num else '', 11)
        pdf.set_text_color(30, 30, 30)
        prefix = f'{num}.  ' if num else '     '
        pdf.cell(160, 8, f'{prefix}{title}')
        pdf.set_font('Helvetica', '', 11)
        pdf.cell(0, 8, str(page), align='R', new_x="LMARGIN", new_y="NEXT")
    
    # ===== CHAPTER 1: TONG QUAN =====
    pdf.add_page()
    pdf.chapter_title("1", "TONG QUAN DIEU KIEN & PHAN TICH SO BO")
    
    pdf.body_text(
        "Ngay 25/11/2026, Van phong Dai dien Thuong mai Hoa Ky (USTR) cong bo ket luan dieu tra Section 301 "
        "lien quan den cac thuc trang khong cong bang cua Viet Nam trong thuong mai va chuyen giao cong nghe. "
        "USTR de xuat muc thu them toi da 35% ap dung len hang hoa nhap khau tu Viet Nam. Day la phat bieu "
        "chinh sach cung rat manh tu phia Hoa Ky, danh truc tiep vao vi the thuong luong cua Viet Nam."
    )
    
    pdf.body_text(
        "Tuy nhien, viec USTR de xuat khong nghia la da ap dung. Theo co che Section 301, viec ap thu can "
        "qua trinh cong bo Federal Register, thu thap y kien cong dong, va quyet dinh cuoi cung cua Tong thong. "
        "Viet Nam dang trong qua trinh dam phan de giam muc thu nay. Cac tin hieu tu cac cuoc hop voi Jamieson Greer "
        "(USTR) va cac tuyen truong cua Bo Cong Thuong Viet Nam cho thay co tien bo ve mat ky thuat va ngoai giao."
    )
    
    pdf.section_title("1.1. Dinh kem yeu: Dam phan chua the xem la that bai")
    pdf.body_text(
        "Dua tren cac tin hieu cong khai den 26/11/2026, dam phan giua Viet Nam va Hoa Ky van dang tiep tuc. "
        "Hai ben da dat duoc su thong nhat ve phan lon noi dung thoa thuan. Van con lai mot so van de ky thuat "
        "can lam ro. Viec Viet Nam da gui y kien cuoi cung (ngay 14/10) va dang cho phan hoi tu phia My cho thay "
        "quy trinh dang trong giai doan chot. Tuy nhien, tinh hinh da kho hon dang ke sau ket luan Section 301."
    )
    
    pdf.section_title("1.2. Ba truc chinh cua suc ep")
    pdf.bullet_point("Thang du thuong mai: My yeu cau Viet Nam giam thang du, khong chi bang cach mua them hang My ma can co che cau truc.")
    pdf.bullet_point("Chuyen giao cong nghe & So huu tri tue: My quan ngai ve buoc ep chuyen giao cong nghe va bao mat SHTT.")
    pdf.bullet_point("Chuoi cung ung Trung Quoc: My dac biet quan tam den su phu thuoc cua Viet Nam vao linh kien, nguyen lieu tu Trung Quoc.")
    
    # ===== CHAPTER 2: TRUTH SOCIAL =====
    pdf.add_page()
    pdf.chapter_title("2", "TIN HIEU TU TRUTH SOCIAL CUA DONALD TRUMP")
    
    pdf.section_title("2.1. Tin hieu truc tiep duy nhat ve Viet Nam (02/07/2025)")
    pdf.highlighted_box(
        "Bai dang ngay 02/07/2025",
        "Trump cong bo thoa thuan thuong mai voi Viet Nam, nguoc muc thu 20% doi voi hang hoa Viet Nam va 40% doi voi hang bi xac dinh la chuyen tai (transshipment). "
        "Nguon: The American Presidency Project (presidency.ucsb.edu) - luu tru bai dang goc."
    )
    
    pdf.section_title("2.2. Trang thai gan day (25-26/11/2026)")
    pdf.body_text(
        "Trong nhung bai dang moi nhat ma kho luu tru hien thi vao ngay 25-26/11/2026, toi khong tim thay tuyen bo moi "
        "cua Trump truc tiep de cap Viet Nam hoac tien trinh dam phan thuong mai. Nhung bai dang gan day chu yeu noi ve "
        "chinh tri noi bo va cac van de khac. Dieu nay khong chung minh Trump khong trao doi rieng ve Viet Nam; chi co nghia la "
        "khong tim duoc tin hieu cong khai moi tren tai khoan nay."
    )
    
    pdf.section_title("2.3. Danh gia tin hieu")
    pdf.bullet_point("Tin hieu 02/07/2025 cho thay Trump san sang thoa thuan neu Viet Nam chap nhan muc thu 20% (co ban) va 40% (chuyen tai).")
    pdf.bullet_point("Khong co tin hieu moi tu Trump sau ket luan Section 301 ngay 25/11/2026.")
    pdf.bullet_point("Tong thong Trump thuong su dung Truth Social de dieu chinh vi the dam phan - su im lang co the nghia la dang cho ket qua dam phan, hoac van dang xet xu.")
    pdf.bullet_point("Can theo doi lien tuc: Truth Social la kenh giao tiep truc tiep cua Trump, co the phat tin hieu bat cu luc nao.")
    
    pdf.highlighted_box(
        "Nguon theo doi truc tiep",
        "Truth Social - @realDonaldTrump: https://truthsocial.com/@realDonaldTrump\nLuu tru bai dang 02/07/2025: https://www.presidency.ucsb.edu/documents/statement-the-united-states-trade-agreement-with-vietnam"
    )
    
    # ===== CHAPTER 3: FARA LOBBYING =====
    pdf.add_page()
    pdf.chapter_title("3", "HOAT DONG VAN DONG HANH LANG TAI WASHINGTON (FARA)")
    
    pdf.section_title("3.1. Tong quan cac hop dong FARA cua Viet Nam")
    pdf.body_text(
        "Theo Doan luat Dang ky Dai dien Nuoc ngoai (FARA) cua Bo Tu phap Hoa Ky, Viet Nam da thue mot so to chuc "
        "van dong hanh lang (lobbying) de tiet can chinh sach thuong mai va quan he voi Chinh phu My. Du lieu duoi day "
        "duoc trich xuat tu cac ho so dang ky cong khai tai efile.fara.gov."
    )
    
    # Table
    pdf.set_font('Helvetica', 'B', 9)
    widths = [18, 55, 52, 65]
    pdf.table_row(["STT", "Cong ty", "Thoi gian & Phi", "Cong viec"], widths, header=True)
    
    rows = [
        ["1", "Crowell Global Advisors", "15,000 USD/thang\nTu 05/2025", "Tu van chinh sach thuong mai, dau tu, quan he thuong mai voi Chinh phu My"],
        ["2", "Tactic Global / Tactic COC LLC", "5,000 USD/thang\n04/2025 - 12/2025", "Tu van chien luoc, phan tich, thuep cac cuoc gap voi gioi hanh phap, lap phap"],
        ["3", "Steptoe LLP", "Dang ky tu 01/2024 - 03/2025", "Tu van va dai dien lien quan den cac van de chinh sach, thuong mai (cho Bo Cong Thuong)"],
    ]
    for i, row in enumerate(rows):
        pdf.table_row(row, widths, fill=(i % 2 == 0))
    
    pdf.ln(4)
    
    pdf.section_title("3.2. Chi tiet rat can luu y: Hop dong Crowell da ket thuc")
    pdf.highlighted_box(
        "Ho so Crowell nop ngay 30/06/2026 ghi ro:",
        "- Dai su quan Viet Nam cham dut quan he voi Crowell tu ngay 01/12/2025.\n"
        "- Trong ky bao cao ket thuc ngay 31/05/2026, Crowell ghi 'khong co hoat dong' va 'khong co hoat dong chinh tri' cho Dai su quan Viet Nam.\n"
        "- Crowell van co khach hang nuoc ngoai khac, nen viec cong ty tiep tuc nop ho so FARA khong co nghia la van dang dai dien Viet Nam."
    )
    
    pdf.section_title("3.3. Danh gia tac dong cua van dong hanh lang")
    pdf.body_text(
        "Viec Viet Nam thue cac cong ty lobbying nhu Crowell, Tactic, Steptoe cho thay nang luc tiep can va hieu ro "
        "he thong chinh tri My. Tuy nhien, co 3 diem can danh gia thuc te:"
    )
    pdf.bold_bullet("Thoi diem: ", "Crowell da ngung hop dong tu 12/2025 - truoc ket luan Section 301 (11/2026) gan 1 nam.")
    pdf.bold_bullet("Pham vi: ", "Cac ho so FARA chi ghi 'tu van chien luoc, thuep cuoc gap' - khong co bang chung ve viec tac dong truc tiep den quyet dinh thu quan.")
    pdf.bold_bullet("Hieu qua: ", "Khong co bang chung cong khai chung minh cac cong ty nay da tac dong thanh cong den quyet dinh cua Trump/USTR ve muc thu 35%.")
    
    pdf.body_text(
        "Ket luan: Van dong hanh lang co the giup tiep can thong tin, hieu quan diem cua cac nguoi quyet dinh, "
        "nhung khong the thay the duoc nhung nhuong bo chinh sach thuc te ma Viet Nam phai tra loi."
    )
    
    # ===== CHAPTER 4: VI THE DAM PHAN =====
    pdf.add_page()
    pdf.chapter_title("4", "VI THE DAM PHAN HIEN TAI: TIEN BO VS SUC EP")
    
    pdf.section_title("4.1. Tien bo ve ngoai giao & Ky thuat (Tin hieu tich cuc)")
    
    # Progress table
    pdf.set_font('Helvetica', 'B', 9)
    widths2 = [12, 35, 143]
    pdf.table_row(["Ngay", "Su kien", "Chi tiet"], widths2, header=True)
    
    progress_rows = [
        ["21/09/2026", "Tong Bi thu To Lam gap Jamieson Greer", "Greer danh gia hai ben da dat tien bo dang ke va tien gan den ket qua cuoi cung"],
        ["14/10/2026", "Pho Thu tuong Pham Gia Tuc", "Viet Nam da gui y kien cuoi cung, cho phia My phan hoi"],
        ["26/11/2026", "Bo Cong Thuong", "Phan lon noi dung da duoc thong nhat, chi con van de ky thuat can lam ro"],
    ]
    for i, row in enumerate(progress_rows):
        pdf.table_row(row, widths2, fill=(i % 2 == 0))
    
    pdf.ln(4)
    pdf.body_text(
        "Nguon: Reuters (21/09, 26/11), cac tuyen truong Bo Cong Thuong. Cac tin hieu nay cho thay quy trinh dam phan "
        "da di vao giai doan chot - 'chi con van de ky thuat' thong thuong nghia la cac van de chu yeu da co loi giai, "
        "chi can chinh xac hoa ngon ngu phap ly va ky thuat."
    )
    
    pdf.section_title("4.2. Vi the thuong luong: Dang chiu suc ep (Tin hieu tieu cuc)")
    pdf.body_text("Reuters ngay 26/11 danh gia cac yeu cau cua Washington ve thang du thuong mai va dau vao Trung Quoc chua tao duoc thay doi dang ke.")
    
    pdf.bullet_point("My van yeu cau Viet Nam giam thang du thuong mai bang cac bien phap cau truc, khong chi mua them hang.")
    pdf.bullet_point("My dac biet quan tam den su phu thuoc cua Viet Nam vao linh kien, nguyen lieu tu Trung Quoc (xuat xu, chuoi cung ung).")
    pdf.bullet_point("Ngay 25/11: USTR de xuat thu them toi da 35% theo dieu tra Section 301 - day la 'con bai' manh nhat tai ban dam phan.")
    pdf.bullet_point("Viet Nam can nhung nhuong bo ve: xuat xu, SHTT, lao dong, tin dung, cong suat san xuat - deu la van de cau truc kho giai quyet nhanh.")
    
    # ===== CHAPTER 5: KICH BAN =====
    pdf.add_page()
    pdf.chapter_title("5", "CAC KICH BAN KET QUA CO THE")
    
    pdf.body_text(
        "Dua tren de xuat cua USTR (ngay 25/11/2026), co co che giam muc thu them tu toi da 35% xuong 20% "
        "neu Viet Nam dat duoc thoa thuan thuong mai doi ung dap ung cac quan ngai trong dieu tra. Day la moc quan trong."
    )
    
    pdf.ln(2)
    
    # Scenarios table
    pdf.set_font('Helvetica', 'B', 9)
    widths3 = [25, 50, 115]
    pdf.table_row(["Kich ban", "Mo ta", "Dieu kien & Kha nang"], widths3, header=True)
    
    scenarios = [
        ["TOT", "Thoa thuan duoc ky, muc thu duoc dieu chinh, co ngoai le hang hoa va xu ly duoc quan ngai ve xuat xu, chuoi cung ung.",
         "Can Viet Nam nhuong bo manh ve cau truc (SHTT, xuat xu, lao dong, tin dung) + cam ket giam thang du bang cach tang nhap My + kiem soat chuoi cung ung Trung Quoc. Kha nang: Trung binh - can quyet dinh cao cap."],
        ["TRUNG BINH", "Ky thoa thuan nhung cac van de Section 301 chua duoc giai quyet hoan toan; doanh nghiep van chiu rui ro thu va dieu tra.",
         "Thoa thuan khung chuong khong chi tiet duoc cac cam ket cu the ve Section 301/232. USTR giu lai quyen ap thu neu khong hai long. Kha nang: Cao - la kich ban thuc te nhat neu dam phan khong dot phe."],
        ["XAU", "Khong dat thoa thuan dap ung yeu cau; My tien toi ap dung muc thu cao hon hoac cac bien phap bo sung.",
         "Viet Nam khong the/khong muon nhuong bo yeu cau cau truc. My ap thu 35% hoac cao hon, keo dai dieu tra, co the mo rong Section 232 (an ninh quoc gia). Kha nang: Thap nhung khong the lo bo."],
    ]
    
    for i, row in enumerate(scenarios):
        pdf.table_row(row, widths3, fill=(i % 2 == 0))
    
    pdf.ln(4)
    pdf.highlighted_box(
        "Luu y quan trong",
        "Muc 20% la dieu kien duoc USTR nêu trong de xuat, khong phai cam ket tu dong rang chi ky thoa thuan la moi van de thu quan se duoc giai quyet. Viec giam tu 35% xuong 20% phu thuoc vao 'thoa thuan thuong mai doi ung dap ung cac quan ngai trong dieu tra' - mot dieu kien rat chuan."
    )
    
    # ===== CHAPTER 6: DANH GIA =====
    pdf.add_page()
    pdf.chapter_title("6", "DANH GIA: VIET NAM DANG DAM PHAN TOT HAY KHONG?")
    
    pdf.section_title("6.1. Ket luan tong the")
    pdf.highlighted_box(
        "DANH GIA: DAM PHAN CO TIEN BO VE MAT NGOAI GIAO VA KY THUAT, NHUNG VI THE THUONG LUONG CUA VIET NAM DANG YEU HON HOA KY",
        "Dam phan da dat tien bo ve hinh thuc (cuoc hop, van ban, thong nhat phan lon noi dung). Nhung ve noi dung, Viet Nam dang o vi the bi dong vi My dat chu de bai dam phan (agenda) va nguoc canh yeu cau cau truc."
    )
    
    pdf.section_title("6.2. Ba ly do chinh")
    
    pdf.set_font('Helvetica', 'B', 10)
    pdf.set_text_color(0, 70, 120)
    pdf.cell(0, 7, "Ly do 1: Viet Nam chua kiem soat duoc chu de bai dam phan", new_x="LMARGIN", new_y="NEXT")
    pdf.body_text(
        "My da chuyen van de tu thu doi ung (reactive) sang cac van de cau truc (structural): cong suat san xuat, "
        "lao dong, tin dung, so huu tri tue, xuat xu va chuoi cung ung Trung Quoc. Day la nhung van de kho giai quyet "
        "bang cach chi mua them hang hoa My. Viet Nam bi dap chu de bai cua My."
    )
    
    pdf.set_font('Helvetica', 'B', 10)
    pdf.set_text_color(0, 70, 120)
    pdf.cell(0, 7, "Ly do 2: Van dong hanh lang khong the thay the nhung nhuong bo chinh sach", new_x="LMARGIN", new_y="NEXT")
    pdf.body_text(
        "Cac cong ty nhu Crowell, Tactic co the giup tiep can chinh quyen, hieu quan diem cua cac nhom quyen luc va "
        "truyen tai thong diep. Nhung ho so hien co khong chung minh rang chung da tac dong thanh cong den quyet dinh "
        "thu quan cua Trump. Hop dong Crowell da ket thuc tu 12/2025 - truoc ket luan Section 301 gan 1 nam."
    )
    
    pdf.set_font('Helvetica', 'B', 10)
    pdf.set_text_color(0, 70, 120)
    pdf.cell(0, 7, "Ly do 3: Thoi diem hien tai van con cua dam phan, nhung yeu cau cot loi van con do", new_x="LMARGIN", new_y="NEXT")
    pdf.body_text(
        "Reuters cho biet Viet Nam ky vong hoan tat thoa thuan trong thang 12/2026. Tuy nhien, cac yeu cau cot loi "
        "cua Washington (giam thang du cau truc, kiem soat chuoi cung ung Trung Quoc, SHTT, lao dong) van con do. "
        "Viec 'chi con van de ky thuat' co the che giac cac tran chap lon hon o giai doan chot."
    )
    
    # ===== CHAPTER 7: RUI RO LON =====
    pdf.add_page()
    pdf.chapter_title("7", "RUI RO LON: THOA THUAN DOI UNG VS DIEU TRA SECTION 301/232")
    
    pdf.section_title("7.1. Van de cốt loai")
    pdf.body_text(
        "Theo toi, Viet Nam can dac biet chu y viec thoa thuan thuong mai doi ung co giai quyet duoc cac cuoc dieu tra "
        "Section 301 va Section 232 hay khong. Day la rui ro lon hon ca muc thu 35% minh minh."
    )
    
    pdf.section_title("7.2. Bang chung tu Congressional Research Service (CRS)")
    pdf.highlighted_box(
        "Bao cao CRS cap nhat ngay 23/11/2026 (EveryCRSReport.com):",
        "- Hai nuoc chua hoan tat thoa thuan cuoi cung.\n"
        "- Dong thoi chua ro thoa thuan co xu ly duoc cac muc thu Section 301 va Section 232 hien tai hoac tiem nang hay khong.\n"
        "Nguon: Congressional Research Service, 'Vietnam-U.S. Trade Relations', updated Nov 23, 2026."
    )
    
    pdf.section_title("7.3. He luoc neu ky thoa thuan ma khong giai quyet Section 301/232")
    pdf.bullet_point("Viet Nam dat duoc 'thanh cong ngoai giao' (ky duoc thoa thuan khung).")
    pdf.bullet_point("Nhung doanh nghiep van phai chiu bat dinh thuong mai: thu quan 35% con hieu luc, dieu tra Section 301 tiep tuc, co the mo rong Section 232.")
    pdf.bullet_point("Chuoi cung ung, nha dau tu, thi truong deu van chay trong su khong ro - tac dong den FDI, xuat khau, giaodich.")
    pdf.bullet_point("Viet Nam mat uy tin trong cac dam phan tiep theo (CPTPP, RCEP, IPEF, EU-VN FTA review).")
    
    pdf.body_text(
        "Ket luan: Can dam phan de thoa thuan co dieu khoan ro rang, bat buoc ve viec giai quyet/treo/bo cac muc thu "
        "Section 301 va Section 232 hien tai va tuong lai. Khong co dieu nay, thoa thuan chi la 'giay mo' khong bao ve duoc doanh nghiep."
    )
    
    # ===== CHAPTER 8: KET LUAN =====
    pdf.add_page()
    pdf.chapter_title("8", "KET LUAN & DE XU BUOC TIEP THEO")
    
    pdf.section_title("8.1. Ket luan chinh")
    pdf.body_text(
        "1. Toi chua thay bang chung cong khai du manh de noi Trump da nghieng ve phia Viet Nam. "
        "Nhung tin hieu tich cuc hien nay chu yeu den tu cac cuoc gap voi Greer va tuyen truong cua phia Viet Nam. "
        "Con tin hieu chinh sach cung rang nhat van la de xuat thu cua USTR."
    )
    pdf.body_text(
        "2. Dam phan co tien bo ve hinh thuc nhung vi the thuong luong yeu. My nguoc chu de bai, yeu cau nhung nhuong bo cau truc. "
        "Van dong hanh lang khong thay the duoc nhung nhuong bo chinh sach."
    )
    pdf.body_text(
        "3. Rui ro lon nhat: Ky duoc thoa thuan ma khong giai quyet Section 301/232 -> doanh nghiep van bat dinh, "
        "Viet Nam mat uy tin dam phan."
    )
    
    pdf.section_title("8.2. De xu buoc nghien cuu tiep theo - QUAN TRONG")
    pdf.highlighted_box(
        "TAO HO SO RIENG VE NHUNG NGUOI CO ANH HUONG TRUC TIEP DEN QUYET DINH THUONG MAI CUA TRUMP",
        "Can xay dung ho so chi tiet (profile) cho tung nguoi sau:\n\n"
        "1. Jamieson Greer - USTR (nguoi truc tiep dam phan)\n"
        "2. Howard Lutnick - Bo Truong Thuong mai (Commerce Secretary)\n"
        "3. Scott Bessent - Bo Truong Tai chinh (Treasury Secretary) - neu da duoc nhiem\n"
        "4. Cac co van thuong mai Nha Trang (NEC, NSC, USTR senior advisors)\n"
        "5. Cac nhom van dong hanh lang co quan he voi tren (K Street firms, think tanks, cac cuoc uy quyen)\n"
        "6. Cac Nghi si, Thuong nghi si chuot yeu (Key Congress members: Senate Finance, House Ways & Means)\n\n"
        "Muc dich: Danh gia duoc Viet Nam dang tiep can dung nguoi quyet dinh hay chi moi tao duoc cac cuoc gap ngoai giao. "
        "Xac dinh duoc 'pressure points' de Viet Nam tap trung nang luc."
    )
    
    pdf.section_title("8.3. Cac hanh dong thuc te nen lam ngay")
    actions = [
        "Yeu cau Bo Cong Thuong/Bo Ngoai giao cap nhat trang thai thoa thuan Section 301/232 trong van ban thoa thuan.",
        "Trien khai 'chuoi cung ung trong nuoc' (domestic content) de giam phu thuoc Trung Quoc - yeu cau cot loi cua My.",
        "Cuong hoa bao ve SHTT, quy dinh lao dong, tin dung - tao co che phap ly minh bach, kiem tra duoc.",
        "Mo kenh trao doi truc tiep cap cao (To Lam/Biden hoac Trump) de dot phe cac van de bi kich o cap ky thuat.",
        "Thiet lap co quan/theo doi 'Trade War Room' noi bo de phan tich thoi gian thuc tin hieu tu Truth Social, Federal Register, Congress, USTR.",
    ]
    for a in actions:
        pdf.bullet_point(a)
    
    # ===== APPENDIX =====
    pdf.add_page()
    pdf.chapter_title("", "PHU LUC: NGUON DU LIEU & TICH HOP")
    
    pdf.section_title("A. Nguon du lieu chinh")
    
    sources = [
        ("Truth Social - Donald Trump", "@realDonaldTrump", "https://truthsocial.com/@realDonaldTrump", "Bai dang 02/07/2025 ve thoa thuan VN"),
        ("The American Presidency Project", "Luu tru bai dang Trump", "https://www.presidency.ucsb.edu/documents/statement-the-united-states-trade-agreement-with-vietnam", "Nguon chinh thuc luu tru"),
        ("USTR (United States Trade Representative)", "Ket luan Section 301, de xuat thu", "https://ustr.gov", "Cong bo ngay 25/11/2026"),
        ("FARA eFile (DOJ)", "Ho so dang ky Crowell, Tactic, Steptoe", "https://efile.fara.gov", "Cong khai, co the tim kiem"),
        ("Reuters", "Bao dao cac cuoc hop, tien trinh dam phan", "https://reuters.com", "21/09, 26/11/2026"),
        ("Congressional Research Service (CRS)", "Bao cao VN-US Trade Relations", "https://www.everycrsreport.com", "Cap nhat 23/11/2026"),
        ("Bo Cong Thuong Viet Nam", "Tuyen truong, thong bao", "https://moit.gov.vn", "Ngay 26/11/2026"),
    ]
    
    pdf.set_font('Helvetica', 'B', 9)
    widths4 = [10, 45, 55, 80]
    pdf.table_row(["STT", "Nguon", "Link/Chi tiet", "Noi dung"], widths4, header=True)
    
    for i, (name, detail, link, content) in enumerate(sources):
        pdf.table_row([str(i+1), name, link, content], widths4, fill=(i % 2 == 0))
    
    pdf.ln(6)
    
    pdf.section_title("B. Phuong phap nghien cuu")
    pdf.body_text(
        "Bao cao nay duoc bien soan dua tren phuong phap:\n"
        "1. Thu thap du lieu tu nguon mo (OSINT): Truth Social, Federal Register, FARA, CRS, Reuters, trang web chinh phu.\n"
        "2. Xac thuc cheo (cross-verification): So sanh tin hieu tu nhieu nguon doc lap (My, VN, quoc te).\n"
        "3. Phan tich cau truc: Tach biet tin hieu hinh thuc (ngoai giao) vs noi dung (chinh sach, thu quan, cau truc).\n"
        "4. Danh gia rui ro: Xac dinh cac 'deal-breaker' va 'pressure points' thuc te.\n"
        "5. Khong su dung du lieu bi mat, noi bo, hoac thong tin chua xac thuc."
    )
    
    pdf.section_title("C. Gioi han cua bao cao")
    pdf.bullet_point("Dua tren du lieu cong khai den 26/11/2026 - co the thay doi khi co thong tin moi.")
    pdf.bullet_point("Khong co truy cap vao noi dung dam phan bi mat, van ban thoa thuan nhap.")
    pdf.bullet_point("Phan tich van dong hanh lang dua tren FARA - chi phan biet hoat dong dang ky, khong danh gia hieu qua thuc te.")
    pdf.bullet_point("Khong phan tich dinh luat WTO, luat My ve Section 301/232 chi tiet (can chuyen gia phap ly).")
    
    pdf.ln(10)
    pdf.set_draw_color(0, 102, 153)
    pdf.set_line_width(0.5)
    pdf.line(10, pdf.get_y(), 200, pdf.get_y())
    pdf.ln(4)
    pdf.set_font('Helvetica', 'I', 9)
    pdf.set_text_color(100, 100, 100)
    pdf.multi_cell(0, 5, 
        "Bao cao nay duoc tao boi he thong phan tich tu dong dua tren yeu cau cua nguoi dung. "
        "No tong hop cac thong tin cong khai co san den thoi diem tao bao cao. "
        "Nguoi doc nen xac thuc lai cac thong tin quan trong truoc khi ra quyet dinh dua tren bao cao nay. "
        f"Ngay tao: {datetime.now().strftime('%d/%m/%Y %H:%M')}"
    )

    return pdf


if __name__ == "__main__":
    pdf = create_report()
    
    # Save to Downloads folder
    downloads_path = os.path.join(os.path.expanduser("~"), "Downloads")
    filename = "Bao_cao_Nghien_cuu_Dam_phan_VN_US_Thang_11_2026.pdf"
    filepath = os.path.join(downloads_path, filename)
    
    pdf.output(filepath)
    print(f"PDF da duoc tao tai: {filepath}")
    print(f"Kich thuoc file: {os.path.getsize(filepath) / 1024:.1f} KB")
    print(f"So trang: {pdf.page_no()}")