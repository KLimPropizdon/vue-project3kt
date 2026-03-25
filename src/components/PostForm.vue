<template>
  <div class="post-form">
    <input
      v-model="newTitle"
      placeholder="Новый пост ... "
      @keyup.enter="add"
    />
    <button class="btn btn-add" @click="add">Добавить пост</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useDiaryStore } from '@/stores/diary'

const store = useDiaryStore()
const newTitle = ref('')

function add() {
  const text = newTitle.value.trim()
  if (!text) return
  store.addPost(text)
  newTitle.value = ''
}
</script>

<style scoped>
.post-form {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  padding: 16px;
  border: 2px solid #917cf0;
  border-radius: 8px;
  background: #ffffff;
}

.post-form input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 10px;
  font-size: 14px;
}

.btn-add {
  padding: 10px 20px;
  background: #060de0;
  color: #fff;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 14px;
}
</style>