// Hapus data siswa SMP Negeri 3 Kaliwungu. Tanpa HAPUS=ya hanya menampilkan jumlah.
const admin = require('firebase-admin');
admin.initializeApp({
  credential: admin.credential.cert(JSON.parse(process.env.SERVICE_ACCOUNT)),
  databaseURL: 'https://belajar-12213-default-rtdb.firebaseio.com'
});
const slug = x => ('' + x).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
const kena = k => /^smp(_?n(egeri)?)?_?(3|iii)_kaliwungu$/.test(k.split('__')[0]);
(async () => {
  const db = admin.database(), upd = {};
  for (const n of ['detail', 'ringkas', 'presence']) {
    const data = (await db.ref('mathlab7/' + n).get()).val() || {};
    Object.keys(data).filter(kena).forEach(k => upd[n + '/' + k] = null);
  }
  console.log('Entri cocok:', Object.keys(upd).length);
  if (process.env.HAPUS !== 'ya') return console.log('Uji coba, tidak ada yang dihapus.');
  if (Date.now() < Date.parse('2026-12-20T00:00:00+07:00')) throw new Error('Belum jadwalnya.');
  if (Object.keys(upd).length) await db.ref('mathlab7').update(upd);
  console.log('Selesai dihapus.');
})().then(() => process.exit(0), e => { console.error(e.message); process.exit(1); });
