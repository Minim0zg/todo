<script setup>
import {ref, computed} from 'vue'
import TodoItem from './TodoItem.vue'

const props = defineProps({
    todos: Array
})

const emit = defineEmits(['delete','save', 'toggle','clear'])
const deleteTask = (id) => {
    emit('delete', id)
}
const saveTask = (id, newTitle) => {
    emit('save', id, newTitle)
}

const toggle = (id) => {
    emit('toggle', id)
}

const sortType = ref('all')

const sortedTodos = computed(() => {
  if (sortType.value === 'active') {
    return props.todos.filter((todo) => !todo.completed)
  }
  if (sortType.value === 'completed'){
    return props.todos.filter((todo) => todo.completed)
  }
  return props.todos
})
const clearCompleted = () =>{
  emit('clear')
}



</script>

<template>
    <div class="todoListMain">
    <h2>Tasks:</h2>

    <button 
    :class="{ active: sortType=== 'all' }"
    @click="sortType = 'all'">All</button>
    <button 
    :class="{ active: sortType==='active'}"
    @click="sortType = 'active'">Active</button>
    <button 
    :class=" {active: sortType === 'completed'}"
    @click="sortType = 'completed'">Completed</button>
    <div  v-if="sortedTodos.length > 0">
      <div class="items">
        <TodoItem
        v-for="task in sortedTodos"
        :key="task.id"
        :task="task"
        @delete="deleteTask"
        @save="saveTask"
        @toggle="toggle">
        </TodoItem>
      </div>
    <button @click="clearCompleted">Clear Completed</button>
    </div>
    <div v-else>
      No {{ sortType !== 'all' ? sortType : '' }} tasks
    </div>
  </div>
</template>

<style scoped>
button {
  padding: 3px 6px;
  background-color: rgb(252, 252, 252);
  color: rgb(7, 7, 7);
  border-radius: 0;
  border-radius: 0;
  font-size: 12px;

}
button:hover{
  background-color: rgb(7, 7, 7);
  color: rgb(252, 252, 252);
}

h2 {
  display: flex;
  justify-content: center;
}

.items {
  margin-top: 20px;
  margin-bottom: 20px;
}
button.active {
  background-color: rgb(7, 7, 7);
  color: rgb(252, 252, 252);
  border-radius: 0;
  border-radius: 0;
  font-size: 12px;

}

</style>