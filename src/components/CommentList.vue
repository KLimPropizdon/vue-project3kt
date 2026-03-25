<template>
  <div class="comments">
    <div class="comment-add">
      <input
        v-model="newComment"
        placeholder="Новый комментарий..."
        @keyup.enter="add"
      />
      <button class="btn btn-add" @click="add">Добавить</button>
    </div>

    <div v-for="comment in comments" :key="comment.id" class="comment-item">
      <span>{{ comment.text }}</span>
      <button class="btn btn-delete" @click="$emit('deleteComment', comment.id)">
        Удалить
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Comment } from '@/stores/diary'

defineProps<{
  comments: Comment[]
}>()

const emit = defineEmits<{
  (e: 'addComment', text: string): void
  (e: 'deleteComment', commentId: number): void
}>()

const newComment = ref('')

function add() {
  const text = newComment.value.trim()
  if (!text) return
  emit('addComment', text)
  newComment.value = ''
}
</script>

<style scoped>
.comments {
  margin-top: 8px;
  padding: 8px;
  border-top: 1px solid #ccc;
}

.comment-add {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
  
}

.comment-add input {
  flex: 1;
  padding: 6px;
  border: 1px solid #ccc;
  border-radius: 10px;
}

.comment-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 0;
}

.btn {
  padding: 6px 12px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 13px;
}

.btn-add {
  background: #060de0;
  color: #fff;
}

.btn-delete {
  background: #c16862;
  color: #fff;
}
</style>