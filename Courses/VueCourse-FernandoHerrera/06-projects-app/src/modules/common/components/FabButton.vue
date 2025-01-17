<template>
  <button @click="$emit('click')" :class="['btn btn-circle btn-secondary fixed bottom-10 right-10', position]">
   <slot />
  </button>
</template>

<script setup lang="ts">
interface Props {
    position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
}

withDefaults(defineProps<Props>(), {
    position: 'bottom-right'
})

defineEmits(['click'])
</script>

<style scoped></style>
