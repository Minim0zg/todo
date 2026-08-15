<script setup> 
import {ref} from 'vue'
const props = defineProps({
    task: Object
})

const emit = defineEmits(['delete','save','toggle'])
const deleteTask = () =>{
    emit('delete', props.task.id)
}

const toggle = () => {
    emit('toggle', props.task.id)
}

const saveTask = () => {
    emit('save', props.task.id, editingText.value)
    isEditingTodo.value = false
    editingText.value = ''
}
const isEditingTodo = ref(false)
const editingText = ref('')

const editingTitle = () =>{
  isEditingTodo.value = true
  editingText.value = props.task.title
}

const cancelTaskChange = () =>{
  isEditingTodo.value = false
}
</script>

<template>
  <li class="task">
        
    <div class="task-content"v-if="!isEditingTodo"  @dblclick="editingTitle">
      <div class="task-text">
      <input class="check-box" type="checkbox"
        :checked="props.task.completed"
        @change="toggle"
      >

      <span v-if="task.completed">
        <s>{{ props.task.title }}</s> 
      </span>
        
      <span v-else>
        {{ props.task.title }} 
      </span>
      </div>
      <button @click="deleteTask()">
        Delete
        </button>
    </div>
    
    <div v-else class="task.editing">
      <input v-model="editingText">
      <button @click="saveTask()">
        Save
      </button>
      <button @click="cancelTaskChange()">
        Cansel
      </button>

    </div>

  </li>
</template>

<style scoped>

.task {
  width: 500px;
  display: flex;
  align-items: center;
}

.task-content {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
  border: 2px solid black;
  padding: 5px;
}
.task-text {
  display: flex;
  gap: 10px;
  align-items: center;
}

button {
  padding: 3px 6px;
  background-color: rgb(252, 252, 252);
  color: rgb(7, 7, 7);
  border-radius: 0;
  font-size: 12px;
}
button:hover{
  background-color: rgb(7, 7, 7);
  color: rgb(252, 252, 252);
}


.task-info {
  display: flex;
  flex: 1;
}
.check-box{
  background-color: rgb(7, 7, 7);
}

.task-info span {
  overflow-wrap: break-word;
}
</style>