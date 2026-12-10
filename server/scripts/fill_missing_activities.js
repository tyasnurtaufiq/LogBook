const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const db = require('../src/config/database');
const { DateTime } = require('luxon');

const ZONE = 'Asia/Jakarta';

const TEMPLATES = [
  {
    title: 'Pengecekan Kabel Ethernet Subbagian Program',
    location: 'Ruang Sub Bagian Program',
    description: 'Pemeriksaan konektivitas kabel UTP Cat6 dan port switch pada meja kerja Subbagian Program.',
    output: 'Seluruh titik jaringan Ethernet Subbagian Program terhubung normal dengan ping stabil.',
    notes: 'Labeling ulang patch cord pada faceplate dinding.'
  },
  {
    title: 'Penggantian Connector RJ45 di Subbagian Umum',
    location: 'Ruang Sub Bagian Umum',
    description: 'Penggantian konektor RJ45 yang klip penguncinya patah dan menyebabkan koneksi PC staf sering terputus.',
    output: 'Koneksi LAN pada PC Subbagian Umum kembali normal dan stabil tanpa packet loss.',
    notes: 'Menggunakan konektor RJ45 Cat6 baru dan dites dengan LAN tester.'
  },
  {
    title: 'Maintenance Jaringan WiFi Subbagian Keuangan',
    location: 'Ruang Sub Bagian Keuangan',
    description: 'Pengecekan kualitas sinyal Access Point, restart perangkat AP, dan pengecekan kestabilan jaringan di ruang Subbagian Keuangan.',
    output: 'Koneksi WiFi dan LAN untuk akses aplikasi keuangan berjalan lancar.',
    notes: 'Channel WiFi disesuaikan agar bebas interferensi.'
  },
  {
    title: 'Optimalisasi WiFi & Manajemen Kabel Ruang Rapat',
    location: 'Ruang Rapat',
    description: 'Pengecekan kekuatan sinyal WiFi, perapian kabel LAN/HDMI meja rapat, dan uji coba koneksi video conference di Ruang Rapat.',
    output: 'Jaringan internet dan WiFi Ruang Rapat siap digunakan untuk agenda rapat daring maupun luring.',
    notes: 'Pengujian ping stabil dengan latency 12 ms dan 0% packet loss.'
  },
  {
    title: 'Instalasi & Pengecekan Jaringan Aula',
    location: 'Aula',
    description: 'Pengecekan jalur kabel UTP menuju Access Point Aula serta pengujian kestabilan koneksi untuk perangkat peserta kegiatan.',
    output: 'Access Point Aula beroperasi optimal dan mampu menampung banyak perangkat simultan.',
    notes: 'Kabel patch cord menuju port dinding dirapikan dengan cable ties.'
  },
  {
    title: 'Maintenance Jaringan Ruang Kepala Bidang DalOps',
    location: 'Ruang Kepala Bidang DalOps',
    description: 'Pengecekan koneksi kabel LAN desktop, WiFi internal, dan pengujian akses internet pada Ruang Kepala Bidang DalOps.',
    output: 'Koneksi LAN & WiFi di Ruang Kepala Bidang DalOps stabil 100% tanpa kendala.',
    notes: 'Posisi kabel di belakang meja kerja dirapikan.'
  },
  {
    title: 'Pengecekan Jaringan Bidang DalOps',
    location: 'Bidang DalOps',
    description: 'Monitoring switch distribusi, pengecekan kabel Ethernet staf, serta pengecekan kestabilan jaringan operasional Bidang DalOps.',
    output: 'Seluruh komputer operasional Bidang DalOps terhubung ke jaringan lokal dan internet.',
    notes: 'Tidak ditemukan port switch yang error.'
  },
  {
    title: 'Maintenance Jaringan Ruang Kepala Bidang Angkutan',
    location: 'Ruang Kepala Bidang Angkutan',
    description: 'Pengecekan konektivitas WiFi dan kabel LAN pada perangkat kerja di Ruang Kepala Bidang Angkutan.',
    output: 'Jaringan internet di Ruang Kepala Bidang Angkutan berjalan cepat dan stabil.',
    notes: 'Firmware Access Point terdekat telah dipastikan versi terbaru.'
  },
  {
    title: 'Penggantian Connector RJ45 di Bidang Angkutan',
    location: 'Bidang Angkutan',
    description: 'Perbaikan kabel LAN meja pelayanan Bidang Angkutan dengan melakukan crimping ulang konektor RJ45 yang longgar.',
    output: 'Koneksi PC staf Bidang Angkutan kembali tersambung normal dan stabil.',
    notes: 'Pengujian ping gateway 0% packet loss.'
  },
  {
    title: 'Maintenance Jaringan Ruang Kepala Bidang Lalu Lintas',
    location: 'Ruang Kepala Bidang Lalu Lintas',
    description: 'Pemeriksaan koneksi internet kabel dan nirkabel serta pengecekan kestabilan akses aplikasi di Ruang Kepala Bidang Lalu Lintas.',
    output: 'Koneksi jaringan Ruang Kepala Bidang Lalu Lintas normal dan siap digunakan.',
    notes: 'Signal strength terukur -52 dBm.'
  },
  {
    title: 'Pengecekan Jaringan Bidang Lalu Lintas',
    location: 'Bidang Lalu Lintas',
    description: 'Pengecekan kabel UTP, port hub/switch meja, dan kualitas sinyal WiFi di area kerja Bidang Lalu Lintas.',
    output: 'Semua titik jaringan Bidang Lalu Lintas aktif dan berjalan lancar.',
    notes: 'Debu pada switch meja dibersihkan untuk menjaga sirkulasi udara.'
  },
  {
    title: 'Maintenance Jaringan Ruang Kepala Bidang Sarpras',
    location: 'Ruang Kepala Bidang Sarpras',
    description: 'Pengecekan kabel Ethernet, pengujian kestabilan koneksi, dan pengecekan konektivitas WiFi Ruang Kepala Bidang Sarpras.',
    output: 'Koneksi internet dan intranet di Ruang Kepala Bidang Sarpras stabil.',
    notes: 'Pengujian koneksi printer jaringan juga berjalan normal.'
  },
  {
    title: 'Maintenance Kabel & WiFi Bidang Sarpras',
    location: 'Bidang Sarpras',
    description: 'Pemeriksaan fisik kabel LAN antar meja staf serta optimalisasi penempatan Access Point di area Bidang Sarpras.',
    output: 'Jaringan LAN dan WiFi Bidang Sarpras beroperasi normal tanpa gangguan.',
    notes: 'Kabel UTP yang tertekuk sudah diluruskan dan diamankan.'
  },
  {
    title: 'Maintenance Jaringan Ruang Kepala Balai PTPAR',
    location: 'Ruang Kepala Balai PTPAR',
    description: 'Pengecekan konektivitas LAN, WiFi, serta kestabilan akses sistem informasi di Ruang Kepala Balai PTPAR.',
    output: 'Koneksi jaringan Ruang Kepala Balai PTPAR stabil dengan latency rendah.',
    notes: 'Pengecekan kabel RJ45 pada wall socket dalam kondisi baik.'
  },
  {
    title: 'Maintenance WiFi & Kabel Jaringan Balai PTPAR',
    location: 'Balai PTPAR',
    description: 'Pengecekan perangkat Access Point, switch distribusi, dan kualitas koneksi internet di lingkungan kerja Balai PTPAR.',
    output: 'Seluruh unit kerja di Balai PTPAR mendapatkan sinyal WiFi dan koneksi LAN yang stabil.',
    notes: 'Monitoring trafik jaringan berjalan normal.'
  },
  {
    title: 'Pengecekan Kabel & Switch Subbagian Program',
    location: 'Ruang Sub Bagian Program',
    description: 'Pemeriksaan kondisi kabel patch cord dan pengujian koneksi internet pada perangkat kerja Subbagian Program.',
    output: 'Koneksi jaringan Subbagian Program stabil dan responsif.',
    notes: 'Port cadangan pada switch meja telah diuji dan berfungsi.'
  },
  {
    title: 'Maintenance Jaringan & Printer LAN Subbagian Umum',
    location: 'Ruang Sub Bagian Umum',
    description: 'Pengecekan IP lokal printer jaringan dan kestabilan kabel Ethernet di area kerja Subbagian Umum.',
    output: 'Akses internet dan sharing printer jaringan Subbagian Umum berjalan lancar.',
    notes: 'IP static printer terverifikasi tidak konflik.'
  },
  {
    title: 'Pengecekan Keamanan Kabel LAN Subbagian Keuangan',
    location: 'Ruang Sub Bagian Keuangan',
    description: 'Pemeriksaan fisik kabel UTP Cat6 dan pengujian kestabilan koneksi untuk aktivitas pelaporan Subbagian Keuangan.',
    output: 'Seluruh workstation Subbagian Keuangan terhubung stabil tanpa putus.',
    notes: 'Konektor RJ45 pada wall outlet dipastikan terpasang rapat.'
  },
  {
    title: 'Maintenance Perangkat Jaringan Ruang Rapat & Aula',
    location: 'Ruang Rapat',
    description: 'Pengecekan konektivitas Access Point dan kabel jaringan pendukung kegiatan presentasi di Ruang Rapat dan Aula.',
    output: 'Jaringan nirkabel dan kabel siap mendukung kegiatan rapat skala besar.',
    notes: 'Pengujian kestabilan koneksi WiFi dan LAN berjalan normal tanpa putus.'
  },
  {
    title: 'Monitoring & Pengecekan Jaringan Bidang DalOps dan Angkutan',
    location: 'Bidang DalOps',
    description: 'Pengecekan berkala jalur distribusi kabel LAN dan konektivitas WiFi antara area Bidang DalOps dan Bidang Angkutan.',
    output: 'Koneksi antar unit berjalan lancar dengan ping stabil < 5 ms ke gateway.',
    notes: 'Monitoring dilakukan tanpa mengganggu aktivitas staf.'
  }
];

