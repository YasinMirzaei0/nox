const $ = id => document.getElementById(id), hero = $('hero'), obj = $('obj'), sheet = $('sheet');
let c = 0, x0 = null;
const pic = (k, pl) => k ? `<img class="${pl ? 'p' : ''}" src="${I[k]}" alt="">` : '<div class="ph">جای عکس</div>';
const bg = [[8, 5, 86, 0], [68, 3, 60, 3], [-4, 30, 66, 1], [78, 27, 92, 0], [4, 54, 54, 2], [70, 56, 70, 1], [30, 1, 40, 4], [86, 66, 48, 3], [20, 66, 36, 4]].map((p, i) => {
    const s = document.createElement('span');
    s.className = 'fl';
    s.style.cssText = `left:${p[0]}%;top:${p[1]}%;width:${p[2]}px;filter:blur(${p[3]}px) drop-shadow(0 12px 10px #0009);animation-delay:-${i * 1.3}s;animation-duration:${7 + i % 4 * 2}s`;
    s.dataset.z = p[2];
    s.innerHTML = '<img alt="">';
    hero.prepend(s);
    return s;
});
hero.addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    bg.forEach(s => s.style.translate = `${x * s.dataset.z * .5}px ${y * s.dataset.z * .5}px`);
});
const dots = M.map((m, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', m[0]);
    b.onclick = () => to(i);
    $('dots').appendChild(b);
    return b;
});
function show() {
    const m = M[c], e = [...m[3]];
    const cof = c === 1 || c === 4;
    obj.innerHTML = pic(cof ? 'iced' : m[4][0][2], m[2]);
    hero.classList.toggle('cof', cof);
    bg.forEach(s => s.style.width = s.dataset.z * (cof ? 1 : .65) + 'px');
    $('t').textContent = m[0];
    $('d').textContent = m[1];
    bg.forEach((s, i) => {
        const g = s.firstChild;
        g.src = F[c][i % F[c].length];
        g.style.animation = 'none';
        g.offsetWidth;
        g.style.animation = '';
    });
    dots.forEach((d, i) => d.setAttribute('aria-current', i === c));
}
function to(i) {
    const d = i > c ? 1 : -1;
    obj.style.opacity = 0;
    obj.style.transform = `translateX(${-d * 100}px)`;
    setTimeout(() => {
        c = (i + M.length) % M.length;
        show();
        obj.style.opacity = 1;
        obj.style.transform = '';
    }, 250);
}
let lastView = null, inCart = false, lastScroll = 0;
function list(title, items) {
    lastView = [title, items];
    inCart = false;
    $('title').textContent = title;
    $('list').innerHTML = items.map(([a, pl]) => `<article class="it"><div class="th">${pic(a[2], pl)}</div><div><h3>${a[0]}</h3><small>${a[1]}</small><small>محتویات: ${a[3].replace('محتویات: ', '')}</small><b class="pr">قیمت: به‌زودی</b>${a[0] === 'آیتم جدید' ? '' : `<button class="add" data-add="${a[0]}"><span>افزودن به سبد</span><i>+</i></button>`}</div></article>`).join('') || '<p>چیزی پیدا نشد.</p>';
    if (!sheet.open)
        sheet.showModal();
}
$('go').onclick = () => list(M[c][0], M[c][4].map(a => [a, M[c][2]]));
function back() {
    if (inCart && lastView) {
        list(...lastView);
        requestAnimationFrame(() => sheet.scrollTop = lastScroll);
    }
    else
        sheet.close();
}
$('close').onclick = back;
sheet.addEventListener('cancel', e => {
    e.preventDefault();
    back();
});
$('q').onchange = e => {
    const v = e.target.value.trim();
    if (v)
        list('نتیجه‌ی جستجو', M.flatMap(m => m[4].map(a => [a, m[2]])).filter(([a]) => a[0] !== 'آیتم جدید' && (a[0] + a[3]).includes(v)));
};
hero.onpointerdown = e => x0 = e.clientX;
hero.onpointerup = e => {
    if (x0 !== null && Math.abs(e.clientX - x0) > 50)
        to(c + (e.clientX < x0 ? 1 : -1));
    x0 = null;
};
hero.ondragstart = e => e.preventDefault();
show();
const side = $('side');
$('burger').onclick = () => side.showModal();
$('x').onclick = () => side.close();
side.onclick = e => {
    if (e.target === side)
        side.close();
};
M.forEach(m => {
    const b = document.createElement('button');
    b.textContent = m[0];
    b.onclick = () => {
        side.close();
        list(m[0], m[4].map(a => [a, m[2]]));
    };
    $('cats').appendChild(b);
});
side.querySelectorAll('[data-go]').forEach(b => b.onclick = () => {
    side.close();
    setTimeout(() => $(b.dataset.go).scrollIntoView(), 50);
});
$('up').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
        e.target.classList.add('on');
        io.unobserve(e.target);
    }
}), { threshold: .15 });
document.querySelectorAll('.rv').forEach(e => io.observe(e));
new MutationObserver(() => $('list').querySelectorAll('.it').forEach((e, i) => e.style.animationDelay = .15 + i * .09 + 's')).observe($('list'), { childList: true });
let cart = {};
try {
    cart = JSON.parse(localStorage.getItem('nox')) || {};
}
catch (e) {
}
const fa = v => v.toLocaleString('fa-IR'), save = () => {
    try {
        localStorage.setItem('nox', JSON.stringify(cart));
    }
    catch (e) {
    }
    const t = Object.values(cart).reduce((a, b) => a + b, 0);
    $('n').textContent = t ? '(' + fa(t) + ')' : '';
    $('cnt').textContent = t ? fa(t) : '';
};
const calm = matchMedia('(prefers-reduced-motion: reduce)');
function burst(target) {
    const box = sheet.getBoundingClientRect(), r = target.getBoundingClientRect();
    for (let i = 0; i < 14; i++) {
        const p = document.createElement('em'), a = i / 14 * Math.PI * 2, d = 28 + i % 3 * 14;
        p.className = 'spark';
        p.style.left = r.left - box.left + r.width / 2 + 'px';
        p.style.top = r.top - box.top + r.height / 2 + sheet.scrollTop + 'px';
        sheet.append(p);
        p.animate([{ transform: 'scale(1)' }, { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) scale(0)` }], { duration: 650, easing: 'cubic-bezier(.1,.8,.3,1)' }).onfinish = () => p.remove();
    }
}
function fly(btn, done) {
    const img = btn.closest('.it').querySelector('.th img');
    if (!img || calm.matches)
        return done();
    const box = sheet.getBoundingClientRect(), a = img.getBoundingClientRect(), t = $('chip').getBoundingClientRect();
    const N = 6, w = a.width / N, h = a.height / N, round = img.classList.contains('p');
    const tx = t.left + t.width / 2, ty = t.top + t.height / 2;
    const shapes = ['polygon(0 0, 100% 0, 0 100%)', 'polygon(100% 0, 100% 100%, 0 100%)'];
    const flights = [];
    for (let row = 0; row < N; row++)
        for (let col = 0; col < N; col++) {
            const cx = col - (N - 1) / 2, cy = row - (N - 1) / 2;
            if (round && Math.hypot(cx, cy) > N / 2)
                continue;
            shapes.forEach((shape, k) => {
                const p = document.createElement('em'), left = a.left + col * w, top = a.top + row * h;
                p.className = 'shard';
                p.style.cssText = `left:${left - box.left}px;top:${top - box.top + sheet.scrollTop}px;width:${w + 1}px;height:${h + 1}px;clip-path:${shape};background-image:url("${img.src}");background-size:${a.width}px ${a.height}px;background-position:${-col * w}px ${-row * h}px`;
                sheet.append(p);
                const ex = cx * 22 + (Math.random() - .5) * 40, ey = cy * 22 + (Math.random() - .5) * 40;
                const x = tx - left - w / 2, y = ty - top - h / 2, spin = (Math.random() - .5) * 540;
                flights.push(p.animate([
                    { transform: 'none', offset: 0 },
                    { transform: `translate(${ex}px, ${ey}px) rotate(${spin / 3}deg) scale(1.1)`, offset: .3 },
                    { transform: `translate(${ex * 1.2}px, ${ey * 1.2 - 8}px) rotate(${spin / 2}deg)`, offset: .42 },
                    { transform: `translate(${x}px, ${y}px) rotate(${spin}deg) scale(.15)`, offset: 1 }
                ], { duration: 1000 + Math.random() * 350, delay: (row + k) * 18, easing: 'cubic-bezier(.45,0,.35,1)', fill: 'both' }).finished.then(() => p.remove()));
            });
        }
    img.animate([{ opacity: 0 }, { opacity: 0, offset: .8 }, { opacity: 1 }], { duration: 1800 });
    Promise.all(flights).then(done);
}
function wire() {
    $('list').querySelectorAll('.add[data-add]:not([data-w])').forEach(btn => {
        btn.dataset.w = 1;
        const label = btn.querySelector('span'), icon = btn.querySelector('i'), text = label.textContent;
        let timer;
        btn.onclick = () => {
            const n = btn.dataset.add;
            cart[n] = (cart[n] || 0) + 1;
            clearTimeout(timer);
            btn.classList.remove('ok');
            btn.offsetWidth;
            btn.classList.add('ok');
            label.textContent = 'به سبد اضافه شد';
            icon.textContent = '✓';
            fly(btn, () => {
                save();
                const chip = $('chip');
                chip.classList.remove('bump');
                chip.offsetWidth;
                chip.classList.add('bump');
                if (!calm.matches)
                    burst(chip);
            });
            timer = setTimeout(() => {
                btn.classList.remove('ok');
                label.textContent = text;
                icon.textContent = '+';
            }, 1600);
        };
    });
}
new MutationObserver(wire).observe($('list'), { childList: true });
function showCart() {
    if (sheet.open && !inCart)
        lastScroll = sheet.scrollTop;
    else if (!sheet.open)
        lastScroll = 0;
    inCart = true;
    $('title').textContent = 'سبد خرید';
    const k = Object.keys(cart);
    $('list').innerHTML = k.length ? k.map(n => `<article class="it row"><b>${n} × ${fa(cart[n])}</b><button data-rm="${n}">حذف</button></article>`).join('') + '<button class="add" id="order">ثبت سفارش</button>' : '<p>سبد خرید خالی است. از منو یک آیتم اضافه کنید.</p>';
    $('list').querySelectorAll('[data-rm]').forEach(b => b.onclick = () => {
        delete cart[b.dataset.rm];
        save();
        showCart();
    });
    if (k.length)
        $('order').onclick = () => {
            const t = k.map(n => `${n} × ${fa(cart[n])}`).join('<br>');
            cart = {};
            save();
            $('list').innerHTML = `<div class="done"><h2>✓ سفارش تأیید شد</h2><p>${t}</p><p>این صفحه را به صندوق نشان دهید.</p></div>`;
        };
    if (!sheet.open)
        sheet.showModal();
}
$('chip').onclick = showCart;
$('cartbtn').onclick = () => {
    side.close();
    showCart();
};
save();
addEventListener('keydown', e => {
    if (sheet.open || side.open || e.target.tagName === 'INPUT')
        return;
    if (e.key === 'ArrowLeft')
        to(c + 1);
    if (e.key === 'ArrowRight')
        to(c - 1);
});
