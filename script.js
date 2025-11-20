function nextPage(n) {
    // navigate to page n and run small reset logic for interactive pages
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    const target = document.getElementById("page" + n);
    if (!target) return;
    target.classList.add("active");

    // if we enter page2, reset bear/blow state
    if (n === 2) {
        const bear = document.getElementById('bearImg');
        const btn = document.getElementById('blowBtn');
        const status = document.getElementById('blowStatus');
        if (bear) bear.src = '/img/micheal1-removebg-preview.png';
        if (btn) { btn.textContent = 'เป่าเค้กเนยย 🎂'; btn.onclick = blowCake; btn.disabled = false; }
        if (status) status.textContent = '';
    }

    // if we enter page4 (card), make sure card closed and greeting reset
    if (n === 4) {
        const card = document.getElementById('wishCard');
        if (card) card.classList.remove('open');
        // ensure card size matches the content of the back face so opening doesn't change size
        syncCardSize();
        const cardNext = document.getElementById('cardNext');
        if (cardNext) cardNext.style.display = 'inline-block';
    }
}

// เปิดการ์ด
const card = document.getElementById("wishCard");
if (card) {
    card.addEventListener("click", () => {
        const isOpen = card.classList.toggle('open');
        card.setAttribute('aria-pressed', isOpen ? 'true' : 'false');
        // no staggered reveal — greeting lines are visible immediately, and card size is fixed
    });
}

// blow out the candle on the bear image
function blowCake() {
    const bear = document.getElementById('bearImg');
    const btn = document.getElementById('blowBtn');
    const status = document.getElementById('blowStatus');
    if (!bear || !btn) return;

    // if already blown, go to next page
    if (btn.dataset.blowed === 'true') {
        nextPage(4);
        return;
    }

    // swap to unlit image
    bear.src = '/img/micheal2-removebg-preview.png';
    // visual feedback
    if (status) status.textContent = 'เทียนดับแล้ว!';
    btn.textContent = 'ต่อไป ➜';
    btn.dataset.blowed = 'true';
    // change button to navigate to card
    btn.onclick = () => nextPage(4);
}

// set the card element height to the maximum of front/back content heights
function syncCardSize() {
    const card = document.getElementById('wishCard');
    if (!card) return;
    const front = card.querySelector('.front');
    const back = card.querySelector('.back');
    // force measurement by removing inline height
    card.style.height = 'auto';
    const frontH = front ? front.scrollHeight : 0;
    const backH = back ? back.scrollHeight : 0;
    const maxH = Math.max(frontH, backH);
    if (maxH > 0) {
        card.style.height = maxH + 'px';
    }
}

// recompute on resize while on card page
window.addEventListener('resize', () => {
    const page4 = document.getElementById('page4');
    if (page4 && page4.classList.contains('active')) syncCardSize();
});
