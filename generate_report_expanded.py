#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generate comprehensive PDF research report on Vietnam-US trade negotiations
Expanded version with power mapping, multiple investigations, lobbying analysis
"""

from fpdf import FPDF
import os
from datetime import datetime

class ResearchReportPDF(FPDF):
    def __init__(self):
        super().__init__()
        self.set_auto_page_break(auto=True, margin=25)
        # Add Unicode font for Vietnamese support
        self.add_font('ArialUni', '', 'C:/Windows/Fonts/ARIALUNI.TTF', uni=True)
        self.add_font('ArialUni', 'B', 'C:/Windows/Fonts/ARIALUNI.TTF', uni=True)
        self.add_font('ArialUni', 'I', 'C:/Windows/Fonts/ARIALUNI.TTF', uni=True)
        self.add_font('ArialUni', 'BI', 'C:/Windows/Fonts/ARIALUNI.TTF', uni=True)
        
    def header(self):
        if self.page_no() > 1:
            self.set_font('ArialUni', 'I', 8)
            self.set_text_color(100, 100, 100)
            self.cell(0, 5, 'Bao cao nghien cuu mo rong: Dam phan Thuong mai Viet Nam - Hoa Ky (Thang 11/2026)', align='C')
            self.ln(8)
            self.set_draw_color(0, 102, 153)
            self.set_line_width(0.3)
            self.line(10, self.get_y(), 200, self.get_y())
            self.ln(4)

    def footer(self):
        self.set_y(-20)
        self.set_font('ArialUni', 'I', 8)
        self.set_text_color(128, 128, 128)
        self.cell(0, 10, f'Trang {self.page_no()}/{{nb}}', align='C')

    def chapter_title(self, num, title):
        self.set_font('ArialUni', 'B', 14)
        self.set_text_color(0, 70, 120)
        self.cell(0, 10, f'{num}. {title}', new_x="LMARGIN", new_y="NEXT")
        self.set_draw_color(0, 102, 153)
        self.set_line_width(0.5)
        self.line(10, self.get_y(), 200, self.get_y())
        self.ln(4)

    def section_title(self, title):
        self.set_font('ArialUni', 'B', 11)
        self.set_text_color(40, 40, 40)
        self.cell(0, 8, title, new_x="LMARGIN", new_y="NEXT")
        self.ln(1)

    def sub_section_title(self, title):
        self.set_font('ArialUni', 'BI', 10)
        self.set_text_color(60, 60, 60)
        self.cell(0, 7, title, new_x="LMARGIN", new_y="NEXT")
        self.ln(1)

    def body_text(self, text):
        self.set_font('ArialUni', '', 10)
        self.set_text_color(30, 30, 30)
        self.multi_cell(0, 5.5, text)
        self.ln(2)

    def bullet_point(self, text, indent=15):
        x = self.get_x()
        self.set_font('ArialUni', '', 10)
        self.set_text_color(30, 30, 30)
        self.cell(indent, 5.5, '')
        bullet_char = '-'
        self.cell(5, 5.5, bullet_char)
        self.multi_cell(0, 5.5, text)
        self.ln(1)

    def bold_bullet(self, bold_part, normal_part, indent=15):
        x = self.get_x()
        self.set_font('ArialUni', '', 10)
        self.set_text_color(30, 30, 30)
        self.cell(indent, 5.5, '')
        bullet_char = '-'
        self.cell(5, 5.5, bullet_char)
        self.set_font('ArialUni', 'B', 10)
        self.write(5.5, bold_part)
        self.set_font('ArialUni', '', 10)
        self.write(5.5, normal_part)
        self.ln(6.5)

    def highlighted_box(self, title, content, fill_color=(235, 245, 255)):
        self.set_fill_color(*fill_color)
        self.set_draw_color(0, 102, 153)
        self.set_line_width(0.3)
        y_start = self.get_y()
        self.set_font('ArialUni', 'B', 10)
        self.set_text_color(0, 70, 120)
        self.cell(0, 7, f'  {title}', new_x="LMARGIN", new_y="NEXT", fill=True, border='LTR')
        self.set_font('ArialUni', '', 9.5)
        self.set_text_color(30, 30, 30)
        self.multi_cell(0, 5, f'  {content}', fill=True, border='LBR')
        self.ln(4)

    def red_box(self, title, content):
        self.highlighted_box(title, content, fill_color=(255, 240, 240))

    def green_box(self, title, content):
        self.highlighted_box(title, content, fill_color=(235, 255, 235))

    def table_header(self, widths):
        self.set_font('ArialUni', 'B', 8)
        self.set_fill_color(0, 70, 120)
        self.set_text_color(255, 255, 255)

    def table_row(self, cells, widths, header=False, fill=False):
        if header:
            self.set_font('ArialUni', 'B', 8)
            self.set_fill_color(0, 70, 120)
            self.set_text_color(255, 255, 255)
        else:
            self.set_font('ArialUni', '', 8)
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
    pdf.ln(25)
    pdf.set_font('ArialUni', 'B', 26)
    pdf.set_text_color(0, 60, 110)
    pdf.cell(0, 15, 'BAO CAO NGHIEN CUU MO RONG', align='C', new_x="LMARGIN", new_y="NEXT")
    pdf.ln(3)
    pdf.set_font('ArialUni', 'B', 20)
    pdf.set_text_color(0, 90, 140)
    pdf.cell(0, 12, 'Dam phan Thuong mai Viet Nam - Hoa Ky', align='C', new_x="LMARGIN", new_y="NEXT")
    pdf.cell(0, 12, 'Anh huong quyet dinh, Nhieu mat tran Section 301, Van dong hanh lang', align='C', new_x="LMARGIN", new_y="NEXT")
    pdf.ln(8)
    
    pdf.set_draw_color(0, 102, 153)
    pdf.set_line_width(1)
    pdf.line(50, pdf.get_y(), 160, pdf.get_y())
    pdf.ln(8)
    
    pdf.set_font('ArialUni', '', 11)
    pdf.set_text_color(80, 80, 80)
    pdf.cell(0, 8, 'Dua tren du lieu cong khai den ngay 27/11/2026', align='C', new_x="LMARGIN", new_y="NEXT")
    pdf.ln(3)
    pdf.cell(0, 8, 'Nguon: USTR, Federal Register, FARA/DOJ, CRS, Reuters, VOV, Truth Social', align='C', new_x="LMARGIN", new_y="NEXT")
    pdf.ln(15)
    
    pdf.set_font('ArialUni', 'I', 10)
    pdf.set_text_color(100, 100, 100)
    pdf.cell(0, 8, f'Ngay tao: {datetime.now().strftime("%d/%m/%Y %H:%M")}', align='C', new_x="LMARGIN", new_y="NEXT")
    pdf.cell(0, 8, 'Phien ban mo rong: Phan tich nguoi quyet dinh, Luat FARA, Nhieu dieu tra', align='C', new_x="LMARGIN", new_y="NEXT")
    pdf.ln(15)
    
    pdf.set_font('ArialUni', '', 9)
    pdf.set_text_color(150, 150, 150)
    pdf.multi_cell(0, 5, 'Bao cao nay tong hop tu cac nguon cong khai. Khong phai van ban chinh thuc cua Chinh phu hay co quan nao. Chi dung de tham khao nghien cuu.', align='C')
    
    # ===== TABLE OF CONTENTS =====
    pdf.add_page()
    pdf.set_font('ArialUni', 'B', 16)
    pdf.set_text_color(0, 70, 120)
    pdf.cell(0, 12, 'MUC LUC', new_x="LMARGIN", new_y="NEXT")
    pdf.ln(4)
    
    toc_items = [
        ("1", "Phat hien quan trong: Viet Nam doi dien nhieu hon mot mat tran", 3),
        ("2", "Ai thuc su co anh huong den quyet dinh cua My? (Ban do nguoc luc)", 4),
        ("3", "Mang luoi van dong hanh lang: Phat hien tu FARA", 6),
        ("4", "Viet Nam dang phan ung nhu the nao? Hai kenh song song", 7),
        ("5", "Nganh nao chiu rui ro lon nhat? Phan tich theo ma HS & Xuat xu", 8),
        ("6", "Co hoi lon nhat cua Viet Nam nam o dau?", 10),
        ("7", "Danh gia tong hop: Con cua dam phan nhung o the phai chung minh", 11),
        ("8", "Cac ho so goc nen tiep tuc theo doi", 12),
        ("", "Phu luc: Nguon du lieu & Phuong phap", 13),
    ]
    
    for num, title, page in toc_items:
        pdf.set_font('ArialUni', 'B' if num else '', 11)
        pdf.set_text_color(30, 30, 30)
        prefix = f'{num}.  ' if num else '     '
        pdf.cell(160, 8, f'{prefix}{title}')
        pdf.set_font('ArialUni', '', 11)
        pdf.cell(0, 8, str(page), align='R', new_x="LMARGIN", new_y="NEXT")
    
    # ===== CHAPTER 1 =====
    pdf.add_page()
    pdf.chapter_title("1", "PHAT HIEN QUAN TRONG: VIET NAM DOI DIEN NHIEU HON MOT MAT TRAN")
    
    pdf.section_title("1.1. Section 301: Cong suat san xuat du thua (Cuoc dieu tra chinh)")
    pdf.body_text(
        "Theo thong bao chinh thuc ngay 25/11/2026 tu USTR:"
    )
    pdf.bullet_point("USTR da xac dinh 14 nen kinh te, trong do co Viet Nam, co hanh vi hoac chinh sach lien quan den cong suat san xuat du thua bi xem la co the xu ly theo Section 301.")
    pdf.bullet_point("Voi Viet Nam, USTR de xuat xem xet thu bo sung toi da 35%, tinh ngoai cac muc thu Section 301 hien hanh, nhung co ngoai le cho mot so mat hang.")
    pdf.bullet_point("USTR de ngu kha nang dieu chinh xuong 20% neu Viet Nam dat thoa thuan thuong mai doi ung dap ung cac quan ngai trong dieu tra.")
    pdf.bullet_point("Han nop y kien bang van ban va dang ky phat bieu tai phien dieu tran la 5/1/2027; phien dieu tran du kien bat dau 25/1/2027.")
    
    pdf.highlighted_box(
        "Y nghia chuyen giao",
        "Day tao ra mot cua so van dong chinh sach rat cu the: Viet Nam khong chi can thuong luong o cap chinh phu, ma cung phai chuan bi ho so phan bien va van dong cac doanh nghiep, hiep hoi My co loi ich lien quan tham gia cung cap chung cu."
    )
    
    pdf.section_title("1.2. Section 301: Su huu tri tue (Mat tran thu hai - it duoc chu y)")
    pdf.body_text(
        "Federal Register cho thay USTR da gia han ba thang cuoc dieu tra rieng ve bao ho va thuc thi quyen su huu tri tue tai Viet Nam. Cuoc dieu tra nay duoc khoi dong ngay 29/5/2026 va thoi han duoc gia han theo thong bao co hieu luc tu 3/11/2026."
    )
    
    pdf.red_box(
        "CANH BAO CHIEN LUOC",
        "Ngay ca khi Viet Nam dat thoa thuan ve cong suat san xuat du thua, van de su huu tri tue van co the tiep tuc tao ra rui ro thuong mai rieng. Vi vay, khong the chi nhin vao muc thu 20% hay 35% de ket luan toan bo tranh chap da duoc giai quyet. Viet Nam phai dam phan dong thoi hai mat tran."
    )
    
    pdf.section_title("1.3. Section 232: An ninh quoc gia (Mat tran thu ba - tiem an)")
    pdf.body_text(
        "Ngoai ra, cac bien phap Section 232 (thep, nhom, xu, dong co, banh xe, v.v.) van con hieu luc va co the ap dung doc lap. De xuat cua USTR nhac ro viec xem xet tuong tac giua thu moi voi cac bien phap Section 301 va Section 232 hien co. Dieu nay nghia la mot thoa thuan ART khong bao gom dieu khoan ve Section 232 se de lai 'lo hang' lon cho cac bi phap sau nay."
    )
    
    # ===== CHAPTER 2 =====
    pdf.add_page()
    pdf.chapter_title("2", "AI THUC SU CO ANH HUONG DEN QUYET DINH CUA MY? (BAN DO NGUOC LUC)")
    
    pdf.section_title("2.1. Phan loai ba tang quyen luc")
    pdf.body_text(
        "De danh gia duoc Viet Nam dang tiep can dung nguoi, can phan biet ro rang ba tang sau. Khong nen suy ra rang mot cuoc gap dong nghia da tac dong duoc chinh sach."
    )
    
    # Power mapping table
    pdf.set_font('ArialUni', 'B', 8)
    widths = [12, 38, 75, 25, 40]
    pdf.table_row(["STT", "Nhan vat / Co quan", "Vai tro trong ho so Viet Nam", "Muc do", "Ghi chu"], widths, header=True)
    
    power_rows = [
        ["1", "Donald Trump - Tong thong", "Quyet dinh cuoi cung ve dinh huong chinh tri, hanh phap", "RAT CAO", "Khong nen suy ra ong quyet dinh tung chi tiet thu quan"],
        ["2", "Jamieson Greer - USTR", "Dau moi chuyen mon, the che; dieu dan dieu tra 301 & dam phan", "RAT CAO", "USTR la co quan truc tiep - CRS xac nhan"],
        ["3", "Howard Lutnick - Bo Thuong mai", "Anh huong chuong trinh thu quan, chinh sach cong nghiep", "CAO", "Khong thay the tham quyen dieu tra cua USTR"],
        ["4", "Scott Bessent - Bo Tai chinh", "Lien quan chinh sach kinh te, tien te, dong von", "CAO", "Khong phai dau moi chinh cua Section 301"],
        ["5", "Quoc ho My (Senate Finance, House Ways & Means)", "Giam sat, suc ep chinh tri, phe chuan mot so linh vuc", "DANG KE", "Co the tao suc ep thong qua nghe van, luat"],
        ["6", "Uy ban Section 301 & Co quan lien nganh", "Tu van, phoi hop, danh gia bien phap thuong mai", "QUAN TRONG", "Quy trinh the che, khong phai nguoi quyet dinh chinh tri"],
    ]
    
    for i, row in enumerate(power_rows):
        pdf.table_row(row, widths, fill=(i % 2 == 0))
    
    pdf.ln(4)
    
    pdf.section_title("2.2. Vai tro cua tung nhan vat can hieu dung")
    
    pdf.sub_section_title("Donald Trump")
    pdf.body_text(
        "Co quyen luc chinh tri cao nhat, nhung khong nen suy ra rang moi muc thu deu do ong truc tiep quyet dinh tung chi tiet. Trump thuong su dung Truth Social de dieu chinh vi the dam phan. Su im lang sau 25/11 co the nghia la dang cho ket qua dam phan hoac van dang xet xu."
    )
    
    pdf.sub_section_title("Jamieson Greer (USTR) - NGUOI QUAN TRONG NHAT")
    pdf.body_text(
        "La dau moi chuyen mon va the che quan trong nhat. USTR duoc quyen phap luat dan dan dieu tra Section 301 va dam phan quoc te. Theo CRS, co quan nay co trach nhiem chinh trong xay dung, dieu phoi chinh sach thuong mai. Neu Viet Nam muon tac dong truc tiep den ket qua Section 301, tiep can USTR va nhom chuyen mon phu trac dieu tra quan trong hon viec chi tang so luong cuoc gap cap cao."
    )
    
    pdf.sub_section_title("Howard Lutnick (Bo Thuong mai)")
    pdf.body_text(
        "Dam dang theo doi vi Bo Thuong mai co vai tro lon trong chuong trinh thuong mai va cong nghiep cua chinh quyen. Tuy nhien, can phan biet anh huong chinh tri voi tham quyen phap ly cu the. Lutnick khong the ghi de ket luan cua USTR."
    )
    
    pdf.sub_section_title("Scott Bessent (Bo Tai chinh)")
    pdf.body_text(
        "Dam chu y khi van de chuyen sang can bang thanh toan, ty gia, dong von va on dinh tai chinh. Khong co co so de coi ong la nguoi truc tiep xu ly cuoc dieu tra Section 301."
    )
    
    pdf.highlighted_box(
        "KET LUAN THUC TE",
        "USTR (Greer) la dau moi quan trong nhat trong dam phan thuong mai. Viet Nam can danh gia lai viec da tiep can duoc dung nhom nguoi quyet dinh tai USTR chua, khong chi la so luong cuoc gap ngoai giao cap cao."
    )
    
    # ===== CHAPTER 3 =====
    pdf.add_page()
    pdf.chapter_title("3", "MANG LUOI VAN DONG HANH LANG: PHAT HIEN TU FARA")
    
    pdf.section_title("3.1. Can phan biet: Van dong cho Chinh phu Viet Nam vs Doanh nghiep Viet Nam")
    pdf.body_text(
        "Du lieu moi tu co so du lieu FARA cho thay can phan biet ro rang 'van dong cho Chinh phu Viet Nam' voi 'van dong cho doanh nghiep Viet Nam'. Tai thoi diem du lieu duoc ra soat, mot dang ky con hieu luc co lien quan den loi ich Viet Nam la AMWPR, Inc. dai dien cho VietJet thong qua Athenllas Company Limited. Cac dang ky truoc do cua Dai su quan Viet Nam voi Crowell, Tactic va Bo Cong Thuong voi Steptoe da ket thuc."
    )
    
    pdf.section_title("3.2. Chi tiet cac hop dong FARA da ket thuc")
    
    # FARA table
    widths_fara = [12, 38, 50, 90]
    pdf.table_row(["STT", "Cong ty", "Thoi gian & Phi", "Trang thai & Ghi chu"], widths_fara, header=True)
    
    fara_rows = [
        ["1", "Crowell Global Advisors", "15,000 USD/thang\nTu 05/2025", "KET THUC: Hop dong cham dut tu 01/12/2025. Ho so 30/06/2026 ghi 'khong hoat dong' cho Dai su quan VN"],
        ["2", "Tactic Global / Tactic COC LLC", "5,000 USD/thang\n04/2025 - 12/2025", "KET THUC: Hop dong het han 31/12/2025. Tu van chien luoc, thuep cuoc gap"],
        ["3", "Steptoe LLP", "Dang ky 01/2024 - 03/2025", "KET THUC: Dai dien Bo Cong Thuong. Tu van chinh sach, thuong mai"],
        ["4", "AMWPR, Inc.", "Hien hieu luc", "CON HOAT DONG: Dai dien VietJet (qua Athenllas). Khong phai dai dien Chinh phu VN"],
    ]
    
    for i, row in enumerate(fara_rows):
        pdf.table_row(row, widths_fara, fill=(i % 2 == 0))
    
    pdf.ln(4)
    
    pdf.section_title("3.3. Danh gia chien luoc")
    pdf.bullet_point("Khong nen nham viec mot doanh nghiep Viet Nam (VietJet) thue dai dien tai My voi viec Chinh phu Viet Nam co mot doi ngu van dong hanh lang dang hoat dong day du.")
    pdf.bullet_point("FARA chi ghi nhan cac quan he thuoc pham vi luat nay; no khong bao quat moi hoat dong ngoai giao, tiep xuc doanh nghiep, lu su noi dia hay van dong khong thuoc dien phai dang ky.")
    pdf.bullet_point("Hop dong Crowell (15.000 USD/thang) da ket thuc tu 12/2025 - truoc ket luan Section 301 (11/2026) gan 1 nam. Day la mot diem manh can luu y.")
    pdf.bullet_point("Viet Nam can xay dung lai mang luoi tiep can USTR/Nha Trang/Quoc ho neu muon tac dong hieu qua den quyet dinh Section 301.")
    
    # ===== CHAPTER 4 =====
    pdf.add_page()
    pdf.chapter_title("4", "VIET NAM DANG PHAN UNG NHU THE NAO? HAI KENH SONG SONG")
    
    pdf.section_title("4.1. Kenh 1: Phan bien cuoc dieu tra Section 301 (Quy trinh phap ly)")
    pdf.body_text("Thong tin ngay 26-27/11 cho thay Viet Nam dang trien khai:")
    pdf.bullet_point("Tiep tuc gui thong tin va y kien phan hoi cho USTR.")
    pdf.bullet_point("Tham gia phien dieu tran cong khai (du kien 25/1/2027).")
    pdf.bullet_point("Phoi hop voi hiep hoi nganh hang va doanh nghiep My de cung cap thong tin khach quan ve san xuat, xuat xu va chuoi cung ung.")
    
    pdf.section_title("4.2. Kenh 2: Dam phan thoa thuan thuong mai doi ung (ART) (Quy trinh ngoai giao)")
    pdf.body_text("Song song do, Viet Nam tiep tuc:")
    pdf.bullet_point("Thuong luong cac cam ket ve thuong mai va tiep can thi truong.")
    pdf.bullet_point("Viet Nam cho biet da dua ra nhung cam ket co pham vi rong, thậm chi vuot mot so cam ket trong cac FTA hien hanh.")
    pdf.bullet_point("Hai ben van phai ra soat va thong nhat cac dieu khoan.")
    
    pdf.highlighted_box(
        "DANH GIA",
        "Day la phan ung hop ly ve mat quy trinh. Nhung hieu qua thuc te phai duoc danh gia bang ket qua cuoi cung: USTR co thay doi ket luan, thu hep pham vi ap dung, mo rong danh sach mien tru hoac dieu chinh muc thu hay khong. Viec 'da dua ra cam ket vuot FTA' can duoc kiem chung bang van ban cu the."
    )
    
    # ===== CHAPTER 5 =====
    pdf.add_page()
    pdf.chapter_title("5", "NGANH NAO CHIU RUI RO LON NHAT? PHAN TICH THEO MA HS & XUAT XU")
    
    pdf.section_title("5.1. Tong quan rui ro theo nganh (Reuters 26/11)")
    pdf.body_text(
        "Su bat dinh thuong mai da khien mot so ke hoach dau tu bi tri hoan va hoat dong san xuat co xu huong chuyen sang Indonesia. Cac nganh duoc nhac den nhu de bi anh huong; dien tu doi dien rui ro lien quan den linh kien Trung Quoc va xuat xu hang hoa."
    )
    
    # Sector risk table
    widths_sec = [18, 40, 55, 77]
    pdf.table_row(["Nganh", "Rui ro chinh", "Dieu can kiem tra", "Ghi chu"], widths_sec, header=True)
    
    sector_rows = [
        ["Dien tu, ICT", "Phu thuoc linh kien, dau vao Trung Quoc", "Ty le gia tri gia tang noi dia, xuat xu linh kien", "Rui ro cao ve xuat xu & chuoi cung ung"],
        ["Det may", "Canh tranh gia, nguyen phu lieu nhap khau", "Nguon vai, soi, ty le noi dia hoa", "Ap luc thu quan truc tiep"],
        ["Da giay", "Phu thuoc chuoi cung ung nguyen lieu", "Xuat xu da, de giay, phu lieu", "Tuong tu det may"],
        ["Xi mang", "Cong suat va nhu tieu thu", "Cong suat thuc te, ton kho, xuat khau", "USTR nhac den cong suat du thua"],
        ["Dong tau", "Chinh sach ho tro va canh tranh quoc te", "Tro cap, tin dung, don hang, cong suat", "Van de cau truc, khong chi thu quan"],
    ]
    
    for i, row in enumerate(sector_rows):
        pdf.table_row(row, widths_sec, fill=(i % 2 == 0))
    
    pdf.ln(4)
    
    pdf.section_title("5.2. Diem quan trong: Khong phai moi doanh nghiep deu giong nhau")
    pdf.body_text(
        "Danh sach nganh bi USTR nhac den khong dong nghia moi doanh nghiep trong nganh deu vi pham hoac chac chan phai chiu cung mot muc thu. Can phan tich theo ma HS, xuat xu, chuoi cung ung va danh muc mien tru cu the. Can tach biet ro rang giua:"
    )
    pdf.bullet_point("Doanh nghiep FDI san xuat thuc chat tai Viet Nam (co nha may, dong may, lao dong, quy trinh).")
    pdf.bullet_point("Doanh nghiep chi thuc hien cong doan lap rap hoac chuyen tai (transshipment).")
    pdf.bullet_point("Doanh nghiep Viet Nam co chu so huu, quan ly chu dong chuoi cung ung vs. doanh nghiep chi la nha phan phoi.")
    
    pdf.green_box(
        "CHIEN LUOC DU LIEU",
        "Viet Nam can xay dung co so du lieu cap nha may/doanh nghiep (firm-level data) de chung minh: cong suat thiet ke vs thuc te, ty le su dung cong suat, ton kho, thoi gian tieu thu, co cau so huu/nguon von, ty le dau vao Trung Quoc, gia tri gia tang thuc su tai Viet Nam. Du lieu vinh mac (macro) khong du de phan bien."
    )
    
    # ===== CHAPTER 6 =====
    pdf.add_page()
    pdf.chapter_title("6", "CO HOI LON NHAT CUA VIET NAM NAM O DAU?")
    
    pdf.section_title("6.1. Thu nhat: Su dung doanh nghiep My lam doi trong chinh sach (Countervailing pressure)")
    pdf.body_text(
        "Cac nha nhap khau, nha ban le va nha san xuat My co loi ich truc tiep trong viec duy tri nguon cung tu Viet Nam. Nhom nay co the tao ra suc ep chinh sach tu ben trong nen kinh te My, thay vi chi dua vao luan ly ngoai giao cua Viet Nam. Chunga co the cung cap chung cu ve:"
    )
    pdf.bullet_point("Viec ap thu anh huong den chi phi cua doanh nghiep My.")
    pdf.bullet_point("Kha nang thay the hang Viet Nam trong ngan han.")
    pdf.bullet_point("Viec lam va dau tu cua doanh nghiep My tai Viet Nam.")
    pdf.bullet_point("Tac dong cua thu den nguoi tieu dung My.")
    
    pdf.section_title("6.2. Thu hai: Phan bien bang du lieu cap doanh nghiep va nha may")
    pdf.body_text("Khong nen chi phan doi ket luan cong suat du thua o cap do vi mo. Viet Nam can chung minh:")
    pdf.bullet_point("Cong suat thiet ke va cong suat thuc te.")
    pdf.bullet_point("Ty le su dung cong suat.")
    pdf.bullet_point("Ton kho va thoi gian tieu thu.")
    pdf.bullet_point("Co cau so huu va nguon von.")
    pdf.bullet_point("Ty le dau vao tu Trung Quoc va cac quoc gia khac.")
    pdf.bullet_point("Gia tri gia tang thuc su duoc tao ra tai Viet Nam.")
    pdf.body_text("Dac biet, can tach bach giua doanh nghiep FDI san xuat thuc chat va doanh nghiep chi lap rap/chuyen tai.")
    
    pdf.section_title("6.3. Thu ba: Dam phan dieu khoan mien tru cu the (Khong chi tap trung vao muc thu 20%)")
    pdf.body_text("Viet Nam can yeu cau lam ro:")
    pdf.bullet_point("Mat hang nao duoc mien tru.")
    pdf.bullet_point("Thu 20% duoc tinh nhu the nao va co cong voi thu khac khong.")
    pdf.bullet_point("Cac cam ket ve xuat xu duoc danh gia theo tieu chi nao.")
    pdf.bullet_point("Co che ra soat va dieu chinh thu.")
    pdf.bullet_point("Viec thuc hien thoa thuan co ngan cac bien phap Section 301 khac khong.")
    pdf.bullet_point("Nhung bien phap Section 232 nao van co the ap dung doc lap.")
    
    pdf.red_box(
        "DIEM YEU TO QUAN TRONG",
        "De xuat cua USTR nhac ro viec xem xet tuong tac giua thu moi voi cac bien phap Section 301 va Section 232 hien co. Do do, dieu khoan ve tuong tac thu quan la mot noi dung can dam phan rieng, khong nen de thanh mot chi tiet ky thuat sau khi ky thoa thuan."
    )
    
    # ===== CHAPTER 7 =====
    pdf.add_page()
    pdf.chapter_title("7", "DANH GIA TONG HOP: CON CUA DAM PHAN NHUNG O THE PHAI CHUNG MINH")
    
    pdf.section_title("7.1. Cac yeu to thuuan loi")
    pdf.green_box("YEU TO THUAN LOI", 
        "- Hai ben van duy tri dam phan.\n"
        "- USTR da ngu co che xem xet muc 20% neu dat thoa thuan phu hop.\n"
        "- Doanh nghiep My co loi ich trong viec duy tri nguon cung tu Viet Nam.\n"
        "- Viet Nam con co hoi tham gia phan bien va phien dieu tran.")
    
    pdf.section_title("7.2. Cac yeu to bat loi")
    pdf.red_box("YEU TO BAT LOI",
        "- USTR da dua ra ket luan bat loi theo Section 301.\n"
        "- Co nhieu van de cau truc vuot ra ngoai thu doi ung.\n"
        "- Cuoc dieu tra su huu tri tue la mot mat tran rieng.\n"
        "- Viet Nam phu thuoc vao chuoi cung ung Trung Quoc o mot so nganh xuat khau quan trong.\n"
        "- Ho so FARA cong khai chua cho thay mot mang luoi dai dien van dong cho Chinh phu Viet Nam dang hoat dong rong nhu dieu co the ky vong.")
    
    pdf.section_title("7.3. Ket luan cua toi")
    pdf.highlighted_box(
        "DANH GIA DINH TINH (KHONG PHAI XAC SUAT THONG KE)",
        "Toi chua co can cu de ket luan Viet Nam dang thang trong cuoc dam phan. Nhung cung chua co can cu de noi cuoc dam phan da that bai.\n\n"
        "Diem quyet dinh khong nam o vieu Trump co dang them mot bai viet ve Viet Nam tren Truth Social hay khong. No nam o viec USTR co thay doi cac dieu kien thuong mai sau qua trinh tham van, phan bien va dam phan hay khong.\n\n"
        "Toi danh gia Viet Nam can chuyen tu cach tiep can chu yeu dua vao ngoai giao cap cao sang mot chien luoc ba mui nhon:\n\n"
        "1. Tiep can dung nhom quyet dinh tai USTR va Nha Trang.\n"
        "2. Huy dong doanh nghiep My co loi ich kinh te tai Viet Nam tham gia phan bien.\n"
        "3. Dua ra du lieu cap nganh va cap doanh nghiep du suc kiem chung cac cao buoc cua USTR."
    )
    
    # ===== CHAPTER 8 =====
    pdf.add_page()
    pdf.chapter_title("8", "CAC HO SO GOC NEN TIEP TUC THEO DOI")
    
    pdf.body_text(
        "Day la nhung nguon co gia tri hon cac bai binh luan chinh tri don le. Moi nguoi quan tam nen bookmark va kiem tra dinh ky:"
    )
    
    # Source documents table
    widths_src = [10, 55, 125]
    pdf.table_row(["STT", "Ten tai lieu / Nguon", "Link / Mo ta"], widths_src, header=True)
    
    src_rows = [
        ["1", "Bao cao Section 301 rieng ve Viet Nam", "ustr.gov - Co so luan ly cua USTR ve cong suat du thua"],
        ["2", "Thong bao chinh thuc bien phap de xuat & thu tuc dieu tran", "ustr.gov - Co thoi han, thu tuc, docket USTR-2026-0740"],
        ["3", "Federal Register - Dieu tra su huu tri tue Viet Nam", "govinfo.gov - Theo doi mat tran Section 301 khac (FR-2026-11-10)"],
        ["4", "Bao cao CRS ve quan he My - Viet", "everycrsreport.com - Danh gia tu goc nhin Quoc ho My (cap nhat 23/11/2026)"],
        ["5", "Du lieu FARA ve cac dai dien lien quan Viet Nam", "contributions.fyi - Phan biet van dong Chinh phu vs Doanh nghiep"],
        ["6", "Reuters - Tinh hinh dam phan & tac dong doanh nghiep", "reuters.com - Dien bien thi truong va chuoi cung ung"],
        ["7", "VOV / Bo Cong Thuong - Tuyen truong noi bo", "moit.gov.vn, vov.vn - Cap nhat tu phia Viet Nam"],
        ["8", "Truth Social - Donald Trump", "truthsocial.com/@realDonaldTrump - Theo doi tin hieu truc tiep tu Tong thong"],
        ["9", "Federal Register - Danh muc cac thong bao Section 301/232", "federalregister.gov - Tim kiem theo tu khoa Vietnam"],
    ]
    
    for i, row in enumerate(src_rows):
        pdf.table_row(row, widths_src, fill=(i % 2 == 0))
    
    pdf.ln(6)
    
    pdf.section_title("8.1. De xu buoc tiep theo: Xay dung ho so dieu tra sau ve mang luoi anh huong")
    pdf.body_text(
        "Toi co the xay dung mot ho so dieu tra sau ve mang luoi anh huong thuong mai cua chinh quyen Trump, voi muc tieu tim bang chung ve viec ai da van dong cho lap truong nao, khong chi liet ke chuc danh hay quan he chinh tri. Cong viec cu the:"
    )
    pdf.bullet_point("Lan theo ho so FARA: Xac dinh tat ca cac cong ty van dong (K Street firms) da dang ky lien quan den cac nganh/quoc gia bi anh huong boi Section 301.")
    pdf.bullet_point("Quan he dai dien: Phan tich khach hang cua cac cong ty nay - co dai dien cho doanh nghiep My nhap hang tu Viet Nam khong? Co dai dien cho hiep hoi nganh My khong?")
    pdf.bullet_point("Cac buoi dieu tran: Kiem tra danh sach nguoi phat bieu tai cac phien dieu tran USTR/Quoc ho lien quan den Viet Nam - ai la nguoi yeu cau dieu tran, ai phat bieu gi?")
    pdf.bullet_point("Nhom doanh nghiep My: Xac dinh cac tap doan, hiep hoi My co loi ich truc tiep (Walmart, Target, Apple, Nike, cac hiep hoi det may/da giay/dien tu) - ho dang lam gi?")
    pdf.bullet_point("Nguoi tham gia truc tiep Section 301: Tim hieu nhan vien USTR, OUSTR, ITC, DOC, DOC, USTR industry analysts phu trac Vietnam docket.")
    pdf.bullet_point("Quoc ho: Theo doi cac nghi si/thuong nghi si chu yeu (Senate Finance, House Ways & Means) - cac thu phong, bac thu phong, lobbyist cua chung.")
    
    # ===== APPENDIX =====
    pdf.add_page()
    pdf.chapter_title("", "PHU LUC: NGUON DU LIEU & PHUONG PHAP")
    
    pdf.section_title("A. Nguon du lieu chinh")
    
    sources = [
        ("USTR", "Ket luan Section 301, de xuat thu, thong bao dieu tran", "https://ustr.gov", "Cong bo 25/11/2026, docket USTR-2026-0740"),
        ("Federal Register / GovInfo", "Dieu tra SHTT, thong bao cong suat du thua", "https://govinfo.gov", "FR-2026-11-10, 2026-22868"),
        ("FARA eFile (DOJ)", "Ho so dang ky Crowell, Tactic, Steptoe, AMWPR", "https://efile.fara.gov", "Cong khai, tim kiem theo 'Vietnam'"),
        ("contributions.fyi", "Tong hop du lieu FARA de tra cuu", "https://contributions.fyi/foreign-lobbying/vietnam/", "Giao dien de tim kiem"),
        ("CRS (EveryCRSReport)", "Bao cao VN-US Trade Relations", "https://everycrsreport.com", "Cap nhat 23/11/2026, IF10209"),
        ("Reuters", "Bao dao dam phan, tac dong doanh nghiep", "https://reuters.com", "26/11/2026"),
        ("VOV / Bo Cong Thuong", "Tuyen truong, thong bao chinh thuc VN", "https://moit.gov.vn, https://english.vov.vn", "26-27/11/2026"),
        ("Truth Social", "Bai dang Trump", "https://truthsocial.com/@realDonaldTrump", "Bai 02/07/2025, theo doi lien tuc"),
        ("The American Presidency Project", "Luu tru bai dang Trump", "https://presidency.ucsb.edu", "Nguon chinh thuc luu tru"),
    ]
    
    pdf.set_font('ArialUni', 'B', 8)
    widths_s = [10, 40, 60, 80]
    pdf.table_row(["STT", "Nguon", "Link", "Noi dung"], widths_s, header=True)
    
    for i, (name, detail, link, content) in enumerate(sources):
        pdf.table_row([str(i+1), name, link, content], widths_s, fill=(i % 2 == 0))
    
    pdf.ln(6)
    
    pdf.section_title("B. Phuong phap nghien cuu")
    pdf.body_text(
        "Bao cao nay duoc bien soan dua tren phuong phap:\n"
        "1. Thu thap du lieu tu nguon mo (OSINT): USTR, Federal Register, FARA, CRS, Reuters, VOV, Truth Social, trang web chinh phu.\n"
        "2. Xac thuc cheo (cross-verification): So sanh tin hieu tu nhieu nguon doc lap (My, VN, quoc te).\n"
        "3. Phan tich cau truc: Tach biet tin hieu hinh thuc (ngoai giao) vs noi dung (chinh sach, thu quan, cau truc).\n"
        "4. Ban do nguoc luc (Power mapping): Phan loai nguoi quyet dinh, nguoi tham mu, kenh tiep can theo tham quyen the che.\n"
        "5. Phan tich FARA: Phan biet van dong cho Chinh phu vs Doanh nghiep; kiem tra thoi gian hop dong vs cac su kien chot.\n"
        "6. Phan tich rui ro theo nganh: Yeu cau du lieu cap ma HS, xuat xu, chuoi cung ung, firm-level.\n"
        "7. Danh gia chien luoc: Xac dinh 'deal-breaker', 'pressure points' va co hoi thuc te.\n"
        "8. Khong su dung du lieu bi mat, noi bo, hoac thong tin chua xac thuc."
    )
    
    pdf.section_title("C. Gioi han cua bao cao")
    pdf.bullet_point("Dua tren du lieu cong khai den 27/11/2026 - co the thay doi khi co thong tin moi.")
    pdf.bullet_point("Khong co truy cap vao noi dung dam phan bi mat, van ban thoa thuan nhap.")
    pdf.bullet_point("Phan tich van dong hanh lang dua tren FARA - chi phan biet hoat dong dang ky, khong danh gia hieu qua thuc te.")
    pdf.bullet_point("Khong phan tich dinh luat WTO, luat My ve Section 301/232 chi tiet (can chuyen gia phap ly).")
    pdf.bullet_point("Ban do nguoc luc dua tren trach nhiem the che cong khai, khong phan tich quan he ca nhan/ mang luoi ngam.")
    
    pdf.ln(10)
    pdf.set_draw_color(0, 102, 153)
    pdf.set_line_width(0.5)
    pdf.line(10, pdf.get_y(), 200, pdf.get_y())
    pdf.ln(4)
    pdf.set_font('ArialUni', 'I', 9)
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
    filename = "Bao_cao_Nghien_cuu_Mo_rong_Dam_phan_VN_US_Thang_11_2026.pdf"
    filepath = os.path.join(downloads_path, filename)
    
    pdf.output(filepath)
    print(f"PDF da duoc tao tai: {filepath}")
    print(f"Kich thuoc file: {os.path.getsize(filepath) / 1024:.1f} KB")
    print(f"So trang: {pdf.page_no()}")