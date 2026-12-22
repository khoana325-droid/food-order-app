// Chạy trong thư mục dat-com-trua:  node tai-anh.mjs
import { writeFile, readFile, mkdir } from 'node:fs/promises';

// tên file : bài Wikipedia tiếng Anh dùng làm ảnh minh họa
const DS = {
  'com-suon': 'Cơm tấm', 'com-ga': 'Hainanese chicken rice', 'com-ba-roi': 'Pork belly',
  'com-chien': 'Fried rice', 'bun-bo': 'Bún bò Huế', 'pho-bo': 'Pho', 'mi-xao': 'Chow mein',
  'banh-mi': 'Bánh mì', 'com-them': 'Cooked rice', 'op-la': 'Fried egg', 'cha-hap': 'Meatloaf',
  'nem-nuong': 'Nem nướng', 'tra-da': 'Iced tea', 'tra-dao': 'Peach', 'tra-sua': 'Bubble tea',
  'ca-phe': 'Vietnamese iced coffee', 'nuoc-cam': 'Orange juice', 'sinh-to-bo': 'Avocado',
  'nuoc-dua': 'Coconut water', 'nuoc-ngot': 'Soft drink',
};
const headers = { 'User-Agent': 'dat-com-trua-demo/1.0 (hoc tap)' };
const api = async (site, q) => {
  const url = `https://${site}/w/api.php?` + new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', redirects: '1', ...q });
  const r = await fetch(url, { headers });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return (await r.json()).query.pages[0];
};
const sach = s => (s || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

await mkdir('public', { recursive: true });
const nguon = [];
for (const [ten, bai] of Object.entries(DS)) {
  try {
    const p = await api('en.wikipedia.org', { titles: bai, prop: 'pageimages', piprop: 'thumbnail|name', pithumbsize: '500', pilicense: 'free' });
    if (!p.thumbnail) throw new Error('bài không có ảnh tự do');
    const r = await fetch(p.thumbnail.source, { headers });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    await writeFile(`public/${ten}.jpg`, Buffer.from(await r.arrayBuffer()));
    const f = await api('commons.wikimedia.org', { titles: 'File:' + p.pageimage, prop: 'imageinfo', iiprop: 'url|extmetadata' });
    const i = f.imageinfo?.[0], m = i?.extmetadata || {};
    nguon.push(`${ten}.jpg | ${sach(m.Artist?.value)} | ${sach(m.LicenseShortName?.value)} | ${i?.descriptionurl || p.pageimage} | đã thu nhỏ và cắt khi hiển thị`);
    console.log('OK ', ten);
  } catch (e) {
    console.log('BỎ ', ten, '-', e.message);
  }
  await new Promise(xong => setTimeout(xong, 1000));
}
await writeFile('public/nguon-anh.txt', nguon.join('\n'), 'utf8');

// thêm đường dẫn ghi nguồn ảnh vào cuối trang
let trang = await readFile('app/page.js', 'utf8');
if (!trang.includes('nguon-anh.txt')) {
  trang = trang.replace('    </main>', `      <p style={{ textAlign: 'center', fontSize: 12 }}><a href="/nguon-anh.txt">Ảnh minh họa: Wikimedia Commons (nguồn)</a></p>\n    </main>`);
  await writeFile('app/page.js', trang);
}
console.log('Xong:', nguon.length, 'ảnh');
