<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import type { Paginated } from '@thu-vien/shared';
import { useSessionStore } from '@/features/auth/session.store';
import { downloadDigitalFile, downloadPublicDigitalFile, listMemberDigitalRecords, listPublicDigitalRecords, type DigitalMemberRecord, type DigitalPublicRecord } from '../api';

const result = ref<Paginated<DigitalPublicRecord> | null>(null);
const session = useSessionStore();
const memberItems = ref<DigitalMemberRecord[]>([]);
const memberPage = ref(1);
const memberTotal = ref(0);
const memberAccess = ref(false);
const query = ref('');
const activeQuery = ref('');
const page = ref(1);
const loading = ref(false);
const downloading = ref('');
const error = ref('');
const pages = computed(() => Math.max(1, Math.ceil((result.value?.total ?? 0) / (result.value?.pageSize ?? 12))));

async function load(nextPage = 1): Promise<void> {
  loading.value = true; error.value = '';
  try {
    result.value = await listPublicDigitalRecords({ page: nextPage, pageSize: 12, q: activeQuery.value || undefined });
    try {
      const members = await listMemberDigitalRecords({ page: memberPage.value, pageSize: 12, q: activeQuery.value || undefined });
      memberAccess.value = true;
      memberItems.value = members.items.filter((item) => item.accessLevel === 'members_only');
      memberTotal.value = members.total;
    } catch {
      memberAccess.value = false;
      memberItems.value = [];
      memberTotal.value = 0;
    }
    page.value = nextPage;
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : 'Không tải được danh mục học liệu số.';
  } finally { loading.value = false; }
}

async function loadMembers(nextPage: number): Promise<void> {
  memberPage.value = nextPage;
  await load(page.value);
}

function search(): void { activeQuery.value = query.value.trim(); memberPage.value = 1; void load(1); }

async function download(record: DigitalPublicRecord): Promise<void> {
  if (downloading.value) return;
  downloading.value = record.submissionCode; error.value = '';
  try {
    const blob = await downloadPublicDigitalFile(record.submissionCode);
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = record.fileName || `${record.submissionCode}.pdf`; anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : 'Không tải được tài liệu.';
  } finally { downloading.value = ''; }
}

async function downloadMember(record: DigitalMemberRecord): Promise<void> {
  if (!record.fileId || downloading.value) return;
  downloading.value = record.submissionCode; error.value = '';
  try {
    const blob = await downloadDigitalFile(record.fileId);
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = record.fileName || `${record.submissionCode}.pdf`; anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : 'Không tải được tài liệu thành viên.';
  } finally { downloading.value = ''; }
}

onMounted(() => void load());
</script>

