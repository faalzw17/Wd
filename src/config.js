// Semua data undangan ada di sini.
export const CFG = {
  cover: { pria: 'LP ROBERT', wanita: 'KAYLA' },
  tanggal: '10 JANUARI 2027',
  waktuAcara: '2027-01-10T09:00:00+07:00',
  foto: { cover: './foto/cover.webp', pria: './foto/robert.webp', wanita: './foto/kayla.webp' },
  // Tambah/kurangi foto galeri di sini
  galeri: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `./foto/galeri-${n}.webp`),
  musik: './music/lagu.mp3',
  mempelai: [
    { peran: 'The Groom', nama: 'LEO PAT ROBERT', panggilan: 'Robert', anak: 'Putra kedua dari:', ayah: 'Bapak Lilik Gondrong', ibu: 'Ibu Nanik', foto: 'pria' },
    { peran: 'The Bride', nama: 'KAYLA', panggilan: 'Kekey', anak: 'Putri kedua dari:', ayah: 'Bapak Syarjum', ibu: 'Ibu Siti Marlina', foto: 'wanita' },
  ],
  lokasi: {
    nama: 'DUSUN 3 SIDORUKUN',
    alamat: 'GOHOR LAMA, BUKIT BATU, DESA SUMBER MULYO, DUSUN 3 SIDORUKUN.',
    maps: 'https://maps.app.goo.gl/bF7SKrdgUmURg5RQ6',
  },
  acara: [
    { judul: 'AKAD NIKAH', jam: '09.00 – 10.00 WIB' },
    { judul: 'RESEPSI PERNIKAHAN', jam: '10.00 – 22.00 WIB' },
  ],
  cerita: [
    { judul: 'THE FIRST MEETING', sub: 'Awal perkenalan', isi: 'Dulu kami hanyalah dua insan yang tidak saling mengenal, berjalan di jalan masing-masing. Hingga takdir, dengan caranya yang lembut, mempertemukan kami pada waktu yang paling tepat.' },
    { judul: 'GROWING TOGETHER', sub: 'Mulai menjalin hubungan', isi: 'Dari sapaan sederhana tumbuh percakapan panjang. Kami belajar saling mengenal, memahami, dan menerima, lalu membangun hubungan ini dengan penuh ketulusan.' },
    { judul: 'THE BEGINNING OF FOREVER', sub: 'Menuju pernikahan', isi: 'Dengan hati yang mantap dan restu keluarga, kami memutuskan melangkah ke jenjang pernikahan: membangun keluarga dan menjalani kehidupan bersama, dalam suka maupun duka.' },
  ],
}
