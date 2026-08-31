# {SCREEN_ID} — Phân tích nghiệp vụ & rủi ro



> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.  

> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md) · Phương pháp: [operation-test-matrix-method.md](../../../../framework/testing/operation-test-matrix-method.md)



---



## 1. Tổng quan nghiệp vụ



### 1.1 Màn hình làm gì



{Mô tả ngắn}



### 1.2 Luồng end-to-end



```

{Load → thao tác → save/export …}

```



---



## 2. Phân tích theo API



### API-01 — {tên}



**Case có thể sai (chưa log task):**



| # | Case | Hậu quả |

|---|------|---------|

| | | |



**Rủi ro khi fix:**



- 



*(Lặp cho từng API)*



---



## 3. FE vs BE validation gap



| Rule | FE | BE | Gap |

|------|:--:|:--:|-----|

| | | | |



---



## 4. Rủi ro Entity



| Entity | PK | Rủi ro khi sửa bậy |

|--------|-----|-------------------|

| | | |



---



## 5. Checklist Coder



- [ ] Đọc §4 trước khi sửa Entity

- [ ] workflow-coder-map 🔒

- [ ] test-matrix TM BA §9

- [ ] test{ScreenId} PASS



---



## 6. Case regression theo loại thay đổi



| Sửa ở | Test bắt buộc | TM (test-matrix §3) |

|-------|---------------|---------------------|

| | | |



---



## 7. Ma trận test theo thao tác



> **File đầy đủ:** [test-matrix.md](./test-matrix.md)



| OP | Thao tác | Bug dự đoán chính | TM đại diện |

|----|----------|-------------------|-------------|

| OP-01 | Load màn | | TM-01-01 |

| | | | |



**BA §9:** repro → OP → TM regression từ test-matrix §3.



---



## 8. Lỗi tiềm ẩn — ưu tiên



| Mức | ID | Mô tả |

|-----|-----|-------|

| 🔴 | | |

| 🟠 | | |



---



*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

