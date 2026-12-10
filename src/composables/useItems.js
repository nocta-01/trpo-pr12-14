import { ref, computed, onMounted } from 'vue'
import itemsData from '../data/items.json'

export function useItems() {
  const items = ref([])
  const currentFilter = ref('all')
  const loading = ref(true)
  const error = ref(null)

  // Загрузка данных
  onMounted(() => {
    // Имитация задержки сети
    setTimeout(() => {
      try {
        items.value = itemsData
      } catch (e) {
        error.value = 'Ошибка загрузки данных'
      } finally {
        loading.value = false
      }
    }, 300)
  })

  // Вычисляемое свойство для фильтрации (Composition API)
  const visibleItems = computed(() => {
    if (currentFilter.value === 'all') return items.value;
    if (currentFilter.value === 'active') return items.value.filter(i => i.active);
    if (currentFilter.value === 'inactive') return items.value.filter(i => !i.active);
    return items.value;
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

  // Метод переключения статуса (для кнопки в карточке)
  const toggleStatus = (id) => {
    const item = items.value.find(i => i.id === id)
    if (item) {
      item.active = !item.active
    }
  }

  return {
    items,
    currentFilter,
    loading,
    error,
    visibleItems,
    addItem,
    removeItem,
    toggleStatus
  }
}