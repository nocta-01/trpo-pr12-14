<template>
  <div class="app-container">
    <h1>Менеджер задач (Composition API)</h1>

    <!-- Состояния интерфейса -->
    <div v-if="loading" class="state-message">Загрузка...</div>
    <div v-else-if="error" class="state-message error">{{ error }}</div>
    <div v-else-if="visibleItems.length === 0" class="state-message empty">
      Нет задач по выбранному фильтру.
    </div>

    <div v-else>
      <FilterPanel 
        v-model="currentFilter"
      />
      
      <ItemList 
        :items="visibleItems" 
        @remove="removeItem" 
        @toggle="toggleStatus"
      />
    </div>

    <!-- Форма добавления -->
    <div class="add-form">
      <h3>Добавить задачу</h3>
      <div class="input-group">
        <input 
          v-model="newItemTitle" 
          type="text" 
          placeholder="Название задачи"
          :class="{ 'input-error': formError }"
        >
        <button @click="handleAdd">Добавить</button>
      </div>
      <p v-if="formError" class="error-text">{{ formError }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'
import { useItems } from './composables/useItems'

// Используем наш composable
const { 
  currentFilter, 
  loading, 
  error, 
  visibleItems, 
  addItem, 
  removeItem, 
  toggleStatus 
} = useItems()

// Локальное состояние для формы
const newItemTitle = ref('')
const formError = ref(null)

const handleAdd = () => {
  if (!newItemTitle.value.trim()) {
    formError.value = 'Название задачи не может быть пустым'
    return
  }
  formError.value = null
  const success = addItem(newItemTitle.value)
  if (success) {
    newItemTitle.value = ''
  }
}
</script>

<style>
.app-container { max-width: 800px; margin: 0 auto; padding: 20px; font-family: sans-serif; }
.state-message { padding: 20px; text-align: center; background: #edf2f7; border-radius: 8px; }
.state-message.error { background: #fff5f5; color: #e53e3e; }
.state-message.empty { background: #fffff0; color: #d69e2e; }
.add-form { margin-top: 30px; padding: 20px; background: #f8f9fa; border-radius: 8px; }
.input-group { display: flex; gap: 10px; }
.input-error { border: 1px solid #e53e3e; outline: none; }
.error-text { color: #e53e3e; font-size: 0.9em; margin-top: 5px; }
</style>