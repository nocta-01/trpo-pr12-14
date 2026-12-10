import { describe, it, expect } from 'vitest'
import { sanitizeItems, filterItems } from './dataHelpers'

describe('Data Helpers', () => {
  it('очищает битые данные (B04)', () => {
    const raw = [
      { id: 1, title: "OK", active: true },
      { id: 2, active: false }, // нет title
      { id: 3, title: null, active: true } // title = null
    ]
    const result = sanitizeItems(raw)
    
    expect(result).toHaveLength(3)
    expect(result[1].title).toBe('Без названия')
    expect(result[2].title).toBe('Без названия')
  })

  it('фильтрует по статусу active', () => {
    const items = [
      { id: 1, active: true },
      { id: 2, active: false }
    ]
    expect(filterItems(items, 'active')).toHaveLength(1)
    expect(filterItems(items, 'inactive')).toHaveLength(1)
    expect(filterItems(items, 'all')).toHaveLength(2)
  })
})