<template>
  <section class="digital-library" aria-labelledby="digital-library-title">
    <section class="digital-library__hero" aria-label="Tìm học liệu số">
      <header class="digital-library__heading"><p class="eyebrow">Thư viện · Học liệu số</p><h1 id="digital-library-title">Học liệu trong tầm tay</h1><p>Tìm và tải tài liệu số do thư viện và cộng đồng UTC chia sẻ.</p></header>
      <form class="digital-library__search" role="search" @submit.prevent="search"><label for="digital-search">Tìm theo tên tài liệu hoặc tác giả</label><div><input id="digital-search" v-model="query" type="search" placeholder="Nhập tên tài liệu, tác giả…" /><button type="submit" :disabled="loading">{{ loading ? 'Đang tìm…' : 'Tìm học liệu' }}</button></div></form>
    </section>
    <p v-if="error" class="digital-library__error" role="alert">{{ error }}</p>
    <p v-if="loading" class="digital-library__empty" role="status">Đang tìm trong kho học liệu…</p>
    <template v-else-if="result">
      <div class="digital-library__section-heading">
        <div><p class="eyebrow">Truy cập mở</p><h2>Tài liệu công khai</h2></div>
        <span class="digital-library__section-count">{{ result.total }} tài liệu</span>
      </div>
      <div v-if="result.items.length" class="digital-library__grid">
        <article v-for="record in result.items" :key="record.submissionCode" class="digital-record">
          <span class="digital-record__eyebrow">{{ record.submissionCode }}<span v-if="record.publishedYear"> · {{ record.publishedYear }}</span></span>
          <h2>{{ record.title }}</h2>
          <p class="digital-record__author">{{ record.author }}<span v-if="record.department"> · {{ record.department }}</span></p>
          <p class="digital-record__abstract">{{ record.abstract }}</p>
          <div class="digital-record__footer"><span>{{ record.license }}</span><button type="button" :disabled="downloading === record.submissionCode" @click="download(record)">{{ downloading === record.submissionCode ? 'Đang tải…' : 'Tải tài liệu' }}</button></div>
        </article>
      </div>
      <p v-else class="digital-library__empty">Không tìm thấy tài liệu công khai phù hợp với từ khóa này.</p>
      <nav v-if="pages > 1" class="digital-library__pagination" aria-label="Phân trang học liệu số"><button type="button" :disabled="page <= 1" @click="load(page - 1)">Trước</button><span>Trang {{ page }} / {{ pages }}</span><button type="button" :disabled="page >= pages" @click="load(page + 1)">Sau</button></nav>
    </template>
    <section v-if="memberAccess" class="digital-members" aria-labelledby="digital-members-title">
      <div class="digital-library__section-heading digital-library__section-heading--members">
        <div><p class="eyebrow">Dành cho thành viên</p><h2 id="digital-members-title">Học liệu bạn đọc</h2></div>
        <span class="digital-library__section-count">{{ memberTotal }} tài liệu</span>
      </div>
      <p class="digital-members__hint">{{ session.isAuthenticated ? 'Tài liệu hiển thị theo quyền truy cập của tài khoản.' : 'Đăng nhập để xem và tải tài liệu dành cho thành viên.' }}</p>
      <div class="digital-library__grid">
        <article v-for="record in memberItems" :key="record.submissionId" class="digital-record">
          <span class="digital-record__eyebrow">{{ record.submissionCode }}<span v-if="record.publishedYear"> · {{ record.publishedYear }}</span></span>
          <h2>{{ record.title }}</h2>
          <p class="digital-record__author">{{ record.author }}<span v-if="record.department"> · {{ record.department }}</span></p>
          <p class="digital-record__abstract">{{ record.abstract }}</p>
          <div class="digital-record__footer"><span>{{ record.license }} · Thành viên</span><button type="button" :disabled="!record.fileId || downloading === record.submissionCode" @click="downloadMember(record)">{{ downloading === record.submissionCode ? 'Đang tải…' : 'Tải tài liệu' }}</button></div>
        </article>
      </div>
      <p v-if="!memberItems.length" class="digital-library__empty">Không tìm thấy tài liệu thành viên phù hợp với từ khóa này.</p>
      <nav v-if="Math.ceil(memberTotal / 12) > 1" class="digital-library__pagination" aria-label="Phân trang học liệu thành viên">
        <button type="button" :disabled="memberPage <= 1" @click="loadMembers(memberPage - 1)">Trước</button><span>Trang {{ memberPage }} / {{ Math.ceil(memberTotal / 12) }}</span><button type="button" :disabled="memberPage >= Math.ceil(memberTotal / 12)" @click="loadMembers(memberPage + 1)">Sau</button>
      </nav>
    </section>
  </section>
</template>

