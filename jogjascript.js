// fungsi untuk tombol di beranda
function sapa() {
  document.getElementById("pesan").innerHTML = "Sugeng rawuh! Selamat menjelajahi budaya Jogja.";
}

// fungsi untuk cek form + simpan ke riwayat
function cekForm() {
  var nama = document.getElementById("nama").value.trim();
  var email = document.getElementById("email").value.trim();
  var isi = document.getElementById("isi").value.trim();

  if (nama == "") {
    alert("Nama harus diisi!");
    return false;
  }

  if (email == "" || email.indexOf("@") == -1) {
    alert("Email tidak valid!");
    return false;
  }

  if (isi == "") {
    alert("Pesan harus diisi!");
    return false;
  }

  // ambil riwayat lama, tambahkan pesan baru di paling atas
  var riwayat = ambilRiwayat();
  riwayat.unshift({
    nama: nama,
    email: email,
    isi: isi,
    waktu: new Date().toLocaleString("id-ID")
  });
  localStorage.setItem("riwayatPesan", JSON.stringify(riwayat));

  alert("Terima kasih " + nama + ", pesan kamu sudah terkirim!");
  document.querySelector("#kontak form").reset();
  tampilkanRiwayat();
  return false; // supaya halaman tidak reload dan riwayat langsung muncul
}

// fungsi untuk mengambil riwayat dari localStorage
function ambilRiwayat() {
  try {
    return JSON.parse(localStorage.getItem("riwayatPesan")) || [];
  } catch (e) {
    return [];
  }
}

// fungsi untuk menampilkan riwayat pesan
function tampilkanRiwayat() {
  var wadah = document.getElementById("daftarPesan");
  if (!wadah) return; // hanya jalan di halaman kontak

  var riwayat = ambilRiwayat();
  var tombolHapus = document.getElementById("tombolHapus");
  wadah.innerHTML = "";

  if (riwayat.length == 0) {
    wadah.innerHTML = '<p class="kosong">Belum ada pesan. Kirim pesan lewat form di atas.</p>';
    tombolHapus.style.display = "none";
    return;
  }

  tombolHapus.style.display = "inline-block";

  for (var i = 0; i < riwayat.length; i++) {
    var p = riwayat[i];

    var kartu = document.createElement("div");
    kartu.className = "kartu-pesan";

    var judul = document.createElement("h4");
    judul.textContent = p.nama + " (" + p.email + ")";

    var waktu = document.createElement("small");
    waktu.textContent = p.waktu;

    var isi = document.createElement("p");
    isi.textContent = p.isi; // textContent supaya tag HTML tidak dijalankan

    kartu.appendChild(judul);
    kartu.appendChild(waktu);
    kartu.appendChild(isi);
    wadah.appendChild(kartu);
  }
}

// fungsi untuk menghapus semua riwayat
function hapusRiwayat() {
  if (confirm("Yakin mau hapus semua riwayat pesan?")) {
    localStorage.removeItem("riwayatPesan");
    tampilkanRiwayat();
  }
}

// tampilkan riwayat saat halaman dibuka
document.addEventListener("DOMContentLoaded", tampilkanRiwayat);