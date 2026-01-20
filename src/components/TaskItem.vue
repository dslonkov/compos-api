<template>
  <div class="task-item" :class="{ completed: task.completed }">
    <div class="task-content">
      <h3>{{ task.title }}</h3>
      <p>{{ task.description }}</p>
    </div>
    <div class="task-actions">
      <button @click="handleToggle">✓</button>
      <button @click="handleDelete">✕</button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['toggle', 'delete'])

function handleToggle() {
  emit('toggle', props.task.id)
}

function handleDelete() {
  emit('delete', props.task.id)
}
</script>

<style scoped>
.task-item {
  display: flex;
  justify-content: space-between;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 10px;
  background: white;
}

.task-item.completed {
  opacity: 0.6;
  text-decoration: line-through;
}

.task-content {
  flex: 1;
}

.task-content h3 {
  margin: 0 0 5px 0;
}

.task-content p {
  margin: 0;
  color: #666;
}

.task-actions {
  display: flex;
  gap: 10px;
}

.task-actions button {
  padding: 5px 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.task-actions button:first-child {
  background: #42b983;
  color: white;
}

.task-actions button:last-child {
  background: #e74c3c;
  color: white;
}
</style>
