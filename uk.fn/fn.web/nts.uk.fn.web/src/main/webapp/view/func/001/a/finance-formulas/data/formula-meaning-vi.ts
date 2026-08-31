/**
 * Giải thích ý nghĩa công thức (UI) — công dụng, cách đọc giá trị, khi nào dùng.
 * Không ghi lại biểu thức toán (đã có mục «Công thức chính»).
 */
export const FORMULA_MEANING_VI: Readonly<Record<number, string>> = {
    1: 'Công dụng: đo phần tài sản ngắn hạn còn lại sau khi trừ nợ ngắn hạn — bức tranh thanh khoản vận hành. Hiểu giá trị: NWC > 0 thường là dư vốn lưu động; NWC < 0 có thể là cấu trúc tài trợ ngắn hạn (như bán lẻ) hoặc áp lực thanh khoản. Dùng khi đọc BCTC, dự báo ΔNWC và xây cầu FCF.',
    2: 'Công dụng: đo tiền bị “giam” hoặc giải phóng khỏi vòng vốn lưu động giữa hai kỳ. Hiểu giá trị: ΔNWC > 0 làm giảm dòng tiền tự do; ΔNWC < 0 giải phóng tiền. Dùng khi lập bridge OCF → FCF, dự báo dòng tiền và so sánh hiệu quả quản trị vốn lưu động.',
    3: 'Công dụng: ước OCF theo cách cũ (cơ số tiền mặt). Hiểu giá trị: dễ lệch so với chuẩn Ross/CFA vì không tách rõ thuế và khấu hao theo EBIT(1−T). Chỉ tham chiếu lịch sử; ưu tiên công thức OCF #4 khi phân tích mới.',
    4: 'Công dụng: đo tiền sinh từ hoạt động cốt lõi sau thuế nhưng trước đầu tư vốn — nền tảng mọi mô hình FCF. Hiểu giá trị: OCF dương ổn định là dấu hiệu kinh doanh tự nuôi được mình; OCF yếu dù lãi kế toán báo cần kiểm tra chất lượng lợi nhuận. Dùng khi lập CFFA/FCF, stress test thanh khoản và so sánh kỳ/ngành.',
    5: 'Công dụng: tổng hợp dòng tiền từ toàn bộ tài sản (OCF trừ đầu tư NFA và ΔNWC) theo khung Ross. Hiểu giá trị: CFFA dương nghĩa là tài sản tạo tiền sau tái đầu tư; âm thường gắn mở rộng hoặc vòng vốn phình. Dùng khi phân tích nguồn–sử dụng tiền và đối chiếu với dòng trả chủ nợ/cổ đông.',
    6: 'Công dụng: đo tiền thực trả cho chủ nợ (lãi trừ vay mới ròng). Hiểu giá trị: dương = tiền chảy ra cho chủ nợ; âm = doanh nghiệp đang vay thêm ròng. Dùng khi kiểm tra cấu trúc tài trợ và đối chiếu CFFA = CF to creditors + CF to stockholders.',
    7: 'Công dụng: đo tiền thực trả cho cổ đông (cổ tức trừ vốn cổ phần mới). Hiểu giá trị: dương = cổ đông nhận tiền ròng; âm = doanh nghiệp gọi vốn cổ phần. Dùng khi đánh giá chính sách cổ tức/phát hành và cân đối với dòng trả chủ nợ.',
    8: 'Công dụng: đo tiền thật bỏ ra mua tài sản cố định ròng trong kỳ (không chỉ nhìn CapEx ghi sổ). Hiểu giá trị: NCS cao phản ánh mở rộng hoặc thay thế tài sản; thấp/âm có thể do thanh lý. Dùng khi bridge sang FCF và lập kế hoạch đầu tư.',
    9: 'Công dụng: ước lợi ích thuế từ khấu hao (lá chắn thuế). Hiểu giá trị: càng cao càng giảm thuế thực nộp nhờ chi phí không bằng tiền. Dùng khi so sánh phương pháp khấu hao, phân tích APV và đánh giá cấu trúc đầu tư tài sản.',
    10: 'Công dụng: đo tiền mặt thực sự còn lại sau khi đã tái đầu tư vào tài sản cố định và vốn lưu động — thước đo khả năng trả nợ, trả cổ tức và định giá DCF. Hiểu giá trị: FCF > 0 nghĩa là hoạt động sinh đủ tiền sau CapEx và ΔNWC; FCF < 0 có thể do mở rộng đầu tư hoặc vòng vốn bị giam tiền, không đồng nghĩa lỗ kế toán. Dùng khi định giá doanh nghiệp, kiểm tra sức khỏe tiền mặt trên BCTC và so sánh khả năng tạo tiền giữa các kỳ hoặc đối thủ.',
    11: 'Công dụng: đánh giá khả năng trả nợ ngắn hạn bằng toàn bộ tài sản ngắn hạn. Hiểu giá trị: thường quanh 1,5–3 tùy ngành; quá thấp = rủi ro thanh khoản, quá cao có thể dư vốn kém hiệu quả. Dùng khi sàng lọc tín dụng, covenant và đọc nhanh sức khỏe ngắn hạn.',
    12: 'Công dụng: thanh khoản chặt hơn current ratio vì loại hàng tồn (khó chuyển tiền nhanh). Hiểu giá trị: dưới 1 thường cảnh báo phụ thuộc tồn kho để trả nợ ngắn hạn. Dùng khi phân tích công ty tồn kho lớn (sản xuất, bán buôn) hoặc chấm điểm tín dụng ngắn hạn.',
    13: 'Công dụng: đo khả năng trả nợ ngắn hạn chỉ bằng tiền và tương đương tiền. Hiểu giá trị: rất bảo thủ — thấp không luôn xấu nếu vòng thu tiền nhanh. Dùng khi stress test thanh khoản tức thời và quản trị quỹ.',
    14: 'Công dụng: đo tốc độ bán hết hàng tồn trong kỳ. Hiểu giá trị: cao = hàng xoay nhanh (thường tốt); quá cao có thể thiếu hàng; thấp = ứ đọng vốn. Dùng khi tối ưu tồn kho và so sánh hiệu quả vận hành ngành.',
    15: 'Công dụng: đổi vòng quay tồn kho thành số ngày giữ hàng trung bình. Hiểu giá trị: ngày càng thấp càng ít vốn bị giam trong kho (trừ khi mất doanh số). Dùng khi lập CCC (chu kỳ chuyển đổi tiền) và đàm phán cung ứng.',
    16: 'Công dụng: đo tốc độ thu hồi công nợ phải thu từ doanh số. Hiểu giá trị: cao = thu tiền nhanh; thấp = nới hạn mức/thu chậm, rủi ro nợ xấu. Dùng khi quản trị tín dụng khách hàng và dự báo dòng tiền.',
    17: 'Công dụng: số ngày trung bình để thu được phải thu. Hiểu giá trị: DSO tăng so với kỳ trước hoặc ngành là tín hiệu xấu về chất lượng doanh thu/thu tiền. Dùng khi theo dõi chính sách bán chịu và CCC.',
    18: 'Công dụng: đo tốc độ trả tiền nhà cung cấp. Hiểu giá trị: cao = trả nhanh (có thể bỏ lỡ tín dụng nhà cung cấp); thấp = giữ tiền lâu hơn nhưng rủi ro quan hệ cung ứng. Dùng khi tối ưu tài trợ chuỗi cung ứng.',
    19: 'Công dụng: số ngày trung bình trả phải trả. Hiểu giá trị: DPO dài hơn làm giảm nhu cầu vốn lưu động nhưng tăng rủi ro nhà cung cấp. Dùng cùng DSO/DIO để tính CCC.',
    20: 'Công dụng: đo mỗi đồng tài sản tạo bao nhiêu doanh thu. Hiểu giá trị: cao = sử dụng tài sản hiệu quả; thấp có thể dư công suất hoặc doanh thu yếu. Dùng trong Dupont và so sánh hiệu quả vận hành.',
    21: 'Công dụng: hiệu quả sử dụng tài sản cố định tạo doanh thu. Hiểu giá trị: biến động mạnh theo ngành CAPEX-nặng. Dùng khi đánh giá đầu tư nhà xưởng/máy móc và so sánh peer cùng ngành.',
    22: 'Công dụng: tỷ lệ lợi nhuận ròng trên doanh thu — sức sinh lời sau mọi chi phí. Hiểu giá trị: biên cao bền vững thường là lợi thế cạnh tranh; biên mỏng dễ vỡ khi chi phí tăng. Dùng khi đọc P&L và so sánh lợi nhuận ngành.',
    23: 'Công dụng: biên lợi nhuận từ hoạt động cốt lõi (trước lãi vay/thuế ngoài vận hành tùy định nghĩa). Hiểu giá trị: tách chất lượng kinh doanh khỏi cấu trúc vốn. Dùng khi đánh giá hiệu quả vận hành độc lập với đòn bẩy.',
    24: 'Công dụng: lợi nhuận trên tổng tài sản — hiệu quả sinh lời của toàn bộ nguồn lực. Hiểu giá trị: ROA thấp có thể do biên mỏng hoặc vòng quay tài sản chậm (Dupont). Dùng khi so sánh công ty khác cấu trúc vốn.',
    25: 'Công dụng: lợi nhuận thuộc về cổ đông trên vốn chủ. Hiểu giá trị: ROE cao hấp dẫn nhưng cần kiểm tra đòn bẩy — ROE ảo từ nợ nhiều. Dùng khi đánh giá sinh lời cho chủ sở hữu và phân rã Dupont.',
    26: 'Công dụng: lợi nhuận trên mỗi cổ phiếu phổ thông — đầu vào định giá cổ phiếu. Hiểu giá trị: EPS tăng không luôn tốt nếu pha loãng hoặc chất lượng lợi nhuận kém. Dùng khi đọc thị trường, P/E và truyền thông kết quả kinh doanh.',
    27: 'Công dụng: thị trường trả bao nhiêu đồng cho mỗi đồng EPS. Hiểu giá trị: P/E cao = kỳ vọng tăng trưởng/rủi ro thấp hoặc định giá đắt; thấp có thể rẻ hoặc tăng trưởng yếu. Dùng khi sàng lọc cổ phiếu và so sánh peer cùng ngành.',
    28: 'Công dụng: so giá thị trường với giá trị sổ sách vốn chủ. Hiểu giá trị: >1 thường phản ánh tài sản vô hình/kỳ vọng; <1 có thể undervalue hoặc tài sản kém chất lượng. Dùng khi định giá ngân hàng, holding và value screen.',
    29: 'Công dụng: đo đòn bẩy tài chính qua quy mô tài sản trên vốn chủ. Hiểu giá trị: cao khuếch đại ROE lẫn rủi ro phá sản. Dùng trong Dupont và đánh giá cấu trúc vốn.',
    30: 'Công dụng: ROE theo phân rã Dupont (biên × vòng quay × đòn bẩy) — giải thích nguồn sinh lời. Hiểu giá trị: cùng ROE có thể đến từ biên cao hoặc đòn bẩy cao (rủi ro khác nhau). Dùng khi chẩn đoán vì sao ROE đổi và so sánh chiến lược peer.',
    31: 'Công dụng: tính giá trị tương lai của một khoản tiền khi có lãi kép. Hiểu giá trị: FV tăng theo r và n — minh họa chi phí cơ hội của việc trì hoãn đầu tư. Dùng trong TVM, tiết kiệm và so sánh phương án gửi/đầu tư.',
    32: 'Công dụng: quy về hiện tại một khoản tiền tương lai. Hiểu giá trị: PV thấp hơn khi r hoặc n lớn — tiền tương lai “rẻ” hơn hôm nay. Dùng làm khối xây cho trái phiếu, cổ phiếu, NPV và mọi định giá chiết khấu.',
    33: 'Công dụng: suy ra lãi suất/chiết khấu hàm ẩn giữa PV và FV. Hiểu giá trị: r cao hơn = yêu cầu sinh lời hoặc chi phí vốn cao hơn. Dùng khi giải bài TVM ngược và benchmark lợi suất.',
    34: 'Công dụng: suy số kỳ cần thiết để đạt FV từ PV và r. Hiểu giá trị: n dài hơn khi mục tiêu xa hoặc r thấp. Dùng khi lập kế hoạch tiết kiệm/trả nợ.',
    35: 'Công dụng: FV của chuỗi dòng tiền đều cuối kỳ. Hiểu giá trị: thể hiện tích lũy của tiết kiệm định kỳ. Dùng khi kế hoạch hưu trí, tích sản và so sánh gửi góp.',
    36: 'Công dụng: PV của chuỗi dòng tiền đều cuối kỳ — nền tảng niên kim và trả góp. Hiểu giá trị: PV giảm khi r tăng. Dùng khi định giá trái phiếu coupon đều, thuê tài chính và khoản vay trả góp.',
    37: 'Công dụng: FV niên kim đầu kỳ (annuity due) — dòng tiền vào đầu mỗi kỳ. Hiểu giá trị: cao hơn niên kim cuối kỳ tương ứng vì được ghép lãi sớm hơn. Dùng khi hợp đồng thuê/đóng phí đầu kỳ.',
    38: 'Công dụng: PV niên kim đầu kỳ. Hiểu giá trị: cao hơn PV niên kim cuối kỳ cùng tham số. Dùng khi định giá dòng tiền thuê trả trước.',
    39: 'Công dụng: PV của dòng tiền đều mãi mãi (perpetuity). Hiểu giá trị: PV = C/r — rất nhạy với r. Dùng khi mô hình cổ tức không tăng trưởng và tài sản thu nhập cố định dài hạn.',
    40: 'Công dụng: PV perpetuity có tăng trưởng (Gordon dạng vĩnh viễn). Hiểu giá trị: yêu cầu r > g; sát r≈g thì PV phóng đại mạnh. Dùng khi định giá tăng trưởng ổn định dài hạn và terminal value đơn giản.',
    41: 'Công dụng: PV niên kim tăng trưởng trong hữu hạn kỳ. Hiểu giá trị: cầu nối giữa dòng tăng trưởng và chiết khấu. Dùng khi dự phóng cổ tức/FCFF tăng trong giai đoạn đầu của DCF.',
    42: 'Công dụng: đổi lãi danh nghĩa ghép nhiều lần/năm thành lãi hiệu dụng năm. Hiểu giá trị: EAR mới là mức lãi “thật” để so sánh sản phẩm. Dùng khi chọn gửi tiết kiệm, thẻ tín dụng và chuẩn hóa chi phí vốn.',
    43: 'Công dụng: lãi danh nghĩa năm (APR) từ lãi kỳ hoặc EAR. Hiểu giá trị: APR không phản ánh đầy đủ hiệu ứng ghép nếu không kèm tần suất. Dùng khi công bố/đối chiếu điều khoản vay theo chuẩn thị trường.',
    44: 'Công dụng: FV với lãi kép liên tục. Hiểu giá trị: cận trên của lãi kép khi tần suất → ∞. Dùng trong mô hình định lượng/option và so sánh lý thuyết với ghép rời rạc.',
    45: 'Công dụng: định giá trái phiếu bằng PV coupon + PV mệnh giá. Hiểu giá trị: giá trái chiều với YTM — lãi suất tăng làm giá giảm. Dùng khi giao dịch trái phiếu, mark-to-market và phân tích độ nhạy lãi suất.',
    46: 'Công dụng: tính dòng coupon mỗi kỳ từ mệnh giá và coupon rate. Hiểu giá trị: đầu vào cố định của định giá và duration. Dùng khi dựng lịch dòng tiền trái phiếu.',
    47: 'Công dụng: lợi suất hiện hành = coupon năm / giá thị trường. Hiểu giá trị: bỏ qua lãi vốn khi đáo hạn — chỉ nhìn thu nhập hiện tại. Dùng sàng lọc nhanh thu nhập, không thay YTM.',
    48: 'Công dụng: lợi suất đáo hạn — lãi suất làm PV dòng tiền = giá thị trường. Hiểu giá trị: YTM là thước so sánh tổng lợi suất kỳ vọng nếu giữ đến đáo hạn (giả định tái đầu tư). Dùng khi chọn trái phiếu và xây đường cong lợi suất.',
    49: 'Công dụng: phần lợi suất đến từ thay đổi giá (capital gain yield). Hiểu giá trị: tách thu nhập coupon khỏi lãi/lỗ giá. Dùng khi phân rã tổng lợi suất trái phiếu/cổ phiếu.',
    50: 'Công dụng: Macaulay duration — thời gian bình quân có trọng số nhận tiền. Hiểu giá trị: duration dài = nhạy lãi suất hơn. Dùng khi immunize danh mục và ước rủi ro lãi suất.',
    51: 'Công dụng: modified duration — độ nhạy % giá roughly −Dur_mod × Δy. Hiểu giá trị: công cụ hedge lãi suất bậc một. Dùng khi stress test và điều chỉnh duration mục tiêu.',
    52: 'Công dụng: convexity — hiệu chỉnh bậc hai cho thay đổi giá khi lợi suất đổi lớn. Hiểu giá trị: convexity dương có lợi khi biến động lãi suất. Dùng cùng duration để ước giá chính xác hơn.',
    53: 'Công dụng: định giá cổ phiếu theo Gordon (D₁/(r−g)). Hiểu giá trị: rất nhạy r và g; chỉ hợp khi tăng trưởng ổn định dài hạn. Dùng khi định giá cổ tức ổn định và ước P₀ lý thuyết.',
    54: 'Công dụng: ước cổ tức kỳ tới từ D₀ và g. Hiểu giá trị: đầu vào bắt buộc của Gordon và mô hình tăng trưởng. Dùng khi dựng giả định định giá cổ tức.',
    55: 'Công dụng: tỷ suất cổ tức = D/P. Hiểu giá trị: cao có thể thu nhập hấp dẫn hoặc giá bị nén; cần xem bền vững chi trả. Dùng khi sàng lọc thu nhập và so sánh với trái phiếu.',
    56: 'Công dụng: lợi suất vốn kỳ vọng từ tăng giá. Hiểu giá trị: phần còn lại của tổng lợi suất sau dividend yield. Dùng khi phân rã expected return cổ phiếu.',
    57: 'Công dụng: tổng lợi suất = dividend yield + capital gains yield. Hiểu giá trị: thước so sánh toàn diện hơn chỉ nhìn giá. Dùng khi đánh giá hiệu suất nắm giữ cổ phiếu.',
    58: 'Công dụng: suất sinh lời yêu cầu / chi phí vốn chủ dùng chiết khấu cổ tức hoặc CAPM. Hiểu giá trị: r cao hơn làm giá lý thuyết giảm. Dùng khi định giá và quyết định chấp nhận rủi ro.',
    59: 'Công dụng: tốc độ tăng trưởng bền vững mà không đổi cấu trúc vốn/phát hành thêm. Hiểu giá trị: g* ≈ ROE × retention; vượt g* thường cần nợ hoặc vốn mới. Dùng khi lập kế hoạch tăng trưởng và kiểm tra nhất quán mô hình.',
    60: 'Công dụng: tỷ lệ lợi nhuận giữ lại để tái đầu tư. Hiểu giá trị: retention cao hỗ trợ g nhưng giảm cổ tức hiện tại. Dùng khi liên kết chính sách cổ tức với tăng trưởng.',
    61: 'Công dụng: tỷ lệ chi trả cổ tức trên lợi nhuận. Hiểu giá trị: payout cao = trả nhiều cho cổ đông, ít giữ lại. Dùng cùng retention khi phân tích chính sách cổ tức.',
    62: 'Công dụng: NPV — giá trị hiện tại ròng của dự án sau chiết khấu theo chi phí vốn. Hiểu giá trị: NPV > 0 tạo giá trị; < 0 phá hủy giá trị. Dùng khi chấp nhận/loại dự án đầu tư (quy tắc vàng ngân sách vốn).',
    63: 'Công dụng: IRR — suất sinh lời nội tại làm NPV = 0. Hiểu giá trị: so với WACC/hurdle; nhiều IRR hoặc dòng tiền bất thường cần thận trọng. Dùng khi giao tiếp tỷ suất dự án, bổ sung (không thay) NPV.',
    64: 'Công dụng: MIRR — IRR điều chỉnh giả định tái đầu tư/tài trợ thực tế hơn. Hiểu giá trị: thường gần kinh tế học dự án hơn IRR thuần. Dùng khi dòng tiền đổi dấu hoặc cần tránh bẫy IRR.',
    65: 'Công dụng: chỉ số lợi nhuận = PV lợi ích / PV chi phí. Hiểu giá trị: PI > 1 tương đương NPV > 0; hữu ích khi vốn khan hiếm để xếp hạng. Dùng khi chọn tổ hợp dự án dưới ngân sách hạn chế.',
    66: 'Công dụng: thời gian hoàn vốn đơn giản. Hiểu giá trị: bỏ qua TVM và dòng sau điểm hoàn vốn — thiên về thanh khoản hơn tối đa giá trị. Dùng sàng lọc rủi ro thanh khoản, không quyết định cuối.',
    67: 'Công dụng: hoàn vốn có chiết khấu — có tính TVM. Hiểu giá trị: chặt hơn payback thường nhưng vẫn cắt dòng sau điểm hoàn vốn. Dùng khi cần kỷ luật thanh khoản trong ngân sách vốn.',
    68: 'Công dụng: dòng tiền tăng thêm (incremental) giữa hai phương án. Hiểu giá trị: chỉ phần chênh lệch mới quyết định thay thế/mở rộng. Dùng khi so sánh máy cũ–máy mới hoặc dự án loại trừ lẫn nhau.',
    71: 'Công dụng: lợi suất thực nhận trong một kỳ nắm giữ (giá + cổ tức). Hiểu giá trị: HPR là đơn vị cơ sở để tính trung bình, phương sai và chỉ số rủi ro. Dùng khi đo hiệu suất kỳ và dựng chuỗi lợi suất lịch sử.',
    72: 'Công dụng: lợi suất kỳ vọng — trung bình có trọng số xác suất hoặc mẫu. Hiểu giá trị: là tâm của phân phối lợi suất, không phải cam kết. Dùng khi ước input CAPM/Markowitz và so sánh tài sản.',
    73: 'Công dụng: phương sai lợi suất — đo mức phân tán quanh kỳ vọng. Hiểu giá trị: Var cao = bất định cao hơn. Dùng làm đầu vào σ, VaR và tối ưu danh mục.',
    74: 'Công dụng: độ lệch chuẩn — rủi ro tổng (đơn vị cùng lợi suất). Hiểu giá trị: dễ diễn giải hơn phương sai; nền tảng Sharpe và phân tán danh mục. Dùng khi báo cáo rủi ro và so sánh biến động tài sản.',
    75: 'Công dụng: hệ số biến thiên = rủi ro trên mỗi đơn vị lợi suất kỳ vọng. Hiểu giá trị: cho phép so sánh rủi ro tương đối giữa tài sản khác mức E(R). Dùng khi xếp hạng hiệu quả rủi ro–lợi suất.',
    76: 'Công dụng: hiệp phương sai — mức hai tài sản đồng biến. Hiểu giá trị: Cov dương = đi cùng chiều; âm = có lợi đa dạng hóa. Dùng khi dựng ma trận rủi ro danh mục.',
    77: 'Công dụng: tương quan chuẩn hóa hiệp phương sai về [−1, 1]. Hiểu giá trị: |ρ| gần 1 = đồng chuyển động mạnh; gần 0 = đa dạng hóa tốt. Dùng khi giải thích lợi ích đa dạng hóa cho người không chuyên.',
    78: 'Công dụng: lợi suất danh mục = tổng trọng số × lợi suất thành phần. Hiểu giá trị: tuyến tính theo trọng số — nền tảng mọi tối ưu phân bổ. Dùng khi mô phỏng mix tài sản và rebalance.',
};

