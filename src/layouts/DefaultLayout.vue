<template>
  <div class="layout">
    <Sidebar />
    <div class="main">
      <slot />
    </div>
  </div>
</template>

<script setup>
import Sidebar from '../components/Sidebar.vue'
</script>

<style scoped>
.layout {
  display: flex;
}
.main {
  flex: 1;
  padding: 20px;
  background-color:rgb(255, 255, 255);
  min-height: 100vh;
}
</style>
