window.__startMenu = function () {
  var qty = {}, mode = 'delivery';
  var $ = function (id) { return document.getElementById(id); };
  var ar = function (n) { return n.toLocaleString('ar-EG'); };
  var all = []; cats.forEach(function (c) { c.items.forEach(function (i) { all.push(i); }); });
  $('logoimg').src = IMG.logo;
  var fav = document.createElement('link'); fav.rel = 'icon'; fav.href = IMG.logo; document.head.appendChild(fav);
  $('callbtn').href = 'tel:+' + PHONE; $('callbtn').innerHTML = 'اتصل <bdi dir="ltr">' + PHONE_LOCAL + '</bdi>';
  $('chips').innerHTML = cats.map(function (c) { return '<button type="button" data-c="' + c.id + '">' + c.title + '</button>'; }).join('');
  $('menu').innerHTML = cats.map(function (c) {
    return '<section class="cat" id="cat-' + c.id + '"><div class="cathead"><span class="orn"></span><h2>' + c.title + '</h2><span class="orn"></span></div><ul class="grid">' +
      c.items.map(function (i) {
        return '<li id="it-' + i.id + '">' + (i.photoUrl ? '<img class="ph" src="' + i.photoUrl + '" alt="' + i.name + '" loading="lazy" width="170" height="170">' : i.photo ? '<img class="ph" src="' + IMG[i.photo] + '" alt="' + i.name + '" loading="lazy" width="170" height="170">' : '<div class="ph ico" aria-hidden="true">🍽</div>') +
          '<div class="nm">' + i.name + '</div>' + (i.note ? '<div class="nt">' + i.note + '</div>' : '') + '<div class="row"><span class="pr">' + ar(i.price) + ' جنيه</span><span class="ctl"></span></div></li>';
      }).join('') + '</ul></section>';
  }).join('');
  $('foot').innerHTML = '<b>' + NAME + ' · R.M</b><p>العاشر من رمضان · داخل السوق الحضاري الجديد بجوار الموقف</p><p>للطلب والتوصيل: <bdi dir="ltr">' + PHONE_LOCAL + '</bdi></p>' + '<p class="alink"><a href="admin.html">إدارة</a></p>';
  function ctl(i) {
    var q = qty[i.id] || 0;
    return q > 0 ? '<span class="step"><button type="button" data-d="1" data-id="' + i.id + '" aria-label="زوّد">+</button><em>' + ar(q) + '</em><button type="button" data-d="-1" data-id="' + i.id + '" aria-label="قلّل">−</button></span>'
      : '<button type="button" class="add" data-d="1" data-id="' + i.id + '">أضف</button>';
  }
  function render() {
    var count = 0, total = 0, lines = [];
    all.forEach(function (i) { var q = qty[i.id] || 0, li = $('it-' + i.id); li.querySelector('.ctl').innerHTML = ctl(i); li.classList.toggle('on', q > 0); if (q > 0) { count += q; total += i.price * q; lines.push([i, q]); } });
    $('heroCount').textContent = ar(count);
    $('lines').innerHTML = lines.length ? lines.map(function (l) { return '<div class="line"><span>' + l[0].name + ' × ' + ar(l[1]) + '</span><span>' + ar(l[0].price * l[1]) + ' جنيه</span></div>'; }).join('') +
      '<div class="total"><span>الإجمالي</span><span>' + ar(total) + ' جنيه</span></div><p class="hint">سعر التوصيل يتحدد من المطعم.</p>' : '<p class="hint">لسه مفيش أصناف. اختار من المنيو.</p>';
    $('bar').hidden = count === 0; $('barCount').textContent = ar(count) + ' صنف'; $('barTotal').textContent = ar(total) + ' جنيه';
    return { count: count, total: total, lines: lines };
  }
  function problem(s) {
    var ph = $('phone').value.replace(/[\s-]/g, '');
    if (!s.count) return 'ضيف أصناف للطلب الأول';
    if (!$('name').value.trim()) return 'اكتب اسمك';
    if (!/^(\+?20|0)?1[0-9]{9}$/.test(ph)) return 'اكتب رقم موبايل صحيح';
    if (mode === 'delivery' && !$('address').value.trim()) return 'اكتب عنوان التوصيل';
    return '';
  }
  function message(s) {
    var o = ['*طلب جديد - ' + NAME + '*', ''];
    s.lines.forEach(function (l) { o.push('• ' + l[0].name + ' × ' + l[1] + ' = ' + l[0].price * l[1] + ' جنيه'); });
    o.push('', '*الإجمالي: ' + s.total + ' جنيه*', '', 'الاسم: ' + $('name').value.trim(), 'الموبايل: ' + $('phone').value.trim());
    if (mode === 'delivery') o.push('النوع: توصيل', 'العنوان: ' + $('address').value.trim(), '(سعر التوصيل يتحدد من المطعم)'); else o.push('النوع: استلام من المطعم');
    if ($('notes').value.trim()) o.push('ملاحظات: ' + $('notes').value.trim());
    return o.join('\n');
  }
  function refresh() { document.querySelectorAll('.seg button').forEach(function (e) { e.classList.toggle('on', e.dataset.mode === mode); }); $('addrWrap').hidden = mode !== 'delivery'; }
  var go = function (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  document.addEventListener('click', function (e) {
    var t = e.target.closest('button, a'); if (!t) return;
    if (t.dataset.d) { qty[t.dataset.id] = Math.max(0, (qty[t.dataset.id] || 0) + Number(t.dataset.d)); $('err').hidden = true; render(); }
    else if (t.dataset.c) go($('cat-' + t.dataset.c));
    else if (t.dataset.mode) { mode = t.dataset.mode; refresh(); }
    else if (t.id === 'goCart' || t.id === 'barBtn') go($('cart'));
    else if (t.id === 'send') { var s = render(), p = problem(s); if (p) { e.preventDefault(); $('err').textContent = p; $('err').hidden = false; return; } t.href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message(s)); }
  });
  refresh(); render();
};
