# -*- coding: utf-8 -*-
"""Self-test cho scan_actions_bar (R-area-08/09) — chạy tay khi sửa regex."""
import importlib.util
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("audit", HERE / "audit_screen_shell.py")
audit = importlib.util.module_from_spec(spec)
sys.modules["audit"] = audit
spec.loader.exec_module(audit)

BAD = '''<template #actions>
  <nts-button text="A" variant="primary" @click="() => vm.x()"/>
  <nts-button text="B" variant="primary" @click="() => vm.y()"/>
  <nts-button text="Mo Ma tran (DATA-01)" @click="() => vm.goToDataMatrix()"/>
  <nts-button text="T" :variant="c ? 'primary' : 'default'" @click="() => vm.t()"/>
  <span class="x-badge">ok</span>
</template>'''

GOOD = '''<template #actions>
  <nts-button text="A" variant="primary" @click="() => vm.x()"/>
  <nts-button text="B" @click="() => vm.y()"/>
  <div class="uk-app-page-actions__nav">
    <nts-link-button :action="() => vm.goToDataMatrix()">Ma tran du lieu</nts-link-button>
  </div>
</template>'''


BODY_BAD = '''<template>
  <app-page-layout>
    <template #actions>
      <nts-button text="A" variant="primary" @click="() => vm.x()"/>
    </template>
    <div class="x-tabs">
      <nts-button text="Tab 1" :variant="vm.activeTab === 'a' ? 'primary' : 'default'" @click="() => vm.setTab('a')"/>
    </div>
    <table class="x-table"><tbody><tr><td>1</td></tr></tbody></table>
  </app-page-layout>
</template>'''

BODY_GOOD = '''<template>
  <app-page-layout :tabs="shellTabs" :tab="vm.activeTab" @update:tab="onTab">
    <template #actions>
      <nts-button text="A" variant="primary" @click="() => vm.x()"/>
    </template>
    <nts-grid-list width="100%" :columns="cols" :data-source="rows" primary-key="id"/>
  </app-page-layout>
</template>'''


def rules(src: str) -> set[str]:
    return {f.rule for f in audit.scan_actions_bar("x/999/a/index.vue", "B", src)}


def body_rules(src: str) -> set[str]:
    return {f.rule for f in audit.scan_body_layout("x/999/a/index.vue", "B", src)}


def main() -> None:
    got = rules(BAD)
    want = {
        "AP-21-multi-primary",
        "AP-22-nav-as-button",
        "AP-22-screen-code-label",
        "AP-23-toggle-primary",
        "AP-24-badge-in-actions",
    }
    assert want <= got, f"thieu detector: {want - got}"
    assert not rules(GOOD), f"false positive: {rules(GOOD)}"

    got_body = body_rules(BODY_BAD)
    want_body = {"AP-fake-tab-body", "AP-raw-table"}
    assert want_body <= got_body, f"thieu detector body: {want_body - got_body}"
    assert not body_rules(BODY_GOOD), f"false positive body: {body_rules(BODY_GOOD)}"

    assert audit.SELF_MADE_SPLIT.search("    grid-template-columns: 1fr 1fr;")
    assert not audit.SELF_MADE_SPLIT.search("    grid-template-columns: 1fr 2fr;")

    print("OK - 7 detector bat dung, ban GOOD sach")


if __name__ == "__main__":
    main()
