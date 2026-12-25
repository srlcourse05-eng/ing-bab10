/* Seluruh materi dan bank soal.
   Pada soal: j = kunci jawaban, s = pilihan pengecoh, b = pembahasan.
   Urutan pilihan diacak otomatis oleh app.js. */
const DATA_LOKAL = {
  gambar: {
    hero:      { f: 'hero-balap-karung.jpg', d: 'Anak-anak Indonesia melompat dengan kaki di dalam karung di halaman sekolah' },
    banner:    { f: 'banner-permainan.jpg', d: 'Anak-anak bermain berbagai permainan tradisional di halaman sekolah' },
    kartu1:    { f: 'kartu-pertemuan-1.jpg', d: 'Kumpulan alat permainan tradisional di halaman sekolah' },
    kartu2:    { f: 'kartu-pertemuan-2.jpg', d: 'Dua anak berbicara tentang permainan yang disukai' },
    kartu3:    { f: 'kartu-pertemuan-3.jpg', d: 'Seorang anak mewawancarai temannya sambil membawa buku catatan' },
    kartu4:    { f: 'kartu-pertemuan-4.jpg', d: 'Seorang anak presentasi di depan kelas' },
    karung:    { f: 'balap-karung.jpg', d: 'Anak-anak melompat dengan kedua kaki di dalam karung menuju garis akhir' },
    egrang:    { f: 'egrang.jpg', d: 'Anak berjalan di atas dua batang bambu yang memiliki pijakan kaki' },
    congklak:  { f: 'congklak.jpg', d: 'Dua anak duduk berhadapan dengan papan berlubang berisi biji-bijian' },
    gobak:     { f: 'gobak-sodor.jpg', d: 'Dua tim anak di lapangan bergaris, satu tim menjaga garis dan satu tim berusaha lewat' },
    umpet:     { f: 'petak-umpet.jpg', d: 'Seorang anak menutup mata di dekat pohon, teman-temannya bersembunyi' },
    suka:      { f: 'suka-congklak.jpg', d: 'Anak perempuan tersenyum senang sambil memegang biji permainan' },
    tidaksuka: { f: 'tidak-suka.jpg', d: 'Anak laki-laki menggelengkan kepala dengan sopan di dekat karung' },
    tanya:     { f: 'tanya-jawab.jpg', d: 'Dua anak saling bertanya dan menjawab dengan ramah' },
    wawancara: { f: 'wawancara.jpg', d: 'Seorang anak mewawancarai teman di bangku sekolah dan mencatat jawabannya' },
    terimakasih:{ f: 'terima-kasih.jpg', d: 'Dua anak tersenyum dan saling berterima kasih setelah wawancara' },
    presentasi:{ f: 'presentasi.jpg', d: 'Anak berdiri di depan kelas menunjukkan kertas berisi diagram batang' }
  },

  pertemuan: [
  /* ===================== PERTEMUAN 1 ===================== */
  {
    id: 1, judul: 'Traditional Indonesian Games', ringkas: 'Mengenal permainan tradisional, alat, dan cara bermainnya.', gambar: 'kartu1',
    awal: [
      { t: 'pilih', g: 'karung', q: 'Amati gambar. Apa yang sedang dilakukan anak-anak itu?', o: ['Melompat di dalam karung', 'Berenang di kolam', 'Bersepeda di jalan'], c: 'Mereka melompat dengan kaki di dalam karung. Dalam bahasa Inggris, permainan ini disebut sack race.' },
      { t: 'pilih', g: 'congklak', q: 'Benda apa saja yang kamu lihat pada permainan ini?', o: ['Bola dan gawang', 'Papan berlubang dan biji-bijian', 'Raket dan kok'], c: 'Alatnya adalah papan berlubang (board with holes) dan biji (seeds). Permainan ini disebut congklak.' },
      { t: 'pilih', g: 'egrang', q: 'Menurutmu, kemampuan apa yang paling dibutuhkan untuk memainkannya?', o: ['Keseimbangan', 'Menyanyi', 'Menggambar'], c: 'Kamu perlu keseimbangan (balance) agar tidak jatuh saat berjalan di atas bambu.' },
      { t: 'esai', g: 'gobak', q: 'Mengapa permainan ini membutuhkan kerja sama tim? Tulis alasanmu.', c: 'Contoh jawaban: Karena para penjaga harus menutup jalan bersama-sama, dan tim penyerang harus saling membantu mengecoh penjaga.' },
      { t: 'esai', g: 'umpet', q: 'Permainan tradisional apa yang pernah kamu mainkan? Mengapa kamu menyukainya?', c: 'Contoh jawaban: Saya pernah bermain petak umpet. Saya menyukainya karena seru mencari tempat bersembunyi bersama teman.' }
    ],
    materi: [
      { judul: 'Let’s Know Our Games', g: 'banner',
        teks: 'Indonesia memiliki banyak permainan tradisional (traditional games). Permainan ini bisa dimainkan bersama teman di halaman sekolah atau di rumah. Klik setiap kartu untuk membuka nama, arti, dan suaranya.',
        kartu: [ { g: 'karung', en: 'sack race', id: 'balap karung' }, { g: 'egrang', en: 'stilt walking', id: 'egrang' }, { g: 'congklak', en: 'congklak, a traditional board game', id: 'congklak, permainan papan tradisional' }, { g: 'gobak', en: 'Gobak Sodor, a traditional team game', id: 'Gobak Sodor, permainan tim tradisional' }, { g: 'umpet', en: 'hide-and-seek', id: 'petak umpet' } ],
        latih: [ { q: 'Bahasa Inggris dari “petak umpet” adalah …', o: ['hide-and-seek', 'sack race', 'stilt walking'], j: 'hide-and-seek' } ] },
      { judul: 'Sack Race (Balap Karung)', g: 'karung',
        teks: 'Alat: karung. Cara bermain: masukkan kedua kaki ke dalam karung, pegang tepi karung dengan kedua tangan, lalu melompat dari garis mulai (start line) sampai garis akhir (finish line). Pemain yang pertama sampai adalah pemenang. Balap karung sering diadakan saat perayaan 17 Agustus.',
        vocab: [['sack', 'karung'], ['jump', 'melompat'], ['start line', 'garis mulai'], ['finish line', 'garis akhir'], ['winner', 'pemenang']],
        contoh: [['I jump in a sack.', 'Saya melompat di dalam karung.'], ['The first player at the finish line is the winner.', 'Pemain pertama di garis akhir adalah pemenang.']],
        latih: [ { q: 'Lengkapi: I ___ in a sack.', o: ['jump', 'swim', 'sleep'], j: 'jump' } ] },
      { judul: 'Stilt Walking (Egrang)', g: 'egrang',
        teks: 'Alat: dua batang bambu yang panjang, masing-masing memiliki pijakan kaki. Cara bermain: pegang kedua bambu, naik ke pijakan, jaga keseimbangan, lalu melangkah pelan-pelan. Berlatihlah di tanah yang rata dan ditemani orang dewasa.',
        vocab: [['bamboo', 'bambu'], ['footrest', 'pijakan kaki'], ['walk', 'berjalan'], ['balance', 'keseimbangan'], ['step', 'langkah']],
        contoh: [['I walk on bamboo stilts.', 'Saya berjalan di atas egrang bambu.'], ['Keep your balance.', 'Jaga keseimbanganmu.']],
        latih: [ { q: 'Berapa batang bambu yang dipakai satu pemain egrang?', o: ['two', 'one', 'five'], j: 'two' } ] },
      { judul: 'Congklak', g: 'congklak',
        teks: 'Alat: papan berlubang dan biji permainan (kerang kecil atau biji-bijian). Papan yang umum memiliki 7 lubang kecil di setiap sisi dan 1 lubang besar di setiap ujung. Cara bermain: dua pemain bergantian mengambil biji dari satu lubang lalu memasukkannya satu per satu ke lubang berikutnya. Pemain dengan biji terbanyak di lubang besarnya menang.',
        vocab: [['board', 'papan'], ['hole', 'lubang'], ['seed', 'biji'], ['player', 'pemain'], ['turn', 'giliran']],
        contoh: [['Put one seed in each hole.', 'Masukkan satu biji ke setiap lubang.'], ['It is my turn.', 'Sekarang giliran saya.']],
        latih: [ { q: 'Arti kata “seed” adalah …', o: ['biji', 'papan', 'karung'], j: 'biji' } ] },
      { judul: 'Gobak Sodor', g: 'gobak',
        teks: 'Alat: lapangan yang diberi garis-garis kotak. Cara bermain: ada dua tim. Tim penjaga berdiri di garis dan berusaha menyentuh lawan. Tim penyerang berusaha melewati semua garis sampai ujung dan kembali tanpa tersentuh.',
        vocab: [['team', 'tim'], ['line', 'garis'], ['guard', 'penjaga / menjaga'], ['run', 'berlari'], ['touch', 'menyentuh']],
        contoh: [['We play in two teams.', 'Kami bermain dalam dua tim.'], ['The guard stands on the line.', 'Penjaga berdiri di garis.']],
        latih: [ { q: 'Lengkapi: The guard stands on the ___.', o: ['line', 'sack', 'seed'], j: 'line' } ] },
      { judul: 'Hide-and-Seek (Petak Umpet)', g: 'umpet',
        teks: 'Tidak memerlukan alat khusus. Cara bermain: satu anak menjadi pencari (seeker). Ia menutup mata dan berhitung, sementara teman-temannya bersembunyi (hide). Setelah selesai berhitung, ia mencari (seek) mereka. Bersembunyilah hanya di tempat yang aman.',
        vocab: [['hide', 'bersembunyi'], ['seek', 'mencari'], ['count', 'berhitung'], ['seeker', 'pencari'], ['find', 'menemukan']],
        contoh: [['Close your eyes and count to ten.', 'Tutup matamu dan hitung sampai sepuluh.'], ['I can find you!', 'Aku bisa menemukanmu!']],
        latih: [ { q: 'Kata “hide” berarti …', o: ['bersembunyi', 'mencari', 'berhitung'], j: 'bersembunyi' } ] }
    ],
    kuis: [
      { t: 'gambar', g: 'karung', q: 'What game is this?', j: 'sack race', s: ['stilt walking', 'hide-and-seek', 'congklak'], b: 'Anak melompat di dalam karung: sack race (balap karung).' },
      { t: 'gambar', g: 'egrang', q: 'What game is this?', j: 'stilt walking', s: ['sack race', 'Gobak Sodor', 'congklak'], b: 'Berjalan di atas bambu berpijakan adalah stilt walking (egrang).' },
      { t: 'gambar', g: 'congklak', q: 'What game is this?', j: 'congklak', s: ['Gobak Sodor', 'stilt walking', 'hide-and-seek'], b: 'Papan berlubang dan biji adalah alat congklak.' },
      { t: 'gambar', g: 'gobak', q: 'What game is this?', j: 'Gobak Sodor', s: ['sack race', 'congklak', 'hide-and-seek'], b: 'Dua tim di lapangan bergaris memainkan Gobak Sodor.' },
      { t: 'gambar', g: 'umpet', q: 'What game is this?', j: 'hide-and-seek', s: ['stilt walking', 'sack race', 'congklak'], b: 'Ada yang berhitung dan ada yang bersembunyi: hide-and-seek (petak umpet).' },
      { t: 'pg', q: 'Bahasa Inggris dari “balap karung” adalah …', j: 'sack race', s: ['running race', 'board game', 'team game'], b: 'Sack berarti karung dan race berarti balapan.' },
      { t: 'pg', q: 'Arti “stilt walking” adalah …', j: 'egrang', s: ['petak umpet', 'congklak', 'lompat tali'], b: 'Stilt walking adalah berjalan menggunakan egrang.' },
      { t: 'pg', q: 'What do we need to play congklak?', j: 'a board with holes and seeds', s: ['two bamboo poles', 'a big sack', 'a ball and a net'], b: 'Congklak memakai papan berlubang dan biji.' },
      { t: 'pg', q: 'What do we need to play sack race?', j: 'a sack', s: ['seeds', 'a board', 'bamboo stilts'], b: 'Balap karung memakai karung (sack).' },
      { t: 'pg', q: 'Egrang dibuat dari …', j: 'bamboo', s: ['sacks', 'seeds', 'paper'], b: 'Egrang umumnya dibuat dari bambu (bamboo).' },
      { t: 'isi', q: 'In a sack race, players ___ to the finish line.', j: 'jump', s: ['swim', 'sleep', 'sit'], b: 'Peserta balap karung melompat (jump).' },
      { t: 'isi', q: 'In hide-and-seek, the seeker closes his eyes and ___.', j: 'counts', s: ['hides', 'jumps in a sack', 'walks on stilts'], b: 'Pencari menutup mata lalu berhitung (counts).' },
      { t: 'isi', q: 'You need good ___ to walk on stilts.', j: 'balance', s: ['seeds', 'holes', 'sacks'], b: 'Keseimbangan (balance) diperlukan saat memakai egrang.' },
      { t: 'isi', q: 'Gobak Sodor is a traditional ___ game.', j: 'team', s: ['board', 'video', 'card'], b: 'Gobak Sodor dimainkan secara tim.' },
      { t: 'bs', q: 'Congklak is a traditional board game.', j: 'Benar', b: 'Congklak dimainkan di atas papan berlubang.' },
      { t: 'bs', q: 'In a sack race, players run with their feet outside the sack.', j: 'Salah', b: 'Kedua kaki harus berada di dalam karung dan pemain melompat.' },
      { t: 'bs', q: 'In Gobak Sodor, the guards try to touch the other team.', j: 'Benar', b: 'Penjaga berusaha menyentuh pemain lawan yang lewat.' },
      { t: 'bs', q: '“Hide” artinya mencari.', j: 'Salah', b: 'Hide berarti bersembunyi. Mencari adalah seek.' },
      { t: 'pg', q: 'Who is the winner in a sack race?', j: 'The first player at the finish line', s: ['The last player at the finish line', 'The player with the most seeds', 'The player who counts to ten'], b: 'Pemenang adalah yang pertama sampai di garis akhir.' },
      { t: 'pg', q: 'Which game needs two teams and lines on the ground?', j: 'Gobak Sodor', s: ['congklak', 'sack race', 'stilt walking'], b: 'Gobak Sodor memakai lapangan bergaris dan dua tim.' }
    ]
  },

  /* ===================== PERTEMUAN 2 ===================== */
  {
    id: 2, judul: 'Likes and Dislikes', ringkas: 'Menyatakan suka dan tidak suka dengan like, likes, don’t, doesn’t.', gambar: 'kartu2',
    awal: [
      { t: 'pilih', g: 'suka', q: 'Amati wajah anak itu. Bagaimana perasaannya terhadap permainan ini?', o: ['Senang', 'Marah', 'Mengantuk'], c: 'Ia tampak senang. Ia bisa berkata: I like playing congklak.' },
      { t: 'pilih', g: 'tidaksuka', q: 'Anak itu menggelengkan kepala. Kalimat mana yang mungkin ia ucapkan?', o: ['I don’t like playing sack race.', 'I like playing sack race.', 'Good morning, everyone.'], c: 'Menggeleng biasanya berarti tidak suka: I don’t like playing sack race.' },
      { t: 'pilih', g: 'tanya', q: 'Bagaimana cara bertanya “Apakah kamu suka bermain congklak?”', o: ['Do you like playing congklak?', 'What is your name?', 'Where is the congklak?'], c: 'Gunakan Do you like …? Jawabannya: Yes, I do. atau No, I don’t.' },
      { t: 'esai', g: 'umpet', q: 'Permainan apa yang paling kamu sukai? Mengapa?', c: 'Contoh jawaban: Saya suka petak umpet karena seru. I like playing hide-and-seek because it is fun.' },
      { t: 'esai', g: 'tanya', q: 'Jika temanmu tidak menyukai permainan yang kamu sukai, apa yang sebaiknya kamu lakukan? Mengapa?', c: 'Contoh jawaban: Saya menghargainya, karena setiap orang boleh memiliki kesukaan yang berbeda.' }
    ],
    materi: [
      { judul: 'I Like … / I Don’t Like …', g: 'suka',
        teks: 'Gunakan “like” untuk menyatakan suka, dan “don’t like” (do not like) untuk tidak suka. Keduanya dipakai bersama subjek I, you, we, dan they. Setelah like, kata kerja diberi -ing: play → playing.',
        vocab: [['like', 'suka'], ['don’t like', 'tidak suka'], ['play', 'bermain']],
        balon: [['Siti', 'I like playing congklak.', 'Saya suka bermain congklak.', 'suka'], ['Budi', 'I don’t like playing sack race.', 'Saya tidak suka bermain balap karung.', 'tidaksuka']],
        latih: [ { susun: 'I like playing congklak.', arti: 'Saya suka bermain congklak.' }, { susun: 'I don’t like playing sack race.', arti: 'Saya tidak suka bermain balap karung.' } ] },
      { judul: 'She Likes … / He Doesn’t Like …', g: 'umpet',
        teks: 'Untuk satu orang lain (he, she, atau nama orang), like menjadi “likes”. Bentuk tidak sukanya “doesn’t like” (does not like). Ingat: setelah doesn’t, kata like TIDAK diberi -s.',
        vocab: [['she', 'dia (perempuan)'], ['he', 'dia (laki-laki)'], ['likes', 'suka'], ['doesn’t like', 'tidak suka']],
        balon: [['Tentang Dina', 'She likes playing hide-and-seek.', 'Dia suka bermain petak umpet.', 'umpet'], ['Tentang Beni', 'He doesn’t like playing Gobak Sodor.', 'Dia tidak suka bermain Gobak Sodor.', 'gobak']],
        latih: [ { susun: 'She likes playing hide-and-seek.', arti: 'Dia suka bermain petak umpet.' }, { q: 'He ___ like playing Gobak Sodor.', o: ['doesn’t', 'don’t', 'likes'], j: 'doesn’t' } ] },
      { judul: 'Do You Like …?', g: 'tanya',
        teks: 'Untuk bertanya kepada teman, gunakan “Do you like …?”. Jawab singkat dengan “Yes, I do.” jika suka, atau “No, I don’t.” jika tidak suka.',
        vocab: [['Do you like …?', 'Apakah kamu suka …?'], ['Yes, I do.', 'Ya, saya suka.'], ['No, I don’t.', 'Tidak, saya tidak suka.']],
        balon: [['Ayu', 'Do you like playing congklak?', 'Apakah kamu suka bermain congklak?', 'tanya'], ['Made', 'Yes, I do.', 'Ya, saya suka.', 'suka']],
        latih: [ { q: 'A: Do you like playing egrang?  B: Yes, I ___.', o: ['do', 'does', 'am'], j: 'do' }, { q: 'A: ___ you like playing sack race?  B: No, I don’t.', o: ['Do', 'Does', 'Is'], j: 'Do' }, { susun: 'Do you like playing congklak?', arti: 'Apakah kamu suka bermain congklak?' } ] },
      { judul: 'Ringkasan', g: 'kartu2',
        teks: 'I / You / We / They → like, don’t like. He / She / nama orang → likes, doesn’t like.',
        contoh: [['I like playing congklak.', 'Saya suka bermain congklak.'], ['They don’t like playing egrang.', 'Mereka tidak suka bermain egrang.'], ['Rina likes playing congklak.', 'Rina suka bermain congklak.'], ['Beni doesn’t like playing sack race.', 'Beni tidak suka bermain balap karung.']],
        latih: [ { q: 'Rina ___ playing congklak.', o: ['likes', 'like', 'don’t like'], j: 'likes' } ] }
    ],
    kuis: [
      { t: 'isi', q: 'I ___ playing congklak. (suka)', j: 'like', s: ['likes', 'liking', 'doesn’t'], b: 'Subjek I memakai like.' },
      { t: 'isi', q: 'She ___ playing hide-and-seek. (suka)', j: 'likes', s: ['like', 'don’t like', 'do'], b: 'Subjek she memakai likes.' },
      { t: 'isi', q: 'I ___ like playing sack race. (tidak)', j: 'don’t', s: ['doesn’t', 'isn’t', 'not'], b: 'Subjek I memakai don’t.' },
      { t: 'isi', q: 'He ___ like playing Gobak Sodor. (tidak)', j: 'doesn’t', s: ['don’t', 'isn’t', 'not'], b: 'Subjek he memakai doesn’t.' },
      { t: 'isi', q: '___ you like playing congklak?', j: 'Do', s: ['Does', 'Are', 'Is'], b: 'Pertanyaan dengan subjek you diawali Do.' },
      { t: 'pg', q: 'Do you like playing egrang? (kamu suka)', j: 'Yes, I do.', s: ['Yes, I does.', 'Yes, I am.', 'No, I do.'], b: 'Jawaban positif: Yes, I do.' },
      { t: 'pg', q: 'Do you like playing sack race? (kamu tidak suka)', j: 'No, I don’t.', s: ['No, I doesn’t.', 'Yes, I don’t.', 'No, I am not.'], b: 'Jawaban negatif: No, I don’t.' },
      { t: 'pg', q: 'Kalimat yang benar adalah …', j: 'She likes playing congklak.', s: ['She like playing congklak.', 'She likes play congklak.', 'She liking playing congklak.'], b: 'She + likes + playing.' },
      { t: 'pg', q: 'Kalimat yang benar adalah …', j: 'He doesn’t like playing egrang.', s: ['He doesn’t likes playing egrang.', 'He don’t like playing egrang.', 'He not like playing egrang.'], b: 'Setelah doesn’t, gunakan like tanpa -s.' },
      { t: 'pg', q: '“Saya suka bermain petak umpet.” dalam bahasa Inggris adalah …', j: 'I like playing hide-and-seek.', s: ['I don’t like playing hide-and-seek.', 'She likes playing hide-and-seek.', 'Do you like playing hide-and-seek?'], b: 'Saya suka = I like.' },
      { t: 'pg', q: 'Arti “He doesn’t like playing Gobak Sodor.” adalah …', j: 'Dia tidak suka bermain Gobak Sodor.', s: ['Dia suka bermain Gobak Sodor.', 'Saya tidak suka bermain Gobak Sodor.', 'Apakah dia suka bermain Gobak Sodor?'], b: 'He = dia, doesn’t like = tidak suka.' },
      { t: 'gambar', g: 'suka', q: 'Anak ini senang. Kalimat yang cocok adalah …', j: 'I like playing congklak.', s: ['I don’t like playing congklak.', 'He doesn’t like playing sack race.', 'I don’t like playing egrang.'], b: 'Wajah senang dengan biji congklak: I like playing congklak.' },
      { t: 'gambar', g: 'tidaksuka', q: 'Anak ini menolak dengan sopan. Kalimat yang cocok adalah …', j: 'I don’t like playing sack race.', s: ['I like playing sack race.', 'She likes playing congklak.', 'Yes, I do.'], b: 'Menggeleng di dekat karung: tidak suka balap karung.' },
      { t: 'gambar', g: 'umpet', q: 'Dina senang memainkan permainan ini. She ___.', j: 'likes playing hide-and-seek', s: ['likes playing congklak', 'doesn’t like playing hide-and-seek', 'like playing hide-and-seek'], b: 'Permainan pada gambar adalah petak umpet, dan she memakai likes.' },
      { t: 'bs', q: '“She don’t like playing egrang.” adalah kalimat yang benar.', j: 'Salah', b: 'Yang benar: She doesn’t like playing egrang.' },
      { t: 'bs', q: '“They like playing Gobak Sodor.” adalah kalimat yang benar.', j: 'Benar', b: 'They memakai like.' },
      { t: 'bs', q: 'Setelah kata “like”, kita dapat memakai “playing”.', j: 'Benar', b: 'Contoh: I like playing congklak.' },
      { t: 'pg', q: 'Susunan kata yang benar: like / you / Do / congklak / playing', j: 'Do you like playing congklak?', s: ['You do like playing congklak?', 'Do like you playing congklak?', 'Do you playing like congklak?'], b: 'Pola: Do + you + like + playing + permainan?' },
      { t: 'pg', q: 'A: ___  B: Yes, I do.', j: 'Do you like playing hide-and-seek?', s: ['What is your name?', 'She likes playing hide-and-seek.', 'Thank you for listening.'], b: 'Yes, I do menjawab pertanyaan Do you like …?' },
      { t: 'isi', q: 'Budi likes playing egrang, but he ___ like playing congklak.', j: 'doesn’t', s: ['don’t', 'do', 'likes'], b: 'He (Budi) memakai doesn’t.' }
    ]
  },

  /* ===================== PERTEMUAN 3 ===================== */
  {
    id: 3, judul: 'Interviewing My Classmates', ringkas: 'Bertanya dan menjawab tentang permainan favorit dengan sopan.', gambar: 'kartu3',
    awal: [
      { t: 'pilih', g: 'wawancara', q: 'Amati gambar. Apa yang sedang dilakukan kedua anak itu?', o: ['Wawancara', 'Balap karung', 'Tidur siang'], c: 'Satu anak bertanya dan mencatat, yang lain menjawab. Ini disebut interview.' },
      { t: 'pilih', g: 'wawancara', q: 'Mengapa pewawancara membawa buku catatan?', o: ['Untuk mencatat jawaban teman', 'Untuk dijadikan kipas', 'Untuk menutupi wajah'], c: 'Catatan membantu kita mengingat jawaban teman dengan tepat.' },
      { t: 'pilih', g: 'terimakasih', q: 'Apa yang sebaiknya diucapkan setelah wawancara selesai?', o: ['Thank you for your time.', 'Go away.', 'I am hungry.'], c: 'Ucapkan Thank you for your time sebagai tanda menghargai teman.' },
      { t: 'esai', g: 'tanya', q: 'Apa yang ingin kamu tanyakan kepada teman tentang permainan favoritnya?', c: 'Contoh jawaban: Permainan apa yang paling kamu suka? Mengapa kamu menyukainya?' },
      { t: 'esai', g: 'wawancara', q: 'Mengapa kita harus mendengarkan dengan baik saat mewawancarai?', c: 'Contoh jawaban: Agar jawabannya tidak salah dicatat dan teman merasa dihargai.' }
    ],
    materi: [
      { judul: 'Interview Questions', g: 'wawancara',
        teks: 'Wawancara (interview) adalah kegiatan bertanya untuk mendapatkan informasi. Mulailah dengan salam, ajukan pertanyaan dengan jelas, dengarkan jawabannya, lalu akhiri dengan ucapan terima kasih.',
        vocab: [['interview', 'wawancara'], ['question', 'pertanyaan'], ['answer', 'jawaban'], ['favorite', 'kesukaan / favorit'], ['because', 'karena'], ['fun', 'menyenangkan']],
        contoh: [['What is your favorite traditional game?', 'Apa permainan tradisional favoritmu?'], ['My favorite game is congklak.', 'Permainan favorit saya adalah congklak.'], ['Do you like playing sack race?', 'Apakah kamu suka bermain balap karung?'], ['Why do you like it?', 'Mengapa kamu menyukainya?'], ['Because it is fun.', 'Karena menyenangkan.'], ['Thank you for your time.', 'Terima kasih atas waktumu.']],
        latih: [ { susun: 'What is your favorite traditional game?', arti: 'Apa permainan tradisional favoritmu?' } ] },
      { judul: 'Listen to the Dialogue', g: 'tanya',
        teks: 'Dengarkan percakapan antara Rani dan Doni. Tekan Listen, tirukan, lalu buka terjemahannya.',
        dialog: [['Rani', 'Hello, Doni. May I interview you?', 'Halo, Doni. Bolehkah aku mewawancaraimu?'], ['Doni', 'Sure.', 'Tentu.'], ['Rani', 'What is your favorite traditional game?', 'Apa permainan tradisional favoritmu?'], ['Doni', 'My favorite game is congklak.', 'Permainan favoritku adalah congklak.'], ['Rani', 'Do you like playing sack race?', 'Apakah kamu suka bermain balap karung?'], ['Doni', 'Yes, I do.', 'Ya, aku suka.'], ['Rani', 'Why do you like it?', 'Mengapa kamu menyukainya?'], ['Doni', 'Because it is fun.', 'Karena menyenangkan.'], ['Rani', 'Thank you for your time.', 'Terima kasih atas waktumu.'], ['Doni', 'You’re welcome.', 'Sama-sama.']],
        latih: [ { q: 'Apa permainan favorit Doni?', o: ['congklak', 'egrang', 'petak umpet'], j: 'congklak' } ] },
      { judul: 'Be Polite', g: 'terimakasih',
        teks: 'Saat mewawancarai: minta izin terlebih dahulu, gunakan suara yang jelas, jangan memotong pembicaraan, hargai jawaban teman, dan ucapkan terima kasih.',
        contoh: [['Excuse me.', 'Permisi.'], ['May I interview you?', 'Bolehkah saya mewawancaraimu?'], ['Could you say that again, please?', 'Bisakah kamu mengulanginya?'], ['Thank you for your time.', 'Terima kasih atas waktumu.'], ['You’re welcome.', 'Sama-sama.']],
        latih: [ { q: 'Kamu belum mendengar jawaban temanmu. Apa yang kamu katakan?', o: ['Could you say that again, please?', 'Speak now!', 'Goodbye.'], j: 'Could you say that again, please?' } ] },
      { judul: 'My Interview Table', g: 'kartu3',
        teks: 'Wawancarai 3 teman. Isi tabel di layar atau salin ke bukumu. Isian hanya ada di layar ini dan hilang saat halaman ditutup atau dimuat ulang.',
        tabelIsi: true }
    ],
    kuis: [
      { t: 'pg', q: 'Arti “What is your favorite traditional game?” adalah …', j: 'Apa permainan tradisional favoritmu?', s: ['Di mana kamu bermain?', 'Apakah kamu suka balap karung?', 'Siapa nama temanmu?'], b: 'Favorite traditional game = permainan tradisional favorit.' },
      { t: 'pg', q: 'What is your favorite traditional game?', j: 'My favorite game is congklak.', s: ['Yes, I do.', 'Thank you for listening.', 'You’re welcome.'], b: 'Pertanyaan “what” dijawab dengan nama permainan.' },
      { t: 'pg', q: 'Do you like playing sack race?', j: 'Yes, I do.', s: ['My name is Doni.', 'Because it is congklak.', 'Good morning.'], b: 'Pertanyaan Do you dijawab Yes, I do atau No, I don’t.' },
      { t: 'pg', q: 'Why do you like it?', j: 'Because it is fun.', s: ['Yes, I do.', 'My favorite game is egrang.', 'No, I don’t.'], b: 'Why (mengapa) dijawab dengan because (karena).' },
      { t: 'isi', q: 'What is your ___ traditional game?', j: 'favorite', s: ['because', 'thank', 'interview'], b: 'Favorite = kesukaan.' },
      { t: 'isi', q: '___ do you like it?', j: 'Why', s: ['Who', 'Where', 'When'], b: 'Why dipakai untuk menanyakan alasan.' },
      { t: 'isi', q: 'My favorite game ___ egrang.', j: 'is', s: ['are', 'do', 'does'], b: 'My favorite game (tunggal) memakai is.' },
      { t: 'isi', q: 'Thank you for your ___.', j: 'time', s: ['sack', 'seed', 'hole'], b: 'Thank you for your time = terima kasih atas waktumu.' },
      { t: 'gambar', g: 'wawancara', q: 'Apa kegiatan pada gambar?', j: 'interviewing a classmate', s: ['playing sack race', 'playing hide-and-seek', 'walking on stilts'], b: 'Bertanya sambil mencatat adalah mewawancarai teman.' },
      { t: 'gambar', g: 'terimakasih', q: 'Wawancara sudah selesai. Kalimat yang tepat adalah …', j: 'Thank you for your time.', s: ['What is your favorite game?', 'May I interview you?', 'Why do you like it?'], b: 'Akhiri wawancara dengan ucapan terima kasih.' },
      { t: 'gambar', g: 'congklak', q: 'A: What is your favorite game? Jawab sesuai gambar.', j: 'My favorite game is congklak.', s: ['My favorite game is egrang.', 'My favorite game is sack race.', 'My favorite game is hide-and-seek.'], b: 'Papan berlubang dan biji menunjukkan congklak.' },
      { t: 'pg', q: 'Kalimat untuk meminta izin mewawancarai adalah …', j: 'May I interview you?', s: ['Interview now!', 'Why do you like it?', 'You’re welcome.'], b: 'May I …? adalah cara sopan meminta izin.' },
      { t: 'pg', q: 'A: Thank you for your time.  B: ___', j: 'You’re welcome.', s: ['No, I don’t.', 'Because it is fun.', 'My favorite game is congklak.'], b: 'You’re welcome = sama-sama.' },
      { t: 'pg', q: 'Sikap yang baik saat teman menjawab adalah …', j: 'mendengarkan sampai selesai', s: ['memotong pembicaraan', 'menertawakan jawabannya', 'pergi meninggalkannya'], b: 'Mendengarkan menunjukkan rasa hormat.' },
      { t: 'pg', q: 'Jika jawaban teman kurang jelas, kita berkata …', j: 'Could you say that again, please?', s: ['I don’t care.', 'Stop talking.', 'Thank you for listening.'], b: 'Gunakan please agar tetap sopan.' },
      { t: 'bs', q: '“Because” berarti “karena”.', j: 'Benar', b: 'Because dipakai untuk memberi alasan.' },
      { t: 'bs', q: 'Kita boleh mengejek jawaban teman saat wawancara.', j: 'Salah', b: 'Jawaban teman harus dihargai.' },
      { t: 'bs', q: '“Why do you like it?” menanyakan nama permainan.', j: 'Salah', b: 'Pertanyaan itu menanyakan alasan.' },
      { t: 'bs', q: 'Catatan hasil wawancara dapat ditulis di buku.', j: 'Benar', b: 'Mencatat membantu mengingat jawaban.' },
      { t: 'pg', q: 'Urutan wawancara yang benar adalah …', j: 'salam → bertanya → mendengarkan → berterima kasih', s: ['berterima kasih → pergi → bertanya → salam', 'bertanya → pergi → salam → mendengarkan', 'mendengarkan → berterima kasih → salam → bertanya'], b: 'Mulai dengan salam dan akhiri dengan terima kasih.' }
    ]
  },

  /* ===================== PERTEMUAN 4 ===================== */
  {
    id: 4, judul: 'Presenting Interview Results', ringkas: 'Menyampaikan hasil wawancara dengan tabel, diagram, dan presentasi.', gambar: 'kartu4',
    awal: [
      { t: 'pilih', g: 'presentasi', q: 'Amati gambar. Apa yang sedang dilakukan anak itu?', o: ['Menyampaikan hasil di depan kelas', 'Bermain petak umpet', 'Menyapu halaman'], c: 'Ia sedang presentasi (presentation), yaitu menyampaikan hasil kepada teman-teman.' },
      { t: 'pilih', g: 'presentasi', q: 'Untuk apa diagram batang yang ia tunjukkan?', o: ['Agar jumlah mudah dibandingkan', 'Agar kertas terlihat penuh', 'Untuk bermain lompat'], c: 'Diagram membantu pendengar melihat pilihan mana yang paling banyak.' },
      { t: 'pilih', g: 'presentasi', q: 'Kalimat apa yang cocok untuk membuka presentasi?', o: ['Good morning, everyone.', 'Goodbye, everyone.', 'No, I don’t.'], c: 'Buka presentasi dengan salam: Good morning, everyone.' },
      { t: 'esai', g: 'wawancara', q: 'Mengapa hasil wawancara perlu dicatat sebelum dipresentasikan?', c: 'Contoh jawaban: Agar nama dan jawaban teman tidak tertukar saat disampaikan.' },
      { t: 'esai', g: 'presentasi', q: 'Apa yang akan kamu lakukan agar berani berbicara di depan kelas? Mengapa?', c: 'Contoh jawaban: Saya berlatih beberapa kali karena latihan membuat saya lebih percaya diri.' }
    ],
    materi: [
      { judul: 'Presentation Sentences', g: 'presentasi',
        teks: 'Presentasi memiliki tiga bagian: pembukaan (salam dan tujuan), isi (hasil wawancara), dan penutup (ucapan terima kasih). Untuk satu orang pakai “likes”, untuk lebih dari satu orang pakai “like”.',
        vocab: [['everyone', 'semuanya'], ['share', 'menyampaikan / berbagi'], ['result', 'hasil'], ['student', 'siswa'], ['listen', 'mendengarkan']],
        contoh: [['Good morning, everyone.', 'Selamat pagi, semuanya.'], ['Today, I want to share my interview results.', 'Hari ini saya ingin menyampaikan hasil wawancara saya.'], ['Rina likes playing congklak.', 'Rina suka bermain congklak.'], ['Three students like playing hide-and-seek.', 'Tiga siswa suka bermain petak umpet.'], ['Thank you for listening.', 'Terima kasih sudah mendengarkan.']],
        latih: [ { susun: 'Thank you for listening.', arti: 'Terima kasih sudah mendengarkan.' } ] },
      { judul: 'Table and Chart', g: 'kartu4',
        teks: 'Contoh hasil wawancara dengan 10 siswa tentang permainan favorit. Setiap siswa memilih satu permainan. Batang paling panjang menunjukkan pilihan terbanyak.',
        hasil: [['Congklak', 4], ['Hide-and-seek', 3], ['Gobak Sodor', 2], ['Sack race', 1]],
        latih: [ { q: 'How many students like playing hide-and-seek?', o: ['three', 'four', 'one'], j: 'three' }, { q: 'Which game is the most popular?', o: ['congklak', 'sack race', 'Gobak Sodor'], j: 'congklak' } ] },
      { judul: 'My Presentation', g: 'presentasi',
        teks: 'Berikut contoh presentasi berdasarkan tabel tadi. Dengarkan, tirukan, lalu ganti dengan hasil wawancaramu.',
        dialog: [['Opening', 'Good morning, everyone.', 'Selamat pagi, semuanya.'], ['Purpose', 'Today, I want to share my interview results.', 'Hari ini saya ingin menyampaikan hasil wawancara saya.'], ['Result 1', 'I interviewed ten students.', 'Saya mewawancarai sepuluh siswa.'], ['Result 2', 'Rina likes playing congklak.', 'Rina suka bermain congklak.'], ['Result 3', 'Four students like playing congklak.', 'Empat siswa suka bermain congklak.'], ['Result 4', 'Three students like playing hide-and-seek.', 'Tiga siswa suka bermain petak umpet.'], ['Closing', 'Thank you for listening.', 'Terima kasih sudah mendengarkan.']],
        latih: [ { q: 'Kalimat penutup presentasi adalah …', o: ['Thank you for listening.', 'Good morning, everyone.', 'Rina likes playing congklak.'], j: 'Thank you for listening.' } ] }
    ],
    kuis: [
      { t: 'pg', q: 'Kalimat pembuka presentasi yang tepat adalah …', j: 'Good morning, everyone.', s: ['Thank you for listening.', 'You’re welcome.', 'No, I don’t.'], b: 'Presentasi dibuka dengan salam.' },
      { t: 'isi', q: 'Today, I want to ___ my interview results.', j: 'share', s: ['hide', 'jump', 'count'], b: 'Share = menyampaikan atau berbagi.' },
      { t: 'isi', q: 'Rina ___ playing congklak.', j: 'likes', s: ['like', 'liking', 'don’t like'], b: 'Rina satu orang, memakai likes.' },
      { t: 'isi', q: 'Three students ___ playing hide-and-seek.', j: 'like', s: ['likes', 'doesn’t like', 'is like'], b: 'Three students jamak, memakai like.' },
      { t: 'isi', q: 'Thank you for ___.', j: 'listening', s: ['jumping', 'hiding', 'sleeping'], b: 'Thank you for listening = terima kasih sudah mendengarkan.' },
      { t: 'pg', q: 'Arti “interview results” adalah …', j: 'hasil wawancara', s: ['daftar permainan', 'pertanyaan ulangan', 'alat permainan'], b: 'Interview = wawancara, results = hasil.' },
      { t: 'pg', q: 'Tabel: Congklak 4, Hide-and-seek 3, Gobak Sodor 2, Sack race 1. Which game is the most popular?', j: 'congklak', s: ['hide-and-seek', 'Gobak Sodor', 'sack race'], b: '4 adalah jumlah terbanyak.' },
      { t: 'pg', q: 'Tabel: Congklak 4, Hide-and-seek 3, Gobak Sodor 2, Sack race 1. How many students like Gobak Sodor?', j: 'two', s: ['one', 'three', 'four'], b: 'Gobak Sodor dipilih 2 siswa.' },
      { t: 'pg', q: 'Tabel: Congklak 4, Hide-and-seek 3, Gobak Sodor 2, Sack race 1. Berapa jumlah seluruh siswa?', j: 'ten', s: ['eight', 'nine', 'four'], b: '4 + 3 + 2 + 1 = 10.' },
      { t: 'gambar', g: 'presentasi', q: 'Apa kegiatan pada gambar?', j: 'presenting interview results', s: ['interviewing a classmate', 'playing congklak', 'playing Gobak Sodor'], b: 'Berdiri di depan kelas dengan diagram: menyampaikan hasil.' },
      { t: 'gambar', g: 'karung', q: 'Two students like this game. Kalimat yang tepat adalah …', j: 'Two students like playing sack race.', s: ['Two students likes playing sack race.', 'Two students like playing egrang.', 'Two students like playing congklak.'], b: 'Gambar balap karung; two students memakai like.' },
      { t: 'gambar', g: 'egrang', q: 'Alat permainan pada gambar adalah …', j: 'bamboo stilts', s: ['a sack', 'a board and seeds', 'a ball'], b: 'Egrang memakai dua bambu berpijakan (bamboo stilts).' },
      { t: 'pg', q: 'Beni tidak suka bermain petak umpet. Kalimatnya …', j: 'Beni doesn’t like playing hide-and-seek.', s: ['Beni don’t like playing hide-and-seek.', 'Beni doesn’t likes playing hide-and-seek.', 'Beni likes playing hide-and-seek.'], b: 'Satu orang: doesn’t + like.' },
      { t: 'pg', q: 'Pertanyaan yang menghasilkan jawaban “My favorite game is egrang.” adalah …', j: 'What is your favorite traditional game?', s: ['Do you like playing egrang?', 'Why do you like it?', 'May I interview you?'], b: 'Jawaban berupa nama permainan cocok dengan pertanyaan What.' },
      { t: 'bs', q: 'Sack race berarti balap karung.', j: 'Benar', b: 'Sack = karung, race = balapan.' },
      { t: 'bs', q: '“Thank you for listening.” diucapkan di awal presentasi.', j: 'Salah', b: 'Kalimat itu dipakai sebagai penutup.' },
      { t: 'bs', q: 'Diagram batang membantu kita membandingkan jumlah.', j: 'Benar', b: 'Panjang batang menunjukkan banyaknya pilihan.' },
      { t: 'bs', q: '“Four students likes playing congklak.” adalah kalimat yang benar.', j: 'Salah', b: 'Yang benar: Four students like playing congklak.' },
      { t: 'pg', q: 'Urutan presentasi yang benar adalah …', j: 'salam → tujuan → hasil → terima kasih', s: ['terima kasih → hasil → salam → tujuan', 'hasil → terima kasih → tujuan → salam', 'tujuan → terima kasih → hasil → salam'], b: 'Pembukaan, isi, lalu penutup.' },
      { t: 'pg', q: 'Cara presentasi yang baik adalah …', j: 'berbicara jelas dan melihat pendengar', s: ['berbisik sambil menunduk', 'membelakangi teman-teman', 'berbicara secepat mungkin'], b: 'Suara jelas dan pandangan ke pendengar membuat pesan mudah dipahami.' }
    ]
  }
  ]
};
