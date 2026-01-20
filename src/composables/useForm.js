import { ref, reactive, computed } from 'vue'

export function useForm() {
  const formData = reactive({
    title: '',
    description: ''
  })

  const errors = reactive({
    title: '',
    description: ''
  })

  const isValid = computed(() => {
    return formData.title.trim() !== '' && errors.title === '' && errors.description === ''
  })

  function validateTitle() {
    if (formData.title.trim() === '') {
      errors.title = 'Название обязательно'
      return false
    }
    if (formData.title.length < 3) {
      errors.title = 'Минимум 3 символа'
      return false
    }
    errors.title = ''
    return true
  }

  function validateDescription() {
    if (formData.description.length > 100) {
      errors.description = 'Максимум 100 символов'
      return false
    }
    errors.description = ''
    return true
  }

  function resetForm() {
    formData.title = ''
    formData.description = ''
    errors.title = ''
    errors.description = ''
  }

  return {
    formData,
    errors,
    isValid,
    validateTitle,
    validateDescription,
    resetForm
  }
}