<style scoped>
.digital-library__hero { display: grid; grid-template-columns: minmax(280px, .8fr) minmax(420px, 1.2fr); align-items: center; gap: clamp(24px, 4vw, 58px); margin-bottom: 30px; padding: clamp(24px, 3.4vw, 42px); background: linear-gradient(115deg, #f1f5fb 0%, #f8faff 70%, #fbf8ec 100%); border: 1px solid #dce5f1; border-left: 4px solid var(--gold); border-radius: 15px; }
.digital-library__heading .eyebrow, .digital-library__section-heading .eyebrow { margin: 0; color: #82702e; font-size: .7rem; font-weight: 750; letter-spacing: .12em; text-transform: uppercase; }
.digital-library__heading h1 { max-width: 12ch; margin: 9px 0 10px; color: var(--navy-deep); font-size: clamp(2rem, 3.4vw, 2.8rem); line-height: 1.08; text-wrap: balance; }
.digital-library__heading > p:last-child { max-width: 46ch; margin: 0; color: var(--muted); line-height: 1.6; }
.digital-library__search { display: grid; gap: 9px; padding: 18px; background: #fff; border: 1px solid #d9e2ef; border-radius: 11px; box-shadow: 0 8px 22px #233b650b; }
.digital-library__search label { color: var(--navy-deep); font-size: .82rem; font-weight: 700; }
.digital-library__search > div { display: flex; gap: 9px; }
.digital-library__search input { flex: 1; min-width: 0; min-height: 48px; padding: 10px 13px; border: 1px solid var(--line); border-radius: 8px; font: inherit; }
.digital-library__search button, .digital-record__footer button { min-height: 42px; padding: 9px 16px; color: white; background: var(--navy); border: 0; border-radius: 8px; font: inherit; font-weight: 650; cursor: pointer; transition: background-color .16s ease, transform .16s ease; }
.digital-library__search button:hover:not(:disabled), .digital-record__footer button:hover:not(:disabled) { background: #172f6c; transform: translateY(-1px); }
.digital-library__search button:disabled, .digital-record__footer button:disabled { opacity: .6; cursor: wait; }
.digital-library__section-heading { display: flex; align-items: end; justify-content: space-between; gap: 18px; margin: 0 0 14px; padding-bottom: 12px; border-bottom: 1px solid var(--line); }
.digital-library__section-heading h2 { margin: 5px 0 0; color: var(--navy-deep); font-size: 1.25rem; }
.digital-library__section-count { flex: 0 0 auto; padding: 6px 11px; color: var(--navy); background: #edf2fa; border-radius: 999px; font-size: .76rem; font-variant-numeric: tabular-nums; }
.digital-library__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; margin-top: 14px; }
.digital-record { display: flex; flex-direction: column; min-height: 228px; padding: 20px; border: 1px solid var(--line); border-radius: 12px; transition: border-color .16s ease, box-shadow .16s ease, transform .16s ease; }
.digital-record:hover { border-color: #bfcee2; box-shadow: 0 9px 24px #233b650b; transform: translateY(-2px); }
.digital-record__eyebrow { color: var(--muted); font-size: .7rem; letter-spacing: .05em; }
.digital-record h2 { margin: 8px 0 5px; color: var(--navy-deep); font-size: 1.03rem; }
.digital-record__author { margin: 0; color: var(--muted); font-size: .79rem; }
.digital-record__abstract { display: -webkit-box; overflow: hidden; margin: 12px 0; color: #40516a; font-size: .84rem; line-height: 1.55; -webkit-box-orient: vertical; -webkit-line-clamp: 3; }
.digital-record__footer { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: auto; padding-top: 14px; border-top: 1px solid var(--line); }
.digital-record__footer span { min-width: 0; color: var(--muted); font-size: .72rem; line-height: 1.45; }
.digital-members { margin-top: 38px; padding-top: 28px; border-top: 1px solid var(--line); }
.digital-library__section-heading--members { margin-bottom: 8px; }
.digital-members__hint { margin: 0 0 14px; color: var(--muted); font-size: .86rem; }
.digital-library__empty { padding: 22px; color: var(--muted); text-align: center; background: #f8faff; border-radius: 9px; }
.digital-library__error { padding: 12px; color: #873535; background: #fff1ef; border-radius: 8px; }
.digital-library__pagination { display: flex; justify-content: center; align-items: center; gap: 14px; margin: 20px 0; color: var(--muted); font-size: .82rem; }
.digital-library__pagination button { min-height: 35px; padding: 5px 11px; }
@media (max-width: 900px) { .digital-library__hero { grid-template-columns: 1fr; gap: 20px; }.digital-library__heading h1 { max-width: none; } }
@media (max-width: 700px) { .digital-library__grid { grid-template-columns: 1fr; }.digital-library__hero { margin-bottom: 24px; padding: 22px; } }
@media (max-width: 450px) { .digital-library__search > div, .digital-record__footer { align-items: stretch; flex-direction: column; }.digital-library__section-heading { align-items: center; }.digital-record__footer button { width: 100%; } }
@media (prefers-reduced-motion: reduce) { .digital-library__search button, .digital-record, .digital-record__footer button { transition: none; }.digital-record:hover, .digital-library__search button:hover { transform: none; } }
</style>
