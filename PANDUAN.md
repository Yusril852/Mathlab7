# Pemasangan

## 1. Cadangkan dulu (sebelum 20 Desember)
Ekspor data di Firebase Console > Realtime Database > Export JSON. Simpan di tempat pribadi.

## 2. Situs
Unggah `index.html` yang baru.

## 3. Jadwal hapus (GitHub Actions)
1. Taruh `hapus.js` di akar repo, `hapus-data.yml` di `.github/workflows/` pada branch utama.
2. Firebase Console > Project settings > Service accounts > Generate new private key.
3. GitHub > Settings > Secrets and variables > Actions > buat secret `SERVICE_ACCOUNT` berisi seluruh isi JSON. Jangan pernah commit berkas kunci itu.
4. Tab Actions > Run workflow untuk uji coba. Log menampilkan jumlah entri, tanpa menghapus.

## 4. Rules Firebase untuk wali kelas
Tambahkan di dalam `rules.mathlab7`, tanpa menghapus aturan yang sudah ada:

```json
"jadwal": {
  ".read": true,
  "$kelas": {
    ".write": "auth != null && auth.token.email_verified === true && (auth.token.email === 'ysril852@gmail.com' || root.child('mathlab7/wali').child(auth.token.email.replace('.', ',')).val() === $kelas)"
  }
}
```

Jika aturan di level `mathlab7` atau di atasnya sudah mengizinkan tulis untuk semua, pembatasan ini tidak berlaku.

Daftarkan wali kelas di Database (titik pada email diganti koma):

`mathlab7/wali/budi@gmail,com` = `"smp_negeri_3_patebon__7a"`

Satu email untuk satu kelas. Aktifkan login Google di Firebase Authentication.
