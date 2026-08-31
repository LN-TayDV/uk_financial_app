# Component Design Standard

## Rule

Tên component / khối UI **user-facing** phản ánh **khái niệm nghiệp vụ**, không phản ánh kiến trúc AI.

## Cấm (model-shaped)

| Sai |
|-----|
| BeliefCard |
| DeltaPanel / DeltaCard |
| FEKMWidget |
| RadarModel |
| TruthStorePanel (trên UI label) |
| GateBadge (hiện chữ Gate) |

## Đúng (business-shaped)

| Đúng | Câu hỏi nghiệp vụ |
|------|-------------------|
| RiskStatusCard | DN đang ở mức rủi ro nào? |
| EvidenceCard | Dựa trên bằng chứng nào? |
| DecisionChangeCard | So với trước có gì đổi? |
| RecommendationCard | Nên làm gì? |
| ActionTimeline | Việc tiếp theo là gì? |
| ConfidenceCard | Tin cậy đến đâu? |
| FacilityStatusCard | Hạn mức đang thế nào? |

## Mapping kỹ thuật hiện tại

| Source / class (được giữ) | UI block |
|---------------------------|----------|
| `.di-ctx` (`decision-context.js`) | **Decision Context** — mọi màn sâu |
| `#di-home-brief` | Decision Context (entry / expanded) |
| `#OBSERVE-00` `.di-card` | Decision Context đầy đủ |
| `.truth-banner` | Banner minh họa (Business copy only) |
| `.pulse-grid` / `.radar-grid` | **CSS only** — supporting detail |
| `.radar-banner.di-supporting-cue` | Cue phân tích hỗ trợ — không phải nguồn kết luận |

## Decision Context (bắt buộc)

- Component: `DecisionContext` trong `_shared/truth-layer/decision-context.js`
- Contract: `_shared/truth-layer/TRUTH-CONTRACT.md`
- Màn sâu **cấm** hard-code trạng thái / tin cậy / khuyến nghị độc lập khỏi TruthStore

## Khi tạo component mới

1. Đặt tên business.  
2. Copy lấy từ `dictionary.json` / `PresentationModel`.  
3. Không nhận raw `beliefBand` / `FT-VN-*` vào text node — map qua Presentation Model.
