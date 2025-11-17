PROYEK API (mobile)

Pada proyek ini, saya membuat sebuah aplikasi Ionic Vue yang terhubung
dengan backend Node.js dan database MySQL. Tujuan saya adalah membuat
fitur login yang bisa berjalan melalui API yang saya bangun sendiri. Di
awal, saya sempat kesulitan karena aplikasi Ionic saya selalu
menampilkan pesan "Network Error" setiap kali saya mencoba login.
Ternyata masalahnya berasal dari beberapa hal: backend saya hanya
berjalan di localhost, firewall memblokir Node.js, dan axios di frontend
masih mengarah ke http://localhost:3000, padahal Ionic jalan di
localhost:8100 dan harus mengakses backend melalui IP jaringan lokal
komputer saya.

Setelah saya perbaiki, saya mengubah server Express agar mendengarkan
koneksi dari 0.0.0.0, bukan hanya localhost. Saya juga mengizinkan
Node.js lewat firewall, lalu mengganti URL axios menjadi IP komputer
saya sendiri, misalnya http://192.168.0.xx:3000/api/login. Setelah itu,
barulah perangkat yang menjalankan Ionic dapat mengakses backend dengan
benar. Untuk memastikan semuanya berjalan, saya juga mengecek apakah API
sudah bisa diakses lewat browser melalui IP tersebut, dan ternyata
berhasil.

API yang saya buat berfungsi sebagai jembatan antara frontend Ionic dan
MySQL. Saat saya mengirim username dan password dari aplikasi, API
inilah yang mengecek data pengguna di database. Jika username dan
password benar, API akan mengembalikan token JWT, dan aplikasi saya bisa
menyimpan token itu agar user tetap login. Selain login, API ini juga
bisa mengambil data, menambah data, atau menghapus data, semuanya
terhubung langsung ke database MySQL.

Setelah semua langkah itu saya lakukan, akhirnya aplikasi saya bisa
berkomunikasi dengan backend tanpa error. Login berjalan lancar, data
berhasil diambil dari server, dan API yang saya buat benar-benar sudah
berfungsi sesuai kebutuhan saya. Sekarang saya bisa melanjutkan
pengembangan fitur lain dengan sistem yang sudah stabil dan terhubung
sepenuhnya.
