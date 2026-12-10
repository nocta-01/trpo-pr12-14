<template>
  <div class="app-container">
    <h1>Менеджер задач (Аудит качества)</h1>

    <!-- Кнопка для проверки битых данных (Дефект B04) -->
    <div style="margin-bottom: 20px; padding: 15px; background: #fff5f5; border: 1px solid #feb2b2; border-radius: 8px;">
      <h3 style="margin-top: 0; color: #c53030;">Проверка отказоустойчивости</h3>
      <p style="font-size: 0.9em; margin-bottom: 10px;">Нажмите кнопку ниже, чтобы загрузить данные с пропущенными полями (B04). Приложение не должно сломаться.</p>
      <button @click="loadBrokenData" class="btn-danger">
        Загрузить битые данные
      </button>
      <button @click="reloadNormalData" class="btn-primary" style="margin-left: 10px;">
        Вернуть нормальные данные
      </button>
    </div>

    <!-- Состояния интерфейса (loading, error, empty) -->
    <div v-if="loading" class="state-message">Загрузка...</div>
    <div v-else-if="error" class="state-message error">{{ error }}</div>
    <div v-else-if="visibleItems.length === 0" class="state-message empty">
      Нет задач по выбранному фильтру.
    </div>

    <!-- Основной контент -->
    <div v-else>
      <FilterPanel v-model="currentFilter" />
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
          @keyup.enter="handleAdd"
        >
        <button @click="handleAdd" class="btn-success">Добавить</button>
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
import itemsData from './data/items.json' // Импортируем нормальные данные для возврата

// Подключаем логику из composable
const { 
  currentFilter, 
  loading, 
  error, 
  visibleItems, 
  addItem, 
  removeItem, 
  toggleStatus,
  loadBrokenData
} = useItems()

// Локальное состояние для формы добавления
const newItemTitle = ref('')
const formError = ref(null)

const handleAdd = () => {
  // Валидация (проверка на пустоту)
  if (!newItemTitle.value.trim()) {
    formError.value = 'Название задачи не может быть пустым'
    return
  }
  
  formError.value = null
  const success = addItem(newItemTitle.value)
  if (success) {
    newItemTitle.value = '' // Очищаем поле после добавления
  }
}

// Функция для возврата нормальных данных (для тестирования)
const reloadNormalData = () => {
  // Перезагружаем страницу, чтобы сбросить состояние composable
  window.location.reload()
}
</script>

<style>
/* Общие стили для приложения */
.app-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: system-ui, -apple-system, sans-serif;
  color: #333;
}

h1 {
  margin-bottom: 20px;
}

/* Стили для плашек состояний */
.state-message {
  padding: 20px;
  text-align: center;
  background: #edf2f7;
  border-radius: 8px;
  font-size: 1.1em;
}
.state-message.error {
  background: #fff5f5;
  color: #e53e3e;
  border: 1px solid #fc8181;
}
.state-message.empty {
  background: #fffff0;
  color: #d69e2e;
  border: 1px solid #f6e05e;
}

/* Форма добавления */
.add-form {
  margin-top: 30px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}
.input-group {
  display: flex;
  gap: 10px;
}
input[type="text"] {
  flex-grow: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1em;
}
.input-error {
  border: 1px solid #e53e3e !important;
  outline: none;
}
.error-text {
  color: #e53e3e;
  font-size: 0.9em;
  margin-top: 8px;
}

/* Кнопки */
button {
  padding: 10px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: opacity 0.2s;
}
button:hover {
  opacity: 0.8;
}
.btn-danger { background: #e53e3e; color: white; }
.btn-primary { background: #3182ce; color: white; }
.btn-success { background: #38a169; color: white; }
</style>