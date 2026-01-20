<template>
  <div class="task-form">
    <h2>Добавить задачу</h2>
    <div class="form-group">
      <label>Название:</label>
      <input 
        v-model="formData.title"
        @blur="validateTitle"
        type="text"
        placeholder="Введите название"
      />
      <span v-if="errors.title" class="error">{{ errors.title }}</span>
    </div>
    <div class="form-group">
      <label>Описание:</label>
      <textarea 
        v-model="formData.description"
        @input="validateDescription"
        placeholder="Введите описание"
      ></textarea>
      <span v-if="errors.description" class="error">{{ errors.description }}</span>
    </div>
    <button @click="handleSubmit" :disabled="!isValid">Добавить</button>
  </div>
</template>

<script setup>
import { useForm } from '../composables/useForm'

const props = defineProps({
  onSubmit: {
    type: Function,
    required: true
  }
})

const { formData, errors, isValid, validateTitle, validateDescription, resetForm } = useForm()

function handleSubmit() {
  if (validateTitle() && validateDescription()) {
    props.onSubmit(formData.title, formData.description)
    resetForm()
  }
}
</script>

<style scoped>
.task-form {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

input, textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.error {
  color: red;
  font-size: 12px;
  display: block;
  margin-top: 5px;
}

button {
  padding: 10px 20px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>
