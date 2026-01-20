<script setup>
import { useTasks } from './composables/useTasks'
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'
import TaskStats from './components/TaskStats.vue'

const { 
  tasks, 
  filter, 
  filteredTasks, 
  tasksCount, 
  addTask, 
  toggleTask, 
  deleteTask 
} = useTasks()

function handleAddTask(title, description) {
  addTask(title, description)
}

function handleToggleTask(id) {
  toggleTask(id)
}

function handleDeleteTask(id) {
  deleteTask(id)
}
</script>

<template>
  <div id="app">
    <h1>Менеджер задач</h1>
    <TaskStats :count="tasksCount" />
    <TaskForm @onSubmit="handleAddTask" />
    <TaskList
      :tasks="tasks"
      :filter="filter"
      :filteredTasks="filteredTasks"
      :tasksCount="tasksCount"
      @update:filter="filter = $event"
      @toggle="handleToggleTask"
      @delete="handleDeleteTask"
    />
  </div>
</template>

<style>
#app {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  text-align: center;
  color: #2c3e50;
}
</style>
