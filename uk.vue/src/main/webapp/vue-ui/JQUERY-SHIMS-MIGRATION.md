# jQuery Shims Migration Guide

## Current Status

jQuery + jQuery UI vẫn được lazy-load cho một số component. Cần migration hoàn toàn sang pure Vue.

## Components còn dùng jQuery

| Component | File | jQuery Usage | Priority |
|-----------|------|--------------|----------|
| NtsAccordion | `controls/layout/load-accordion.ts` | jQuery UI Accordion | High |
| NtsSortable | `sortable/load-sortable.ts` | jQuery UI Sortable | High |
| NtsDatePicker | `datepicker/load-datepicker.ts` | jQuery UI Datepicker | Medium |
| NtsColorPicker | `colorpicker/load-spectrum.ts` | Spectrum.js | Low |

## Migration Path

### Phase A: Sortable (Priority High)
- Replace jQuery UI Sortable bằng `@vueuse/core` useDraggable hoặc native HTML5 DnD
- Progress: Component đã có `NtsSortableNativeEngine` - cần kiểm tra xem đã dùng chưa

### Phase B: Accordion (Priority High)
- Replace bằng native Vue transitions + CSS
- Component `NtsAccordion` đã là Vue - cần kiểm tra jQuery dependency

### Phase C: DatePicker (Priority Medium)
- Component đã là Vue (`NtsDatePicker.vue`)
- jQuery chỉ dùng cho styling/positioning - có thể loại bỏ

### Phase D: ColorPicker (Priority Low)
- Spectrum.js là standalone library, không cần jQuery
- Chỉ cần ensure Spectrum loaded

## Actions

### Immediate (Low effort)
- [x] Document các file cần migration
- [ ] Kiểm tra `NtsSortableNativeEngine` usage
- [ ] Tạo issue để track migration

### Short-term (1-2 sprints)
- [ ] Migrate Sortable → Native Vue
- [ ] Remove jQuery from DatePicker
- [ ] Test tất cả components sau khi remove jQuery

### Long-term
- [ ] Remove `ensureJQuery` từ index.ts
- [ ] Remove jQuery shim files
- [ ] Remove jQuery bundle from build

## Technical Notes

### How to check if jQuery is still needed
```bash
grep -r "ensureJQuery\|ntsPopup\|ntsError" --include="*.ts" --include="*.vue" vue-ui/src/view/
```

### Vue alternatives
- **Drag & Drop**: `@vueuse/core` useDraggable, or native HTML5 DnD API
- **Accordion**: Vue transitions with height animation
- **DatePicker**: Component đã là Vue, chỉ cần styling

## References
- `vue-ui/src/jquery-shims/` - current shims
- `vue-ui/src/vue/sortable/nts-sortable-native.ts` - native implementation
