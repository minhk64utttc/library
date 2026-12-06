<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <footer class="reader-footer">
    <div class="reader-footer__main">
      <section class="reader-footer__identity" aria-label="Thông tin thư viện">
        <img src="/img/utc-logo.png" alt="Trường Đại học Giao thông Vận tải" width="92" height="64" />
        <div>
          <p class="reader-footer__eyebrow">TRƯỜNG ĐẠI HỌC GIAO THÔNG VẬN TẢI</p>
          <h2>Trung tâm Thông tin - Thư viện</h2>
          <p>Không gian tra cứu, mượn trả và khai thác học liệu phục vụ học tập, giảng dạy, nghiên cứu.</p>
        </div>
      </section>

      <nav class="reader-footer__column" aria-label="Tài nguyên thư viện">
        <h3>Tài nguyên</h3>
        <RouterLink to="/search">Tra cứu tài liệu</RouterLink>
        <RouterLink to="/digital/library">Học liệu số</RouterLink>
        <a href="https://lib.utc.edu.vn/noi-quy/quy-%C4%91%E1%BB%8Bnh-s%E1%BB%AD-d%E1%BB%A5ng-th%C6%B0-vi%E1%BB%87n" target="_blank" rel="noreferrer">Quy định thư viện <span aria-hidden="true">↗</span></a>
      </nav>

      <nav class="reader-footer__column" aria-label="Dịch vụ bạn đọc">
        <h3>Dịch vụ bạn đọc</h3>
        <RouterLink to="/me/loans">Đang mượn</RouterLink>
        <RouterLink to="/me/reservations">Đặt trước</RouterLink>
        <RouterLink to="/me/fines">Khoản phạt</RouterLink>
        <RouterLink to="/me/digital">Hồ sơ học liệu số</RouterLink>
      </nav>

      <section class="reader-footer__contact" aria-label="Liên kết thư viện">
        <p class="reader-footer__eyebrow">KẾT NỐI</p>
        <h3>Cần thêm thông tin?</h3>
        <p>Xem thông báo, hướng dẫn và thông tin phục vụ trên website chính thức của Thư viện UTC.</p>
        <a class="reader-footer__official" href="https://lib.utc.edu.vn/" target="_blank" rel="noreferrer">
          Website Thư viện UTC <span aria-hidden="true">↗</span>
        </a>
      </section>
    </div>

    <div class="reader-footer__bottom">
      <div><span class="reader-footer__dot" aria-hidden="true"></span><span>Thư viện · Trường Đại học Giao thông Vận tải</span></div>
      <RouterLink to="/search">Về đầu trang <span aria-hidden="true">↑</span></RouterLink>
    </div>
  </footer>
</template>

<style scoped>
.reader-footer { width: 100%; margin-top: auto; color: #35445d; background: #f2f5fa; border-top: 3px solid var(--gold); }
.reader-footer__main { display: grid; width: calc(100% - 64px); max-width: 1440px; grid-template-columns: minmax(260px, 1.55fr) repeat(2, minmax(150px, .8fr)) minmax(230px, 1.2fr); gap: clamp(24px, 4vw, 60px); margin: 0 auto; padding: 38px 0 34px; }
.reader-footer__identity { display: flex; align-items: flex-start; gap: 16px; }
.reader-footer__identity img { flex: 0 0 auto; width: 92px; height: 64px; padding: 4px; object-fit: contain; background: #fff; border: 1px solid #e3e8f0; border-radius: 8px; }
.reader-footer__eyebrow { margin: 0 0 8px; color: #776626; font-size: .64rem; font-weight: 750; letter-spacing: .1em; line-height: 1.5; }
.reader-footer h2 { margin: 0 0 8px; color: #14264f; font-size: .98rem; line-height: 1.35; }
.reader-footer h3 { margin: 0 0 13px; color: #14264f; font-size: .84rem; }
.reader-footer__identity div > p:last-child, .reader-footer__contact > p:not(.reader-footer__eyebrow) { max-width: 35ch; margin: 0; color: #66758b; font-size: .75rem; line-height: 1.65; }
.reader-footer__column { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
.reader-footer__column a { color: #53647c; font-size: .76rem; line-height: 1.4; text-decoration: none; transition: color .15s ease; }
.reader-footer__column a:hover { color: #173771; text-decoration: underline; text-underline-offset: 3px; }
.reader-footer__column a:focus-visible, .reader-footer__official:focus-visible, .reader-footer__bottom a:focus-visible { outline: 3px solid #c59f2b; outline-offset: 3px; border-radius: 3px; }
.reader-footer__contact .reader-footer__eyebrow { margin-bottom: 6px; }
.reader-footer__official { display: inline-flex; align-items: center; gap: 8px; margin-top: 13px; padding: 8px 11px; color: #fff; background: #19366f; border: 1px solid #19366f; border-radius: 7px; font-size: .72rem; font-weight: 650; text-decoration: none; transition: background-color .15s ease, transform .15s ease; }
.reader-footer__official:hover { background: #254780; transform: translateY(-1px); }
.reader-footer__bottom { display: flex; min-height: 50px; align-items: center; justify-content: space-between; gap: 14px; padding: 10px max(32px, calc((100% - 1440px) / 2)); color: #dbe3f3; background: #14264f; font-size: .69rem; }
.reader-footer__bottom > div { display: inline-flex; align-items: center; gap: 9px; }
.reader-footer__dot { width: 7px; height: 7px; background: #d5b33d; border-radius: 50%; }
.reader-footer__bottom a { color: #fff; text-decoration: none; }
.reader-footer__bottom a:hover { text-decoration: underline; text-underline-offset: 3px; }
@media (max-width: 1000px) { .reader-footer__main { grid-template-columns: minmax(240px, 1.3fr) repeat(2, minmax(140px, .8fr)); gap: 28px; }.reader-footer__contact { grid-column: 1 / -1; padding-top: 20px; border-top: 1px solid #d9e0eb; } }
@media (max-width: 650px) { .reader-footer__main { width: calc(100% - 36px); grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 26px 20px; padding: 28px 0; }.reader-footer__identity, .reader-footer__contact { grid-column: 1 / -1; }.reader-footer__identity { gap: 12px; }.reader-footer__identity img { width: 76px; height: 54px; }.reader-footer__contact { padding-top: 18px; }.reader-footer__bottom { align-items: flex-start; flex-direction: column; padding: 13px 18px; } }
@media (max-width: 380px) { .reader-footer__main { grid-template-columns: 1fr; }.reader-footer__column { grid-column: 1 / -1; } }
@media (prefers-reduced-motion: reduce) { .reader-footer__column a, .reader-footer__official { transition: none; }.reader-footer__official:hover { transform: none; } }
</style>
