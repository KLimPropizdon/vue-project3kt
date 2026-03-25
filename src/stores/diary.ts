import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Comment {
  id: number
  text: string
}

export interface Post {
  id: number
  title: string
  comments: Comment[]
}

export const useDiaryStore = defineStore('diary', () => {
  const posts = ref<Post[]>([
    {
      id: 1,
      title: 'Сегодня было замечательное предложение пойти поужинать этим вечером. Главное, чтобы погода была преимущественно теплой.',
      comments: [
        { id: 1, text: 'Самый яркий комментарий в этом посте' },
        { id: 2, text: 'Один из бессмысленный комментарий в этом посте' }
      ]
    },
    {
      id: 2,
      title: 'Краткосрочное вымышленное преломление может выполнять особую роль в пространстве главной роли игрока',
      comments: [
        { id: 1, text: 'Очень научно и непонятно' }
      ]
    }
  ])

  // следующий уникальный id для поста
  let nextPostId = 3

  function addPost(title: string) {
    posts.value.push({
      id: nextPostId++,
      title,
      comments: []
    })
  }

  function deletePost(postId: number) {
    posts.value = posts.value.filter(p => p.id !== postId)
  }

  function updatePost(postId: number, newTitle: string) {
    const post = posts.value.find(p => p.id === postId)
    if (post) {
      post.title = newTitle
    }
  }

  function addComment(postId: number, text: string) {
    const post = posts.value.find(p => p.id === postId)
    if (post) {
      const nextCommentId = post.comments.length > 0
        ? Math.max(...post.comments.map(c => c.id)) + 1
        : 1
      post.comments.push({ id: nextCommentId, text })
    }
  }

  function deleteComment(postId: number, commentId: number) {
    const post = posts.value.find(p => p.id === postId)
    if (post) {
      post.comments = post.comments.filter(c => c.id !== commentId)
    }
  }

  return {
    posts,
    addPost,
    deletePost,
    updatePost,
    addComment,
    deleteComment
  }
})