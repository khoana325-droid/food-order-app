'use client';
import { useState } from 'react';

const NGAN_HANG = 'MB';          // đổi mã ngân hàng của bạn
const SO_TK = '0948301549';      // đổi số tài khoản
const CHU_TK = 'NGUYỄN ANH KHOA';   // đổi tên chủ tài khoản

const MON = [
  { id: 1, ten: 'Cơm gà', gia: 35000, icon: '🍗' },
  { id: 2, ten: 'Cơm sườn', gia: 40000, icon: '🍖' },
  { id: 3, ten: 'Bún bò', gia: 45000, icon: '🍜' },
];
const tien = n => n.toLocaleString('vi-VN') + 'đ';
const nut = { background: '#e8590c', color: '#fff', border: 0, borderRadius: 8, padding: '8px 14px', cursor: 'pointer' };
const tieuDe = { fontSize: 22, fontWeight: 700, margin: '12px 0' };

export default function Home() {
  const [gio, setGio] = useState([]);
  const [ma, setMa] = useState('');
  const tong = gio.reduce((t, m) => t + m.gia, 0);
  const doiGio = g => { setGio(g); setMa(''); };

  return (
    <main style={{ width: '100%', maxWidth: 480, margin: 'auto', padding: 16 }}>
      <h1 style={tieuDe}>🍱 Đặt cơm trưa</h1>
      {MON.map(m => (
        <div key={m.id} style={{ border: '1px solid #ddd', borderRadius: 12, padding: 12, marginBottom: 12 }}>
          <div style={{ fontSize: 48 }}>{m.icon}</div>
          <p style={{ marginBottom: 8 }}><b>{m.ten}</b>: {tien(m.gia)}</p>
          <button style={nut} onClick={() => doiGio([...gio, m])}>+ Thêm vào giỏ</button>
        </div>
      ))}
      <h2 style={tieuDe}>Giỏ: {gio.length} món, {tien(tong)}</h2>
      <div style={{ display: 'flex', gap: 8 }}>
        <button style={nut} onClick={() => doiGio([])}>Xóa giỏ</button>
        <button style={nut} onClick={() => tong && setMa('DH' + Date.now().toString().slice(-6))}>Thanh toán QR</button>
      </div>
      {ma && (
        <div style={{ marginTop: 16 }}>
          <p>Mã đơn {ma}: {tien(tong)}</p>
          <img width="260" alt="Mã QR chuyển khoản"
            src={`https://img.vietqr.io/image/${NGAN_HANG}-${SO_TK}-compact2.png?amount=${tong}&addInfo=${ma}&accountName=${encodeURIComponent(CHU_TK)}`} />
        </div>
      )}
    </main>
  );
}
