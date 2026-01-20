<template>
  <div class="task-list">
    <div class="filter-buttons">
      <button 
        v-for="filterOption in filterOptions" 
        :key="filterOption.value"
        @click="$emit('update:filter', filterOption.value)"
        :class="{ active: filter === filterOption.value }"
      >
        {{ filterOption.label }}
      </button>
    </div>
    <div class="stats">
      <span>Всего: {{ tasksCount.total }}</span>
      <span>Выполнено: {{ tasksCount.completed }}</span>
      <span>Активных: {{ tasksCount.active }}</span>
    </div>
    <div v-if="filteredTasks.length === 0" class="empty">
      Нет задач
    </div>
    <TaskItem
      v-for="task in filteredTasks"
      :key="task.id"
      :task="task"
      @toggle="handleToggle"
      @delete="handleDelete"
    />
  </div>
</template>

<script setup>
import TaskItem from './TaskItem.vue'

const props = defineProps({
  tasks: {
    type: Array,
    required: true
  },
  filter: {
    type: String,
    required: true
  },
  filteredTasks: {
    type: Array,
    required: true
  },
  tasksCount: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update:filter', 'toggle', 'delete'])

const filterOptions = [
  { label: 'Все', value: 'all' },
  { label: 'Активные', value: 'active' },
  { label: 'Выполненные', value: 'completed' }
]

function handleToggle(id) {
  emit('toggle', id)
}

function handleDelete(id) {
  emit('delete', id)
}
</script>

<style scoped>
.task-list {
  padding: 20px;
}

.filter-buttons {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.filter-buttons button {
  padding: 8px 16px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
}

.filter-buttons button.active {
  background: #42b983;
  color: white;
}

.stats {
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
  padding: 10px;
  background: #f5f5f5;
  border-radius: 4px;
}

.empty {
  text-align: center;
  padding: 40px;
  color: #999;
}
</style>