/** Fallback theo nhóm module khi chưa có giải thích riêng theo # */
export const FORMULA_MEANING_BY_MODULE_VI: Readonly<Record<string, string>> = {
    FINANCIAL_STATEMENTS:
        'Công dụng: chỉ số/cầu nối trên báo cáo tài chính để đo thanh khoản vận hành hoặc dòng tiền. Hiểu giá trị: đọc cùng dấu (+/−) và xu hướng kỳ; đối chiếu với lãi kế toán để tránh hiểu nhầm chất lượng tiền mặt. Dùng khi phân tích BCTC, lập bridge FCF và chuẩn bị input định giá.',
    FINANCIAL_RATIOS:
        'Công dụng: tỷ số tài chính để so sánh hiệu quả, đòn bẩy hoặc định giá tương đối. Hiểu giá trị: luôn đọc theo ngành và xu hướng nhiều kỳ — một mức “đẹp” có thể đến từ rủi ro ẩn. Dùng khi sàng lọc nhanh, covenant và chẩn đoán Dupont.',
    TIME_VALUE_OF_MONEY:
        'Công dụng: quy đổi giá trị tiền theo thời gian (PV/FV/niên kim). Hiểu giá trị: nhạy với r và n — đổi giả định lãi suất làm kết quả đổi mạnh. Dùng làm khối xây cho trái phiếu, cổ phiếu, NPV và mọi chiết khấu.',
    BOND_VALUATION:
        'Công dụng: định giá hoặc đo lợi suất/rủi ro lãi suất của trái phiếu. Hiểu giá trị: giá và lợi suất thường trái chiều; kiểm tra YTM/duration trước khi kết luận. Dùng khi giao dịch, mark-to-market và quản trị rủi ro lãi suất.',
    STOCK_VALUATION:
        'Công dụng: định giá cổ phiếu hoặc phân rã lợi suất cổ tức/vốn. Hiểu giá trị: rất nhạy giả định tăng trưởng và suất yêu cầu. Dùng khi định giá DDM/Gordon và so sánh peer.',
    CAPITAL_BUDGETING:
        'Công dụng: ra quyết định chấp nhận dự án đầu tư theo giá trị hoặc tỷ suất. Hiểu giá trị: ưu tiên NPV khi xung đột chỉ tiêu; IRR/PI/payback chỉ bổ sung. Dùng trong ngân sách vốn và xếp hạng dự án khi vốn khan hiếm.',
    RISK_RETURN:
        'Công dụng: đo lợi suất và rủi ro (σ, tương quan) làm input danh mục và chi phí vốn. Hiểu giá trị: rủi ro cao hơn không luôn xấu nếu được bù bằng lợi suất kỳ vọng. Dùng khi ước CAPM, tối ưu Markowitz và báo cáo rủi ro.',
    COST_OF_CAPITAL:
        'Công dụng: ước chi phí vốn (Ke, Kd, WACC…) để chiết khấu dòng tiền. Hiểu giá trị: chi phí vốn cao hơn làm giá trị hiện tại giảm. Dùng khi DCF, đánh giá dự án và cấu trúc vốn.',
    CAPITAL_STRUCTURE:
        'Công dụng: phân tích đòn bẩy, WACC hoặc trade-off nợ–vốn chủ. Hiểu giá trị: nợ khuếch đại ROE lẫn rủi ro phá sản. Dùng khi thiết kế cấu trúc vốn và kịch bản nợ.',
    WORKING_CAPITAL:
        'Công dụng: quản trị vòng vốn ngắn hạn (tồn kho, phải thu/trả, CCC). Hiểu giá trị: rút ngắn CCC giải phóng tiền; kéo dài có thể tăng rủi ro vận hành. Dùng khi tối ưu thanh khoản vận hành.',
    CASH_FLOW_MANAGEMENT:
        'Công dụng: lập kế hoạch và kiểm soát dòng tiền vận hành/đầu tư. Hiểu giá trị: thiếu hụt dự báo cần hạn mức hoặc điều chỉnh chi tiêu. Dùng khi treasury và stress thanh khoản.',
    OPTIONS:
        'Công dụng: định giá hoặc đo độ nhạy quyền chọn. Hiểu giá trị: phụ thuộc mạnh volatility và thời gian còn lại. Dùng khi hedge, định giá quyền và structured product.',
    PORTFOLIO_MANAGEMENT:
        'Công dụng: phân bổ và đo hiệu suất/rủi ro danh mục. Hiểu giá trị: đa dạng hóa giảm rủi ro không hệ thống khi tương quan thấp. Dùng khi tối ưu Markowitz, rebalance và báo cáo rủi ro.',
    VALUATION_MODELS:
        'Công dụng: mô hình định giá doanh nghiệp (DCF/APV/EV…). Hiểu giá trị: output chỉ tốt bằng giả định tăng trưởng và chiết khấu. Dùng khi M&A, thẩm định và quyết định đầu tư dài hạn.',
    CORPORATE_TAX:
        'Công dụng: mô hình thuế doanh nghiệp và lá chắn thuế. Hiểu giá trị: thuế làm thay đổi chi phí nợ sau thuế và APV. Dùng khi cấu trúc vốn và định giá có nợ.',
    CREDIT_RISK:
        'Công dụng: đo rủi ro tín dụng/mất mát kỳ vọng. Hiểu giá trị: PD/LGD/EAD cao làm tăng vốn dự phòng. Dùng khi chấm điểm tín dụng và quản trị danh mục vay.',
    BANKING_METRICS:
        'Công dụng: chỉ số an toàn/hiệu quả ngân hàng (LCR, CET1…). Hiểu giá trị: dưới ngưỡng quy định = rủi ro tuân thủ. Dùng khi giám sát ngân hàng và stress test.',
    IFRS16_LEASE:
        'Công dụng: phản ánh thuê theo IFRS 16 lên BCTC và tỷ số. Hiểu giá trị: vốn hóa thuê làm tăng tài sản/nợ và đổi EBITDA. Dùng khi điều chỉnh định giá và covenant.',
    ACADEMIC_FINANCE:
        'Công dụng: công thức học thuật/định lượng hỗ trợ nghiên cứu hoặc mở rộng mô hình. Hiểu giá trị: kiểm tra giả định trước khi áp dụng thực tế. Dùng khi cần khung lý thuyết bổ sung cho định giá hoặc rủi ro.',
    ADDITIONAL_CORE:
        'Công dụng: công thức bổ sung trong lõi tài chính doanh nghiệp. Hiểu giá trị: đọc theo ngữ cảnh module và biến đầu vào. Dùng khi mở rộng phân tích ngoài bộ chỉ số cơ bản.',
    INTERNATIONAL:
        'Công dụng: tài chính quốc tế (tỷ giá, ngang giá…). Hiểu giá trị: nhạy biến động FX và chênh lệch lãi suất. Dùng khi giao dịch/hedge ngoại tệ và định giá xuyên biên giới.',
    ESG_CARBON:
        'Công dụng: gắn yếu tố ESG/carbon vào phân tích tài chính. Hiểu giá trị: chi phí carbon hoặc rủi ro chuyển dịch có thể làm giảm giá trị. Dùng khi thẩm định bền vững và kịch bản chính sách.',
    MONTE_CARLO_SIMULATION:
        'Công dụng: mô phỏng phân phối kết quả dưới bất định. Hiểu giá trị: phân vị/VaR quan trọng hơn một điểm kỳ vọng. Dùng khi risk engine và định giá phức tạp.',
    STRUCTURED_PRODUCTS:
        'Công dụng: định giá/phân tích sản phẩm cấu trúc. Hiểu giá trị: payoff phi tuyến — cần hiểu điều kiện kích hoạt. Dùng khi thiết kế hoặc thẩm định note/cấu trúc.',
};
