<template>
  <div class="filter-panel">
    <button 
      v-for="filter in filters" 
      :key="filter.id"
      :class="{ active: currentFilter === filter.id }"
      @click="$emit('change-filter', filter.id)"
    >
      {{ filter.title }}
    </button>
  </div>
</template>

<script>
export default {
  name: 'FilterPanel',
  props: {
    filters: {
      type: Array,
      required: true
    },
    currentFilter: {
      type: String,
      required: true
    }
  },
  emits: ['change-filter']
}
</script>

<style scoped>
.filter-panel {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
}
.filter-panel button {
  padding: 8px 16px;
  border: 1px solid #ccc;
  background: white;
  border-radius: 4px;
  cursor: pointer;
}
.filter-panel button.active {
  background: #3182ce;
  color: white;
  border-color: #3182ce;
}
</style>