async function run() {
  const user = await db('users').first();
  if (!user) throw new Error('User tidak ditemukan!');

  const attendances = await db('attendances')
    .where('user_id', user.id)
    .whereNotIn('status', ['IZIN', 'HARI_LIBUR'])
    .orderBy('work_date', 'asc');

  const existingActs = await db('activities')
    .where('user_id', user.id)
    .select('activity_date');

  const existingDates = new Set(
    existingActs.map((a) =>
      a.activity_date instanceof Date
        ? a.activity_date.toISOString().split('T')[0]
        : String(a.activity_date).split('T')[0]
    )
  );

  const missingAttendances = attendances.filter((att) => {
    const dStr =
      att.work_date instanceof Date
        ? att.work_date.toISOString().split('T')[0]
        : String(att.work_date).split('T')[0];
    return !existingDates.has(dStr);
  });

  if (missingAttendances.length === 0) {
    console.log('Semua tanggal presensi sudah memiliki data kegiatan.');
    process.exit(0);
  }

  console.log(`Ditemukan ${missingAttendances.length} tanggal presensi yang belum memiliki kegiatan.`);

  const toInsert = missingAttendances.map((att, idx) => {
    const dateStr =
      att.work_date instanceof Date
        ? att.work_date.toISOString().split('T')[0]
        : String(att.work_date).split('T')[0];
    const tpl = TEMPLATES[idx % TEMPLATES.length];

    const actDate = DateTime.fromISO(dateStr, { zone: ZONE });
    const minStart = att.check_in_at
      ? Math.max(8 * 60, DateTime.fromJSDate(new Date(att.check_in_at)).setZone(ZONE).hour * 60 + DateTime.fromJSDate(new Date(att.check_in_at)).setZone(ZONE).minute + 5)
      : 8 * 60;
    const defaultEnd = actDate.weekday === 5 ? 14 * 60 + 30 : 16 * 60;
    const maxEnd = att.check_out_at
      ? Math.min(16 * 60, DateTime.fromJSDate(new Date(att.check_out_at)).setZone(ZONE).hour * 60 + DateTime.fromJSDate(new Date(att.check_out_at)).setZone(ZONE).minute)
      : defaultEnd;
    const durChoices = [45, 60, 75, 90, 105, 120];
    const dur = Math.min(durChoices[Math.floor(Math.random() * durChoices.length)], Math.max(30, maxEnd - minStart));
    const sMin = Math.ceil(minStart / 5);
    const sMax = Math.max(sMin, Math.floor((maxEnd - dur) / 5));
    const startMins = (Math.floor(Math.random() * (sMax - sMin + 1)) + sMin) * 5;
    const endMins = Math.min(maxEnd, startMins + dur);

    const startDt = actDate.set({ hour: Math.floor(startMins / 60), minute: startMins % 60, second: 0 });
    const endDt = actDate.set({ hour: Math.floor(endMins / 60), minute: endMins % 60, second: 0 });

    return {
      user_id: user.id,
      activity_date: dateStr,
      start_time: startDt.toFormat('HH:mm'),
      end_time: endDt.toFormat('HH:mm'),
      title: tpl.title,
      location: tpl.location,
      description: tpl.description,
      output: tpl.output,
      status: 'SELESAI',
      notes: tpl.notes,
      created_at: startDt.toJSDate(),
      updated_at: endDt.toJSDate()
    };
  });

  await db('activities').insert(toInsert);
  console.log(`✅ Berhasil menambahkan ${toInsert.length} data kegiatan baru!`);
  console.table(
    toInsert.map((r) => ({
      Tanggal: r.activity_date,
      Jam: `${r.start_time} - ${r.end_time}`,
      Lokasi: r.location,
      Kegiatan: r.title
    }))
  );

  const totalCount = await db('activities').where('user_id', user.id).count('* as total').first();
  console.log(`Total keseluruhan kegiatan di Supabase sekarang: ${totalCount.total}`);
  process.exit(0);
}

run().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
