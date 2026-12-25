(function () {
  'use strict';
  let DATA = DATA_LOKAL;
  const $ = (s, el = document) => el.querySelector(s);
  const isi = $('#isi');
  const KUNCI_NAMA = 'srl_nama';
  const sesi = {};   // jawaban selama halaman terbuka, tidak disimpan permanen
  let namaCadangan = '';

  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const acak = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const ambilNama = () => { try { return sessionStorage.getItem(KUNCI_NAMA) || namaCadangan; } catch (e) { return namaCadangan; } };
  const simpanNama = n => { namaCadangan = n; try { sessionStorage.setItem(KUNCI_NAMA, n); } catch (e) { /* mode privat */ } };
  const keadaan = id => sesi[id] || (sesi[id] = { awal: {}, esai: {}, latih: {}, tabel: {}, halaman: 0, kuis: null });
  const awalSelesai = p => p.awal.every((_, i) => keadaan(p.id).awal[i] !== undefined);

  /* ---------- Suara ---------- */
  function bicara(teks) {
    if (!('speechSynthesis' in window)) { alert('Perangkat ini belum mendukung suara.'); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(teks);
    u.lang = 'en-US'; u.rate = 0.85;
    const v = speechSynthesis.getVoices().find(x => /^en[-_]/i.test(x.lang));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  }
  const tListen = t => `<button type="button" class="tombol garis kecil" data-suara="${esc(t)}" aria-label="Listen: ${esc(t)}">Listen</button>`;

  /* ---------- Gambar ---------- */
  // rahasia = true dipakai pada soal: nama file tidak ditampilkan agar jawaban tidak bocor.
  function gambar(kunci, rahasia, besar) {
    const g = DATA.gambar[kunci];
    return `<button type="button" class="gbr${besar ? ' besar' : ''}" data-gambar="${kunci}" data-rahasia="${rahasia ? 1 : ''}" aria-label="Perbesar gambar: ${esc(g.d)}">
      <img src="assets/images/${g.f}" alt="${esc(g.d)}"></button>`;
  }
  const kosong = (g, rahasia) => `<span class="kosong"><strong>Gambar:</strong> ${esc(g.d)}${rahasia ? '' : `<code>assets/images/${g.f}</code>`}</span>`;
  function pasangGambar(el) {
    el.querySelectorAll('.gbr img').forEach(img => {
      img.addEventListener('error', () => {
        const b = img.closest('.gbr');
        img.outerHTML = kosong(DATA.gambar[b.dataset.gambar], b.dataset.rahasia);
      }, { once: true });
    });
  }
  const zoom = $('#zoom');
  function tutupZoom() { zoom.hidden = true; }
  $('#tutup-zoom').addEventListener('click', tutupZoom);
  zoom.addEventListener('click', e => { if (e.target === zoom) tutupZoom(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') tutupZoom(); });

  document.addEventListener('click', e => {
    const s = e.target.closest('[data-suara]');
    if (s) return bicara(s.dataset.suara);
    const g = e.target.closest('.gbr');
    if (g) {
      const info = DATA.gambar[g.dataset.gambar];
      const img = $('img', g);
      $('#zoom-isi').innerHTML = img ? `<img src="${img.src}" alt="${esc(info.d)}">` : kosong(info, g.dataset.rahasia);
      zoom.hidden = false;
      $('#tutup-zoom').focus();
    }
  });

  function tampil(html) { isi.innerHTML = html; pasangGambar(isi); }

  /* ---------- Halaman awal ---------- */
  function halamanMasuk() {
    tampil(`<div class="pintu dua">
      ${gambar('hero')}
      <div>
      <h1>I Like Playing Balap Karung</h1>
      <p><strong>English Digital Book – Grade 5</strong></p>
      <form class="kartu" id="form-masuk" novalidate>
        <label for="nama"><strong>Nama Pengguna</strong></label>
        <input type="text" id="nama" maxlength="40" autocomplete="off" required value="${esc(ambilNama())}">
        <div id="galat" class="info tidak" hidden>Nama Pengguna wajib diisi.</div>
        <button class="tombol" type="submit">Mulai Belajar</button>
      </form></div></div>`);
    $('#form-masuk').addEventListener('submit', e => {
      e.preventDefault();
      const n = $('#nama').value.trim();
      if (!n) { $('#galat').hidden = false; $('#nama').focus(); return; }
      simpanNama(n);
      location.hash = 'beranda';
    });
  }

  /* ---------- Beranda ---------- */
  function beranda() {
    tampil(`<div class="sambut"><div><h1>Welcome, ${esc(ambilNama())}!</h1>
        <p>Pilih pertemuan, lalu tekan <strong>Buka Materi</strong>.</p></div>
        ${gambar('banner')}</div>
      <div class="grid empat">${DATA.pertemuan.map(p => `<article class="kartu">
        ${gambar(p.gambar)}
        <span class="label">Pertemuan ${p.id} • 2 JP</span>
        <h2>${esc(p.judul)}</h2><p>${esc(p.ringkas)}</p>
        <a class="tombol" href="#p${p.id}/awal">Buka Materi</a>
      </article>`).join('')}</div>`);
  }

  const kepala = (p, tahap) => `<span class="label">Pertemuan ${p.id} • 2 JP</span><h1>${esc(p.judul)}</h1><p><strong>${tahap}</strong></p>`;

  /* ---------- A. Pengetahuan awal ---------- */
  function pengetahuanAwal(p) {
    const k = keadaan(p.id);
    tampil(kepala(p, 'Pengetahuan Awal') + '<div class="awal">' + p.awal.map((q, i) => `<section class="kartu" data-i="${i}">
      <h3>${i + 1}. ${esc(q.q)}</h3>
      <div class="dua">${gambar(q.g, true)}<div>
      ${q.t === 'pilih'
        ? q.o.map(o => `<button type="button" class="opsi${k.awal[i] === o ? ' pilih' : ''}" data-o="${esc(o)}">${esc(o)}</button>`).join('')
        : `<textarea rows="3" aria-label="Jawabanmu" placeholder="Tulis jawabanmu di sini">${esc(k.esai[i] || '')}</textarea>
           <button type="button" class="tombol kecil kirim-esai">Lihat Tanggapan</button>`}
      <div class="info" role="status" ${k.awal[i] === undefined ? 'hidden' : ''}><strong>Untuk refleksi:</strong> ${esc(q.c)}</div>
      </div></div>
    </section>`).join('') + `</div><div class="baris antara">
      <span id="hitung" role="status"></span>
      <button type="button" class="tombol hijau" id="lanjut">Lanjut ke Materi</button></div>`);

    const segar = () => {
      const n = p.awal.filter((_, i) => k.awal[i] !== undefined).length;
      $('#hitung').textContent = `Sudah dijawab: ${n} dari ${p.awal.length}`;
      $('#lanjut').disabled = n < p.awal.length;
    };
    segar();
    isi.querySelectorAll('section[data-i]').forEach(sek => {
      const i = +sek.dataset.i;
      const jawab = v => { k.awal[i] = v; $('.info', sek).hidden = false; segar(); };
      sek.querySelectorAll('.opsi').forEach(b => b.addEventListener('click', () => {
        sek.querySelectorAll('.opsi').forEach(x => x.classList.toggle('pilih', x === b));
        jawab(b.dataset.o);
      }));
      const ta = $('textarea', sek);
      if (ta) {
        ta.addEventListener('input', () => { k.esai[i] = ta.value; });
        $('.kirim-esai', sek).addEventListener('click', () => {
          if (ta.value.trim().length < 3) { ta.focus(); ta.placeholder = 'Tulis jawabanmu dulu, ya.'; return; }
          jawab(ta.value);
        });
      }
    });
    $('#lanjut').addEventListener('click', () => { k.halaman = 0; location.hash = `p${p.id}/materi`; });
  }

  /* ---------- B. Materi ---------- */
  const barisKata = (en, id) => `<div class="kosakata"><div><strong lang="en">${esc(en)}</strong><small>${esc(id)}</small></div>${tListen(en)}</div>`;

  function materi(p) {
    const k = keadaan(p.id);
    const total = p.materi.length;
    const h = p.materi[Math.min(k.halaman, total - 1)];
    let html = kepala(p, `Materi • Halaman ${k.halaman + 1} dari ${total}`);
    html += `<article class="kartu dua">${gambar(h.g, false)}<div><h2>${esc(h.judul)}</h2><p>${esc(h.teks)}</p></div></article>`;

    if (h.kartu) html += `<div class="deret lima">${h.kartu.map((c, i) => `<div class="kartu">
        ${gambar(c.g, true)}
        <button type="button" class="tombol garis buka" aria-expanded="false" data-i="${i}">Buka Kartu ${i + 1}</button>
        <div class="info" hidden><strong lang="en">${esc(c.en)}</strong><br>${esc(c.id)}<br>${tListen(c.en)}</div>
      </div>`).join('')}</div>`;

    if (h.balon) html += `<section class="kartu"><h3>Percakapan</h3><div class="grid">${h.balon.map(([siapa, en, id, g]) => `<div>
        <div class="balon"><strong>${esc(siapa)}:</strong> <span lang="en">${esc(en)}</span><br><small>${esc(id)}</small><br>${tListen(en)}</div>
        ${gambar(g)}</div>`).join('')}</div></section>`;

    if (h.vocab || h.contoh) html += '<div class="sejajar">';
    if (h.vocab) html += `<section class="kartu"><h3>Vocabulary (Kosakata)</h3>${h.vocab.map(v => barisKata(v[0], v[1])).join('')}</section>`;
    if (h.contoh) html += `<section class="kartu"><h3>Examples (Contoh)</h3>${h.contoh.map(v => barisKata(v[0], v[1])).join('')}</section>`;
    if (h.vocab || h.contoh) html += '</div>';

    if (h.dialog) html += `<section class="kartu"><div class="baris antara"><h3>Dialog / Contoh</h3>
        <div class="baris"><button type="button" class="tombol kecil" data-suara="${esc(h.dialog.map(d => d[1]).join(' '))}">Listen Semua</button>
        <button type="button" class="tombol garis kecil" id="terjemah" aria-expanded="false">Buka Terjemahan</button></div></div>
        ${h.dialog.map(([siapa, en, id]) => `<div class="kosakata"><div><strong>${esc(siapa)}:</strong> <span lang="en">${esc(en)}</span><small class="arti" hidden>${esc(id)}</small></div>${tListen(en)}</div>`).join('')}</section>`;

    if (h.hasil) html += tabelHasil(h.hasil);
    if (h.tabelIsi) html += tabelIsian(k);
    if (h.latih) html += `<section class="kartu"><h3>Latihan Singkat</h3><div class="sejajar">${h.latih.map((l, i) => soalLatih(l, i)).join('')}</div></section>`;

    html += `<div class="baris antara">
      <button type="button" class="tombol garis" id="mundur">${k.halaman ? 'Halaman Sebelumnya' : 'Pengetahuan Awal'}</button>
      <button type="button" class="tombol hijau" id="maju">${k.halaman < total - 1 ? 'Halaman Berikutnya' : 'Mulai Kuis'}</button></div>`;
    tampil(html);

    const ganti = n => { k.halaman = n; materi(p); window.scrollTo(0, 0); };
    $('#mundur').addEventListener('click', () => { if (k.halaman) ganti(k.halaman - 1); else location.hash = `p${p.id}/awal`; });
    $('#maju').addEventListener('click', () => { if (k.halaman < total - 1) ganti(k.halaman + 1); else location.hash = `p${p.id}/kuis`; });
    isi.querySelectorAll('.buka').forEach(b => b.addEventListener('click', () => {
      const kotak = b.nextElementSibling;
      kotak.hidden = !kotak.hidden;
      b.setAttribute('aria-expanded', String(!kotak.hidden));
      b.textContent = `${kotak.hidden ? 'Buka' : 'Tutup'} Kartu ${+b.dataset.i + 1}`;
    }));
    const t = $('#terjemah');
    if (t) t.addEventListener('click', () => {
      const buka = t.getAttribute('aria-expanded') !== 'true';
      isi.querySelectorAll('.arti').forEach(a => { a.hidden = !buka; });
      t.setAttribute('aria-expanded', String(buka));
      t.textContent = buka ? 'Tutup Terjemahan' : 'Buka Terjemahan';
    });
    if (h.latih) pasangLatih(h.latih);
    isi.querySelectorAll('[data-sel]').forEach(inp => inp.addEventListener('input', () => { k.tabel[inp.dataset.sel] = inp.value; }));
    const hapus = $('#hapus-tabel');
    if (hapus) hapus.addEventListener('click', () => { k.tabel = {}; isi.querySelectorAll('[data-sel]').forEach(i => { i.value = ''; }); });
  }

  function soalLatih(l, i) {
    if (l.susun) return `<div data-latih="${i}"><p>${i + 1}. Susun kata menjadi kalimat: <em>${esc(l.arti)}</em></p>
      <div class="baris wadah-susun" aria-label="Kalimatmu"></div><div class="baris bank"></div>
      <p class="baris"><button type="button" class="tombol kecil periksa">Periksa</button><button type="button" class="tombol garis kecil ulang">Ulang</button></p>
      <div class="info" role="status" hidden></div></div>`;
    return `<div data-latih="${i}"><p>${i + 1}. ${esc(l.q)}</p>${acak(l.o).map(o => `<button type="button" class="opsi" data-o="${esc(o)}">${esc(o)}</button>`).join('')}<div class="info" role="status" hidden></div></div>`;
  }

  function pasangLatih(daftar) {
    daftar.forEach((l, i) => {
      const el = $(`[data-latih="${i}"]`, isi);
      const info = $('.info', el);
      const nilai = (benar, pesan) => { info.hidden = false; info.className = `info ${benar ? 'ya' : 'tidak'}`; info.textContent = pesan; };
      if (!l.susun) {
        el.querySelectorAll('.opsi').forEach(b => b.addEventListener('click', () => {
          el.querySelectorAll('.opsi').forEach(x => x.classList.toggle('pilih', x === b));
          nilai(b.dataset.o === l.j, b.dataset.o === l.j ? 'Benar. Great!' : 'Belum tepat. Coba lagi.');
        }));
        return;
      }
      const bank = $('.bank', el), wadah = $('.wadah-susun', el);
      const kata = l.susun.split(' ');
      const isiBank = () => {
        wadah.innerHTML = ''; bank.innerHTML = ''; info.hidden = true;
        let urut = acak(kata);
        if (urut.join(' ') === l.susun) urut = urut.reverse();
        urut.forEach(w => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'kata'; b.textContent = w;
          b.addEventListener('click', () => { (b.parentElement === bank ? wadah : bank).appendChild(b); info.hidden = true; });
          bank.appendChild(b);
        });
      };
      isiBank();
      $('.ulang', el).addEventListener('click', isiBank);
      $('.periksa', el).addEventListener('click', () => {
        const hasil = [...wadah.children].map(x => x.textContent).join(' ');
        nilai(hasil === l.susun, hasil === l.susun ? `Benar. ${l.susun}` : 'Belum tepat. Pakai semua kata dan periksa urutannya.');
      });
    });
  }

  function tabelHasil(data) {
    const maks = Math.max(...data.map(d => d[1]));
    const batang = data.map(([n, v], i) => `<text x="0" y="${i * 50 + 30}" font-size="18">${esc(n)}</text>
      <rect x="150" y="${i * 50 + 10}" width="${v / maks * 300}" height="30" rx="6" fill="${i % 2 ? '#1f7a45' : '#1558a6'}"/>
      <text x="${160 + v / maks * 300}" y="${i * 50 + 31}" font-size="18" font-weight="bold">${v}</text>`).join('');
    return `<section class="kartu"><h3>Contoh Tabel Hasil Wawancara</h3><div class="dua"><div class="gulung"><table>
      <thead><tr><th>Favorite game</th><th>Number of students</th></tr></thead>
      <tbody>${data.map(d => `<tr><td>${esc(d[0])}</td><td>${d[1]}</td></tr>`).join('')}</tbody></table></div>
      <svg class="diagram" viewBox="0 0 490 ${data.length * 50 + 5}" role="img" aria-label="Diagram batang: ${esc(data.map(d => `${d[0]} ${d[1]} siswa`).join(', '))}">${batang}</svg></div></section>`;
  }

  function tabelIsian(k) {
    const kolom = ['Name', 'Favorite game', 'Like sack race?', 'Why?'];
    return `<section class="kartu"><h3>Interview Table</h3><div class="gulung"><table>
      <thead><tr><th>No.</th>${kolom.map(c => `<th>${c}</th>`).join('')}</tr></thead>
      <tbody><tr><td>Contoh</td><td>Rina</td><td>congklak</td><td>Yes, I do.</td><td>It is fun.</td></tr>
      ${[1, 2, 3].map(r => `<tr><td>${r}</td>${kolom.map((c, j) => `<td><input type="text" maxlength="60" aria-label="${c} teman ${r}" data-sel="${r}-${j}" value="${esc(k.tabel[`${r}-${j}`] || '')}"></td>`).join('')}</tr>`).join('')}
      </tbody></table></div><p><button type="button" class="tombol garis kecil" id="hapus-tabel">Kosongkan Tabel</button></p></section>`;
  }

  /* ---------- C. Kuis ---------- */
  const buatKuis = p => ({ i: 0, jawab: {}, selesai: false, opsi: p.kuis.map(q => q.t === 'bs' ? ['Benar', 'Salah'] : acak([q.j, ...q.s])) });

  function kuis(p) {
    const k = keadaan(p.id);
    if (!k.kuis) k.kuis = buatKuis(p);
    const z = k.kuis;
    if (z.selesai) return hasilKuis(p);
    const q = p.kuis[z.i], n = p.kuis.length;
    const jenis = { pg: 'Pilihan ganda', gambar: 'Soal bergambar', isi: 'Lengkapi kalimat', bs: 'Benar atau salah' }[q.t];
    tampil(kepala(p, p.id === 4 ? 'Kuis • Asesmen Sumatif Bab' : 'Kuis') + `
      <section class="kartu">
        <div class="baris antara"><h2>Soal ${z.i + 1} dari ${n}</h2><span class="label">${jenis} • 5 poin</span></div>
        <div class="nomor" aria-label="Indikator jawaban">${p.kuis.map((_, i) => `<button type="button" data-n="${i}" class="${z.jawab[i] !== undefined ? 'isi ' : ''}${i === z.i ? 'kini' : ''}" aria-label="Soal ${i + 1}, ${z.jawab[i] !== undefined ? 'sudah' : 'belum'} dijawab">${i + 1}</button>`).join('')}</div>
        <div class="${q.g ? 'dua' : ''}">${q.g ? gambar(q.g, true) : ''}<div>
        <h3 class="tanya">${esc(q.q)}</h3>
        <div class="${q.g ? '' : 'pilihan'}">${z.opsi[z.i].map((o, x) => `<button type="button" class="opsi${z.jawab[z.i] === o ? ' pilih' : ''}" aria-pressed="${z.jawab[z.i] === o}" data-x="${x}">${esc(o)}</button>`).join('')}</div>
        </div></div>
        <div class="info tidak" id="pesan" role="alert" hidden></div>
      </section>
      <div class="baris antara">
        <button type="button" class="tombol garis" id="mundur" ${z.i === 0 ? 'disabled' : ''}>Sebelumnya</button>
        <button type="button" class="tombol garis" id="maju" ${z.i === n - 1 ? 'disabled' : ''}>Selanjutnya</button>
        <button type="button" class="tombol hijau" id="kirim">Kirim Jawaban</button>
      </div>`);
    const pindah = i => { z.i = i; kuis(p); };
    isi.querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', () => {
      z.jawab[z.i] = z.opsi[z.i][+b.dataset.x];
      const y = window.scrollY; kuis(p); window.scrollTo(0, y);
    }));
    isi.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => pindah(+b.dataset.n)));
    $('#mundur').addEventListener('click', () => pindah(z.i - 1));
    $('#maju').addEventListener('click', () => pindah(z.i + 1));
    $('#kirim').addEventListener('click', () => {
      const belum = p.kuis.map((_, i) => i).filter(i => z.jawab[i] === undefined);
      if (belum.length) {
        const pesan = $('#pesan');
        pesan.hidden = false;
        pesan.textContent = `Belum dijawab: nomor ${belum.map(i => i + 1).join(', ')}. Ketuk nomornya untuk menjawab.`;
        return;
      }
      z.selesai = true; kuis(p); window.scrollTo(0, 0);
    });
  }

  function hasilKuis(p) {
    const z = keadaan(p.id).kuis;
    const benar = p.kuis.filter((q, i) => z.jawab[i] === q.j).length;
    const nilai = Math.round(benar * 100 / p.kuis.length);
    const tombol = `<div class="baris"><button type="button" class="tombol ulangi">Ulangi Kuis</button><a class="tombol garis" href="#beranda">Kembali ke Beranda</a></div>`;
    tampil(kepala(p, 'Hasil Kuis') + `<section class="kartu" style="text-align:center">
        <p>Nilaimu, ${esc(ambilNama())}:</p><div class="nilai">${nilai}</div>
        <p><strong>Benar: ${benar}</strong> • <strong>Salah: ${p.kuis.length - benar}</strong></p></section>
      ${tombol}<h2>Pembahasan</h2>
      <div class="deret">${p.kuis.map((q, i) => { const ok = z.jawab[i] === q.j; return `<section class="kartu">
        <h3>${i + 1}. ${esc(q.q)}</h3>${q.g ? gambar(q.g, false) : ''}
        <div class="info ${ok ? 'ya' : 'tidak'}"><strong>${ok ? 'Benar' : 'Salah'}</strong><br>Jawabanmu: ${esc(z.jawab[i])}${ok ? '' : `<br>Kunci: ${esc(q.j)}`}<br>${esc(q.b)}</div></section>`; }).join('')}</div>
      ${tombol}`);
    isi.querySelectorAll('.ulangi').forEach(b => b.addEventListener('click', () => {
      keadaan(p.id).kuis = buatKuis(p); kuis(p); window.scrollTo(0, 0);
    }));
  }

  /* ---------- Navigasi ---------- */
  function rute() {
    tutupZoom();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const h = location.hash.slice(1);
    if (!ambilNama() && h !== '') { location.hash = ''; return; }
    $('#ke-beranda').hidden = h === '';
    $('#keluar').hidden = h === '';
    const m = h.match(/^p(\d)\/(awal|materi|kuis)$/);
    const p = m && DATA.pertemuan.find(x => x.id === +m[1]);
    if (p) {
      if (m[2] !== 'awal' && !awalSelesai(p)) { location.replace(`#p${p.id}/awal`); return; }
      ({ awal: pengetahuanAwal, materi, kuis })[m[2]](p);
    } else if (h === 'beranda') beranda();
    else halamanMasuk();
    window.scrollTo(0, 0);
  }

  // Keluar: hapus nama dan semua jawaban, lalu kembali ke halaman awal.
  $('#keluar').addEventListener('click', () => {
    if (!confirm('Keluar dan kembali ke halaman awal? Jawaban yang sedang dikerjakan akan hilang.')) return;
    namaCadangan = '';
    try { sessionStorage.removeItem(KUNCI_NAMA); } catch (e) { /* mode privat */ }
    Object.keys(sesi).forEach(k => delete sesi[k]);
    location.hash = '';
  });

  /* ---------- Muat data (GAS opsional) ---------- */
  async function mulai() {
    if (CONFIG.GAS_URL) {
      tampil('<p class="kartu" role="status">Memuat materi…</p>');
      const batas = new AbortController();
      const jam = setTimeout(() => batas.abort(), CONFIG.BATAS_TUNGGU_MS);
      try {
        const r = await (await fetch(CONFIG.GAS_URL, { signal: batas.signal })).json();
        if (r.success && r.data && r.data.pertemuan) DATA = Object.assign({}, r.data, { gambar: DATA_LOKAL.gambar }); // daftar gambar selalu mengikuti folder web
      } catch (e) {
        console.warn('GAS tidak terjangkau, memakai materi lokal.', e);
      } finally { clearTimeout(jam); }
    }
    window.addEventListener('hashchange', rute);
    rute();
  }
  mulai();
})();
