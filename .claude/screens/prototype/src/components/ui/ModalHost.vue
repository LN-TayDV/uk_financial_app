<template>
    <Teleport to="body">
        <div v-for="(modal, index) in modals" :key="modal.id" class="modal-host-overlay" @click.self="closeModal(index)">
            <div class="modal-host-dialog" @click.stop>
                <slot :name="modal.name" :modal="modal" :index="index">
                    <component
                        :is="modal.component"
                        v-bind="modal.props"
                        v-on="modal.events"
                    />
                </slot>
            </div>
        </div>
    </Teleport>
</template>

<script lang="ts" setup>
import { ref, defineExpose } from 'vue'

interface ModalInstance {
    id: number
    name: string
    component: any
    props: Record<string, any>
    events: Record<string, Function>
    resolve: (value: any) => void
    reject: (reason: any) => void
}

const modals = ref<ModalInstance[]>([])
let nextId = 0

function openModal<T = any>(
    component: any,
    props: Record<string, any> = {},
    events: Record<string, Function> = {},
    name = 'default'
): Promise<T> {
    const id = ++nextId
    return new Promise<T>((resolve, reject) => {
        modals.value.push({
            id,
            name,
            component,
            props,
            events: {
                ...events,
                close: (result?: any) => {
                    events.close?.(result)
                    closeModalById(id, result)
                },
                reject: (reason: any) => {
                    events.reject?.(reason)
                    closeModalById(id, undefined, reason)
                }
            },
            resolve,
            reject
        })
    })
}

function closeModal(index: number, result?: any) {
    const modal = modals.value[index]
    if (modal) {
        modal.resolve(result)
        modals.value.splice(index, 1)
    }
}

function closeModalById(id: number, result?: any, reason?: any) {
    const index = modals.value.findIndex(m => m.id === id)
    if (index !== -1) {
        const modal = modals.value[index]
        if (reason) {
            modal.reject(reason)
        } else {
            modal.resolve(result)
        }
        modals.value.splice(index, 1)
    }
}

function closeAllModals() {
    modals.value.forEach(modal => {
        modal.resolve(undefined)
    })
    modals.value = []
}

defineExpose({
    openModal,
    closeModal,
    closeAllModals,
    modals
})
</script>

<style scoped>
.modal-host-overlay {
    position: fixed;
    inset: 0;
    background: rgba(20, 32, 55, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: var(--space-lg);
    animation: modal-fade-in 0.15s ease-out;
}

@keyframes modal-fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
}

.modal-host-dialog {
    background: var(--card-bg);
    border-radius: var(--radius-lg);
    width: 100%;
    max-width: 560px;
    max-height: 90vh;
    overflow: auto;
    box-shadow: var(--shadow-xl);
    animation: modal-slide-up 0.2s ease-out;
}

@keyframes modal-slide-up {
    from {
        opacity: 0;
        transform: translateY(20px) scale(0.95);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

/* Nested modal stacking */
.modal-host-overlay + .modal-host-overlay {
    z-index: 1100;
}

.modal-host-overlay + .modal-host-overlay + .modal-host-overlay {
    z-index: 1200;
}

@media (max-width: 640px) {
    .modal-host-overlay {
        padding: var(--space-md);
        align-items: flex-end;
    }
    .modal-host-dialog {
        max-height: 85vh;
        border-radius: var(--radius-lg) var(--radius-lg) 0 0;
    }
}
</style>