<script setup>
import {ref} from 'vue'
const props = defineProps({
    todos: Array,
    err: String
})

const emit = defineEmits(['add'])

const globalTitle = ref('')

const add = () => {
  emit('add', globalTitle.value)
  globalTitle.value = ''
}

</script>

<template>
    <div class="adding-task-main">
      <h2>What needs to be done?</h2> 
      <div class="input-button">
        <div>
          <input
          v-model="globalTitle"
          >
        </div>
        <div>
          <button @click="add">Add</button>
        </div>
      </div>
    <div>{{ err }}</div>
  </div>
</template>

<style scoped>
.adding-task-main {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.input-button{
  display: flex;
  gap: 6px;
}
input{
  padding: 5px 10px;
  font-size: 16px;
  border: 2px solid black;
}

button {
  padding: 5px 10px;
  background-color: rgb(252, 252, 252);
  color: rgb(7, 7, 7);
  border-radius: 0;
  border-radius: 0;
  font-size: 16px;

}
button:hover{
  background-color: rgb(7, 7, 7);
  color: rgb(252, 252, 252);
}
</style>