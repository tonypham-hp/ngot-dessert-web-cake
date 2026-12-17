/* Ngọt dessert — tương tác chung cho toàn site */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Thanh điều hướng: đổ bóng khi cuộn ---------- */
  var bar = $('.topbar');
  if (bar) {
    var onScroll = function () { bar.classList.toggle('stuck', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* ---------- Menu trên điện thoại ---------- */
  var toggle = $('.menu-toggle'), nav = $('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      $('use', toggle).setAttribute('href', open ? '#i-close' : '#i-menu');
    });
  }

  /* ============================================================
     Hero — vòng bánh xoay, bánh ở hướng 12h hiện to ở giữa
     ============================================================ */
  /* ---------- Dải chữ chạy: tự chạy bằng JS nếu animation CSS không hoạt động ---------- */
  var tick = $('.ticker-track');
  if (tick) {
    var shift = 0, last = 0, raf2 = 0, speed = 77;   // px mỗi giây
    function half() { return tick.scrollWidth / 2 || 1; }
    function run(now) {
      if (!last) last = now;
      shift = (shift + (now - last) / 1000 * speed) % half();
      last = now;
      tick.style.transform = 'translateX(' + (-shift) + 'px)';
      raf2 = requestAnimationFrame(run);
    }
    function startJS() {
      if (raf2) return;
      tick.style.animation = 'none';
      if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) speed = 28;
      raf2 = requestAnimationFrame(run);
    }
    var before = getComputedStyle(tick).transform;
    setTimeout(function () {
      if (getComputedStyle(tick).transform === before) startJS();   // CSS đứng im -> chuyển sang JS
    }, 900);
    document.addEventListener('visibilitychange', function () {
      if (raf2) { last = 0; }
    });
  }

  /* ---------- Hiện dần khi cuộn tới ---------- */
  var reveals = $$('.reveal');
  if (reveals.length) {
    if (!('IntersectionObserver' in window) ||
        (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      reveals.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- Bộ ảnh nghiêng trôi nhẹ theo cuộn ---------- */
  var par = $('[data-parallax]');
  if (par && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var figs = $$('figure', par), depth = [0.06, -0.05, 0.09], tick = 0;
    function move() {
      tick = 0;
      var r = par.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      var mid = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      figs.forEach(function (f, i) {
        f.style.translate = '0 ' + (mid * (depth[i] || 0) * 110).toFixed(1) + 'px';
      });
    }
    addEventListener('scroll', function () {
      if (!tick) tick = requestAnimationFrame(move);
    }, { passive: true });
    move();
  }

  /* ---------- Bánh ở mảng chiến dịch: xoay khi cuộn tới ---------- */
  var cakeBox = $('.fb-art');
  if (cakeBox && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var cakeImg = $('img', cakeBox), rafC = 0, tStart = 0, SPIN = -360, DUR = 1400, intro = false;
    function cakeAngle() {                      // vị trí trong khung nhìn -> góc nghiêng
      var r = cakeBox.getBoundingClientRect();
      return ((r.top + r.height / 2 - innerHeight / 2) / innerHeight) * 30;
    }
    function follow() {                         // bám theo cuộn sau khi đã xoay vào
      rafC = 0;
      cakeImg.style.rotate = cakeAngle().toFixed(2) + 'deg';
    }
    function onScroll() { if (!rafC && intro) rafC = requestAnimationFrame(follow); }
    function introFrame(now) {                  // vòng xoay lúc vừa hiện ra
      if (!tStart) tStart = now;
      var p = Math.min(1, (now - tStart) / DUR), e = 1 - Math.pow(1 - p, 3);
      cakeImg.style.rotate = (cakeAngle() + SPIN * (1 - e)).toFixed(2) + 'deg';
      if (p < 1) requestAnimationFrame(introFrame);
      else { intro = true; follow(); }
    }
    cakeImg.style.rotate = (cakeAngle() + SPIN) + 'deg';
    var ioC = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) { ioC.unobserve(x.target); requestAnimationFrame(introFrame); }
      });
    }, { threshold: 0.2 });
    ioC.observe(cakeBox);
    addEventListener('scroll', onScroll, { passive: true });
  }

  var stage = $('#stage');
  if (stage) {
    var orbs = $$('.orb', stage), N = orbs.length, STEP = 360 / N, idx = 0;
    var box = $('.stage-center', stage), img = $('#stage-img', stage);
    var curA = 0, raf = 0, dragging = false, dragFrom = 0, angFrom = 0, moved = 0;
    var slow = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Đĩa giữa quay 360° cho mỗi nấc 60° của vòng ngoài, nên hai chuyển động
       luôn khớp nhau dù đang kéo tay hay đang tự chạy. */
    function paint() {
      stage.style.setProperty('--a', curA.toFixed(2) + 'deg');
      stage.style.setProperty('--spin', (-curA * 6).toFixed(2) + 'deg');
    }
    function dress(k) {
      var cur = orbs[k];
      img.src = cur.dataset.img; img.alt = cur.dataset.name;
      box.classList.toggle('no-mark', cur.dataset.mark === 'off');
      var down = (k + 3) % N;                    // chiếc đang ở đáy thì ẩn đi
      orbs.forEach(function (o, i) { o.classList.toggle('down', i === down); });
    }
    function glide(toA, atHalf) {
      cancelAnimationFrame(raf);
      var from = curA, D = slow ? 0 : Math.min(1500, 520 + Math.abs(toA - from) * 5.5),
          t0 = 0, fired = false;
      if (!D) { curA = toA; paint(); atHalf(); return; }
      raf = requestAnimationFrame(function step(now) {
        if (!t0) t0 = now;
        var p = Math.min(1, (now - t0) / D),
            e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        curA = from + (toA - from) * e;
        paint();
        if (!fired && p >= .42) { fired = true; atHalf(); }
        if (p < 1) raf = requestAnimationFrame(step);
      });
    }
    function show(n, instant) {
      idx = n;
      var k = ((n % N) + N) % N, toA = -n * STEP;
      if (instant) { curA = toA; paint(); dress(k); box.classList.remove('swap'); return; }
      box.classList.add('swap');
      glide(toA, function () { dress(k); box.classList.remove('swap'); });
    }
    function settle() {
      var n = Math.round(-curA / STEP);
      idx = n;
      var k = ((n % N) + N) % N;
      if (orbs[k].dataset.img !== img.getAttribute('src')) box.classList.add('swap');
      glide(-n * STEP, function () { dress(k); box.classList.remove('swap'); });
    }

    /* Kéo chuột (hoặc vuốt) ngay trên vòng để tự xoay */
    function angle(ev) {
      var r = stage.getBoundingClientRect();
      return Math.atan2(ev.clientY - (r.top + r.height / 2),
                        ev.clientX - (r.left + r.width / 2)) * 180 / Math.PI;
    }
    stage.addEventListener('pointerdown', function (ev) {
      if (ev.button || (ev.target.closest && ev.target.closest('.stage-btn'))) return;
      dragging = true; moved = 0; dragFrom = curA; angFrom = angle(ev);
      cancelAnimationFrame(raf);
      stage.classList.add('dragging');
      try { stage.setPointerCapture(ev.pointerId); } catch (e) {}
    });
    stage.addEventListener('pointermove', function (ev) {
      if (!dragging) return;
      var d = angle(ev) - angFrom;
      while (d > 180) d -= 360;
      while (d < -180) d += 360;
      moved = Math.max(moved, Math.abs(d));
      curA = dragFrom + d;
      paint();
      var k = ((Math.round(-curA / STEP) % N) + N) % N;
      if (orbs[k].dataset.img !== img.getAttribute('src')) dress(k);
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false; stage.classList.remove('dragging'); settle();
    }
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    $('.stage-btn.next', stage).addEventListener('click', function () { show(idx + 1); });
    $('.stage-btn.prev', stage).addEventListener('click', function () { show(idx - 1); });
    orbs.forEach(function (o, i) {
      o.addEventListener('click', function () {
        if (moved > 6) return;                       // vừa kéo xong thì không tính là bấm
        var k = ((idx % N) + N) % N, d = i - k;
        if (d > N / 2) d -= N; if (d < -N / 2) d += N;
        if (d) show(idx + d);
      });
    });
    show(0, true);
  }

  /* ============================================================
     Bài 02 — Trắc nghiệm "Bạn là vị ngọt nào?"
     ============================================================ */
  /* Năm câu, mỗi câu bốn lựa chọn. Mỗi nhóm tính cách xuất hiện đúng bốn lần
     trong tổng số hai mươi lựa chọn, nên nhóm nào cũng có thể ra kết quả. */
  var QUIZ = [
    { q: 'Một buổi chiều rảnh rỗi, bạn sẽ làm gì?',
      a: [['Pha trà, đọc sách bên cửa sổ','gentle'],['Thử một công thức mới chưa ai làm','bold'],
          ['Xem lại bộ phim tình cảm yêu thích','romantic'],['Dọn phòng cho thật gọn gàng','minimal']] },
    { q: 'Bạn chọn màu nào cho một ngày đặc biệt?',
      a: [['Hồng phấn và trắng kem','gentle'],['Đỏ, cam, vàng rực rỡ','happy'],
          ['Đỏ rượu và ánh vàng','romantic'],['Màu nào lạ mắt một chút cũng được','bold']] },
    { q: 'Bạn tặng bánh cho ai nhiều nhất?',
      a: [['Gia đình, trong những buổi quây quần','gentle'],['Bạn bè, để cả nhóm cùng bất ngờ','happy'],
          ['Người thương, vào dịp kỷ niệm','romantic'],['Chính mình, một phần nhỏ vừa đủ','minimal']] },
    { q: 'Chiếc bánh lý tưởng của bạn trông thế nào?',
      a: [['Hoa pastel, viền bơ mềm mại','gentle'],['Màu nổi, hình khối lạ mắt','bold'],
          ['Một màu, một dòng chữ nhỏ','minimal'],['Nhiều màu, nhìn là muốn chụp ảnh','happy']] },
    { q: 'Câu nào giống bạn nhất?',
      a: [['Mình muốn khác biệt một chút','bold'],['Mình sống bằng cảm xúc','romantic'],
          ['Mình thích mọi thứ vừa đủ','minimal'],['Ngày nào cũng có cớ để vui','happy']] }
  ];
  var RESULTS = {
    gentle:  { name:'Sweet & Gentle', title:'Dịu dàng, tinh tế',
      desc:'Bạn thấy đẹp ở những điều nhỏ và nhẹ. Chiếc bánh của bạn là bánh hoa pastel, lớp bơ mịn, vị ngọt vừa đủ để nói lời quan tâm mà không cần nói to.',
      cake:'Bánh hoa pastel', art:'img/p-pink.jpg', colors:['#F9CFD5','#FCE3E6','#FFF6EE','#E6D3C2'],
      line:'Ngọt ngào không cần ồn ào.' },
    bold:    { name:'Bold & Creative', title:'Cá tính, sáng tạo',
      desc:'Bạn không thích đi theo khuôn mẫu. Chiếc bánh của bạn có màu nổi, hình khối bất ngờ và luôn là thứ được nhắc đến đầu tiên trên bàn tiệc.',
      cake:'Bánh màu sắc nổi bật', art:'img/b-macaron.jpg', colors:['#E2707F','#6FA8C8','#8FAE63','#F2C65B'],
      line:'Vị ngọt của bạn là bản gốc, không phải bản sao.' },
    romantic:{ name:'Romantic Soul', title:'Lãng mạn, tình cảm',
      desc:'Bạn nhớ ngày kỷ niệm, giữ lại tấm thiệp cũ và tin vào những điều được làm bằng tay. Chiếc bánh của bạn có trái tim, có hoa và có một lời nhắn.',
      cake:'Bánh trái tim, hoa tươi', art:'img/b-pinkbox.jpg', colors:['#E2707F','#FBE0E4','#8B2D3A','#F2AEB9'],
      line:'Mỗi chiếc bánh là một lá thư chưa gửi.' },
    minimal: { name:'Minimal Lover', title:'Tối giản, hiện đại',
      desc:'Bạn thích sự vừa đủ. Chiếc bánh của bạn gọn gàng, một gam màu, một dòng chữ nhỏ, và để vị bánh tự lên tiếng.',
      cake:'Bánh minimalist', art:'img/p-blueberry.jpg', colors:['#FFFBF7','#E9D7C4','#C9A98A','#6E2B2B'],
      line:'Ít chi tiết hơn, nhiều ý nghĩa hơn.' },
    happy:   { name:'Happy Energy', title:'Năng động, vui vẻ',
      desc:'Bạn là người làm cả phòng cười. Chiếc bánh của bạn trang trí ngộ nghĩnh, nhiều màu, nhìn vào là muốn chụp ảnh ngay.',
      cake:'Bánh trang trí ngộ nghĩnh', art:'img/p-strawberry.jpg', colors:['#F2C65B','#F0A64B','#8FAE63','#FBF2E0'],
      line:'Ngày nào cũng có cớ để ăn mừng.' }
  };

  /* Kho bánh thật, dùng cho phần gợi ý sau khi làm xong trắc nghiệm.
     slug trùng với data-slug của thẻ bánh bên trang sản phẩm. */
  var PRODUCTS = {
    'ng-macaron':          { n:'Macaron',                      p:'80.000đ',  i:'img/ng-macaron.webp' },
    'ng-bonglan-kemtuyet': { n:'Bông lan kem tuyết',           p:'85.000đ',  i:'img/ng-bonglan-kemtuyet.webp' },
    'ng-sukem-phomai':     { n:'Su kem Singapore vị phô mai',  p:'100.000đ', i:'img/ng-sukem-phomai.webp' },
    'ng-bonglan-japan':    { n:'Bông lan Japan cheese',        p:'95.000đ',  i:'img/ng-bonglan-japan.webp' },
    'la-tiramisu':         { n:'Tiramisu',                     p:'125.000đ', i:'img/la-tiramisu.webp' },
    'la-mix6vi':           { n:'Bánh mix 6 vị',                p:'155.000đ', i:'img/la-mix6vi.webp' },
    'la-cheesecake':       { n:'Cheesecake',                   p:'90.000đ',  i:'img/la-cheesecake.webp' },
    'la-kemtrung-cacao':   { n:'Kem trứng cacao',              p:'100.000đ', i:'img/la-kemtrung-cacao.webp' },
    'la-kemtrung-duanuong':{ n:'Kem trứng dừa nướng',          p:'100.000đ', i:'img/la-kemtrung-duanuong.webp' },
    'la-chuoi-caramel':    { n:'Chuối caramel',                p:'90.000đ',  i:'img/la-chuoi-caramel.webp' },
    'la-mousse-vietquat':  { n:'Mousse việt quất',             p:'90.000đ',  i:'img/la-mousse-vietquat.webp' },
    'la-mousse-xoai':      { n:'Mousse xoài phô mai',          p:'90.000đ',  i:'img/la-mousse-xoai.webp' },
    'la-suachua-hylap':    { n:'Sữa chua Hy Lạp',              p:'120.000đ / 5 hộp', i:'img/la-suachua-hylap.webp' },
    'mi-botoi':            { n:'Bánh mì bơ tỏi',               p:'75.000đ',  i:'img/mi-botoi.webp' },
    'mi-nhodua':           { n:'Bánh mì nho dừa',              p:'75.000đ',  i:'img/mi-nhodua.webp' },
    'mi-hoangkim':         { n:'Bánh mì hoàng kim',            p:'75.000đ',  i:'img/mi-hoangkim.webp' }
  };
  /* Mỗi nhóm tính cách ứng với ba chiếc bánh và một nhóm bánh để xem tiếp. */
  var PICKS = {
    gentle:  { cat:'ngot', catName:'Bánh ngọt',
               list:['ng-bonglan-kemtuyet','la-cheesecake','ng-sukem-phomai'] },
    bold:    { cat:'lanh', catName:'Bánh lạnh',
               list:['la-mix6vi','la-kemtrung-cacao','ng-macaron'] },
    romantic:{ cat:'lanh', catName:'Bánh lạnh',
               list:['la-tiramisu','la-mousse-vietquat','la-chuoi-caramel'] },
    minimal: { cat:'ngot', catName:'Bánh ngọt',
               list:['ng-bonglan-japan','la-kemtrung-duanuong','mi-botoi'] },
    happy:   { cat:'ngot', catName:'Bánh ngọt',
               list:['ng-macaron','la-mousse-xoai','la-mix6vi'] }
  };

  var quiz = $('#quiz');
  if (quiz) {
    var step = 0, score = {};
    var elStep = $('.quiz-step', quiz), elQ = $('.quiz-q h3', quiz), elOpts = $('.opts', quiz),
        elBar  = $('.quiz-progress i', quiz), boxQ = $('.quiz-q', quiz), boxR = $('.quiz-result', quiz);

    function render() {
      var item = QUIZ[step];
      elStep.textContent = 'Câu ' + (step + 1) + ' / ' + QUIZ.length;
      elQ.textContent = item.q;
      elBar.style.width = (step / QUIZ.length * 100) + '%';
      elOpts.innerHTML = '';
      item.a.forEach(function (pair) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'opt'; b.textContent = pair[0];
        b.addEventListener('click', function () {
          score[pair[1]] = (score[pair[1]] || 0) + 1;
          step++;
          if (step < QUIZ.length) { render(); }
          else { show(); }
        });
        elOpts.appendChild(b);
      });
    }
    function show() {
      // hoà điểm thì xét theo thứ tự cố định, để cùng một bộ câu trả lời luôn ra cùng kết quả
      var ORDER = ['gentle', 'romantic', 'bold', 'happy', 'minimal'];
      var best = 'gentle', top = -1;
      ORDER.forEach(function (k) { if ((score[k] || 0) > top) { top = score[k] || 0; best = k; } });
      var r = RESULTS[best];
      elBar.style.width = '100%';
      boxQ.classList.add('off'); boxR.classList.add('on');
      $('.result-name', boxR).textContent = r.name;
      $('.result-card h3', boxR).textContent = r.title;
      $('.result-desc', boxR).textContent = r.desc;
      $('.result-line', boxR).textContent = '“' + r.line + '”';
      $('.result-card .art img', boxR).src = r.art;
      var sw = $('.swatch-row', boxR); sw.innerHTML = '';
      r.colors.forEach(function (c) { var i = document.createElement('i'); i.style.background = c; sw.appendChild(i); });

      // ba chiếc bánh hợp với kết quả, bấm vào là mở đúng chiếc đó bên trang sản phẩm
      var pick = PICKS[best], wrap = $('.quiz-picks', boxR);
      if (wrap && pick) {
        wrap.innerHTML = '';
        pick.list.forEach(function (slug) {
          var it = PRODUCTS[slug]; if (!it) return;
          var a = document.createElement('a');
          a.className = 'qpick';
          a.href = 'san-pham.html#' + slug;
          a.innerHTML = '<span class="qpick-art"><img src="' + it.i + '" alt="" loading="lazy"></span>' +
                        '<span class="qpick-txt"><b>' + it.n + '</b><span>' + it.p + '</span></span>';
          wrap.appendChild(a);
        });
        var go = $('.quiz-go', boxR);
        if (go) {
          go.href = 'san-pham.html#' + pick.cat;
          go.firstChild.nodeValue = 'Xem tất cả ' + pick.catName.toLowerCase() + ' ';
        }
      }
      boxR.focus();
    }
    $('.quiz-retry', quiz).addEventListener('click', function () {
      step = 0; score = {}; boxR.classList.remove('on'); boxQ.classList.remove('off'); render();
    });
    render();
  }

  /* ============================================================
     Bài 03 — "Hôm nay mình cảm thấy..."
     ============================================================ */
  var MOODS = {
    happy:    { t:'Happy Mood', s:'Hôm nay tôi vui', art:'img/b-macaron.jpg',
      d:'Một chiếc bánh nhiều màu, kem tươi và nến lấp lánh. Không cần dịp gì, chỉ cần hôm nay bạn thấy nhẹ lòng.' },
    blue:     { t:'Blue Mood', s:'Hôm nay tôi hơi buồn', art:'img/cheesecake.jpg',
      d:'Bánh phô mai lạnh, vị dịu và hơi chua. Có những ngày ta không cần ai chữa lành, chỉ cần một chỗ ngồi yên và một miếng bánh.' },
    love:     { t:'Love Mood', s:'Hôm nay tôi đang yêu', art:'img/b-pinkbox.jpg',
      d:'Bánh trái tim phủ kem dâu, kèm một dòng chữ viết tay. Dành cho người bạn đang nghĩ tới lúc này.' },
    chill:    { t:'Chill Mood', s:'Hôm nay tôi muốn thư giãn', art:'img/tiramisu.jpg',
      d:'Tiramisu cà phê, ăn chậm bên tách trà. Một buổi chiều không lịch hẹn cũng là một món quà.' },
    selflove: { t:'Self-love Mood', s:'Hôm nay tôi chọn yêu bản thân', art:'img/p-blueberry.jpg',
      d:'Bánh nhỏ tối giản cho riêng một người. Bạn không cần đợi ai tặng mới được ăn mừng.' }
  };
  var moodWrap = $('#mood');
  if (moodWrap) {
    var mBtns = $$('.mood', moodWrap);
    function paint(key, btn) {
      var m = MOODS[key];
      mBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn); });
      $('.mood-panel h3', moodWrap).textContent = m.t;
      $('.mood-sub', moodWrap).textContent = m.s;
      $('.mood-desc', moodWrap).textContent = m.d;
      $('.mood-panel .art img', moodWrap).src = m.art;
    }
    mBtns.forEach(function (b) { b.addEventListener('click', function () { paint(b.dataset.mood, b); }); });
    paint('happy', mBtns[0]);
  }

  /* ============================================================
     Bài 04 — Xem thử lời nhắn trên mặt bánh
     ============================================================ */
  var msg = $('#message');
  if (msg) {
    var input = $('#msg-input', msg), out = $('.msg-text', msg), theme = $('#msg-theme', msg);
    var SAMPLE = { thanks:'Cảm ơn vì đã ở đây', sorry:'Mình xin lỗi nhé', love:'Mình yêu bạn',
                   birthday:'Chúc mừng sinh nhật', self:'Yêu bản thân mình' };
    function sync() { out.textContent = (input.value || '').trim() || input.placeholder; }
    input.addEventListener('input', sync);
    theme.addEventListener('change', function () {
      input.value = SAMPLE[theme.value] || '';
      var art = { thanks:'img/p-pink.jpg', sorry:'img/p-blueberry.jpg', love:'img/b-pinkbox.jpg',
                  birthday:'img/p-strawberry.jpg', self:'img/p-choco.jpg' }[theme.value];
      $('.cake-preview img', msg).src = art;
      sync();
    });
    sync();
  }

  /* ============================================================
     Trang sản phẩm — chuyển danh mục menu
     ============================================================ */
  var cats = $$('.subnav button, .catnav .cat');
  if (cats.length) {
    cats.forEach(function (c) {
      c.addEventListener('click', function () {
        var key = c.dataset.menu;
        cats.forEach(function (x) { x.setAttribute('aria-pressed', x === c); });
        var grid = $('.section .wrap'), top = grid ? grid.getBoundingClientRect().top + window.scrollY - 150 : 0;
        $$('.menu-cat').forEach(function (b) { b.classList.toggle('on', b.dataset.menu === key); });
        if (window.scrollY > top) window.scrollTo(0, top);   // giữ nguyên tầm nhìn, không trượt xuống
      });
    });
  }

  /* ============================================================
     Bài "Cách mua": đường kẻ dọc chạy theo lúc cuộn
     ============================================================ */
  var stepsBox = $('.steps');
  if (stepsBox) {
    var tick = false;
    var draw = function () {
      tick = false;
      var r = stepsBox.getBoundingClientRect();
      var mid = window.innerHeight * 0.58;
      var p = (mid - r.top) / Math.max(r.height, 1);
      stepsBox.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(4));
    };
    var ask = function () { if (!tick) { tick = true; requestAnimationFrame(draw); } };
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    draw();
  }

  /* ============================================================
     Video: ảnh bìa của mình, bấm vào mới nạp trình phát
     ============================================================ */
  $$('.vplay').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = b.dataset.src;
      f.title = b.dataset.title || '';
      f.allow = 'autoplay; fullscreen';
      f.setAttribute('allowfullscreen', '');
      b.parentNode.replaceChild(f, b);
    });
  });

  /* ============================================================
     Trang sản phẩm — tab con của bánh kem (sinh nhật / lễ hội)
     ============================================================ */
  var subs = $$('.subtabs button');
  function openSub(key) {
    subs.forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.sub === key); });
    $$('.sub-cat').forEach(function (b) { b.classList.toggle('on', b.dataset.sub === key); });
  }
  if (subs.length) {
    subs.forEach(function (s) {
      s.addEventListener('click', function () { openSub(s.dataset.sub); });
    });
  }

  /* ============================================================
     Trang sản phẩm — mở đúng nhóm, đúng chiếc bánh theo địa chỉ
     ví dụ san-pham.html#lanh  hoặc  san-pham.html#la-tiramisu
     ============================================================ */
  if (cats.length) {
    var openCat = function (key) {
      cats.forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.menu === key); });
      $$('.menu-cat').forEach(function (b) { b.classList.toggle('on', b.dataset.menu === key); });
    };
    var fromProdHash = function () {
      var h = (location.hash || '').replace('#', '');
      if (!h) return;
      if ($('.menu-cat[data-menu="' + h + '"]')) { openCat(h); return; }
      var card = $('.prod[data-slug="' + h + '"]');
      if (!card) return;
      var cat = card.closest('.menu-cat'), sub = card.closest('.sub-cat');
      if (cat) openCat(cat.dataset.menu);
      if (sub) openSub(sub.dataset.sub);
      card.classList.add('spot');
      setTimeout(function () { card.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 60);
      setTimeout(function () { card.classList.remove('spot'); }, 2800);
    };
    fromProdHash();
    window.addEventListener('hashchange', fromProdHash);
  }

  /* ============================================================
     Trang tin tức — thẻ chủ đề mở ra các bài trong đó
     ============================================================ */
  var topicCards = $$('.topic-card');
  if (topicCards.length) {
    var panels = $$('.topic-panel'), strips = $$('.strip'), head = $('#tin-head');
    var MAP = { 've-ngot':'ve-ngot', 'bai-04':'ve-ngot', 'bai-05':'ve-ngot', 'bai-07':'ve-ngot',
                'tim-banh':'tim-banh', 'bai-02':'tim-banh', 'bai-03':'tim-banh', 'mood':'tim-banh',
                'dac-biet':'dac-biet', 'bai-06':'dac-biet', 'bai-08':'dac-biet',
                'trai-nghiem':'trai-nghiem', 'bai-09':'trai-nghiem', 'bai-10':'trai-nghiem' };

    function clearAll() {
      panels.forEach(function (p) {
        p.classList.remove('on', 'solo');
        $$('.doc-post', p).forEach(function (a) { a.classList.remove('only'); });
      });
      if (head) head.style.display = '';
    }
    /* mở dải các bài của một chủ đề, ngay dưới bộ thẻ */
    function openStrip(key, scroll) {
      clearAll();
      topicCards.forEach(function (c) { c.setAttribute('aria-expanded', c.dataset.topic === key); });
      strips.forEach(function (s) { s.hidden = s.dataset.topic !== key; });
      var s = $('.strip:not([hidden])');
      if (s && scroll) window.scrollTo({ top: s.offsetTop - 120, behavior: 'smooth' });
    }
    function closeStrip() {
      topicCards.forEach(function (c) { c.setAttribute('aria-expanded', 'false'); });
      strips.forEach(function (s) { s.hidden = true; });
    }
    /* xem tất cả các bài của chủ đề */
    function openTopic(key, scroll) {
      clearAll();
      closeStrip();
      panels.forEach(function (p) { p.classList.toggle('on', p.dataset.topic === key); });
      var p = $('.topic-panel.on');
      if (p && scroll) window.scrollTo({ top: p.offsetTop - 150, behavior: 'smooth' });
    }
    /* chỉ hiện đúng một bài */
    function openPost(id) {
      var post = document.getElementById(id);
      if (!post) return false;
      openTopic(MAP[id], false);
      var panel = post.closest('.topic-panel');
      if (!panel) return false;
      panel.classList.add('solo');
      post.classList.add('only');
      if (head) head.style.display = 'none';
      setTimeout(function () { window.scrollTo({ top: 0, behavior: 'auto' }); }, 60);
      return true;
    }
    /* đóng bài / đóng mục -> quay lại bộ thẻ, mở sẵn dải của chủ đề đó */
    function backToCards(key) {
      openStrip(key, false);
      var card = $('.topic-card[data-topic="' + key + '"]');
      if (card) window.scrollTo({ top: Math.max(0, card.offsetTop - 170), behavior: 'smooth' });
    }

    topicCards.forEach(function (c) {
      c.addEventListener('click', function () {
        if (c.getAttribute('aria-expanded') === 'true') { closeStrip(); return; }
        openStrip(c.dataset.topic, true);
      });
    });
    $$('.strip-all').forEach(function (b) {
      b.addEventListener('click', function () { openTopic(b.dataset.topic, true); });
    });
    $$('.topic-close').forEach(function (b) {
      b.addEventListener('click', function () {
        backToCards(b.closest('.topic-panel').dataset.topic);
      });
    });

    /* ---- cụm nút cuối mỗi bài: quay lại · tiếp tục · đóng ---- */
    function dungNutCuoiBai() {
      panels.forEach(function (panel) {
        var baiTrongMuc = $$('.doc-post', panel);
        baiTrongMuc.forEach(function (bai, i) {
          if ($('.post-nav', bai)) return;
          var truoc = baiTrongMuc[i - 1], sau = baiTrongMuc[i + 1];
          var ten = function (el) {
            var h = el && $('h2', el);
            return h ? h.textContent.trim().replace(/\s+/g, ' ') : '';
          };
          var nut = function (lop, nhan, dich) {
            return '<button class="pn ' + lop + '" type="button" data-go="' + dich.id + '">' +
              '<span class="pn-ar" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#i-arrow"/></svg></span>' +
              '<span class="pn-txt"><span class="pn-lb">' + nhan + '</span>' +
              '<b>' + ten(dich) + '</b></span></button>';
          };
          var html = '';
          if (sau)   html += nut('pn-next', 'Bài tiếp theo', sau);
          if (truoc) html += nut('pn-prev', 'Bài trước', truoc);
          html += '<button class="pn-close" type="button">Đóng ' +
                  '<svg viewBox="0 0 24 24" width="15" height="15"><use href="#i-close"/></svg></button>';
          var nav = document.createElement('nav');
          nav.className = 'post-nav';
          nav.setAttribute('aria-label', 'Chuyển bài trong mục này');
          nav.innerHTML = html;
          bai.appendChild(nav);
        });
      });

      panels.forEach(function (panel) {
        panel.addEventListener('click', function (e) {
          var di = e.target.closest('.pn'), dong = e.target.closest('.pn-close');
          if (di) {
            var id = di.dataset.go;
            if (panel.classList.contains('solo')) {
              openPost(id);
              if (history.replaceState) history.replaceState(null, '', '#' + id);
            } else {
              var el = document.getElementById(id);
              if (el) window.scrollTo({ top: Math.max(0, el.offsetTop - 110), behavior: 'smooth' });
            }
          } else if (dong) {
            backToCards(panel.dataset.topic);
          }
        });
      });
    }
    dungNutCuoiBai();

    function fromHash() {
      var hsh = location.hash.replace('#', ''); if (!MAP[hsh]) return;
      if (hsh.indexOf('bai-') === 0) { openPost(hsh); return; }
      openStrip(MAP[hsh], true);
    }
    fromHash();
    window.addEventListener('hashchange', fromHash);
  }

  var stage = $('#stage');
  if (stage) {
    var orbs = $$('.orb', stage), N = orbs.length, STEP = 360 / N, idx = 0;
    var box = $('.stage-center', stage), img = $('#stage-img', stage);
    var curA = 0, raf = 0, dragging = false, dragFrom = 0, angFrom = 0, moved = 0;
    var slow = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Đĩa giữa quay 360° cho mỗi nấc 60° của vòng ngoài, nên hai chuyển động
       luôn khớp nhau dù đang kéo tay hay đang tự chạy. */
    function paint() {
      stage.style.setProperty('--a', curA.toFixed(2) + 'deg');
      stage.style.setProperty('--spin', (-curA * 6).toFixed(2) + 'deg');
    }
    function dress(k) {
      var cur = orbs[k];
      img.src = cur.dataset.img; img.alt = cur.dataset.name;
      box.classList.toggle('no-mark', cur.dataset.mark === 'off');
      var down = (k + 3) % N;                    // chiếc đang ở đáy thì ẩn đi
      orbs.forEach(function (o, i) { o.classList.toggle('down', i === down); });
    }
    function glide(toA, atHalf) {
      cancelAnimationFrame(raf);
      var from = curA, D = slow ? 0 : Math.min(1500, 520 + Math.abs(toA - from) * 5.5),
          t0 = 0, fired = false;
      if (!D) { curA = toA; paint(); atHalf(); return; }
      raf = requestAnimationFrame(function step(now) {
        if (!t0) t0 = now;
        var p = Math.min(1, (now - t0) / D),
            e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        curA = from + (toA - from) * e;
        paint();
        if (!fired && p >= .42) { fired = true; atHalf(); }
        if (p < 1) raf = requestAnimationFrame(step);
      });
    }
    function show(n, instant) {
      idx = n;
      var k = ((n % N) + N) % N, toA = -n * STEP;
      if (instant) { curA = toA; paint(); dress(k); box.classList.remove('swap'); return; }
      box.classList.add('swap');
      glide(toA, function () { dress(k); box.classList.remove('swap'); });
    }
    function settle() {
      var n = Math.round(-curA / STEP);
      idx = n;
      var k = ((n % N) + N) % N;
      if (orbs[k].dataset.img !== img.getAttribute('src')) box.classList.add('swap');
      glide(-n * STEP, function () { dress(k); box.classList.remove('swap'); });
    }

    /* Kéo chuột (hoặc vuốt) ngay trên vòng để tự xoay */
    function angle(ev) {
      var r = stage.getBoundingClientRect();
      return Math.atan2(ev.clientY - (r.top + r.height / 2),
                        ev.clientX - (r.left + r.width / 2)) * 180 / Math.PI;
    }
    stage.addEventListener('pointerdown', function (ev) {
      if (ev.button || (ev.target.closest && ev.target.closest('.stage-btn'))) return;
      dragging = true; moved = 0; dragFrom = curA; angFrom = angle(ev);
      cancelAnimationFrame(raf);
      stage.classList.add('dragging');
      try { stage.setPointerCapture(ev.pointerId); } catch (e) {}
    });
    stage.addEventListener('pointermove', function (ev) {
      if (!dragging) return;
      var d = angle(ev) - angFrom;
      while (d > 180) d -= 360;
      while (d < -180) d += 360;
      moved = Math.max(moved, Math.abs(d));
      curA = dragFrom + d;
      paint();
      var k = ((Math.round(-curA / STEP) % N) + N) % N;
      if (orbs[k].dataset.img !== img.getAttribute('src')) dress(k);
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false; stage.classList.remove('dragging'); settle();
    }
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    $('.stage-btn.next', stage).addEventListener('click', function () { show(idx + 1); });
    $('.stage-btn.prev', stage).addEventListener('click', function () { show(idx - 1); });
    orbs.forEach(function (o, i) {
      o.addEventListener('click', function () {
        if (moved > 6) return;                       // vừa kéo xong thì không tính là bấm
        var k = ((idx % N) + N) % N, d = i - k;
        if (d > N / 2) d -= N; if (d < -N / 2) d += N;
        if (d) show(idx + d);
      });
    });
    show(0, true);
  }

  /* ============================================================
     Trang hệ thống cửa hàng — bản đồ vẽ: kéo, phóng to, chọn cơ sở
     ============================================================ */
  var storeWrap = $('#stores');
  if (storeWrap) {
    var rows  = $$('.store', storeWrap);
    var svg   = $('.hn-map', storeWrap);
    var vp    = svg && $('.hn-vp', svg);
    var pins  = $$('.hn-pin', storeWrap);
    var zs    = svg ? $$('.hn-z', svg) : [];
    var W = 1000, H = 880, KMIN = 1, KMAX = 5;
    var k = 1, tx = 0, ty = 0;

    /* ---- vẽ lại khung nhìn ---- */
    function gioiHan() {
      tx = Math.min(0, Math.max(W * (1 - k), tx));
      ty = Math.min(0, Math.max(H * (1 - k), ty));
    }
    var kCu = -1;
    function ve() {
      gioiHan();
      vp.setAttribute('transform', 'translate(' + tx.toFixed(2) + ' ' + ty.toFixed(2) + ') scale(' + k.toFixed(4) + ')');
      if (k !== kCu) {                      // giữ cỡ ghim và chữ khi phóng to
        kCu = k;
        var ic = (1 / k).toFixed(4);
        zs.forEach(function (g) { g.setAttribute('transform', 'scale(' + ic + ')'); });
        var zi = $('.hn-zi', storeWrap), zo = $('.hn-zo', storeWrap);
        if (zi) zi.disabled = k >= KMAX - 0.001;
        if (zo) zo.disabled = k <= KMIN + 0.001;
      }
    }

    /* ---- phóng to quanh một điểm trên bản đồ ---- */
    function zoomTai(kMoi, px, py) {
      kMoi = Math.min(KMAX, Math.max(KMIN, kMoi));
      if (kMoi === k) return;
      tx = px - (px - tx) * (kMoi / k);
      ty = py - (py - ty) * (kMoi / k);
      k = kMoi;
      ve();
    }

    /* ---- chạy mượt tới một vị trí ---- */
    var raf = null;
    function bay(kDich, cx, cy) {            // cx, cy: điểm muốn đưa vào giữa
      var k0 = k, x0 = tx, y0 = ty, t0 = 0;
      var kD = Math.min(KMAX, Math.max(KMIN, kDich));
      var xD = W / 2 - cx * kD, yD = H / 2 - cy * kD;
      xD = Math.min(0, Math.max(W * (1 - kD), xD));
      yD = Math.min(0, Math.max(H * (1 - kD), yD));
      if (raf) cancelAnimationFrame(raf);
      function buoc(t) {
        if (!t0) t0 = t;
        var u = Math.min(1, (t - t0) / 520);
        var e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        k = k0 + (kD - k0) * e; tx = x0 + (xD - x0) * e; ty = y0 + (yD - y0) * e;
        ve();
        if (u < 1) raf = requestAnimationFrame(buoc); else raf = null;
      }
      raf = requestAnimationFrame(buoc);
    }

    /* ---- đổi toạ độ con trỏ sang toạ độ bản đồ ---- */
    function diem(e) {
      var r = svg.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
    }

    /* ---- chọn cơ sở ---- */
    function chon(i, tuBanDo, yen) {
      rows.forEach(function (r, n) { r.setAttribute('aria-pressed', n === i); });
      pins.forEach(function (p, n) { p.classList.toggle('on', n === i); });
      if (!yen && pins[i]) {
        var t = (pins[i].getAttribute('transform') || '').match(/translate\(([\d.]+) ([\d.]+)\)/);
        if (t) bay(Math.max(k, 2), +t[1], +t[2]);
      }
      if (tuBanDo && rows[i]) rows[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    rows.forEach(function (r, i) {
      r.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;   // chừa nút Chỉ đường / Gọi ngay
        chon(i);
      });
    });

    if (svg && vp) {
      pins.forEach(function (p) {
        var i = +p.dataset.i;
        p.addEventListener('click', function (e) { e.stopPropagation(); chon(i, true, true); });
      });

      /* kéo bằng chuột hoặc ngón tay */
      var dang = {}, soNgon = 0, keo = false, cachCu = 0, dx0 = 0, dy0 = 0, dixa = 0;
      svg.addEventListener('pointerdown', function (e) {
        dang[e.pointerId] = { x: e.clientX, y: e.clientY };
        soNgon++;
        if (soNgon === 1) {
          keo = true; dixa = 0; dx0 = e.clientX; dy0 = e.clientY;
          svg.setPointerCapture(e.pointerId); svg.classList.add('drag');
          if (raf) { cancelAnimationFrame(raf); raf = null; }
        } else if (soNgon === 2) { keo = false; cachCu = 0; }
      });
      svg.addEventListener('pointermove', function (e) {
        if (!dang[e.pointerId]) return;
        var r = svg.getBoundingClientRect(), ti = W / r.width;
        var cu = dang[e.pointerId];
        if (soNgon === 1 && keo) {
          tx += (e.clientX - cu.x) * ti; ty += (e.clientY - cu.y) * ti;
          dixa += Math.abs(e.clientX - dx0) + Math.abs(e.clientY - dy0);
          dx0 = e.clientX; dy0 = e.clientY;
          ve();
        }
        dang[e.pointerId] = { x: e.clientX, y: e.clientY };
        if (soNgon === 2) {                 // chụm hai ngón
          var id = Object.keys(dang);
          var a = dang[id[0]], b = dang[id[1]];
          var cach = Math.hypot(a.x - b.x, a.y - b.y);
          if (cachCu) {
            var gx = ((a.x + b.x) / 2 - r.left) * ti, gy = ((a.y + b.y) / 2 - r.top) * ti;
            zoomTai(k * (cach / cachCu), gx, gy);
          }
          cachCu = cach;
        }
      });
      function thaNgon(e) {
        if (!dang[e.pointerId]) return;
        delete dang[e.pointerId]; soNgon = Math.max(0, soNgon - 1);
        if (!soNgon) { keo = false; svg.classList.remove('drag'); }
      }
      svg.addEventListener('pointerup', thaNgon);
      svg.addEventListener('pointercancel', thaNgon);

      /* cuộn chuột để phóng to */
      svg.addEventListener('wheel', function (e) {
        e.preventDefault();
        var d = diem(e);
        zoomTai(k * (e.deltaY < 0 ? 1.18 : 1 / 1.18), d.x, d.y);
      }, { passive: false });

      /* bấm đúp để phóng to */
      svg.addEventListener('dblclick', function (e) {
        var d = diem(e);
        bay(Math.min(KMAX, k * 1.9), (d.x - tx) / k, (d.y - ty) / k);
      });

      var nutIn = $('.hn-zi', storeWrap), nutOut = $('.hn-zo', storeWrap), nutRs = $('.hn-zr', storeWrap);
      function giua() { return { x: (W / 2 - tx) / k, y: (H / 2 - ty) / k }; }
      if (nutIn)  nutIn.addEventListener('click',  function () { var g = giua(); bay(k * 1.6, g.x, g.y); });
      if (nutOut) nutOut.addEventListener('click', function () { var g = giua(); bay(k / 1.6, g.x, g.y); });
      if (nutRs)  nutRs.addEventListener('click',  function () { bay(1, W / 2, H / 2); });

      ve();
    }

    chon(0, false, true);   // mở trang: sẵn cơ sở 1, vẫn thấy toàn bản đồ
  }

  var BANH = [
    {s:"ks-01",n:"Bánh kem sinh nhật – mẫu 1",p:"Liên hệ báo giá",i:"img/ks-01.webp",c:"Bánh kem"},
    {s:"ks-02",n:"Bánh kem sinh nhật – mẫu 2",p:"Liên hệ báo giá",i:"img/ks-02.webp",c:"Bánh kem"},
    {s:"ks-03",n:"Bánh kem sinh nhật – mẫu 3",p:"Liên hệ báo giá",i:"img/ks-03.webp",c:"Bánh kem"},
    {s:"ks-04",n:"Bánh kem sinh nhật – mẫu 4",p:"Liên hệ báo giá",i:"img/ks-04.webp",c:"Bánh kem"},
    {s:"ks-05",n:"Bánh kem sinh nhật – mẫu 5",p:"Liên hệ báo giá",i:"img/ks-05.webp",c:"Bánh kem"},
    {s:"ks-06",n:"Bánh kem sinh nhật – mẫu 6",p:"Liên hệ báo giá",i:"img/ks-06.webp",c:"Bánh kem"},
    {s:"ks-07",n:"Bánh kem sinh nhật – mẫu 7",p:"Liên hệ báo giá",i:"img/ks-07.webp",c:"Bánh kem"},
    {s:"ks-08",n:"Bánh kem sinh nhật – mẫu 8",p:"Liên hệ báo giá",i:"img/ks-08.webp",c:"Bánh kem"},
    {s:"ks-09",n:"Bánh kem sinh nhật – mẫu 9",p:"Liên hệ báo giá",i:"img/ks-09.webp",c:"Bánh kem"},
    {s:"ks-10",n:"Bánh kem sinh nhật – mẫu 10",p:"Liên hệ báo giá",i:"img/ks-10.webp",c:"Bánh kem"},
    {s:"ks-11",n:"Bánh kem sinh nhật – mẫu 11",p:"Liên hệ báo giá",i:"img/ks-11.webp",c:"Bánh kem"},
    {s:"ks-12",n:"Bánh kem sinh nhật – mẫu 12",p:"Liên hệ báo giá",i:"img/ks-12.webp",c:"Bánh kem"},
    {s:"ks-13",n:"Bánh kem sinh nhật – mẫu 13",p:"Liên hệ báo giá",i:"img/ks-13.webp",c:"Bánh kem"},
    {s:"ks-14",n:"Bánh kem sinh nhật – mẫu 14",p:"Liên hệ báo giá",i:"img/ks-14.webp",c:"Bánh kem"},
    {s:"kl-01",n:"Bánh kem lễ hội – mẫu 1",p:"Liên hệ báo giá",i:"img/kl-01.webp",c:"Bánh kem"},
    {s:"kl-02",n:"Bánh kem lễ hội – mẫu 2",p:"Liên hệ báo giá",i:"img/kl-02.webp",c:"Bánh kem"},
    {s:"kl-03",n:"Bánh kem lễ hội – mẫu 3",p:"Liên hệ báo giá",i:"img/kl-03.webp",c:"Bánh kem"},
    {s:"kl-04",n:"Bánh kem lễ hội – mẫu 4",p:"Liên hệ báo giá",i:"img/kl-04.webp",c:"Bánh kem"},
    {s:"kl-05",n:"Bánh kem lễ hội – mẫu 5",p:"Liên hệ báo giá",i:"img/kl-05.webp",c:"Bánh kem"},
    {s:"kl-06",n:"Bánh kem lễ hội – mẫu 6",p:"Liên hệ báo giá",i:"img/kl-06.webp",c:"Bánh kem"},
    {s:"kl-07",n:"Bánh kem lễ hội – mẫu 7",p:"Liên hệ báo giá",i:"img/kl-07.webp",c:"Bánh kem"},
    {s:"kl-08",n:"Bánh kem lễ hội – mẫu 8",p:"Liên hệ báo giá",i:"img/kl-08.webp",c:"Bánh kem"},
    {s:"kl-09",n:"Bánh kem lễ hội – mẫu 9",p:"Liên hệ báo giá",i:"img/kl-09.webp",c:"Bánh kem"},
    {s:"la-tiramisu",n:"Tiramisu",p:"125.000đ",i:"img/la-tiramisu.webp",c:"Bánh lạnh"},
    {s:"la-mix6vi",n:"Bánh mix 6 vị",p:"155.000đ",i:"img/la-mix6vi.webp",c:"Bánh lạnh"},
    {s:"la-suachua-hylap",n:"Sữa chua Hy Lạp",p:"120.000đ / 5 hộp",i:"img/la-suachua-hylap.webp",c:"Bánh lạnh"},
    {s:"la-kemtrung-cacao",n:"Kem trứng cacao",p:"100.000đ",i:"img/la-kemtrung-cacao.webp",c:"Bánh lạnh"},
    {s:"la-kemtrung-duanuong",n:"Kem trứng dừa nướng",p:"100.000đ",i:"img/la-kemtrung-duanuong.webp",c:"Bánh lạnh"},
    {s:"la-cheesecake",n:"Cheesecake",p:"90.000đ",i:"img/la-cheesecake.webp",c:"Bánh lạnh"},
    {s:"la-chuoi-caramel",n:"Chuối caramel",p:"90.000đ",i:"img/la-chuoi-caramel.webp",c:"Bánh lạnh"},
    {s:"la-mousse-vietquat",n:"Mousse việt quất",p:"90.000đ",i:"img/la-mousse-vietquat.webp",c:"Bánh lạnh"},
    {s:"la-mousse-xoai",n:"Mousse xoài phô mai",p:"90.000đ",i:"img/la-mousse-xoai.webp",c:"Bánh lạnh"},
    {s:"ng-macaron",n:"Macaron",p:"80.000đ",i:"img/ng-macaron.webp",c:"Bánh ngọt"},
    {s:"ng-bonglan-kemtuyet",n:"Bông lan kem tuyết",p:"85.000đ",i:"img/ng-bonglan-kemtuyet.webp",c:"Bánh ngọt"},
    {s:"ng-sukem-phomai",n:"Su kem Singapore vị phô mai",p:"100.000đ",i:"img/ng-sukem-phomai.webp",c:"Bánh ngọt"},
    {s:"ng-bonglan-japan",n:"Bông lan Japan cheese",p:"95.000đ",i:"img/ng-bonglan-japan.webp",c:"Bánh ngọt"},
    {s:"mi-trungmuoi",n:"Bánh mì trứng muối",p:"90.000đ",i:"img/mi-trungmuoi.webp",c:"Bánh mì"},
    {s:"mi-hoangkim",n:"Bánh mì hoàng kim",p:"75.000đ",i:"img/mi-hoangkim.webp",c:"Bánh mì"},
    {s:"mi-jambon-ruocga",n:"Bánh mì jambon ruốc gà",p:"75.000đ",i:"img/mi-jambon-ruocga.webp",c:"Bánh mì"},
    {s:"mi-nhodua",n:"Bánh mì nho dừa",p:"75.000đ",i:"img/mi-nhodua.webp",c:"Bánh mì"},
    {s:"mi-botoi",n:"Bánh mì bơ tỏi",p:"75.000đ",i:"img/mi-botoi.webp",c:"Bánh mì"},
    {s:"mi-custard-kem",n:"Bánh mì nhân kem custard vị kem",p:"75.000đ",i:"img/mi-custard-kem.webp",c:"Bánh mì"},
    {s:"mi-custard-choco",n:"Bánh mì nhân kem custard vị choco",p:"75.000đ",i:"img/mi-custard-choco.webp",c:"Bánh mì"}
  ];

  /* ============================================================
     Ô tìm kiếm — gợi ý và tìm các loại bánh
     ============================================================ */
  (function () {
    var nut = $$('.icon-btn[aria-label="Tìm kiếm"]');
    if (!nut.length) return;

    function bo(t) {
      return (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
    }
    BANH.forEach(function (m) { m.k = bo(m.n + ' ' + m.c); });

    var NHOM = [
      { k: 'kem',  t: 'Bánh kem'  }, { k: 'lanh', t: 'Bánh lạnh' },
      { k: 'ngot', t: 'Bánh ngọt' }, { k: 'mi',   t: 'Bánh mì'   }
    ];
    var GOI_Y = ['la-tiramisu', 'ng-macaron', 'la-cheesecake', 'mi-trungmuoi', 'ng-sukem-phomai', 'la-mix6vi'];

    var hop = document.createElement('div');
    hop.className = 'srch';
    hop.hidden = true;
    hop.innerHTML =
      '<div class="srch-sheet" role="dialog" aria-modal="true" aria-label="Tìm bánh">' +
        '<div class="srch-bar">' +
          '<svg class="srch-ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"/></svg>' +
          '<input class="srch-q" type="search" autocomplete="off" placeholder="Tìm bánh: tiramisu, macaron, bánh mì…" aria-label="Tìm bánh">' +
          '<button class="srch-x" type="button" aria-label="Đóng tìm kiếm">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-close"/></svg></button>' +
        '</div>' +
        '<div class="srch-body"><div class="srch-in"></div></div>' +
      '</div>';
    document.body.appendChild(hop);

    var o    = $('.srch-q', hop),
        ruot = $('.srch-in', hop),
        tam  = $('.srch-sheet', hop);

    function the(m) {
      return '<button class="sr" type="button" data-go="' + m.s + '">' +
        '<span class="sr-img"><img src="' + m.i + '" alt="" loading="lazy"></span>' +
        '<span class="sr-txt"><b>' + m.n + '</b><span>' + m.c + '</span></span>' +
        '<span class="sr-gia">' + m.p + '</span></button>';
    }

    function veGoiY() {
      var ds = GOI_Y.map(function (s) {
        return BANH.filter(function (m) { return m.s === s; })[0];
      }).filter(Boolean);
      ruot.innerHTML =
        '<p class="srch-lb">Danh mục</p>' +
        '<div class="srch-cats">' + NHOM.map(function (n) {
          return '<button class="sc" type="button" data-cat="' + n.k + '">' + n.t + '</button>';
        }).join('') + '</div>' +
        '<p class="srch-lb">Gợi ý cho bạn</p>' +
        '<div class="srch-ds">' + ds.map(the).join('') + '</div>';
    }

    function veKetQua(q) {
      var t = bo(q.trim());
      if (!t) { veGoiY(); return; }
      var dau = [], giua = [];
      BANH.forEach(function (m) {
        var i = m.k.indexOf(t);
        if (i === 0) dau.push(m); else if (i > 0) giua.push(m);
      });
      var ds = dau.concat(giua).slice(0, 8);
      if (!ds.length) {
        ruot.innerHTML = '<p class="srch-no">Chưa có bánh nào khớp với “' +
          q.replace(/[<>&]/g, '') + '”.<br>Bạn thử tìm “tiramisu”, “macaron” hay “bánh mì” nhé.</p>' +
          '<div class="srch-cats">' + NHOM.map(function (n) {
            return '<button class="sc" type="button" data-cat="' + n.k + '">' + n.t + '</button>';
          }).join('') + '</div>';
        return;
      }
      ruot.innerHTML = '<p class="srch-lb">' + ds.length + ' kết quả</p>' +
        '<div class="srch-ds">' + ds.map(the).join('') + '</div>';
    }

    function toi(id) {
      var o_ = location.pathname.split('/').pop();
      if (o_ === 'san-pham.html' || o_ === '') {
        if (location.hash === '#' + id) location.hash = '';
        location.hash = '#' + id;
        dong();
      } else {
        location.href = 'san-pham.html#' + id;
      }
    }

    var truoc = null;
    function mo() {
      truoc = document.activeElement;
      hop.hidden = false;
      document.body.classList.add('srch-on');
      o.value = '';
      veGoiY();
      setTimeout(function () { o.focus(); }, 30);
    }
    function dong() {
      hop.hidden = true;
      document.body.classList.remove('srch-on');
      if (truoc && truoc.focus) truoc.focus();
    }

    nut.forEach(function (b) { b.addEventListener('click', mo); });
    $('.srch-x', hop).addEventListener('click', dong);
    hop.addEventListener('click', function (e) { if (e.target === hop) dong(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !hop.hidden) dong();
    });
    o.addEventListener('input', function () { veKetQua(o.value); });
    o.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      var a = $('.sr', ruot);
      if (a) toi(a.dataset.go);
    });
    ruot.addEventListener('click', function (e) {
      var r = e.target.closest('.sr'), c = e.target.closest('.sc');
      if (r) toi(r.dataset.go);
      else if (c) toi(c.dataset.cat);
    });
  })();

  /* ============================================================
     Trang liên hệ — gửi thử
     ============================================================ */
  var form = $('#contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      $('.form-ok', form).classList.add('on');
      form.reset();
    });
  }
})();
