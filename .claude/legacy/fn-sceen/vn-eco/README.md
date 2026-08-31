# vn-eco — Vietnam Economic Blog Research Archive

Toàn bộ nghiên cứu thô + tổng hợp từ việc đọc, trích xuất và phân tích 443 bài viết của blog
**Phương Thơ — Tạp chí Kinh tế-Tài chính-Chứng khoán**
([morganstanleyphuongtho.blogspot.com](https://morganstanleyphuongtho.blogspot.com/)),
2017-08 đến 2019-09, thực hiện 2026-07.

> **Bản distilled/curated (nên đọc trước):**
> [`../system-relationship-intelligence/vietnam-blog-hypothesis-registry-2026-07.md`](../system-relationship-intelligence/vietnam-blog-hypothesis-registry-2026-07.md)
> — bản tóm gọn, đã tích hợp vào hệ thống Knowledge Base chính (theory-library, evidence framework,
> vietnam-dependency-network). Thư mục `vn-eco` này là **bản đầy đủ, chưa lọc** đứng sau bản
> distilled — dùng khi cần trích dẫn lại nguyên văn, kiểm tra lại 1 bài cụ thể, hoặc mở rộng phân
> tích sau này.

---

## ⚠️ Lưu ý quan trọng: thiếu gì so với lúc nghiên cứu gốc

Trong quá trình làm việc, phần **văn bản gốc thô của 443 bài (raw_text/, đã tải qua `curl` trực
tiếp từ blog để tránh lỗi paraphrase của WebFetch) và file danh mục `post_inventory.json/csv`** đã
bị dọn khỏi thư mục scratchpad phiên làm việc trước khi kịp copy sang đây — thư mục làm việc tạm
thời có vòng đời riêng, không phải lỗi thao tác. Những gì **còn giữ được và đã copy đầy đủ vào đây**
là toàn bộ **kết quả trích xuất và phân tích** (không phải văn bản thô chưa xử lý):

- Mọi trích dẫn/claim quan trọng từ 443 bài đã được trích xuất verbatim (nguyên văn tiếng Việt) vào
  37 file `extracted/batch_NN.md` khi làm — nên phần lõi tri thức không mất, chỉ mất bản full-text
  gốc dùng để tra cứu lại nếu cần đọc nguyên cả bài.
- Nếu sau này cần đọc lại nguyên văn 1 bài cụ thể: URL đầy đủ của từng bài nằm trong phần trích dẫn
  của `extracted/batch_NN.md` tương ứng (mỗi bài đều có dòng `URL:` gốc) — có thể fetch lại trực
  tiếp từ blog (`curl <url>` rồi lọc `<div class='post-body entry-content'>`, xem phương pháp trong
  `synthesis/synthesis_author_pattern_library.md`'s Method note).

---

## Cấu trúc thư mục

```
vn-eco/
├── README.md                          ← file này
├── extracted/                         ← 37 file, mỗi file = 12 bài đã trích xuất đầy đủ
│   ├── batch_01.md  (bài 0001-0012, 2017-08-30 → 2017-09-02)
│   ├── ...
│   └── batch_37.md  (bài 0433-0443, 2019-08-23 → 2019-09-07, bài cuối cùng của blog)
├── synthesis/                         ← 4 tài liệu tổng hợp cross-batch
│   ├── synthesis_author_pattern_library.md        (20 chủ đề lặp lại + hồ sơ phân tích tác giả)
│   ├── synthesis_knowledge_graph_causal_chains.md (Knowledge Graph + 25 chuỗi nhân quả đầy đủ)
│   ├── synthesis_theory_investment.md              (ánh xạ lý thuyết kinh tế + 9 cơ chế đầu tư)
│   └── synthesis_prediction_evaluation.md          (30 dự báo đã kiểm chứng qua WebSearch + ~180 dự báo phụ lục)
└── work/                              ← file hỗ trợ trung gian (grep dump, tổng hợp thô)
    ├── all_batch_summaries.md          (toàn bộ mục "Batch Summary" của 37 batch gộp lại)
    ├── all_summaries.txt
    ├── all_causal_mechanism.txt         (mọi trường "Causal Mechanism" grep ra, dùng để build Knowledge Graph)
    ├── all_economic_theory.txt          (mọi trường "Economic Theory" grep ra)
    └── all_investment_implications.txt  (mọi trường "Investment Implications" grep ra)
```

## Mỗi file trong `extracted/batch_NN.md` chứa gì

Với mỗi trong 12 bài/batch: đánh giá phạm vi (có nội dung kinh tế thật hay chỉ là nội dung cá nhân),
và nếu có nội dung kinh tế thì trích xuất đầy đủ **15 trường** (Main Topic, Economic Question, Key
Claims, Observable Facts, Author's Interpretation, Economic Theory, Causal Mechanism, Assumptions,
Evidence Used, Counterarguments, Prediction, Historical Context, Variables, Policy Implications,
Investment Implications) — mọi claim quan trọng gắn nhãn **FACT / DATA (chưa kiểm chứng) /
INTERPRETATION / THEORY / ASSUMPTION / HYPOTHESIS / PREDICTION / OPINION / RHETORICAL STATEMENT**,
không mặc định là FACT. Cuối mỗi batch có mục "Batch Summary" tổng kết.

## Phương pháp (tóm tắt, chi tiết đầy đủ ở registry chính)

1. Xác định toàn bộ archive qua Atom feed của Blogger (443 bài, khớp chính xác widget archive).
2. Phát hiện lỗi WebFetch paraphrase → chuyển sang `curl` lấy HTML gốc + parse `post-body
   entry-content` để có văn bản thuần Việt xác thực.
3. 37 agent song song, mỗi agent đọc 12 bài text gốc (không qua WebFetch), trích xuất đúng khuôn mẫu
   15 trường.
4. 4 agent tổng hợp cross-batch (Pattern Library, Knowledge Graph, Theory/Investment, Prediction
   Evaluation) — agent Prediction Evaluation dùng WebSearch để kiểm chứng thật 30 dự báo với dữ
   liệu thực tế.
5. Tích hợp bản distilled vào hệ thống Knowledge Base chính
   (`system-relationship-intelligence/vietnam-blog-hypothesis-registry-2026-07.md`), theo khung
   MERGE/LINK/EXTEND/ARCHIVE — không tạo trùng lặp với `theory-library.md`,
   `evidence-and-validation-framework.md`, `vietnam-dependency-network.md`.

## Nguyên tắc dùng dữ liệu này

Toàn bộ nội dung trong `vn-eco/` là **Alternative Analytical Source, không phải Ground Truth** —
đúng tinh thần yêu cầu ban đầu. Không có claim nào ở đây được coi là đã kiểm chứng chỉ vì nó nằm
trong một file có cấu trúc — chỉ 30 dự báo trong `synthesis_prediction_evaluation.md` Part 1 đã được
đối chiếu thật với thực tế (qua WebSearch); phần còn lại vẫn ở tier Hypothesis hoặc thấp hơn, cần
kiểm chứng với IMF/World Bank/GSO/SBV/BIS trước khi dùng cho bất kỳ quyết định thật nào.
