<script setup lang="ts">
import { RouterView } from 'vue-router';
import ReaderPortalHeader from './ReaderPortalHeader.vue';
import ReaderPortalFooter from './ReaderPortalFooter.vue';
</script>

<template>
  <div class="reader-layout">
    <a class="skip-link" href="#reader-content">Bỏ qua điều hướng</a>
    <ReaderPortalHeader />
    <main id="reader-content" class="reader-layout__main"><RouterView /></main>
    <ReaderPortalFooter />
  </div>
</template>

<style scoped>
.reader-layout { min-height: 100vh; display: flex; flex-direction: column; color: var(--ink); background: var(--canvas); }
.reader-layout__main { width: min(1320px, calc(100% - 48px)); flex: 1; margin: 24px auto 40px; padding: clamp(20px, 2.5vw, 34px); background: #fff; border: 1px solid var(--line); border-radius: 16px; box-shadow: 0 12px 36px #2a42700c; }
@media (max-width: 540px) { .reader-layout__main { width: calc(100% - 20px); margin-block: 12px 26px; padding: 15px; } }
</style>
