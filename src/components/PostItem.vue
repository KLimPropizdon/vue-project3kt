<template>
  <div class="post">
    <p class="post-text">{{ post.title }}</p>

    <div class="post-buttons">
      <button class="btn btn-comments" @click="isShowComments = !isShowComments">
        {{ isShowComments ? 'Скрыть комментарии' : 'Комментарии' }}
        <span class="comment-count">{{ post.comments.length }}</span>
      </button>
      
      <button class="btn btn-edit" @click="isModalOpen = true">Изменить</button>
      <button class="btn btn-delete" @click="store.deletePost(post.id)">Удалить</button>
    </div>

    <CommentList
      v-if="isShowComments"
      :comments="post.comments"
      @addComment="(text: string) => store.addComment(post.id, text)"
      @deleteComment="(cId: number) => store.deleteComment(post.id, cId)"
    />

    <EditModal
      :visible="isModalOpen"
      :text="post.title"
      @save="onSave"
      @close="isModalOpen = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Post } from '@/stores/diary'
import { useDiaryStore } from '@/stores/diary'
import CommentList from './CommentList.vue'
import EditModal from './EditModal.vue'

const props = defineProps<{
  post: Post
}>()

const store = useDiaryStore()

const isShowComments = ref(false)
const isModalOpen = ref(false)

function onSave(newText: string) {
  store.updatePost(props.post.id, newText)
  isModalOpen.value = false
}
</script>

<style scoped>
.post {
  border: 2px solid #917cf0;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  background: #fafafa;
}

.post-text {
  margin: 0 0 12px 0;
  font-size: 15px;
}

.post-buttons {
  display: flex;
  gap: 8px;
}

.btn {
  padding: 8px 14px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 13px;
}

.btn-comments {
  background: #060de0;
  color: #fff;
}

.btn-edit {
  background: #060de0;
  color: #fff;
}

.btn-delete {
  background: #c16862;
  color: #fff;
}
</style>