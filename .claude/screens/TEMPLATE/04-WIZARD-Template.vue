<script lang="ts">
/**
 * TEMPLATE 04: WIZARD Pattern (Multi-step)
 *
 * Sử dụng: Quy trình nhiều bước (Setup, Configure, Confirm)
 *
 * Components:
 * - ScreenLayout: Shell màn hình
 * - AppFormLayout: Form trong mỗi step
 * - NtsButton: Navigation buttons
 */

import { ref, computed } from 'vue';
import { defineScreenRegistration } from 'uk.ui.composition';
import { ScreenModel } from 'screen-runtime';

defineScreenRegistration({
  path: '/view/template/004/',
  layout: { screenTitle: 'WIZARD Pattern Template' }
});

export interface WizardStep {
  id: string;
  label: string;
  completed: boolean;
}

export class WIZARDTemplateVM extends ScreenModel {
  // Steps
  steps: WizardStep[] = [
    { id: 'basic', label: 'Bước 1', completed: false },
    { id: 'config', label: 'Bước 2', completed: false },
    { id: 'confirm', label: 'Bước 3', completed: false },
    { id: 'complete', label: 'Hoàn tất', completed: false },
  ];

  currentStep = ref(0);

  // Form data
  form = ref({
    // Step 1
    name: '',
    code: '',
    // Step 2
    type: '',
    description: '',
    enableNotification: false,
    // Step 3
    confirmData: {},
  });

  // Options
  typeOptions = [
    { value: 'A', label: 'Loại A' },
    { value: 'B', label: 'Loại B' },
    { value: 'C', label: 'Loại C' },
  ];

  // Computed
  isFirstStep = computed(() => this.currentStep.value === 0);
  isLastStep = computed(() => this.currentStep.value === this.steps.length - 1);
  currentStepData = computed(() => this.steps[this.currentStep.value]);

  // Step titles
  stepTitles: Record<string, { title: string; description: string }> = {
    basic: {
      title: 'Bước 1: Thông tin cơ bản',
      description: 'Nhập thông tin cơ bản cho đối tượng mới.',
    },
    config: {
      title: 'Bước 2: Cấu hình',
      description: 'Cấu hình các tùy chọn cho đối tượng.',
    },
    confirm: {
      title: 'Bước 3: Xác nhận',
      description: 'Xem lại thông tin trước khi hoàn tất.',
    },
    complete: {
      title: 'Hoàn tất',
      description: 'Đối tượng đã được tạo thành công.',
    },
  };

  currentTitle = computed(() => {
    const step = this.currentStepData.value;
    return this.stepTitles[step.id]?.title || '';
  });

  currentDescription = computed(() => {
    const step = this.currentStepData.value;
    return this.stepTitles[step.id]?.description || '';
  });

  // Event handlers
  async onNext() {
    if (this.isLastStep.value) {
      await this.onFinish();
    } else {
      // Mark current step as completed
      this.steps[this.currentStep.value].completed = true;
      this.currentStep.value++;
    }
  }

  async onPrev() {
    if (!this.isFirstStep.value) {
      this.currentStep.value--;
    }
  }

  async onFinish() {
    // TODO: Submit form
    console.log('Form data:', this.form.value);
  }

  async onCancel() {
    // TODO: Confirm and close
  }
}
</script>

