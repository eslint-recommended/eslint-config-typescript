<template>
  <p>Hello, {{ name }}!</p>
</template>

<script setup lang="ts">
const { name } = defineProps<{ name: string }>()
</script>
