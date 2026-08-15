<script setup>
import { computed}  from 'vue' 

const props = defineProps({
    todos: Array
})

const totalCount = computed(() => {
  return props.todos.length
})

const activeCount = computed(()=>{
  return (props.todos.filter((task) => !task.completed)).length
})

const completedCount = computed(()=>{
  return (props.todos.filter((task) => task.completed)).length
})

</script>

<template>
    <div>
        <h2>Statistic:</h2>
        <div>Total: {{ totalCount }}</div>
        <div>Active: {{ activeCount }}</div>
        <div>Completed: {{ completedCount }}</div>
  </div>
</template>

<style scoped></style>