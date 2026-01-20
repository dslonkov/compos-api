<template>
  <div class="task-stats">
    <h2>Статистика</h2>
    <div class="stat-item">
      <span class="label">Всего задач:</span>
      <span class="value">{{ count.total }}</span>
    </div>
    <div class="stat-item">
      <span class="label">Выполнено:</span>
      <span class="value">{{ count.completed }}</span>
    </div>
    <div class="stat-item">
      <span class="label">Осталось:</span>
      <span class="value">{{ count.active }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  count: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.task-stats {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #f9f9f9;
  margin-bottom: 20px;
}

.task-stats h2 {
  margin-top: 0;
}

.stat-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
}

.stat-item:last-child {
  border-bottom: none;
}

.label {
  font-weight: bold;
}

.value {
  color: #42b983;
  font-size: 18px;
}
</style>
