<template>
  <div class="app-container">
    <h1>Менеджер задач (Vue 3)</h1>

    <!-- Состояния интерфейса (Пункт 9) -->
    <div v-if="loading" class="state-message">Загрузка...</div>
    <div v-else-if="error" class="state-message error">{{ error }}</div>
    <div v-else-if="visibleItems.length === 0" class="state-message empty">
      Нет задач по выбранному фильтру.
    </div>

    <!-- Успешное состояние -->
    <div v-else>
      <FilterPanel 
        :filters="filters" 
        :currentFilter="currentFilter" 
        @change-filter="currentFilter = $event" 
      />
      
      <ItemList 
        :items="visibleItems" 
        @remove="removeItem" 
      />
    </div>

    <!-- Форма добавления (Пункт 10) -->
    <div class="add-form">
      <h3>Добавить задачу</h3>
      <div class="input-group">
        <input 
          v-model="newItemTitle" 
          type="text" 
          placeholder="Название задачи"
          :class="{ 'input-error': formError }"
        >
        <button @click="addItem">Добавить</button>
      </div>
      <p v-if="formError" class="error-text">{{ formError }}</p>
    </div>
  </div>
</template>

<script>
import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'
import itemsData from './data/items.json'
import filtersData from './data/filters.json'

export default {
  name: 'App',
  components: {
    FilterPanel,
    ItemList
  },
  data() {
    return {
      items: [],
      filters: filtersData,
      currentFilter: 'all',
      loading: true,
      error: null,
      newItemTitle: '',
      formError: null
    }
  },
  computed: {
    // Фильтрация (Пункт 8)
    visibleItems() {
      if (this.currentFilter === 'all') {
        return this.items;
      }
      return this.items.filter(item => item.status === this.currentFilter);
    }
  },
  methods: {
    // Удаление (Пункт 7)
    removeItem(id) {
      this.items = this.items.filter(item => item.id !== id);
    },
    // Добавление (Пункт 10)
    addItem() {
      if (!this.newItemTitle.trim()) {
        this.formError = 'Название задачи не может быть пустым';
        return;
      }
      this.formError = null;

      const newId = this.items.length ? Math.max(...this.items.map(i => i.id)) + 1 : 1;
      
      this.items.push({
        id: newId,
        title: this.newItemTitle,
        status: 'new',
        priority: 1
      });
      
      this.newItemTitle = '';
    }
  },
  // Имитация загрузки данных (Пункт 5 и Lifecycle)
  mounted() {
    setTimeout(() => {
      this.items = itemsData;
      this.loading = false;
    }, 500); // Задержка 0.5 сек для демонстрации loading
  }
}
</script>

<style>
.app-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: sans-serif;
}
.state-message {
  padding: 20px;
  text-align: center;
  background: #edf2f7;
  border-radius: 8px;
}
.state-message.error { background: #fff5f5; color: #e53e3e; }
.state-message.empty { background: #fffff0; color: #d69e2e; }
.add-form { margin-top: 30px; padding: 20px; background: #f8f9fa; border-radius: 8px; }
.input-group { display: flex; gap: 10px; }
.input-error { border: 1px solid #e53e3e; outline: none; }
.error-text { color: #e53e3e; font-size: 0.9em; margin-top: 5px; }
</style>