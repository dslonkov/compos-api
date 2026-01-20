import { ref, computed, watch } from 'vue'

export function useTasks() {
  const tasks = ref([])
  const filter = ref('all')

  const filteredTasks = computed(() => {
    if (filter.value === 'all') {
      return tasks.value
    }
    if (filter.value === 'completed') {
      return tasks.value.filter(task => task.completed)
    }
    return tasks.value.filter(task => !task.completed)
  })

  const tasksCount = computed(() => {
    return {
      total: tasks.value.length,
      completed: tasks.value.filter(t => t.completed).length,
      active: tasks.value.filter(t => !t.completed).length
    }
  })

  function addTask(title, description) {
    const newTask = {
      id: Date.now(),
      title,
      description,
      completed: false
    }
    tasks.value.push(newTask)
  }

  function toggleTask(id) {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      task.completed = !task.completed
    }
  }

  function deleteTask(id) {
    tasks.value = tasks.value.filter(t => t.id !== id)
  }

  watch(tasks, (newTasks) => {
    console.log('Задач стало:', newTasks.length)
  }, { deep: true })

  return {
    tasks,
    filter,
    filteredTasks,
    tasksCount,
    addTask,
    toggleTask,
    deleteTask
  }
}
