// Scroll reveal via IntersectionObserver (GPU-safe transform + opacity)
const revealNodes = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.01, rootMargin: '0px 0px -20px 0px' }
  );
  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add('is-visible'));
}

// Clipboard copy + feedback
const toast = document.getElementById('toast');
let toastTimer = null;

function showToast(text) {
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add('is-shown');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 1800);
}

async function copyCommand(text, triggerEl) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }

  showToast(`已复制：${text}`);
  const label = triggerEl.querySelector('.btn-label, .chip-state');
  if (label) {
    const prev = label.textContent;
    label.textContent = '已复制';
    setTimeout(() => {
      label.textContent = prev;
    }, 1500);
  }
}

document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', () => copyCommand(btn.dataset.copy, btn));
});

// TypeBack interactive demo
(() => {
  const indicator = document.getElementById('tb-indicator');
  const glyph = document.getElementById('tb-glyph');
  const arcProgress = document.getElementById('tb-arc-progress');
  const statusMain = document.getElementById('tb-status-main');
  const statusSub = document.getElementById('tb-status-sub');
  const toggleBtn = document.getElementById('tb-toggle-btn');
  const shortcutBtn = document.getElementById('tb-shortcut-btn');
  const ripple1 = document.getElementById('tb-ripple-1');
  const ripple2 = document.getElementById('tb-ripple-2');
  if (!indicator || !glyph || !arcProgress) return;

  const CIRCUMFERENCE = 2 * Math.PI * 19;
  let isChinese = false;
  let countdown = 60;
  let timer = null;

  function triggerRipples() {
    [ripple1, ripple2].forEach((r, idx) => {
      if (!r) return;
      r.classList.remove('animate');
      void r.offsetWidth;
      setTimeout(() => r.classList.add('animate'), idx * 140);
    });
  }

  function render() {
    indicator.classList.toggle('is-cn', isChinese);
    glyph.textContent = isChinese ? 'CN' : 'EN';
    const ratio = isChinese ? countdown / 60 : 1;
    arcProgress.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - ratio));

    if (isChinese) {
      statusMain.textContent = `当前输入源：中文（CN）· 倒计时 ${countdown}s`;
      statusSub.textContent = '停止输入后开始倒计时；归零时将自动切回英文（再次点击或按 ⌃Space 立即切回）。';
    } else {
      statusMain.textContent = '当前输入源：英文（EN）';
      statusSub.textContent = '切到中文输入法后，停止打字 2 秒进入倒计时；归零自动切回英文，或随时按 ⌃Space 立即切回。';
    }
  }

  function setMode(cn, flash = false) {
    clearInterval(timer);
    if (isChinese !== cn) {
      triggerRipples();
    }
    isChinese = cn;
    countdown = 60;
    if (flash) {
      indicator.classList.add('is-flashing');
      setTimeout(() => indicator.classList.remove('is-flashing'), 260);
    }
    render();
    if (isChinese) {
      timer = setInterval(() => {
        countdown -= 1;
        if (countdown <= 0) {
          setMode(false, true);
          return;
        }
        render();
      }, 250); // accelerated preview tick
    }
  }

  indicator.addEventListener('click', () => setMode(!isChinese));
  indicator.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setMode(!isChinese);
    }
  });
  toggleBtn?.addEventListener('click', () => setMode(!isChinese));
  shortcutBtn?.addEventListener('click', () => setMode(false, true));
  render();
})();

// ontop interactive demo
(() => {
  const pinnedWin = document.getElementById('ot-pinned-win');
  const pinBtn = document.getElementById('ot-pin-btn');
  const badge = document.getElementById('ot-badge');
  if (!pinnedWin || !pinBtn || !badge) return;

  let pinned = true;
  let passthrough = false;

  function update() {
    pinnedWin.classList.toggle('is-unpinned', !pinned);
    pinnedWin.classList.toggle('is-passthrough', pinned && passthrough);
    if (!pinned) {
      badge.textContent = 'UNPINNED · 已退出';
      pinBtn.textContent = '运行 ontop';
    } else if (passthrough) {
      badge.textContent = 'PASS-THROUGH · 真窗激活';
      pinBtn.textContent = '运行 ontop off';
    } else {
      badge.textContent = 'MIRROR · 置顶中';
      pinBtn.textContent = '运行 ontop off';
    }
  }

  pinBtn.addEventListener('click', () => {
    pinned = !pinned;
    passthrough = false;
    update();
  });

  pinnedWin.addEventListener('click', () => {
    if (!pinned) return;
    passthrough = !passthrough;
    update();
  });

  pinnedWin.addEventListener('mouseleave', () => {
    if (pinned && passthrough) {
      passthrough = false;
      update();
    }
  });

  update();
})();

// Wordroot interactive demo
(() => {
  const SAMPLES = {
    predict: {
      word: 'predict',
      syllables: 'pre / dict',
      ipa: '/prɪˈdɪkt/',
      tags: ['口语', 'CET-4', 'TOEFL', 'GRE'],
      def: 'v. 预言，预测，预告',
      roots: [
        ['pre-', '在…之前（before）'],
        ['dict', '说，言（to say, speak）']
      ]
    },
    spectacle: {
      word: 'spectacle',
      syllables: 'spec / ta / cle',
      ipa: '/ˈspɛktəkəl/',
      tags: ['CET-6', 'IELTS', 'GRE'],
      def: 'n. 奇观，壮观场面；[pl.] 眼镜',
      roots: [
        ['spect', '看，注视（to look, see）'],
        ['-acle', '名词后缀，表示物或场所']
      ]
    },
    first: {
      word: 'first',
      syllables: 'fir / st',
      ipa: '/fɜrst/',
      tags: ['口语', 'CET-4', '考研'],
      def: 'num. 第一；adv. 首先，最初',
      roots: [
        ['fore / fer-', '在最前面（foremost, front）']
      ]
    }
  };

  const wordEl = document.getElementById('wr-word');
  const sylEl = document.getElementById('wr-syllables');
  const tagsEl = document.getElementById('wr-tags');
  const defEl = document.getElementById('wr-def');
  const rootsEl = document.getElementById('wr-roots');
  const buttons = document.querySelectorAll('[data-word]');
  if (!wordEl || !sylEl || !tagsEl || !defEl || !rootsEl) return;

  function renderWord(key) {
    const item = SAMPLES[key];
    if (!item) return;

    buttons.forEach((b) => b.classList.toggle('is-active', b.dataset.word === key));
    wordEl.textContent = item.word;
    sylEl.innerHTML = `<span>${item.syllables}</span><span class="wr-sep">·</span><span class="wr-ipa">${item.ipa}</span>`;
    tagsEl.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join('');
    defEl.textContent = item.def;
    rootsEl.innerHTML = item.roots
      .map(([root, gloss]) => `<div class="wr-root-pill"><strong>${root}</strong>${gloss}</div>`)
      .join('');
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => renderWord(btn.dataset.word));
  });
})();
