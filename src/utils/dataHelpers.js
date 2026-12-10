// src/utils/dataHelpers.js

/**
 * Очищает и нормализует массив элементов.
 * Защищает от "битых" данных (Дефект B04).
 * @param {Array} rawItems - Исходный массив объектов.
 * @returns {Array} - Безопасный массив объектов.
 */
export function sanitizeItems(rawItems) {
  // Если пришел не массив, возвращаем пустой массив
  if (!Array.isArray(rawItems)) {
    return [];
  }
  
  return rawItems
    // Отбрасываем полностью пустые объекты или объекты без id
    .filter(item => item && item.id) 
    .map(item => ({
      id: item.id,
      // Если title пустой, undefined или null, подставляем заглушку
      title: item.title || 'Без названия',
      // Приводим статус к строгому boolean (если undefined, будет false)
      active: Boolean(item.active) 
    }));
}

/**
 * Фильтрует массив элементов по статусу.
 * @param {Array} items - Массив элементов.
 * @param {String} filter - Текущий фильтр ('all', 'active', 'inactive').
 * @returns {Array} - Отфильтрованный массив.
 */
export function filterItems(items, filter) {
  if (filter === 'active') {
    return items.filter(i => i.active);
  }
  if (filter === 'inactive') {
    return items.filter(i => !i.active);
  }
  // Для 'all' или любого другого значения возвращаем всё
  return items; 
}