<template>
  <div class="item-list">
    <ItemCard 
      v-for="item in items" 
      :key="item.id" 
      :item="item" 
      @remove="$emit('remove', $event)" 
      @toggle="$emit('toggle', $event)"
    />
  </div>
</template>

<script setup>
import ItemCard from './ItemCard.vue'

defineProps({
  items: {
    type: Array,
    required: true
  }
})

defineEmits(['remove', 'toggle'])
</script>