// Chạy trong thư mục dat-com-trua:  node sua-header.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const PAGE = 'app/page.js';
const dung = (m) => { console.log(m); process.exit(1); };
if (!existsSync(PAGE)) dung('Sai thư mục. Hãy cd vào dat-com-trua.');
const goc = readFileSync(PAGE, 'utf8');
if (goc.includes("from './Header'")) dung('Đã sửa rồi, không cần chạy lại.');

const dong = goc.split('\n');
let dau = dong.findIndex((d) => d.includes('28px 16px'));
while (dau >= 0 && !/<(div|header)\b/.test(dong[dau])) dau--;
if (dau < 0) dung('Không tìm thấy phần đầu trang. Hãy gửi file app/page.js.');
const the = dong[dau].match(/<(div|header)\b/)[1];
let sau = 0, cuoi = -1;
for (let i = dau; i < dong.length; i++) {
  sau += (dong[i].match(new RegExp(`<${the}\\b`, 'g')) || []).length;
  sau -= (dong[i].match(new RegExp(`</${the}>`, 'g')) || []).length;
  sau -= (dong[i].match(new RegExp(`<${the}\\b[^<]*/>`, 'g')) || []).length;
  if (sau === 0) { cuoi = i; break; }
}
if (cuoi < 0) dung('Không tìm thấy chỗ kết thúc. Hãy gửi file app/page.js.');
dong.splice(dau, cuoi - dau + 1, dong[dau].match(/^\s*/)[0] + '<Header />');

let moi = dong.join('\n').replace('<div key={m.anh}',
  "<div key={m.anh} data-ten={Object.values(m).join(' ').toLowerCase()}");
const nhap = "import Header from './Header';";
moi = /^['"]use client['"];?/.test(moi)
  ? moi.replace(/^(['"]use client['"];?)/, `$1\n${nhap}`)
  : `${nhap}\n${moi}`;

const HEADER = `'use client';
import { useState } from 'react';

// Chỉ điền đánh giá THẬT, ví dụ '4.9 (500+ đánh giá)'. Để trống thì ẩn.
const DANH_GIA = '';

export default function Header() {
  const [tim, setTim] = useState('');
  const q = tim.trim().toLowerCase().replace(/["\\\\\\\\]/g, '');
  const nhan = { borderRadius: 999, padding: '6px 16px', fontWeight: 700, fontSize: 14 };

  return (
    <div style={{ width: 'calc(100% - 32px)', maxWidth: 1100, margin: '20px auto', padding: 28,
      boxSizing: 'border-box', borderRadius: 24, color: '#fff',
      background: 'linear-gradient(120deg, #c9541a, #ee8f45)', boxShadow: '0 10px 24px #c9541a40' }}>
      {q && <style>{'[data-ten]:not([data-ten*="' + q + '"]){display:none!important}'}</style>}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20 }}>
        <div style={{ fontSize: 52, width: 90, height: 90, borderRadius: 20, background: '#fff6ea',
          border: '4px solid #ffc66b', display: 'grid', placeItems: 'center' }}>🍱</div>
        <div style={{ flex: 1, minWidth: 220 }}>
          <h1 style={{ margin: 0, fontSize: 'clamp(26px, 5vw, 44px)' }}>CƠM TRƯA NGON</h1>
          <p style={{ margin: '6px 0 0', opacity: 0.9 }}>Nóng hổi mỗi ngày • Giao tận bàn 🛵</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
          <span style={{ ...nhan, background: '#2fae55' }}>● Đang mở cửa</span>
          {DANH_GIA && <span style={{ ...nhan, background: '#ffd978', color: '#5a3200' }}>⭐ {DANH_GIA}</span>}
        </div>
      </div>
      <input value={tim} onChange={(e) => setTim(e.target.value)} aria-label="Tìm món ăn"
        placeholder="🔍 Tìm món ăn (cơm, bún, mì...)"
        style={{ width: '100%', boxSizing: 'border-box', marginTop: 22, padding: '14px 18px',
          fontSize: 16, borderRadius: 14, border: '1px solid #ffffff80',
          background: '#fff', color: '#3a2415' }} />
    </div>
  );
}
`;

writeFileSync('page-truoc-header-moi.txt', goc);
writeFileSync('app/Header.js', HEADER);
writeFileSync(PAGE, moi);
console.log('Đã sửa xong phần đầu trang.');
