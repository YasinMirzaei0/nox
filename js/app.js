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
    bg.forEach(s => s.style.width = s.dataset.z * (cof ? 1.55 : 1) + 'px');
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
function list(title, items) {
    $('title').textContent = title;
    $('list').innerHTML = items.map(([a, pl]) => `<article class="it"><div class="th">${pic(a[2], pl)}</div><div><h3>${a[0]}</h3><small>${a[1]}</small><small>محتویات: ${a[3].replace('محتویات: ', '')}</small><b class="pr">قیمت: به‌زودی</b>${a[0] === 'آیتم جدید' ? '' : `<div class="sl" data-add="${a[0]}"></div>`}</div></article>`).join('') || '<p>چیزی پیدا نشد.</p>';
    if (!sheet.open)
        sheet.showModal();
}
$('go').onclick = () => list(M[c][0], M[c][4].map(a => [a, M[c][2]]));
$('close').onclick = () => sheet.close();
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
};
function slider(el, label, done) {
    el.innerHTML = `<span>${label}</span><button aria-label="${label}">→</button>`;
    const k = el.querySelector('button');
    let s = null, d = 0;
    const max = () => el.clientWidth - 48, fin = () => {
        if (el.classList.contains('ok'))
            return;
        el.classList.add('ok');
        done(el);
    };
    k.onpointerdown = e => {
        s = e.clientX;
        d = 0;
        k.setPointerCapture(e.pointerId);
        k.style.transition = 'none';
    };
    k.onpointermove = e => {
        if (s === null)
            return;
        d = Math.max(0, Math.min(max(), e.clientX - s));
        k.style.transform = `translateX(${d}px)`;
    };
    k.onpointerup = () => {
        if (s === null)
            return;
        s = null;
        k.style.transition = '';
        if (d > max() * .92)
            fin();
        else
            k.style.transform = '';
    };
    k.onpointercancel = () => {
        s = null;
        k.style.transform = '';
    };
    k.onclick = e => {
        if (e.detail === 0)
            fin();
    };
}
function wire() {
    $('list').querySelectorAll('[data-add]:not([data-w])').forEach(el => {
        el.dataset.w = 1;
        const n = el.dataset.add, add = () => slider(el, 'برای افزودن به سبد بکشید', () => {
            cart[n] = (cart[n] || 0) + 1;
            save();
            el.querySelector('span').textContent = '✓ به سبد اضافه شد';
            setTimeout(() => {
                el.classList.remove('ok');
                add();
            }, 1600);
        });
        add();
    });
}
new MutationObserver(wire).observe($('list'), { childList: true });
function showCart() {
    $('title').textContent = 'سبد خرید';
    const k = Object.keys(cart);
    $('list').innerHTML = k.length ? k.map(n => `<article class="it row"><b>${n} × ${fa(cart[n])}</b><button data-rm="${n}">حذف</button></article>`).join('') + '<div class="sl" id="order"></div>' : '<p>سبد خرید خالی است. از منو یک آیتم اضافه کنید.</p>';
    $('list').querySelectorAll('[data-rm]').forEach(b => b.onclick = () => {
        delete cart[b.dataset.rm];
        save();
        showCart();
    });
    if (k.length)
        slider($('order'), 'برای ثبت سفارش بکشید', () => {
            const t = k.map(n => `${n} × ${fa(cart[n])}`).join('<br>');
            cart = {};
            save();
            $('list').innerHTML = `<div class="done"><h2>✓ سفارش تأیید شد</h2><p>${t}</p><p>این صفحه را به صندوق نشان دهید.</p></div>`;
        });
    if (!sheet.open)
        sheet.showModal();
}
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
