<template>
  <div class="app">
    <PostForm />
    <PostItem v-for="post in store.posts" :key="post.id" :post="post" />

    <p v-if="store.posts.length === 0" class="empty">Постов пока нет</p>
  </div>
</template>

<script setup lang="ts">
import { useDiaryStore } from '@/stores/diary'
import PostForm from './components/PostForm.vue'
import PostItem from './components/PostItem.vue'

const store = useDiaryStore()
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #fff;
}

.app {
  max-width: 700px;
  margin: 40px auto;
  padding: 0 16px;
}

h1 {
  margin-bottom: 20px;
}

.empty {
  color: #999;
  text-align: center;
  margin-top: 20px;
}
</style>