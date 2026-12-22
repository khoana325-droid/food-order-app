'use client';
import Header from './Header';
import { useState } from 'react';

const NGAN_HANG = 'MB';
const SO_TK = '0948301549';
const CHU_TK = 'NGUYEN ANH KHOA';

// Ảnh: đặt trong thư mục public, tên trùng với "anh" + .jpg (ví dụ public/com-suon.jpg)
// Chưa có ảnh thì tự hiện biểu tượng.
const MON = [
  ['an', 'Cơm sườn nướng', 40000, 'com-suon', '🍖'],
  ['an', 'Cơm gà quay', 40000, 'com-ga', '🍗'],
  ['an', 'Cơm ba rọi', 40000, 'com-ba-roi', '🥓'],
  ['an', 'Cơm chiên', 35000, 'com-chien', '🍛'],
  ['an', 'Bún bò', 45000, 'bun-bo', '🍜'],
  ['an', 'Phở bò', 45000, 'pho-bo', '🍲'],
  ['an', 'Mì xào', 35000, 'mi-xao', '🍝'],
  ['an', 'Bánh mì thịt', 20000, 'banh-mi', '🥖'],
  ['them', 'Cơm thêm', 5000, 'com-them', '🍚'],
  ['them', 'Ốp la', 10000, 'op-la', '🍳'],
  ['them', 'Chả hấp', 12000, 'cha-hap', '🥮'],
  ['them', 'Nem nướng', 18000, 'nem-nuong', '🍢'],
  ['uong', 'Trà đá', 5000, 'tra-da', '🧊'],
  ['uong', 'Trà đào', 25000, 'tra-dao', '🍑'],
  ['uong', 'Trà sữa', 30000, 'tra-sua', '🧋'],
  ['uong', 'Nước ngọt', 15000, 'mirinda', '🥤'],
  ['uong', 'Cà phê sữa', 20000, 'ca-phe', '☕'],
  ['uong', 'Nước cam', 25000, 'nuoc-cam', '🍊'],
  ['uong', 'Sinh tố bơ', 30000, 'sinh-to-bo', '🥑'],
  ['uong', 'Nước dừa', 20000, 'nuoc-dua', '🥥'],
  ['uong', 'Nước ngọt', 15000, 'nuoc-ngot', '🥤'],
].map(([loai, ten, gia, anh, icon]) => ({ loai, ten, gia, anh, icon }));

const NHOM = [['tat-ca', 'Tất cả'], ['an', 'Món chính'], ['them', 'Món thêm'], ['uong', 'Nước uống']];
const tien = n => n.toLocaleString('vi-VN') + 'đ';
const nutTron = mau => ({ width: 34, height: 34, borderRadius: 8, border: 0, background: mau, color: '#fff', fontSize: 22, cursor: 'pointer' });

