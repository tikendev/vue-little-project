<template>
  <div class="flex flex-col h-[100vh]">
    <!-- Top Menu -->
    <top-menu />
    <main class="flex flex-row main">
      <!-- Side Menu -->
      <side-menu />

      <router-view />
    </main>
    <footer-app />
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import TopMenu from '@common/components/TopMenu.vue';
import SideMenu from '@projects/components/SideMenu.vue';
import FooterApp from '@common/components/FooterApp.vue';
</script>

<style scoped>
@reference '@/assets/main.css';

.main {
  margin-inline-end: 1rem;
}
</style>
