<script setup>
import {onMounted, ref} from 'vue'
import TodoStats from './components/TodoStats.vue'
import AddingTask from './components/AddingTask.vue'
import TodoList from './components/TodoList.vue'
import { getTodos } from './services/todoService.js'

const todos = ref([])

onMounted(async () => {
  todos.value = await getTodos()
})


const err = ref('')

const add = (title) => {
  
  if (title.trim().length > 0) {
    todos.value.push({
    
      id: todos.value.length > 0 ? todos.value[todos.value.length - 1].id + 1 : 1,
      title,
      completed: false,
    })
    err.value = ''
  } else{
    err.value = 'Tittle must not be null!'
  }
}

const toggle = (id) =>{
  todos.value.find((task) => task.id === id).completed = !(todos.value.find((task) => task.id === id).completed)
  console.log(todos.value.find((task) => task.id === id).completed)
}

const deleteTask = (id) => {
  todos.value = todos.value.filter((task) => task.id !== id)
}

const saveTask = (id, newTitle) => {
  todos.value.find((task) => task.id === id).title = newTitle
}

const clearCompleted = () => {
  todos.value = todos.value.filter((task) => !task.completed)
}

</script>

<template>
  <div class="main">
    <div class="adding-task">
      <AddingTask
        :todos="todos"
        :err="err"
        @add="add"
      />
    </div>

    <div class="todo-list">
      <TodoList
        :todos="todos"
        @delete="deleteTask"
        @save="saveTask"
        @toggle="toggle"
        @clear="clearCompleted"
      />
    </div>

    <div class="todo-stats">
      <TodoStats :todos="todos" />
    </div>
  </div>
</template>

<style scoped>
.main {
    min-height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;

    gap: 20px;
}
</style>