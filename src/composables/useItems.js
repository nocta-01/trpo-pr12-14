import { ref, computed, onMounted } from 'vue'
import itemsData from '../data/items.json'
import brokenItemsData from '../data/broken_items.json'
import { sanitizeItems, filterItems } from '../utils/dataHelpers'

export function useItems() {
  const items = ref([])
  const currentFilter = ref('all')
  const loading = ref(true)
  const error = ref(null)

  // Загрузка данных
  const loadData = (data) => {
    loading.value = true
    setTimeout(() => {
      try {
        // Применяем очистку данных при загрузке!
        items.value = sanitizeItems(data)
      } catch (e) {
        error.value = 'Ошибка загрузки данных'
      } finally {
        loading.value = false
      }
    }, 300)
  }

  onMounted(() => {
    loadData(itemsData)
  })

  // Вычисляемое свойство для фильтрации
  const visibleItems = computed(() => {
    return filterItems(items.value, currentFilter.value)
  })

  // Метод добавления
  const addItem = (title) => {
    if (!title.trim()) return false;
    const newId = items.value.length ? Math.max(...items.value.map(i => i.id)) + 1 : 1;
    items.value.push({
      id: newId,
      title: title,
      active: false
    })
    return true;
  }

  // Метод удаления
  const removeItem = (id) => {
    items.value = items.value.filter(i => i.id !== id)
  }

  // Метод переключения статуса
  const toggleStatus = (id) => {
    const item = items.value.find(i => i.id === id)
    if (item) {
      item.active = !item.active
    }
  }

  // Метод для тестирования "битых" данных (B04)
  const loadBrokenData = () => {
    loadData(brokenItemsData)
  }

  return {
    items,
    currentFilter,
    loading,
    error,
    visibleItems,
    addItem,
    removeItem,
    toggleStatus,
    loadBrokenData
  }
}