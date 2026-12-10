<template>
  <div class="item-card">
    <h3>{{ item.title }}</h3>
    <p>Статус: <strong>{{ item.active ? 'Выполнено' : 'В работе' }}</strong></p>
    
    <button @click="$emit('toggle', item.id)" class="btn-toggle">
      {{ item.active ? 'Отметить невыполненным' : 'Отметить выполненным' }}
    </button>
    <button @click="$emit('remove', item.id)" class="btn-remove">Удалить</button>
  </div>
</template>

<script setup>
// defineProps заменяет блок props из Options API
defineProps({
  item: {
    type: Object,
    required: true
  }
})

// defineEmits заменяет блок emits
defineEmits(['remove', 'toggle'])
</script>

<style scoped>
.item-card {
  border: 1px solid #ccc;
  padding: 15px;
  margin-bottom: 10px;
  border-radius: 8px;
  background: white;
}
button { margin-right: 10px; padding: 5px 10px; border: none; border-radius: 4px; cursor: pointer; }
.btn-toggle { background: #ecc94b; }
.btn-remove { background: #e53e3e; color: white; }
</style>