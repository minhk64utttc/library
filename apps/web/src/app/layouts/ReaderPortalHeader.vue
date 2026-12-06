<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import AccountMenu from '@/shared/components/AccountMenu.vue';
import NotificationBell from '@/shared/components/NotificationBell.vue';
import { useSessionStore } from '@/features/auth/session.store';

const session = useSessionStore();
const hasStaffWorkspace = computed(() => session.account?.roles.some(role => role !== 'reader') ?? false);
</script>

<template>
  <header class="reader-header">
    <div class="reader-header__inner">
      <RouterLink class="reader-header__brand" to="/search">
        <img src="/img/utc-logo.png" alt="" width="68" height="46" />
        <span><strong>Cổng bạn đọc</strong><small>Thư viện · Đại học Giao thông Vận tải</small></span>
      </RouterLink>
      <nav class="reader-header__nav" aria-label="Điều hướng khu vực bạn đọc">
        <RouterLink to="/search" active-class="reader-header__active">Tra cứu</RouterLink>
        <RouterLink to="/digital/library" active-class="reader-header__active">Học liệu số</RouterLink>
      </nav>
      <div class="reader-header__actions">
        <RouterLink v-if="hasStaffWorkspace" class="reader-header__workspace-link" to="/">Nghiệp vụ thư viện <span aria-hidden="true">→</span></RouterLink>
        <NotificationBell v-if="session.isAuthenticated" />
        <AccountMenu v-if="session.isAuthenticated" :show-workspace-switch="false" />
        <RouterLink v-else class="reader-header__login" :to="{ name: 'login', query: { redirect: '/search' } }">Đăng nhập</RouterLink>
      </div>
    </div>
  </header>
</template>

<style scoped>
.reader-header { width: 100%; background: #fff; border-bottom: 1px solid var(--line); }
.reader-header__inner { display: grid; width: calc(100% - 64px); min-height: 72px; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 20px; margin: 0 auto; }
.reader-header__brand { display: flex; min-width: 0; align-items: center; gap: 12px; color: var(--navy-deep); text-decoration: none; }
.reader-header__brand img { width: 68px; height: 46px; object-fit: contain; }
.reader-header__brand span { display: grid; gap: 2px; }
.reader-header__brand strong { font-size: 1rem; }
.reader-header__brand small { color: var(--muted); font-size: .7rem; }
.reader-header__nav { display: flex; flex-wrap: nowrap; align-items: center; gap: 5px; }
.reader-header__nav > a, .reader-header__login { flex: 0 0 auto; padding: 9px 12px; color: var(--navy); border-radius: 8px; font-size: .82rem; font-weight: 650; text-decoration: none; white-space: nowrap; }
.reader-header__nav > a:hover, .reader-header__login:hover { background: #f4f6fa; }
.reader-header__nav > a.reader-header__active { background: #edf2fa; box-shadow: inset 0 -2px var(--navy); }
.reader-header__actions { display: flex; justify-self: end; align-items: center; gap: 8px; }
.reader-header__workspace-link { display: inline-flex; min-height: 38px; align-items: center; gap: 7px; padding: 8px 12px; color: var(--navy); background: #f6f8fc; border: 1px solid #dce4f0; border-radius: 9px; font-size: .78rem; font-weight: 650; text-decoration: none; white-space: nowrap; transition: background-color .16s ease, border-color .16s ease; }
.reader-header__workspace-link:hover { background: #edf2fa; border-color: #c4d2e5; }
@media (max-width: 900px) { .reader-header__inner { display: flex; width: calc(100% - 36px); flex-wrap: wrap; justify-content: space-between; gap: 6px 16px; padding-block: 10px; }.reader-header__brand { order: 1; }.reader-header__actions { order: 2; }.reader-header__nav { order: 3; width: 100%; flex: 1 0 100%; } }
@media (max-width: 540px) { .reader-header__inner { width: calc(100% - 24px); gap: 6px 10px; }.reader-header__brand { gap: 8px; }.reader-header__brand img { width: 54px; height: 38px; }.reader-header__brand strong { font-size: .92rem; }.reader-header__brand small { max-width: 175px; font-size: .64rem; }.reader-header__nav { gap: 2px; }.reader-header__nav > a { padding: 8px 9px; font-size: .77rem; }.reader-header__workspace-link { min-height: 34px; padding: 6px 8px; font-size: .72rem; } }
@media (max-width: 390px) { .reader-header__brand small { display: none; }.reader-header__actions { gap: 5px; }.reader-header__workspace-link { font-size: 0; }.reader-header__workspace-link span { font-size: .8rem; } }
</style>
