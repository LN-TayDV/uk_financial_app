#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Tạo báo cáo DOCX tiếng Việt đẹp, sau đó xuất PDF
"""

from docx import Document
from docx.shared import Inches, Pt, Cm, RGBColor, Emu
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.section import WD_ORIENT
from docx.oxml.ns import qn, nsdecls
from docx.oxml import parse_xml
import os
from datetime import datetime


def set_cell_shading(cell, color):
    """Set background color for a table cell"""
    shading_elm = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{color}"/>')
    cell._tc.get_or_add_tcPr().append(shading_elm)


def set_cell_border(cell, **kwargs):
    """Set cell border"""
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    tcBorders = parse_xml(f'<w:tcBorders {nsdecls("w")}></w:tcBorders>')
    for edge, val in kwargs.items():
        element = parse_xml(
            f'<w:{edge} {nsdecls("w")} w:val="{val.get("val", "single")}" '
            f'w:sz="{val.get("sz", "4")}" w:space="0" '
            f'w:color="{val.get("color", "000000")}"/>'
        )
        tcBorders.append(element)
    tcPr.append(tcBorders)


def add_formatted_paragraph(doc, text, style_name=None, bold=False, italic=False, 
                            size=11, color=RGBColor(0x1E, 0x1E, 0x1E), 
                            alignment=WD_ALIGN_PARAGRAPH.LEFT, space_before=0, space_after=6,
                            font_name='Calibri'):
    """Thêm đoạn văn có định dạng"""
    p = doc.add_paragraph()
    p.alignment = alignment
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after = Pt(space_after)
    run = p.add_run(text)
    run.bold = bold
    run.italic = italic
    run.font.size = Pt(size)
    run.font.color.rgb = color
    run.font.name = font_name
    if style_name:
        p.style = doc.styles[style_name]
    return p


def add_heading_styled(doc, text, level=1):
    """Thêm heading với style tùy chỉnh"""
    heading = doc.add_heading(text, level=level)
    for run in heading.runs:
        run.font.color.rgb = RGBColor(0x00, 0x46, 0x78)  # Dark blue
        run.font.name = 'Calibri'
    return heading


def add_bullet(doc, text, bold_prefix=None, level=0, indent=Cm(1)):
    """Thêm bullet point"""
    p = doc.add_paragraph(style='List Bullet')
    p.paragraph_format.left_indent = indent * (level + 1)
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(2)
    
    if bold_prefix:
        run_b = p.add_run(bold_prefix)
        run_b.bold = True
        run_b.font.size = Pt(10)
        run_b.font.name = 'Calibri'
        run_b.font.color.rgb = RGBColor(0x1E, 0x1E, 0x1E)
        run_n = p.add_run(text)
        run_n.font.size = Pt(10)
        run_n.font.name = 'Calibri'
        run_n.font.color.rgb = RGBColor(0x1E, 0x1E, 0x1E)
    else:
        run = p.add_run(text)
        run.font.size = Pt(10)
        run.font.name = 'Calibri'
        run.font.color.rgb = RGBColor(0x1E, 0x1E, 0x1E)
    return p


def create_highlight_box(doc, title, content, bg_color="E8F4FD", border_color="006699"):
    """Tạo khung nổi bật (highlight box)"""
    # Title
    p_title = doc.add_paragraph()
    p_title.paragraph_format.space_before = Pt(6)
    p_title.paragraph_format.space_after = Pt(2)
    run_t = p_title.add_run(title)
    run_t.bold = True
    run_t.font.size = Pt(10)
    run_t.font.name = 'Calibri'
    run_t.font.color.rgb = RGBColor(0x00, 0x46, 0x78)
    
    # Content in a table (1 cell) for background color
    table = doc.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = table.cell(0, 0)
    cell.text = ""
    p_content = cell.paragraphs[0]
    run_c = p_content.add_run(content)
    run_c.font.size = Pt(9.5)
    run_c.font.name = 'Calibri'
    run_c.font.color.rgb = RGBColor(0x1E, 0x1E, 0x1E)
    
    # Set shading
    set_cell_shading(cell, bg_color)
    
    # Set borders
    for edge in ['top', 'bottom', 'start', 'end']:
        set_cell_border(cell, **{edge: {"val": "single", "sz": "4", "color": border_color}})
    
    # Padding
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    tcMar = parse_xml(
        f'<w:tcMar {nsdecls("w")}>'
        f'<w:top w:w="60" w:type="dxa"/>'
        f'<w:bottom w:w="60" w:type="dxa"/>'
        f'<w:start w:w="120" w:type="dxa"/>'
        f'<w:end w:w="120" w:type="dxa"/>'
        f'</w:tcMar>'
    )
    tcPr.append(tcMar)
    
    return table


def create_red_box(doc, title, content):
    return create_highlight_box(doc, title, content, "FFF0F0", "CC0000")


def create_green_box(doc, title, content):
    return create_highlight_box(doc, title, content, "EBFFEB", "008000")


def create_blue_box(doc, title, content):
    return create_highlight_box(doc, title, content, "E8F4FD", "006699")


def add_styled_table(doc, headers, rows, col_widths=None):
    """Thêm bảng có định dạng đẹp"""
    table = doc.add_table(rows=1 + len(rows), cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.style = 'Table Grid'
    
    # Header row
    hdr_cells = table.rows[0].cells
    for i, header in enumerate(headers):
        hdr_cells[i].text = ""
        p = hdr_cells[i].paragraphs[0]
        run = p.add_run(header)
        run.bold = True
        run.font.size = Pt(8.5)
        run.font.name = 'Calibri'
        run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        set_cell_shading(hdr_cells[i], "004678")
    
    # Data rows
    for row_idx, row_data in enumerate(rows):
        row_cells = table.rows[row_idx + 1].cells
        for col_idx, cell_text in enumerate(row_data):
            row_cells[col_idx].text = ""
            p = row_cells[col_idx].paragraphs[0]
            run = p.add_run(str(cell_text))
            run.font.size = Pt(8.5)
            run.font.name = 'Calibri'
            run.font.color.rgb = RGBColor(0x1E, 0x1E, 0x1E)
            if col_idx == 0:
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            # Alternate row coloring
            if row_idx % 2 == 0:
                set_cell_shading(row_cells[col_idx], "F5F8FC")
    
    # Set column widths if provided
    if col_widths:
        for row in table.rows:
            for idx, width in enumerate(col_widths):
                if idx < len(row.cells):
                    row.cells[idx].width = Cm(width)
    
    return table


def create_document():
    doc = Document()
    
    # Page setup
    for section in doc.sections:
        section.top_margin = Cm(2.5)
        section.bottom_margin = Cm(2.5)
        section.left_margin = Cm(2.5)
        section.right_margin = Cm(2.5)
    
    # Default style
    style = doc.styles['Normal']
    font = style.font
    font.name = 'Calibri'
    font.size = Pt(11)
    font.color.rgb = RGBColor(0x1E, 0x1E, 0x1E)
    style.paragraph_format.line_spacing = 1.15
    style.paragraph_format.space_after = Pt(6)
    
    # ==================== TRANG BÌA ====================
    for _ in range(4):
        doc.add_paragraph()
    
    # Title
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run('BÁO CÁO NGHIÊN CỨU MỞ RỘNG')
    run.bold = True
    run.font.size = Pt(28)
    run.font.name = 'Calibri'
    run.font.color.rgb = RGBColor(0x00, 0x3C, 0x6E)
    
    doc.add_paragraph()
    
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run('Đàm phán Thương mại Việt Nam - Hoa Kỳ')
    run.bold = True
    run.font.size = Pt(22)
    run.font.name = 'Calibri'
    run.font.color.rgb = RGBColor(0x00, 0x5A, 0x8C)
    
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run('Bản đồ quyền lực, Nhiều mặt trận Section 301, Vận động hành lang')
    run.bold = True
    run.font.size = Pt(18)
    run.font.name = 'Calibri'
    run.font.color.rgb = RGBColor(0x00, 0x5A, 0x8C)
    
    doc.add_paragraph()
    doc.add_paragraph()
    
    # Decorative line
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run('━' * 50)
    run.font.color.rgb = RGBColor(0x00, 0x66, 0x99)
    run.font.size = Pt(12)
    
    doc.add_paragraph()
    doc.add_paragraph()
    
    # Meta info
    meta_items = [
        ('Dựa trên dữ liệu công khai đến ngày', '27/11/2026'),
        ('Nguồn chính', 'USTR, Federal Register, FARA/DOJ, CRS, Reuters, VOV, Truth Social'),
        ('Ngày tạo báo cáo', datetime.now().strftime('%d/%m/%Y %H:%M')),
        ('Phiên bản', 'Mở rộng - Phân tích sâu người quyết định & FARA'),
    ]
    
    for label, value in meta_items:
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        run_l = p.add_run(label + ': ')
        run_l.font.size = Pt(11)
        run_l.font.name = 'Calibri'
        run_l.font.color.rgb = RGBColor(0x50, 0x50, 0x50)
        run_v = p.add_run(value)
        run_v.bold = True
        run_v.font.size = Pt(11)
        run_v.font.name = 'Calibri'
        run_v.font.color.rgb = RGBColor(0x00, 0x46, 0x78)
    
    doc.add_paragraph()
    doc.add_paragraph()
    
    # Disclaimer
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run(
        'Báo cáo này tổng hợp từ các nguồn công khai. Không phải văn bản chính thức '
        'của Chính phủ hay cơ quan nào. Chỉ dùng để tham khảo nghiên cứu.'
    )
    run.italic = True
    run.font.size = Pt(9)
    run.font.name = 'Calibri'
    run.font.color.rgb = RGBColor(0x96, 0x96, 0x96)
    
    # Page break
    doc.add_page_break()
    
    # ==================== MỤC LỤC ====================
    add_heading_styled(doc, 'MỤC LỤC', level=1)
    
    toc_items = [
        ("1", "Phát hiện quan trọng: Việt Nam đối diện nhiều hơn một mặt trận thương mại", 3),
        ("2", "Ai thực sự có ảnh hưởng đến quyết định của Mỹ? (Bản đồ quyền lực)", 4),
        ("3", "Mạng lưới vận động hành lang: Phát hiện từ FARA", 6),
        ("4", "Việt Nam đang phản ứng như thế nào? Hai kênh song song", 7),
        ("5", "Ngành nào chịu rủi ro lớn nhất? Phân tích theo mã HS & Xuất xứ", 8),
        ("6", "Cơ hội lớn nhất của Việt Nam nằm ở đâu?", 10),
        ("7", "Đánh giá tổng hợp: Còn cửa đàm phán nhưng ở thế phải chứng minh và nhượng bộ", 11),
        ("8", "Các hồ sơ gốc nên tiếp tục theo dõi", 12),
        ("", "Phụ lục: Nguồn dữ liệu & Phương pháp", 13),
    ]
    
    for num, title, page in toc_items:
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(2)
        p.paragraph_format.space_after = Pt(2)
        if num:
            run = p.add_run(f'{num}.  {title}')
            run.bold = True
        else:
            run = p.add_run(f'     {title}')
        run.font.size = Pt(11)
        run.font.name = 'Calibri'
        run.font.color.rgb = RGBColor(0x1E, 0x1E, 0x1E)
        # Page number (right aligned) - using tab
        run_tab = p.add_run(f'\t{page}')
        run_tab.font.size = Pt(11)
        run_tab.font.name = 'Calibri'
        run_tab.font.color.rgb = RGBColor(0x80, 0x80, 0x80)
        p.paragraph_format.tab_stops.add_tab_stop(Cm(15.5))
    
    doc.add_page_break()
    
    # ==================== CHƯƠNG 1 ====================
    add_heading_styled(doc, '1. PHÁT HIỆN QUAN TRỌNG: VIỆT NAM ĐỐI DIỆN NHIỀU HƠN MỘT MẶT TRẬN THƯƠNG MẠI', level=1)
    
    add_formatted_paragraph(doc, 
        'Điểm mới cần bổ sung vào đánh giá trước đây: Section 301 về công suất dư thừa không phải cuộc điều tra duy nhất đang gây sức ép lên Việt Nam. Có đến ba mặt trận riêng biệt đang diễn ra đồng thời.',
        size=11)
    
    # 1.1
    add_heading_styled(doc, '1.1. Section 301: Công suất sản xuất dư thừa (Cuộc điều tra chính)', level=2)
    
    add_formatted_paragraph(doc, 'Theo thông báo chính thức ngày 25/11/2026 từ USTR:')
    
    bullets_11 = [
        'USTR đã xác định 14 nền kinh tế, trong đó có Việt Nam, có hành vi hoặc chính sách liên quan đến công suất sản xuất dư thừa bị xem là có thể xử lý theo Section 301.',
        'Với Việt Nam, USTR đề xuất xem xét thuế bổ sung tối đa 35%, tính ngoài các mức thuế Section 301 hiện hành, nhưng có ngoại lệ cho một số mặt hàng.',
        'USTR để ngỏ khả năng điều chỉnh xuống 20% nếu Việt Nam đạt thỏa thuận thương mại đối ứng đáp ứng các quan ngại trong cuộc điều tra.',
        'Hạn nộp ý kiến bằng văn bản và đăng ký phát biểu tại phiên điều trần là 5/1/2027; phiên điều trần dự kiến bắt đầu 25/1/2027.',
    ]
    for b in bullets_11:
        add_bullet(doc, b)
    
    create_blue_box(doc, 'Ý nghĩa chiến lược',
        'Điều này tạo ra một cửa sổ vận động chính sách rất cụ thể: Việt Nam không chỉ cần thương lượng ở cấp chính phủ, mà còn phải chuẩn bị hồ sơ phản biện và vận động các doanh nghiệp, hiệp hội Mỹ có lợi ích liên quan tham gia cung cấp chứng cứ.')
    
    # 1.2
    add_heading_styled(doc, '1.2. Section 301: Sở hữu trí tuệ (Mặt trận thứ hai - ít được chú ý)', level=2)
    
    add_formatted_paragraph(doc,
        'Federal Register cho thấy USTR đã gia hạn ba tháng cuộc điều tra riêng về bảo hộ và thực thi quyền sở hữu trí tuệ tại Việt Nam. Cuộc điều tra này được khởi động ngày 29/5/2026 và thời hạn được gia hạn theo thông báo có hiệu lực từ 3/11/2026.')
    
    create_red_box(doc, 'CẢNH BÁO CHIẾN LƯỢC',
        'Ngay cả khi Việt Nam đạt thỏa thuận về công suất sản xuất dư thừa, vấn đề sở hữu trí tuệ vẫn có thể tiếp tục tạo ra rủi ro thương mại riêng. Vì vậy, không thể chỉ nhìn vào mức thuế 20% hay 35% để kết luận toàn bộ tranh chấp đã được giải quyết. Việt Nam phải đàm phán đồng thời hai mặt trận.')
    
    # 1.3
    add_heading_styled(doc, '1.3. Section 232: An ninh quốc gia (Mặt trận thứ ba - tiềm ẩn)', level=2)
    
    add_formatted_paragraph(doc,
        'Ngoài ra, các biện pháp Section 232 (thép, nhôm, xương, đồng cơ, bánh xe, v.v.) vẫn còn hiệu lực và có thể áp dụng độc lập. Đề xuất của USTR nhắc rõ việc xem xét tương tác giữa thuế mới với các biện pháp Section 301 và Section 232 hiện có. Điều này nghĩa là một thỏa thuận ART không bao gồm điều khoản về Section 232 sẽ để lại "lỗ hổng" lớn cho các biện pháp sau này.')
    
    doc.add_page_break()
    
    # ==================== CHƯƠNG 2 ====================
    add_heading_styled(doc, '2. AI THỰC SỰ CÓ ẢNH HƯỞNG ĐẾN QUYẾT ĐỊNH CỦA MỸ? (BẢN ĐỒ QUYỀN LỰC)', level=1)
    
    add_formatted_paragraph(doc,
        'Để đánh giá được Việt Nam đang tiếp cận đúng người, cần phân biệt rõ ràng ba tầng quyền lực theo thẩm quyền thể chế, không suy đoán quan hệ cá nhân hay cho rằng một cuộc gặp đồng nghĩa với đã tác động được chính sách.')
    
    # Power mapping table
    headers = ['STT', 'Nhân vật / Cơ quan', 'Vai trò trong hồ sơ Việt Nam', 'Mức độ', 'Ghi chú quan trọng']
    rows = [
        ['1', 'Donald Trump - Tổng thống', 'Quyết định cuối cùng về định hướng chính trị và các quyết định hành pháp quan trọng', 'RẤT CAO', 'Không nên suy ra ông quyết định từng chi tiết thu quan'],
        ['2', 'Jamieson Greer - USTR', 'Đầu mối chuyên môn, thể chế; điều dắt điều tra 301 & đàm phán thương mại', 'RẤT CAO', 'USTR là cơ quan trực tiếp - CRS xác nhận'],
        ['3', 'Howard Lutnick - Bộ Thương mại', 'Ảnh hưởng chương trình thuế quan, chính sách công nghiệp', 'CAO', 'Không thay thế thẩm quyền điều tra của USTR'],
        ['4', 'Scott Bessent - Bộ Tài chính', 'Liên quan chính sách kinh tế, tiền tệ, dòng vốn quốc tế', 'CAO', 'Không phải đầu mối chính của Section 301'],
        ['5', 'Quốc hội Hoa Kỳ (Senate Finance, House Ways & Means)', 'Giám sát, sức ép chính trị, phê chuẩn một số lĩnh vực', 'ĐÁNG KẺ', 'Có thể tạo sức ép qua nghe văn, luật'],
        ['6', 'Uy ban Section 301 & Cơ quan liên ngành', 'Tư vấn, phối hợp, đánh giá biện pháp thương mại', 'QUAN TRỌNG', 'Quy trình thể chế, không phải người quyết định chính trị'],
    ]
    add_styled_table(doc, headers, rows, col_widths=[1.2, 3.5, 6, 1.8, 4.5])
    
    doc.add_paragraph()
    
    # Detailed analysis
    add_heading_styled(doc, '2.1. Vai trò của từng nhân vật cần hiểu đúng', level=2)
    
    # Donald Trump
    add_heading_styled(doc, 'Donald Trump', level=3)
    add_formatted_paragraph(doc,
        'Có quyền lực chính trị cao nhất, nhưng không nên suy ra rằng mọi mức thuế đều do ông trực tiếp quyết định từng chi tiết. Trump thường sử dụng Truth Social để điều chỉnh vị thế đàm phán. Sự im lặng sau 25/11 có thể nghĩa là đang chờ kết quả đàm phán hoặc vẫn đang xét xử.')
    
    # Jamieson Greer
    add_heading_styled(doc, 'Jamieson Greer (USTR) - NGƯỜI QUAN TRỌNG NHẤT', level=3)
    create_blue_box(doc, 'KẾT LUẬN THỰC TẾ',
        'USTR (Greer) là đầu mối quan trọng nhất trong đàm phán thương mại. Theo CRS, cơ quan này có trách nhiệm chính trong xây dựng, điều phối chính sách thương mại và dẫn dắt đàm phán quốc tế. Nếu Việt Nam muốn tác động trực tiếp đến kết quả Section 301, tiếp cận USTR và nhóm chuyên môn phụ trách điều tra quan trọng hơn việc chỉ tăng số lượng cuộc gặp cấp cao.')
    
    # Howard Lutnick
    add_heading_styled(doc, 'Howard Lutnick (Bộ Thương mại)', level=3)
    add_formatted_paragraph(doc,
        'Đáng theo dõi vì Bộ Thương mại có vai trò lớn trong chương trình thương mại và công nghiệp của chính quyền. Tuy nhiên, cần phân biệt ảnh hưởng chính trị với thẩm quyền pháp lý cụ thể. Lutnick không thể ghi đè kết luận của USTR.')
    
    # Scott Bessent
    add_heading_styled(doc, 'Scott Bessent (Bộ Tài chính)', level=3)
    add_formatted_paragraph(doc,
        'Đáng chú ý khi vấn đề chuyển sang cân bằng thanh toán, tỷ giá, dòng vốn và ổn định tài chính. Không có cơ sở để coi ông là người trực tiếp xử lý cuộc điều tra Section 301.')
    
    doc.add_page_break()
    
    # ==================== CHƯƠNG 3 ====================
    add_heading_styled(doc, '3. MẠNG LƯỚI VẬN ĐỘNG HÀNH LANG: PHÁT HIỆN TỪ FARA', level=1)
    
    add_heading_styled(doc, '3.1. Cần phân biệt: Vận động cho Chính phủ Việt Nam vs Doanh nghiệp Việt Nam', level=2)
    
    add_formatted_paragraph(doc,
        'Dữ liệu mới từ cơ sở dữ liệu FARA cho thấy cần phân biệt rõ ràng "vận động cho Chính phủ Việt Nam" với "vận động cho doanh nghiệp Việt Nam". Tại thời điểm dữ liệu được rà soát, một đăng ký còn hiệu lực có liên quan đến lợi ích Việt Nam là AMWPR, Inc. đại diện cho VietJet thông qua Athenllas Company Limited. Các đăng ký trước đây của Đại sứ quán Việt Nam với Crowell, Tactic và Bộ Công Thương với Steptoe đã kết thúc.')
    
    add_heading_styled(doc, '3.2. Chi tiết các hợp đồng FARA đã kết thúc', level=2)
    
    headers3 = ['STT', 'Công ty', 'Thời gian & Phí', 'Trạng thái & Ghi chú']
    rows3 = [
        ['1', 'Crowell Global Advisors', '15.000 USD/tháng\nTừ 05/2025', 'KẾT THÚC: Hợp đồng chấm dứt từ 01/12/2025. Hồ sơ 30/06/2026 ghi "không hoạt động" cho Đại sứ quán VN'],
        ['2', 'Tactic Global / Tactic COC LLC', '5.000 USD/tháng\n04/2025 - 12/2025', 'KẾT THÚC: Hợp đồng hết hạn 31/12/2025. Tư vấn chiến lược, thu xếp cuộc gặp'],
        ['3', 'Steptoe LLP', 'Đăng ký 01/2024 - 03/2025', 'KẾT THÚC: Đại diện Bộ Công Thương. Tư vấn chính sách, thương mại'],
        ['4', 'AMWPR, Inc.', 'Hiện hiệu lực', 'CÒN HOẠT ĐỘNG: Đại diện VietJet (qua Athenllas). KHÔNG phải đại diện Chính phủ VN'],
    ]
    add_styled_table(doc, headers3, rows3, col_widths=[1.2, 3.5, 3.5, 8.8])
    
    doc.add_paragraph()
    
    add_heading_styled(doc, '3.3. Đánh giá chiến lược', level=2)
    
    bullets_33 = [
        ('Không nên nhầm lẫn: ', 'việc một doanh nghiệp Việt Nam (VietJet) thuê đại diện tại Mỹ với việc Chính phủ Việt Nam có một đội ngũ vận động hành lang đang hoạt động đầy đủ.'),
        ('FARA chỉ ghi nhận: ', 'các quan hệ thuộc phạm vi luật này; nó không bao quát mọi hoạt động ngoại giao, tiếp xúc doanh nghiệp, luật sư nội địa hay vận động không thuộc diện phải đăng ký.'),
        ('Hợp đồng Crowell: ', '(15.000 USD/tháng) đã kết thúc từ 12/2025 - trước kết luận Section 301 (11/2026) gần 1 năm. Đây là một điểm mạnh cần lưu ý.'),
        ('Việt Nam cần: ', 'xây dựng lại mạng lưới tiếp cận USTR/Nhà Trắng/Quốc hội nếu muốn tác động hiệu quả đến quyết định Section 301.'),
    ]
    for bold_part, normal_part in bullets_33:
        add_bullet(doc, normal_part, bold_prefix=bold_part)
    
    doc.add_page_break()
    
    # ==================== CHƯƠNG 4 ====================
    add_heading_styled(doc, '4. VIỆT NAM ĐANG PHẢN ỨNG NHU THẾ NÀO? HAI KÊNH SONG SONG', level=1)
    
    add_heading_styled(doc, '4.1. Kênh 1: Phản biện cuộc điều tra Section 301 (Quy trình pháp lý)', level=2)
    
    add_formatted_paragraph(doc, 'Thông tin ngày 26-27/11 cho thấy Việt Nam đang triển khai:')
    
    bullets_41 = [
        'Tiếp tục gửi thông tin và ý kiến phản hồi cho USTR.',
        'Tham gia phiên điều trần công khai (dự kiến 25/1/2027).',
        'Phối hợp với hiệp hội ngành hàng và doanh nghiệp Mỹ để cung cấp thông tin khách quan về sản xuất, xuất xứ và chuỗi cung ứng.',
    ]
    for b in bullets_41:
        add_bullet(doc, b)
    
    add_heading_styled(doc, '4.2. Kênh 2: Đàm phán thỏa thuận thương mại đối ứng - ART (Quy trình ngoại giao)', level=2)
    
    add_formatted_paragraph(doc, 'Song song đó, Việt Nam tiếp tục:')
    
    bullets_42 = [
        'Thương lượng các cam kết về thương mại và tiếp cận thị trường.',
        'Việt Nam cho biết đã đưa ra những cam kết có phạm vi rộng, thậm chí vượt một số cam kết trong các FTA hiện hành.',
        'Hai bên vẫn phải rà soát và thống nhất các điều khoản.',
    ]
    for b in bullets_42:
        add_bullet(doc, b)
    
    create_blue_box(doc, 'ĐÁNH GIÁ',
        'Đây là phản ứng hợp lý về mặt quy trình. Nhưng hiệu quả thực tế phải được đánh giá bằng kết quả cuối cùng: USTR có thay đổi kết luận, thu hẹp phạm vi áp dụng, mở rộng danh sách miễn trừ hoặc điều chỉnh mức thuế hay không. Việc "đã đưa ra cam kết vượt FTA" cần được kiểm chứng bằng văn bản cụ thể.')
    
    doc.add_page_break()
    
    # ==================== CHƯƠNG 5 ====================
    add_heading_styled(doc, '5. NGÀNH NÀO CHIỀU RỦI RO LỚN NHẤT? PHÂN TÍCH THEO MÃ HS & XUẤT XỨ', level=1)
    
    add_heading_styled(doc, '5.1. Tổng quan rủi ro theo ngành (Reuters 26/11)', level=2)
    
    add_formatted_paragraph(doc,
        'Sự bất định thương mại đã khiến một số kế hoạch đầu tư bị trì hoãn và hoạt động sản xuất có xu hướng chuyển sang Indonesia. Dệt may, quần áo và giày dép được nhắc đến như các ngành dễ bị ảnh hưởng; điện tử đối diện rủi ro liên quan đến linh kiện Trung Quốc và xuất xứ hàng hóa.')
    
    headers5 = ['Ngành', 'Rủi ro chính', 'Điều cần kiểm tra', 'Ghi chú']
    rows5 = [
        ['Điện tử, ICT', 'Phụ thuộc linh kiện, đầu vào Trung Quốc', 'Tỷ lệ giá trị gia tăng nội địa, xuất xứ linh kiế', 'Rủi ro cao về xuất xứ & chuỗi cung ứng'],
        ['Dệt may', 'Cạnh tranh giá, nguyên phụ liệu nhập khẩu', 'Nguồn vải, sợi, tỷ lệ nội địa hóa', 'Áp lực thu quan trực tiếp'],
        ['Da giày', 'Phụ thuộc chuỗi cung ứng nguyên liệu', 'Xuất xứ da, đế giày, phụ liệu', 'Tương tự dệt may'],
        ['Xi măng', 'Công suất và nhu cầu tiêu thụ', 'Công suất thực tế, tồn kho, xuất khẩu', 'USTR nhắc đến công suất dư thừa'],
        ['Đóng tàu', 'Chính sách hỗ trợ và cạnh tranh quốc tế', 'Trợ cấp, tín dụng, đơn hàng, công suất', 'Vấn đề cấu trúc, không chỉ thu quan'],
    ]
    add_styled_table(doc, headers5, rows5, col_widths=[2.5, 4, 5.5, 5])
    
    doc.add_paragraph()
    
    add_heading_styled(doc, '5.2. Điểm quan trọng: Không phải mọi doanh nghiệp đều giống nhau', level=2)
    
    add_formatted_paragraph(doc,
        'Danh sách ngành bị USTR nhắc đến không đồng nghĩa mọi doanh nghiệp trong ngành đều vi phạm hoặc chắc chắn phải chịu cùng một mức thuế. Cần phân tích theo mã HS, xuất xứ, chuỗi cung ứng và danh mục miễn trừ cụ thể. Cần tách biệt rõ ràng giữa:')
    
    bullets_52 = [
        'Doanh nghiệp FDI sản xuất thực chất tại Việt Nam (có nhà máy, đồng máy, lao động, quy trình).',
        'Doanh nghiệp chỉ thực hiện công đoạn lắp ráp hoặc chuyển tải (transshipment).',
        'Doanh nghiệp Việt Nam có chủ sở hữu, quản lý chủ động chuỗi cung ứng vs. doanh nghiệp chỉ là nhà phân phối.',
    ]
    for b in bullets_52:
        add_bullet(doc, b)
    
    create_green_box(doc, 'CHIẾN LƯỢC DỮ LIỆU',
        'Việt Nam cần xây dựng cơ sở dữ liệu cấp nhà máy/doanh nghiệp (firm-level data) để chứng minh: công suất thiết kế vs thực tế, tỷ lệ sử dụng công suất, tồn kho, thời gian tiêu thụ, cấu trúc sở hữu/nguồn vốn, tỷ lệ đầu vào từ Trung Quốc, giá trị gia tăng thực sự được tạo ra tại Việt Nam. Dữ liệu vĩ mô (macro) không đủ để phản biện.')
    
    doc.add_page_break()
    
    # ==================== CHƯƠNG 6 ====================
    add_heading_styled(doc, '6. CƠ HỘI LỚN NHẤT CỦA VIỆT NAM NẰM Ở ĐÂU?', level=1)
    
    add_heading_styled(doc, '6.1. Thứ nhất: Sử dụng doanh nghiệp Mỹ làm đối trọng chính sách (Countervailing pressure)', level=2)
    
    add_formatted_paragraph(doc,
        'Các nhà nhập khẩu, nhà bán lẻ và nhà sản xuất Mỹ có lợi ích trực tiếp trong việc duy trì nguồn cung từ Việt Nam. Nhóm này có thể tạo ra sức ép chính sách từ bên trong nền kinh tế Mỹ, thay vì chỉ dựa vào lập luận ngoại giao của Việt Nam. Họ có thể cung cấp chứng cứ về:')
    
    bullets_61 = [
        'Việc áp thuế ảnh hưởng đến chi phí của doanh nghiệp Mỹ.',
        'Khả năng thay thế hàng Việt Nam trong ngắn hạn.',
        'Việc làm và đầu tư của doanh nghiệp Mỹ tại Việt Nam.',
        'Tác động của thuế đến người tiêu dùng Mỹ.',
    ]
    for b in bullets_61:
        add_bullet(doc, b)
    
    add_heading_styled(doc, '6.2. Thứ hai: Phản biện bằng dữ liệu cấp doanh nghiệp và nhà máy', level=2)
    
    add_formatted_paragraph(doc, 'Không nên chỉ phản đối kết luận công suất dư thừa ở cấp độ vĩ mô. Việt Nam cần chứng minh:')
    
    bullets_62 = [
        'Công suất thiết kế và công suất thực tế.',
        'Tỷ lệ sử dụng công suất.',
        'Tồn kho và thời gian tiêu thụ.',
        'Cấu trúc sở hữu và nguồn vốn.',
        'Tỷ lệ đầu vào từ Trung Quốc và các quốc gia khác.',
        'Giá trị gia tăng thực sự được tạo ra tại Việt Nam.',
    ]
    for b in bullets_62:
        add_bullet(doc, b)
    
    add_formatted_paragraph(doc, 'Đặc biệt, cần tách bạch giữa doanh nghiệp FDI sản xuất thực chất và doanh nghiệp chỉ lắp ráp/chuyển tải.')
    
    add_heading_styled(doc, '6.3. Thứ ba: Đàm phán điều khoản miễn trừ cụ thể (Không chỉ tập trung vào mức thuế 20%)', level=2)
    
    add_formatted_paragraph(doc, 'Việt Nam cần yêu cầu làm rõ:')
    
    bullets_63 = [
        'Mặt hàng nào được miễn trừ.',
        'Thuế 20% được tính như thế nào và có cộng với thuế khác không.',
        'Các cam kết về xuất xứ được đánh giá theo tiêu chí nào.',
        'Cơ chế rà soát và điều chỉnh thuế.',
        'Việc thực hiện thỏa thuận có ngăn các biện pháp Section 301 khác hay không.',
        'Những biện pháp Section 232 nào vẫn có thể áp dụng độc lập.',
    ]
    for b in bullets_63:
        add_bullet(doc, b)
    
    create_red_box(doc, 'ĐIỀU KHOẢN YẾU TỐ QUAN TRỌNG',
        'Đề xuất của USTR nhắc rõ việc xem xét tương tác giữa thuế mới với các biện pháp Section 301 và Section 232 hiện có. Do đó, điều khoản về tương tác thuế quan là một nội dung cần đàm phán riêng, không nên để thành một chi tiết kỹ thuật sau khi ký thỏa thuận.')
    
    doc.add_page_break()
    
    # ==================== CHƯƠNG 7 ====================
    add_heading_styled(doc, '7. ĐÁNH GIÁ TỔNG HỢP: CÒN CỬA ĐẢM PHÁN NHƯNG Ở THẾ PHẢI CHỨNG MINH VÀ NHƯỢNG BỘ', level=1)
    
    add_formatted_paragraph(doc,
        'Đánh giá định tính dựa trên tài liệu công khai đến ngày 27/11/2026, không phải xác suất thống kê.')
    
    add_heading_styled(doc, '7.1. Những yếu tố thuận lợi', level=2)
    create_green_box(doc, 'YẾU TỐ THUẬN LỢI',
        '- Hai bên vẫn duy trì đàm phán.\n'
        '- USTR đã nêu cơ chế xem xét mức 20% nếu đạt thỏa thuận phù hợp.\n'
        '- Doanh nghiệp Mỹ có lợi ích trong việc duy trì nguồn cung từ Việt Nam.\n'
        '- Việt Nam còn cơ hội tham gia phản biện và phiên điều trần.')
    
    add_heading_styled(doc, '7.2. Những yếu tố bất lợi', level=2)
    create_red_box(doc, 'YẾU TỐ BẤT LỢI',
        '- USTR đã đưa ra kết luận bất lợi theo Section 301.\n'
        '- Có nhiều vấn đề cấu trúc vượt ra ngoài thuế đối ứng.\n'
        '- Cuộc điều tra sở hữu trí tuệ là một mặt trận riêng.\n'
        '- Việt Nam phụ thuộc vào chuỗi cung ứng Trung Quốc ở một số ngành xuất khẩu quan trọng.\n'
        '- Hồ sơ FARA công khai chưa cho thấy một mạng lưới đại diện vận động cho Chính phủ Việt Nam đang hoạt động rộng như những gì có thể kỳ vọng.')
    
    add_heading_styled(doc, '7.3. Kết luận của tôi', level=2)
    create_blue_box(doc, 'ĐÁNH GIÁ ĐỊNH TÍNH (KHÔNG PHẢI XÁC SUẤT THỐNG KÊ)',
        'Tôi chưa có căn cứ để kết luận Việt Nam đang thắng trong cuộc đàm phán. Nhưng cũng chưa có căn cứ để nói cuộc đàm phán đã thất bại.\n\n'
        'Điểm quyết định không nằm ở việc Trump có đăng thêm một bài viết về Việt Nam trên Truth Social hay không. Nó nằm ở việc USTR có thay đổi các điều kiện thương mại sau quá trình tham vấn, phản biện và đàm phán hay không.\n\n'
        'Tôi đánh giá Việt Nam cần chuyển từ cách tiếp cận chủ yếu dựa vào ngoại giao cấp cao sang một chiến lược ba mũi nhọn:\n\n'
        '1. Tiếp cận đúng nhóm quyết định tại USTR và Nhà Trắng.\n'
        '2. Huy động doanh nghiệp Mỹ có lợi ích kinh tế tại Việt Nam tham gia phản biện.\n'
        '3. Đưa ra dữ liệu cấp ngành và cấp doanh nghiệp đủ sức kiểm chứng các cáo buộc của USTR.')
    
    doc.add_page_break()
    
    # ==================== CHƯƠNG 8 ====================
    add_heading_styled(doc, '8. CÁC HỒ SƠ GỐC NÊN TIẾP TUC THEO DÕI', level=1)
    
    add_formatted_paragraph(doc,
        'Đây là những nguồn có giá trị hơn các bài bình luận chính trị đơn lẻ. Mọi người quan tâm nên bookmark và kiểm tra định kỳ:')
    
    headers8 = ['STT', 'Tên tài liệu / Nguồn', 'Link / Mô tả']
    rows8 = [
        ['1', 'Báo cáo Section 301 riêng về Việt Nam', 'ustr.gov - Cơ sở lập luận của USTR về công suất dư thừa'],
        ['2', 'Thông báo chính thức biện pháp đề xuất & thủ tục điều trần', 'ustr.gov - Có thời hạn, thủ tục, docket USTR-2026-0740'],
        ['3', 'Federal Register - Điều tra sở hữu trí tuệ Việt Nam', 'govinfo.gov - Theo dõi mặt trận Section 301 khác (FR-2026-11-10)'],
        ['4', 'Báo cáo CRS về quan hệ Mỹ - Việt', 'everycrsreport.com - Đánh giá từ góc nhìn Quốc hội Mỹ (cập nhật 23/11/2026)'],
        ['5', 'Dữ liệu FARA về các đại diện liên quan Việt Nam', 'contributions.fyi - Phân biệt vận động Chính phủ vs Doanh nghiệp'],
        ['6', 'Reuters - Tình hình đàm phán & tác động doanh nghiệp', 'reuters.com - Diễn biến thị trường và chuỗi cung ứng'],
        ['7', 'VOV / Bộ Công Thương - Tuyên truyền nội bộ', 'moit.gov.vn, vov.vn - Cập nhật từ phía Việt Nam'],
        ['8', 'Truth Social - Donald Trump', 'truthsocial.com/@realDonaldTrump - Theo dõi tín hiệu trực tiếp từ Tổng thống'],
        ['9', 'Federal Register - Danh mục các thông báo Section 301/232', 'federalregister.gov - Tìm kiếm theo từ khóa Vietnam'],
    ]
    add_styled_table(doc, headers8, rows8, col_widths=[1.2, 5.5, 10.3])
    
    doc.add_paragraph()
    
    add_heading_styled(doc, '8.1. Đề xuất bước tiếp theo: Xây dựng hồ sơ điều tra sâu về mạng lưới ảnh hưởng', level=2)
    
    add_formatted_paragraph(doc,
        'Tôi có thể xây dựng một hồ sơ điều tra sâu về mạng lưới ảnh hưởng thương mại của chính quyền Trump, với mục tiêu tìm bằng chứng về việc ai đã vận động cho lập trường nào, không chỉ liệt kê chức danh hay quan hệ chính trị. Công việc cụ thể:')
    
    bullets_81 = [
        'Lan theo hồ sơ FARA: Xác định tất cả các công ty vận động (K Street firms) đã đăng ký liên quan đến các ngành/quốc gia bị ảnh hưởng bởi Section 301.',
        'Quan hệ đại diện: Phân tích khách hàng của các công ty này - có đại diện cho doanh nghiệp Mỹ nhập hàng từ Việt Nam không? Có đại diện cho hiệp hội ngành Mỹ không?',
        'Các buổi điều trần: Kiểm tra danh sách người phát biểu tại các phiên điều trần USTR/Quốc hội liên quan đến Việt Nam - ai là người yêu cầu điều trần, ai phát biểu gì?',
        'Nhóm doanh nghiệp Mỹ: Xác định các tập đoàn, hiệp hội Mỹ có lợi ích trực tiếp (Walmart, Target, Apple, Nike, các hiệp hội dệt may/da giày/điện tử) - họ đang làm gì?',
        'Người tham gia trực tiếp Section 301: Tìm hiểu nhân viên USTR, OUSTR, ITC, DOC, USTR industry analysts phụ trách Vietnam docket.',
        'Quốc hội: Theo dõi các nghị sĩ/thượng nghị sĩ chủ chốt (Senate Finance, House Ways & Means) - các thủ phòng, phó thủ phòng, lobbyist của họ.',
    ]
    for b in bullets_81:
        add_bullet(doc, b)
    
    doc.add_page_break()
    
    # ==================== PHỤ LỤC ====================
    add_heading_styled(doc, 'PHỤ LỤC: NGUỒN DỮ LIỆU & PHƯƠNG PHÁP', level=1)
    
    add_heading_styled(doc, 'A. Nguồn dữ liệu chính', level=2)
    
    sources = [
        ('USTR', 'Kết luận Section 301, đề xuất thuế, thông báo điều trần', 'https://ustr.gov', 'Công bố 25/11/2026, docket USTR-2026-0740'),
        ('Federal Register / GovInfo', 'Điều tra SHTT, thông báo công suất dư thừa', 'https://govinfo.gov', 'FR-2026-11-10, 2026-22868'),
        ('FARA eFile (DOJ)', 'Hồ sơ đăng ký Crowell, Tactic, Steptoe, AMWPR', 'https://efile.fara.gov', 'Công khai, tìm kiếm theo "Vietnam"'),
        ('contributions.fyi', 'Tổng hợp dữ liệu FARA dễ tra cứu', 'https://contributions.fyi/foreign-lobbying/vietnam/', 'Giao diện dễ tìm kiếm'),
        ('CRS (EveryCRSReport)', 'Báo cáo VN-US Trade Relations', 'https://everycrsreport.com', 'Cập nhật 23/11/2026, IF10209'),
        ('Reuters', 'Báo đạo đàm phán, tác động doanh nghiệp', 'https://reuters.com', '26/11/2026'),
        ('VOV / Bộ Công Thương', 'Tuyên truyền, thông báo chính thức VN', 'https://moit.gov.vn, https://english.vov.vn', '26-27/11/2026'),
        ('Truth Social', 'Bài đăng Trump', 'https://truthsocial.com/@realDonaldTrump', 'Bài 02/07/2025, theo dõi liên tục'),
        ('The American Presidency Project', 'Lưu trữ bài đăng Trump', 'https://presidency.ucsb.edu', 'Nguồn chính thức lưu trữ'),
    ]
    
    headers_src = ['STT', 'Nguồn', 'Link', 'Nội dung']
    rows_src = [[str(i+1), name, link, content] for i, (name, detail, link, content) in enumerate(sources)]
    add_styled_table(doc, headers_src, rows_src, col_widths=[1.2, 3.5, 5.5, 6.8])
    
    doc.add_paragraph()
    
    add_heading_styled(doc, 'B. Phương pháp nghiên cứu', level=2)
    
    method_text = (
        'Báo cáo này được biên soạn dựa trên phương pháp:\n'
        '1. Thu thập dữ liệu từ nguồn mở (OSINT): USTR, Federal Register, FARA, CRS, Reuters, VOV, Truth Social, trang web chính phủ.\n'
        '2. Xác thực chéo (cross-verification): So sánh tín hiệu từ nhiều nguồn độc lập (Mỹ, VN, quốc tế).\n'
        '3. Phân tích cấu trúc: Tách biệt tín hiệu hình thức (ngoại giao) vs nội dung (chính sách, thu quan, cấu trúc).\n'
        '4. Bản đồ quyền lực (Power mapping): Phân loại người quyết định, người tham mưu, kênh tiếp cận theo thẩm quyền thể chế.\n'
        '5. Phân tích FARA: Phân biệt vận động cho Chính phủ vs Doanh nghiệp; kiểm tra thời gian hợp đồng vs các sự kiện chốt.\n'
        '6. Phân tích rủi ro theo ngành: Yêu cầu dữ liệu cấp mã HS, xuất xứ, chuỗi cung ứng, firm-level.\n'
        '7. Đánh giá chiến lược: Xác định "deal-breaker", "pressure points" và cơ hội thực tế.\n'
        '8. Không sử dụng dữ liệu bí mật, nội bộ, hoặc thông tin chưa xác thực.'
    )
    add_formatted_paragraph(doc, method_text, size=10.5)
    
    doc.add_paragraph()
    
    add_heading_styled(doc, 'C. Giới hạn của báo cáo', level=2)
    
    limitations = [
        'Dựa trên dữ liệu công khai đến 27/11/2026 - có thể thay đổi khi có thông tin mới.',
        'Không có truy cập vào nội dung đàm phán bí mật, văn bản thỏa thuận nháp.',
        'Phân tích vận động hành lang dựa trên FARA - chỉ phân biệt hoạt động đăng ký, không đánh giá hiệu quả thực tế.',
        'Không phân tích luật WTO, luật Mỹ về Section 301/232 chi tiết (cần chuyên gia pháp lý).',
        'Bản đồ quyền lực dựa trên trách nhiệm thể chế công khai, không phân tích quan hệ cá nhân/mạng lưới ngầm.',
    ]
    for lim in limitations:
        add_bullet(doc, lim)
    
    # Footer
    doc.add_paragraph()
    doc.add_paragraph()
    
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run('━' * 50)
    run.font.color.rgb = RGBColor(0x00, 0x66, 0x99)
    run.font.size = Pt(10)
    
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run(
        f'Báo cáo này được tạo bởi hệ thống phân tích tự động dựa trên yêu cầu của người dùng. '
        f'Nó tổng hợp các thông tin công khai có sẵn đến thời điểm tạo báo cáo. '
        f'Người đọc nên xác thực lại các thông tin quan trọng trước khi ra quyết định dựa trên báo cáo này. '
        f'Ngày tạo: {datetime.now().strftime("%d/%m/%Y %H:%M")}'
    )
    run.italic = True
    run.font.size = Pt(9)
    run.font.name = 'Calibri'
    run.font.color.rgb = RGBColor(0x64, 0x64, 0x64)
    
    return doc


def main():
    print("Dang tao tai lieu DOCX...")
    doc = create_document()
    
    # Save DOCX
    downloads_path = os.path.join(os.path.expanduser("~"), "Downloads")
    docx_filename = "Bao_cao_Nghien_cuu_Dam_phan_VN_US_Thang_11_2026.docx"
    docx_path = os.path.join(downloads_path, docx_filename)
    doc.save(docx_path)
    print(f"DOCX da duoc luu tai: {docx_path}")
    print(f"Kich thuoc: {os.path.getsize(docx_path) / 1024:.1f} KB")
    
    # Try to convert to PDF using LibreOffice if available
    pdf_filename = "Bao_cao_Nghien_cuu_Dam_phan_VN_US_Thang_11_2026.pdf"
    pdf_path = os.path.join(downloads_path, pdf_filename)
    
    print("\nDang co gang chuyen doi sang PDF...")
    try:
        import subprocess
        # Try LibreOffice headless conversion
        result = subprocess.run([
            'soffice', '--headless', '--convert-to', 'pdf',
            '--outdir', downloads_path, docx_path
        ], capture_output=True, text=True, timeout=60)
        
        if result.returncode == 0 and os.path.exists(pdf_path):
            print(f"PDF da duoc tao tai: {pdf_path}")
            print(f"Kich thuoc: {os.path.getsize(pdf_path) / 1024:.1f} KB")
        else:
            print("LibreOffice khong kha dung hoac chuyen doi that bai.")
            print("Ban co the mo file DOCX va xuat PDF thu cong (File > Save As > PDF).")
    except (FileNotFoundError, subprocess.TimeoutExpired):
        print("LibreOffice khong duoc cai dat. Khong the tu dong chuyen doi PDF.")
        print("Ban co the mo file DOCX trong Word/LibreOffice va xuat PDF thu cong.")
    except Exception as e:
        print(f"Loi khi chuyen doi: {e}")
        print("Ban co the mo file DOCX va xuat PDF thu cong.")
    
    print("\nHoan tat!")


if __name__ == "__main__":
    main()