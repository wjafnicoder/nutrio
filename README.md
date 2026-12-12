# Nutrio (PWA)

Calorie and protein tracker that runs as its own app on iPhone. No server, no login. All data stays on the phone.

## Pasang kat GitHub Pages (percuma)

1. Buat akaun kat github.com kalau belum ada.
2. Tekan + (atas kanan) > New repository. Nama: nutrio. Pilih Public. Tekan Create repository.
3. Tekan "uploading an existing file". Pilih semua 10 fail dalam folder ni (index.html, styles.css, app.js, sw.js, manifest.webmanifest dan 5 fail .png). README tak payah. Tekan Commit changes.
4. Pergi Settings > Pages. Bawah Branch, pilih main dan folder / (root). Tekan Save.
5. Tunggu 1 hingga 2 minit. Link app jadi https://NAMA-GITHUB-KAU.github.io/nutrio/

Repo public tunjuk kod app je. Data makan dan berat kau tak pernah masuk GitHub.

## Susun atur (v2.4)

- Today: tajuk Today, bar makro (karbo, protein, lemak) dengan kcal dimakan / target, kad makan besar dengan ikon lukis, kad Upcoming untuk makan seterusnya, nota dari Nutrio, 2 idea makan (tekan + untuk terus log), dan tile Streak, Calorie bank, Goal, Eating out.
- Tekan kad makan untuk buka detail: bahan, kcal, suis Show macros, butang Add to dan hati (simpan ke My Foods).
- Bar "I ate…" kat bawah buka chat. Butang ⇅ tukar antara Today dan Week. Butang + untuk Snap, Add food, Weight, Food ideas, Eating out.
- Week: penyata gaya resit (minggu, bulan atau tahun), nota minggu dan kad berat.
- Menu (…) atas kanan: Week, Day by day, My Foods, Body, Settings, sorok kalori.
- Nama kau untuk avatar: Body > Your profile.

## Kunci app (PIN + Face ID)

- Settings > App lock > Lock Nutrio with a PIN. Pilih PIN 4 hingga 6 digit.
- Lepas tu boleh hidupkan Unlock with Face ID. PIN tetap boleh guna kalau Face ID gagal.
- App minta PIN bila dibuka, dan bila kau balik selepas lebih seminit.
- Ni cuma halang orang yang pegang phone kau masa tak berkunci. Data tak di-encrypt.
- Lupa PIN: satu-satunya cara ialah reset app (taip RESET), dan semua data dalam phone hilang. Jadi Export backup selalu.

## Guna chat

Tekan bar "I ate…" kat bawah. App dalam English, tapi kau boleh taip dalam BM atau English:

- `nasi lemak telur + teh o ais` atau `2 roti canai, kopi o` untuk log makan (tekan Log it pada kad)
- `berat 74.6` untuk berat badan
- `this week` untuk ringkasan minggu
- `baki`, `cadang makan`, `mamak`, `bank`, `streak`, `undo`, `tolong`

Makanan yang app tak kenal: dia tanya nak simpan sebagai makanan baru atau key in sendiri. Boleh juga taip nombor terus, contoh `burger 650kcal 30p`.

## Snap gambar makanan (pilihan, percuma)

Butang + > Snap (atau kamera dalam chat) guna Gemini dari Google, dengan key kau sendiri.

1. Buka https://aistudio.google.com/apikey dan sign in dengan akaun Google.
2. Tekan Create API key. Copy key tu.
3. Dalam Nutrio, Settings > Photo snap, paste key, tekan Simpan.

Key duduk dalam telefon ni je. Dia tak masuk GitHub, tak masuk kod dan tak masuk backup.
Tier percuma ada had sehari. Google boleh guna apa yang kau hantar untuk tambah baik produk dia, jadi hantar gambar makanan je.

## Bank kalori dan mod mamak

- Bank kalori: hari yang kau makan bawah target simpan sampai 300 kcal (boleh tukar 200 hingga 500) ke bank minggu tu, maksimum 1,000. Hari lebih makan guna bank. Reset setiap Isnin.
- Mod mamak: pilih jenis kedai (mamak, nasi campur, kopitiam, gerai pagi). App susun menu ikut baki kcal dan protein kau. Tekan untuk log.

## Letak kat home screen iPhone

1. Buka link tadi dalam Safari.
2. Tekan butang Share > Add to Home Screen > Add.
3. Buka Nutrio dari home screen.

## Bawa data dari Nutrio lama

1. Dalam Nutrio lama (dalam Claude), pergi Settings > Export backup. Simpan fail ke Files.
2. Buka Nutrio baru DARI HOME SCREEN (bukan Safari, sebab iPhone asingkan data dua tempat tu).
3. Pergi Settings > Import backup dan pilih fail tadi.

Buat Export backup sekali-sekala dalam app baru juga. Kalau padam app dari home screen, data dalam tu hilang sekali.

## Update app nanti

Upload fail baru ke repo yang sama (replace). Tukar nombor CACHE dalam sw.js (sekarang nutrio-v2.4.2) supaya iPhone ambil versi baru. Tutup app habis (swipe keluar) dan buka semula.

Ikon home screen cuma bertukar lepas kau buang dan tambah semula app, dan itu padam data dalam app. Export backup dulu, kemudian Import semula.
