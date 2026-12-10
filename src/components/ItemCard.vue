<template>
  <div class="item-card">
    <h3>{{ item.title }}</h3>
    <p>Статус: <strong>{{ item.status }}</strong></p>
    <p>Приоритет: <strong>{{ item.priority }}</strong></p>
    <button @click="$emit('remove', item.id)">Удалить</button>
  </div>
</template>

<script>
export default {
  name: 'ItemCard',
  props: {
    item: {
      type: Object,
      required: true
    }
  },
  emits: ['remove']
}
</script>

<style scoped>
.item-card {
  border: 1px solid #ccc;
  padding: 15px;
  margin-bottom: 10px;
  border-radius: 8px;
  background: white;
}
.item-card button {
  background: #e53e3e;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
}
</style>