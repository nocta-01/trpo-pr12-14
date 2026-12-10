<template>
  <div class="filter-panel">
    <!-- Мы жестко задали фильтры, так как в новом датасете нет filters.json -->
    <button 
      :class="{ active: modelValue === 'all' }"
      @click="$emit('update:modelValue', 'all')"
    >Все</button>
    <button 
      :class="{ active: modelValue === 'active' }"
      @click="$emit('update:modelValue', 'active')"
    >Выполненные</button>
    <button 
      :class="{ active: modelValue === 'inactive' }"
      @click="$emit('update:modelValue', 'inactive')"
    >В работе</button>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true
  }
})
defineEmits(['update:modelValue'])
</script>

<style scoped>
.filter-panel { margin-bottom: 20px; display: flex; gap: 10px; }
.filter-panel button { padding: 8px 16px; border: 1px solid #ccc; background: white; border-radius: 4px; cursor: pointer; }
.filter-panel button.active { background: #3182ce; color: white; border-color: #3182ce; }
</style>