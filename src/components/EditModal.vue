<template>
  <div v-if="visible" class="modal-overlay" @click.self="close">
    <div class="modal">
      <textarea v-model="localText" rows="5"></textarea>
      <div class="modal-buttons">
        <button class="btn btn-save" @click="save">Подтвердить</button>
        <button class="btn btn-cancel" @click="close">Закрыть</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  visible: boolean
  text: string
}>()

const emit = defineEmits<{
  (e: 'save', newText: string): void
  (e: 'close'): void
}>()

const localText = ref('')

watch(() => props.visible, (val) => {
  if (val) {
    localText.value = props.text
  }
})

function save() {
  emit('save', localText.value)
}

function close() {
  emit('close')
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.modal {
  background: #fff;
  padding: 24px;
  border-radius: 8px;
  width: 500px;
  max-width: 90%;
}


.modal textarea {
  width: 100%;
  resize: none;
  border: 1px solid #9CA3AF;
  border-radius: 12px;
  padding: 10px 16px;
  font-size: 15px;
  color: #3D4766;
  line-height: 1.5;
  outline: none;
  background: #fff;
  box-sizing: border-box;
  overflow: hidden;
}

.modal-buttons {
  margin-top: 12px;
  display: flex;
  gap: 8px;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 14px;
}

.btn-save {
  background: #060de0;
  color: #fff;
}

.btn-cancel {
  background: #c16862;
  color: #fff;
}
</style>