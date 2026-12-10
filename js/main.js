$(() => {
  const $nav = $('nav');
  const $links = $nav.find('a');

  const trigger = ($el, cls) => {
    $el.removeClass(cls);
    void $el[0].offsetWidth;
    $el.addClass(cls);
  };

  const pulseNav = i => {
    if ($nav.hasClass('nav-in')) return;
    trigger($nav, 'bump');
    trigger($links.eq(i), 'wobble');
    if (i > 0) trigger($links.eq(i - 1), 'nudge-l');
    if (i < $links.length - 1) trigger($links.eq(i + 1), 'nudge-r');
  };

  $links.each((i, el) => {
    const $a = $(el);
    $a.on('mouseenter', () => $a.removeClass('wobble'));
    $a.on('mouseleave touchend', () => trigger($a, 'wobble'));
    $a.on('click', () => pulseNav(i));
    $a.on('animationend', () => $a.removeClass('wobble nudge-l nudge-r'));
  });

  $nav.on('animationend', e => {
    if (e.target === $nav[0]) $nav.removeClass('bump nav-in');
  });

  const $home = $('#home');
  if ($home.length) {
    const $heroS = $home.find('.hero-s');
    const $heroG = $home.find('.hero-g');
    const $heroImg = $home.find('.hero-img');
    const $heroTitle = $home.find('.hero-title');

    let ticking = false;
    const updateHome = () => {
      const y = $(window).scrollTop();
      if (y > 0) {
        $heroS.removeClass('from-left');
        $heroG.removeClass('from-right');
        $heroImg.removeClass('from-bottom');
        $heroTitle.removeClass('from-bottom-text');
      }
      const p = Math.min(y / ($(window).height() * 0.65), 1);
      $heroS.css({ transform: `translateX(${-p * 110}px)`, opacity: Math.max(0, 1 - p * 1.3) });
      $heroG.css({ transform: `translateX(${p * 110}px)`, opacity: Math.max(0, 1 - p * 1.3) });
      $heroImg.css({ transform: `translateY(${p * 80}px) scale(${1 - p * 0.08})`, opacity: Math.max(0, 1 - p * 1.2) });
      $heroTitle.css({ transform: `translateY(${p * 50}px)`, opacity: Math.max(0, 1 - p * 1.4) });
      ticking = false;
    };

    $(window).on('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateHome);
        ticking = true;
      }
    });
  }

  $('section').each((_, sec) => {
    $(sec).find('.reveal').each((i, el) => {
      $(el).attr('data-delay', i * 80);
    });
  });

  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const $el = $(e.target);
      $el.css('transition-delay', e.isIntersecting ? `${$el.attr('data-delay') || 0}ms` : '0ms');
      $el.toggleClass('show', e.isIntersecting);
    });
  }, { threshold: 0.1 });

  $('.reveal').each((_, el) => revealObs.observe(el));

  const layanan = [
    { id: 'servis-ringan', nama: 'Servis Ringan', kategori: 'semua', desc: 'Pembersihan filter udara, busi, penyetelan rem, dan cek kelistrikan.', harga: 75000 },
    { id: 'ganti-oli', nama: 'Ganti Oli', kategori: 'semua', desc: 'Penggantian oli mesin standar serta pengecekan kebocoran baut.', harga: 55000 },
    { id: 'servis-cvt', nama: 'Servis CVT', kategori: 'matic', desc: 'Pembersihan ruang CVT, cek roller, v-belt, dan kampas ganda.', harga: 95000 },
    { id: 'servis-rantai', nama: 'Servis Rantai & Kopling', kategori: 'non-matic', desc: 'Penyetelan dan pelumasan set rantai, gir, serta setelan kopling.', harga: 80000 },
    { id: 'tune-up', nama: 'Tune Up Lengkap', kategori: 'semua', desc: 'Servis menyeluruh mesin, injeksi/karburator, pengereman, dan ganti oli.', harga: 150000 }
  ];

  const $listLayanan = $('#list-layanan');
  if ($listLayanan.length) {
    const renderLayanan = (kat = 'matic') => {
      const hasil = layanan.filter(item => item.kategori === kat || item.kategori === 'semua');

      $listLayanan.html(hasil.map(item => `
        <a href="booking.html?layanan=${item.id}" class="group flex flex-col justify-between p-6 rounded-2xl bg-[#211915]/80 border border-[#362922] hover:border-[#a46b43] active:scale-[0.98] transition-all">
          <div class="space-y-2">
            <h2 class="font-brand text-xl font-bold text-stone-100 group-hover:text-[#a46b43] transition-colors">${item.nama}</h2>
            <p class="text-sm text-stone-400 leading-relaxed">${item.desc}</p>
          </div>
          <div class="mt-6 flex items-center justify-between">
            <span class="text-lg font-bold text-[#a46b43]">Rp ${item.harga.toLocaleString('id-ID')}</span>
            <span class="text-stone-400 group-hover:text-[#a46b43] transition-colors" aria-hidden="true">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>
            </span>
          </div>
        </a>
      `).join(''));
    };

    renderLayanan();

    const $katBtns = $('.kat-btn');
    $katBtns.on('click', function () {
      $katBtns.removeClass('bg-[#6b3e26] text-stone-100').addClass('bg-[#211915] border border-[#362922] text-stone-400');
      $(this).removeClass('bg-[#211915] border border-[#362922] text-stone-400').addClass('bg-[#6b3e26] text-stone-100');
      renderLayanan($(this).data('kat'));
    });
  }

  const $formBooking = $('#form-booking');
  if ($formBooking.length) {
    const $needLayanan = $('#need-layanan');
    const paramLayanan = new URLSearchParams(window.location.search).get('layanan');
    const picked = layanan.find(item => item.id === paramLayanan);

    if (!picked) {
      $needLayanan.removeClass('hidden');
    } else {
      $formBooking.removeClass('hidden');
      $('#picked-nama').text(picked.nama);
      $('#picked-harga').text(`Rp ${picked.harga.toLocaleString('id-ID')}`);

      const $tanggal = $('#tanggal');
      const $jam = $('#jam');
      const $jamBtns = $('.jam-btn');
      const $toast = $('#toast');
      let toastTimer;

      $tanggal.attr('min', new Date().toISOString().split('T')[0]);

      $jamBtns.on('click', function () {
        $jamBtns.removeClass('bg-[#6b3e26] border-[#a46b43] text-stone-100').addClass('bg-[#16110e] border-[#362922] text-stone-400');
        $(this).removeClass('bg-[#16110e] border-[#362922] text-stone-400').addClass('bg-[#6b3e26] border-[#a46b43] text-stone-100');
        $jam.val($(this).data('jam'));
      });

      const showMsg = (text, ok) => {
        clearTimeout(toastTimer);
        $toast
          .text(text)
          .attr('class', `fixed z-50 top-5 left-1/2 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0 px-4 py-3 rounded-2xl text-xs font-medium shadow-xl pointer-events-none transition-all duration-300 opacity-100 translate-y-0 ${ok ? 'bg-emerald-950/95 border border-emerald-700 text-emerald-200' : 'bg-red-950/95 border border-red-700 text-red-200'}`);
        toastTimer = setTimeout(() => {
          $toast.removeClass('opacity-100 translate-y-0').addClass('opacity-0 -translate-y-2');
        }, 3000);
      };

      $formBooking.on('submit', e => {
        e.preventDefault();
        const tanggal = $tanggal.val();
        const jam = $jam.val();
        const nama = $('#nama').val().trim();
        const hp = $('#hp').val().trim();
        const motor = $('#motor').val().trim();
        const plat = $('#plat').val().trim().toUpperCase();
        const keluhan = $('#keluhan').val().trim();

        if (!tanggal || !jam || !nama || !hp || !motor || !plat) {
          showMsg('Semua kolom wajib diisi kecuali keluhan.', false);
          return;
        }

        if (!/^08\d{8,12}$/.test(hp)) {
          showMsg('Nomor HP harus diawali 08 dan berisi 10-14 digit.', false);
          return;
        }

        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        bookings.unshift({
          id: Date.now(),
          layanan: picked.nama,
          harga: picked.harga,
          tanggal,
          jam,
          nama,
          hp,
          motor,
          plat,
          keluhan,
          status: 'Menunggu'
        });
        localStorage.setItem('bookings', JSON.stringify(bookings));

        $formBooking[0].reset();
        $jam.val('');
        $jamBtns.removeClass('bg-[#6b3e26] border-[#a46b43] text-stone-100').addClass('bg-[#16110e] border-[#362922] text-stone-400');
        showMsg('Booking berhasil disimpan. Cek progres di halaman Status Servis.', true);
      });
    }
  }

  if ($('#list-status').length) {
    let activeStatus = 'Semua';
    const nextStatus = { Menunggu: 'Dikerjakan', Dikerjakan: 'Selesai', Selesai: 'Menunggu' };
    const statusBadge = (status, updated) => {
      const cls = `status-badge${updated ? ' pop' : ''}`;
      if (status === 'Selesai') {
        return `<span title="Selesai" aria-label="Selesai" class="${cls} text-emerald-400"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>`;
      }
      if (status === 'Dikerjakan') {
        return `<span title="Dikerjakan" aria-label="Dikerjakan" class="${cls} text-[#e0a879]"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></span>`;
      }
      return `<span title="Menunggu" aria-label="Menunggu" class="${cls} text-stone-400"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>`;
    };

    const renderStatus = updatedId => {
      const q = $('#cari-status').val().trim().toLowerCase();
      const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
      const hasil = bookings.filter(item => {
        const matchStatus = activeStatus === 'Semua' || item.status === activeStatus;
        const matchQuery = !q || item.plat.toLowerCase().includes(q) || item.nama.toLowerCase().includes(q) || item.motor.toLowerCase().includes(q);
        return matchStatus && matchQuery;
      });

      if (!hasil.length) {
        $('#list-status').html(`
          <div class="p-8 rounded-2xl bg-[#211915]/80 border border-[#362922] text-center space-y-3">
            <p class="text-sm text-stone-400">Belum ada data booking servis.</p>
            <a href="layanan.html" aria-label="Buat Booking" title="Buat Booking" class="inline-grid place-items-center w-11 h-11 rounded-full bg-[#6b3e26] hover:bg-[#a46b43] hover:text-[#16110e] text-stone-100 transition-colors">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </a>
          </div>
        `);
        return;
      }

      const html = hasil.map(item => `
        <article class="p-5 rounded-2xl bg-[#211915]/85 border border-[#362922] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="font-brand text-base font-bold text-stone-100">${item.plat}</span>
              <span class="text-xs text-stone-400">${item.motor}</span>
              ${statusBadge(item.status, item.id === updatedId)}
            </div>
            <p class="text-sm font-semibold text-[#a46b43]">${item.layanan} (${item.tanggal}, ${item.jam})</p>
            <p class="text-xs text-stone-400">${item.nama} | ${item.hp}${item.keluhan ? ` | ${item.keluhan}` : ''}</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" data-id="${item.id}" class="ubah-status px-4 py-2 rounded-full bg-[#16110e] border border-[#362922] hover:border-[#a46b43] text-xs font-semibold text-stone-200 transition-colors">
              Update Status
            </button>
            <button type="button" data-id="${item.id}" aria-label="Hapus" title="Hapus" class="hapus-booking text-stone-500 hover:text-red-400 p-2 transition-colors">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
            </button>
          </div>
        </article>
      `).join('');

      if (updatedId) {
        $('#list-status').html(html);
        return;
      }

      $('#list-status').hide().html(html).fadeIn(180);
    };

    renderStatus();

    $('#cari-status').on('input', () => renderStatus());

    $('.status-btn').on('click', function () {
      activeStatus = $(this).data('status');
      $('.status-btn').removeClass('active pop');
      void this.offsetWidth;
      $(this).addClass('active pop');
      renderStatus();
    });

    $('#list-status').on('click', '.ubah-status', function () {
      const id = Number($(this).data('id'));
      const bookings = JSON.parse(localStorage.getItem('bookings') || '[]').map(item =>
        item.id === id ? { ...item, status: nextStatus[item.status] || 'Menunggu' } : item
      );
      localStorage.setItem('bookings', JSON.stringify(bookings));
      renderStatus(id);
    });

    $('#list-status').on('click', '.hapus-booking', function () {
      const id = Number($(this).data('id'));
      const bookings = JSON.parse(localStorage.getItem('bookings') || '[]').filter(item => item.id !== id);
      localStorage.setItem('bookings', JSON.stringify(bookings));
      renderStatus();
    });
  }
});