export default function Home() {
  const [nhom, setNhom] = useState('tat-ca');
  const [gio, setGio] = useState({});
  const [ma, setMa] = useState('');
  const [moGio, setMoGio] = useState(false);
  const [ghiChu, setGhiChu] = useState('');
  const soMon = Object.values(gio).reduce((a, b) => a + b, 0);
  const tong = MON.reduce((t, m) => t + m.gia * (gio[m.anh] || 0), 0);
  const trongGio = MON.filter(m => gio[m.anh] > 0);
  const noiDungDon = () => [
    'Đơn ' + ma,
    ...trongGio.map(m => `- ${m.ten} x ${gio[m.anh]}`),
    'Tổng: ' + tien(tong),
    'Ghi chú: ' + (ghiChu.trim() || 'Không có'),
  ].join('\n');
  const doi = (k, d) => {
    setGio(g => ({ ...g, [k]: Math.max(0, (g[k] || 0) + d) }));
    setMa('');
  };

  return (
    <main style={{ width: '100%', minHeight: '100vh', background: 'transparent', color: '#222', paddingBottom: 100 }}>
      <Header />

      <div style={{ maxWidth: 1100, margin: 'auto', padding: 16 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
          {NHOM.map(([k, t]) => (
            <button key={k} onClick={() => setNhom(k)}
              style={{ padding: '8px 16px', borderRadius: 20, border: '1px solid #e8590c', cursor: 'pointer',
                background: nhom === k ? '#e8590c' : '#fff', color: nhom === k ? '#fff' : '#e8590c' }}>
              {t}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 14 }}>
          {MON.filter(m => nhom === 'tat-ca' || m.loai === nhom).map(m => (
            <div key={m.anh} data-ten={Object.values(m).join(' ').toLowerCase()} style={{ display: 'flex', gap: 14, background: '#fff', borderRadius: 14, padding: 12, boxShadow: '0 2px 8px #0000000f' }}>
              <div style={{ position: 'relative', width: 110, height: 110, flexShrink: 0, borderRadius: '50%', overflow: 'hidden', background: '#ffe8cc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56 }}>
                {m.icon}
                <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(/${m.anh}.jpg)`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div style={{ fontWeight: 600, fontSize: 17 }}>{m.ten}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <b style={{ color: '#e8380d' }}>{tien(m.gia)}</b>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {gio[m.anh] > 0 && (
                      <>
                        <button style={nutTron('#999')} onClick={() => doi(m.anh, -1)}>−</button>
                        <b>{gio[m.anh]}</b>
                      </>
                    )}
                    <button style={nutTron('#3caa4b')} onClick={() => doi(m.anh, 1)}>+</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {moGio && soMon > 0 && (
          <div id="gio-hang" style={{ background: '#fff', borderRadius: 14, padding: 16, marginTop: 24, maxWidth: 480, marginLeft: 'auto', marginRight: 'auto' }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>🛒 Giỏ hàng</h2>
            {trongGio.map(m => (
              <div key={m.anh} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span>{m.ten}<br /><b>{tien(m.gia * gio[m.anh])}</b></span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <button style={nutTron('#999')} onClick={() => doi(m.anh, -1)}>−</button>
                  <b>{gio[m.anh]}</b>
                  <button style={nutTron('#3caa4b')} onClick={() => doi(m.anh, 1)}>+</button>
                </span>
              </div>
            ))}
            <label style={{ display: 'block', fontWeight: 600, margin: '12px 0 6px' }}>📝 Ghi chú cho quán</label>
            <textarea rows={3} maxLength={200} value={ghiChu}
              onChange={e => { setGhiChu(e.target.value); setMa(''); }}
              placeholder="Ví dụ: ít cơm, không hành, ít đá..."
              style={{ width: '100%', border: '1px solid #ccc', borderRadius: 8, padding: 10 }} />
            <p style={{ fontWeight: 700, margin: '10px 0' }}>Tổng: {tien(tong)}</p>
            <button onClick={() => setMa('DH' + Date.now().toString().slice(-6))}
              style={{ width: '100%', background: '#e8590c', color: '#fff', border: 0, borderRadius: 8, padding: 12, cursor: 'pointer' }}>
              Xác nhận và thanh toán QR
            </button>
            {ma && (
              <div style={{ textAlign: 'center', marginTop: 16 }}>
                <pre style={{ textAlign: 'left', whiteSpace: 'pre-wrap', fontFamily: 'inherit', background: 'transparent', borderRadius: 8, padding: 10 }}>{noiDungDon()}</pre>
                <button onClick={() => navigator.clipboard.writeText(noiDungDon()).then(() => alert('Đã sao chép, hãy gửi cho quán'), () => alert('Không sao chép được, hãy chụp màn hình'))}
                  style={{ border: '1px solid #e8590c', color: '#e8590c', background: '#fff', borderRadius: 8, padding: '8px 14px', margin: '8px 0', cursor: 'pointer' }}>
                  Sao chép đơn để gửi quán
                </button>
                <img width="260" alt="Mã QR chuyển khoản" style={{ margin: 'auto' }}
                  src={`https://img.vietqr.io/image/${NGAN_HANG}-${SO_TK}-compact2.png?amount=${tong}&addInfo=${ma}&accountName=${encodeURIComponent(CHU_TK)}`} />
              </div>
            )}
          </div>
        )}
      </div>

      {soMon > 0 && (
        <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, background: '#fff', boxShadow: '0 -2px 10px #0002', padding: 14, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20 }}>
          <b>🛒 {soMon} món: {tien(tong)}</b>
          <button onClick={() => { setMoGio(true); setTimeout(() => document.getElementById('gio-hang')?.scrollIntoView({ behavior: 'smooth' }), 50); }}
            style={{ background: '#e8590c', color: '#fff', border: 0, borderRadius: 8, padding: '10px 18px', cursor: 'pointer' }}>
            Xem giỏ hàng
          </button>
        </div>
      )}
    </main>
  );
}