<template>
  <ScreenLayout>
    <!-- STEP INDICATOR -->
    <div class="wizard-indicator">
      <div
        v-for="(step, index) in vm.steps"
        :key="step.id"
        class="wizard-step"
        :class="{
          'is-completed': step.completed,
          'is-active': index === vm.currentStep,
          'is-pending': index > vm.currentStep,
        }"
      >
        <div class="wizard-step__circle">
          <span v-if="step.completed">✓</span>
          <span v-else>{{ index + 1 }}</span>
        </div>
        <span class="wizard-step__label">{{ step.label }}</span>
      </div>

      <!-- Step connectors -->
      <div
        v-for="(_, index) in vm.steps.slice(0, -1)"
        :key="`line-${index}`"
        class="wizard-step__line"
        :class="{ 'is-completed': vm.steps[index].completed }"
      />
    </div>

    <!-- STEP CONTENT -->
    <div class="wizard-content">
      <h2 class="wizard-content__title">{{ vm.currentTitle }}</h2>
      <p class="wizard-content__description">{{ vm.currentDescription }}</p>

      <!-- STEP 1: Basic Info -->
      <AppFormLayout v-if="vm.currentStep === 0">
        <div class="uk-app-field">
          <NtsFormLabel text="Mã" required/>
          <NtsTextEditor v-model="vm.form.name" width="300"/>
        </div>

        <div class="uk-app-field">
          <NtsFormLabel text="Tên" required/>
          <NtsTextEditor v-model="vm.form.code" width="300"/>
        </div>
      </AppFormLayout>

      <!-- STEP 2: Configuration -->
      <AppFormLayout v-else-if="vm.currentStep === 1">
        <div class="uk-app-field">
          <NtsFormLabel text="Loại" required/>
          <NtsComboBox
            v-model="vm.form.type"
            :options="vm.typeOptions"
            width="200"
          />
        </div>

        <div class="uk-app-field">
          <NtsFormLabel text="Mô tả"/>
          <NtsMultilineEditor v-model="vm.form.description" :rows="4"/>
        </div>

        <div class="uk-app-field">
          <NtsCheckbox v-model="vm.form.enableNotification" text="Bật thông báo"/>
        </div>
      </AppFormLayout>

      <!-- STEP 3: Confirmation -->
      <AppFormLayout v-else-if="vm.currentStep === 2">
        <div class="confirm-section">
          <div class="confirm-item">
            <span class="confirm-label">Mã:</span>
            <span class="confirm-value">{{ vm.form.name }}</span>
          </div>
          <div class="confirm-item">
            <span class="confirm-label">Tên:</span>
            <span class="confirm-value">{{ vm.form.code }}</span>
          </div>
          <div class="confirm-item">
            <span class="confirm-label">Loại:</span>
            <span class="confirm-value">{{ vm.form.type }}</span>
          </div>
        </div>
      </AppFormLayout>

      <!-- STEP 4: Complete -->
      <AppFormLayout v-else-if="vm.currentStep === 3">
        <div class="complete-section">
          <div class="complete-icon">✓</div>
          <h3>Hoàn tất!</h3>
          <p>Đối tượng đã được tạo thành công.</p>
        </div>
      </AppFormLayout>
    </div>

    <!-- FOOTER: Navigation -->
    <template #footer>
      <div class="button-group">
        <NtsButton text="Hủy" @click="vm.onCancel"/>
      </div>
      <div class="button-group">
        <NtsButton
          v-if="!vm.isFirstStep"
          text="← Quay lại"
          @click="vm.onPrev"
        />
        <NtsButton
          v-if="!vm.isLastStep"
          text="Tiếp tục →"
          variant="primary"
          @click="vm.onNext"
        />
        <NtsButton
          v-if="vm.isLastStep"
          text="Hoàn tất"
          variant="primary"
          @click="vm.onFinish"
        />
      </div>
    </template>
  </ScreenLayout>
</template>

<script setup lang="ts">
const vm = new WIZARDTemplateVM();
</script>

<style scoped>
/* Wizard Indicator */
.wizard-indicator {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: var(--uk-app-surface);
  border-bottom: 1px solid var(--uk-app-border);
  position: relative;
}

.wizard-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  z-index: 1;
}

.wizard-step__circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  background: #e0e0e0;
  color: var(--uk-app-text-light);
}

.wizard-step.is-completed .wizard-step__circle {
  background: var(--uk-app-primary);
  color: white;
}

.wizard-step.is-active .wizard-step__circle {
  background: var(--uk-app-primary);
  color: white;
  box-shadow: 0 0 0 4px rgba(25, 115, 181, 0.2);
}

.wizard-step__label {
  font-size: 13px;
  color: var(--uk-app-text-light);
}

.wizard-step.is-active .wizard-step__label {
  color: var(--uk-app-primary);
  font-weight: 500;
}

.wizard-step__line {
  width: 60px;
  height: 2px;
  background: #e0e0e0;
  margin: 0 8px;
  margin-bottom: 24px;
}

.wizard-step__line.is-completed {
  background: var(--uk-app-primary);
}

/* Wizard Content */
.wizard-content {
  padding: 30px;
  max-width: 600px;
  margin: 0 auto;
}

.wizard-content__title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
}

.wizard-content__description {
  color: var(--uk-app-text-light);
  margin-bottom: 24px;
}

/* Confirm Section */
.confirm-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.confirm-item {
  display: flex;
  gap: 16px;
  padding: 12px;
  background: #f5f5f5;
  border-radius: 4px;
}

.confirm-label {
  font-weight: 500;
  min-width: 100px;
}

.confirm-value {
  color: var(--uk-app-text);
}

/* Complete Section */
.complete-section {
  text-align: center;
  padding: 40px;
}

.complete-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #dcfce7;
  color: #166534;
  font-size: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

.complete-section h3 {
  font-size: 20px;
  margin-bottom: 8px;
}

.complete-section p {
  color: var(--uk-app-text-light);
}
</style>
