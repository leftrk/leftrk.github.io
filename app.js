const I18N = {
  zh: {
    docTitle: 'leftrk — macOS 工具集',
    'hero.title': '极简 macOS 工具。',
    'hero.subtitle': '三款原生应用，统一通过 Homebrew 分发。',
    'hero.desc': 'TypeBack、ontop 与 Wordroot —— 经 Apple 签名公证，没有常驻更新后台，一条命令完成安装与升级。',
    'hero.copyTap': '复制源命令',
    'cards.typeback': '输入法指示环与自动回切英文',
    'cards.ontop': '把任意窗口固定在最上层',
    'cards.wordroot': '离线英汉词典与词根词源分析',
    'common.copyInstall': '复制安装命令',
    'common.downloadDmg': '下载 DMG',
    'common.downloadZip': '下载 ZIP',
    'common.viewGithub': '在 GitHub 查看源码',
    'common.featuresTitle': '核心特性',
    'common.copyShort': '复制',
    'common.copiedShort': '已复制',
    'common.toastCopied': '已复制：',
    'tb.meta': 'v3.0.0 · macOS 14+ · Apple Silicon',
    'tb.subtitle': '切回英文，不用再多想一次。',
    'tb.desc': '桌面浮动光晕圆环实时显示中英文输入状态；中文停顿超时后自动回切英文，也可按快捷键一键切回。',
    'tb.stageLabel': '点击圆环或按钮体验状态切换',
    'tb.btnToggle': '切换状态',
    'tb.btnShortcut': '模拟 ⌃Space',
    'tb.stageCaption': '由系统输入源通知实时驱动，取消后台定时轮询，切应用与唤醒自动同步。',
    'tb.privacyTitle': '隐私与权限',
    'tb.privacyBody': '「辅助功能」权限仅用于监听快捷键与输入空闲计时。<br>不记录按键内容，不联网，全部源码公开可查。',
    'tb.f1Title': '浮动状态指示环',
    'tb.f1Body': '黑白反色圆环搭配光晕与水波动画，全屏应用激活时自动退让不打扰。',
    'tb.f2Title': '事件通知驱动',
    'tb.f2Body': '毫秒级响应系统输入源切换，无后台轮询唤醒；外部切回英文时同步取消残留倒计时。',
    'tb.f3Title': '候选框感知与快捷键',
    'tb.f3Body': '输入法候选框可见时自动暂停计时；支持自定义快捷键一键回英文与 Caps Lock 防误触。',
    'tb.statusEnMain': '当前输入源：英文',
    'tb.statusEnSub': '切到中文后，停止打字 2 秒进入倒计时；归零自动切回英文，或按 ⌃Space 立即切回。',
    'tb.statusCnMain': (s) => `当前输入源：中文 · 倒计时 ${s} 秒`,
    'tb.statusCnSub': '停止输入后开始倒计时，归零时将自动切回英文。',
    'ot.meta': 'v1.0.0 · macOS 15+ · Apple Silicon',
    'ot.subtitle': '把任意窗口的画面固定在最上层。',
    'ot.desc': '通过系统录屏接口在原位镜像目标窗口，无需关闭 SIP，不改动其他应用，也没有常驻后台服务。',
    'ot.stageLabel': '点击右侧置顶窗体验「点一下透传 · 移开复原」',
    'ot.editorTitle': 'ontop.swift — 编辑器',
    'ot.docHeader': '参考窗口',
    'ot.docBody': '点击镜像会隐身并激活真窗口；鼠标移开后自动盖回最上层。',
    'ot.stageCaption': '配合 Raycast 或 Alfred 绑定一行 ontop 脚本命令，按一下置顶，再按一下取消退出。',
    'ot.privacyTitle': '权限与架构',
    'ot.privacyBody': '仅需「屏幕录制」一项权限，用于原位镜像你选中的窗口。<br>单文件约 450 行 Swift 源码，零后台常驻，取消置顶即退出进程。',
    'ot.moreLink': '原理说明页 ↗',
    'ot.f1Title': '三条极简命令',
    'ot.f1Body': 'ontop 切换最前窗口置顶，ontop mouse 置顶鼠标指向窗口，ontop off 取消置顶。',
    'ot.f2Title': '点击透传操作',
    'ot.f2Body': '点击悬浮镜像会暂时隐身并切到真实窗口操作，鼠标离开后自动恢复置顶。',
    'ot.f3Title': '按需运行，用完即退',
    'ot.f3Body': '没有菜单栏图标与常驻进程，目标窗口关闭或取消置顶时立即释放退出。',
    'ot.badgePinned': '置顶中',
    'ot.badgePassthrough': '透传真窗',
    'ot.badgeUnpinned': '已退出',
    'ot.btnPin': '运行 ontop',
    'ot.btnUnpin': '运行 ontop off',
    'wr.meta': 'v17.0 · macOS 13+ · Apple Silicon',
    'wr.subtitle': '离线英汉词典，从词根看透单词。',
    'wr.desc': '内置 167,194 词条、6,964 词根与 158,162 条词根关联，全本地检索与音节切分，完全离线使用。',
    'wr.stageLabel': '词条结构示意 · 切换查看音节与词根',
    'wr.stageCaption': '通过 Homebrew 安装时自动移除隔离属性，安装完成后可直接打开。',
    'wr.privacyTitle': '完全离线与隐私',
    'wr.privacyBody': '词库内置于本地安装包，不发起任何网络请求，不含分析或追踪组件。<br>词典数据仅供个人学习与教育用途。',
    'wr.releasesBtn': '发布页与说明',
    'wr.supportBtn': '支持',
    'wr.privacyBtn': '隐私政策',
    'wr.f1Title': '词根词源网络',
    'wr.f1Body': '从前缀、词根到后缀拆解构词逻辑，将同源词汇串联记忆。',
    'wr.f2Title': '音节切分与美式音标',
    'wr.f2Body': '按辅元音节对照拼写与 KK 音标（如 fir / st · fɜr / st），配合系统本地语音朗读。',
    'wr.f3Title': '词表筛选与连续刷词',
    'wr.f3Body': '支持口语高频、四六级、考研、托福、雅思、GRE 多选组合过滤，详情页上下滑动刷词。',
    'hb.title': '统一由 Homebrew 分发与更新。',
    'hb.sub': '三款软件均经 Apple 签名公证，仅提供 Apple Silicon（arm64）原生版本，不内置后台更新服务。',
    'hb.step1': '1. 添加源',
    'hb.step2': '2. 安装全部或单个应用',
    'hb.step3': '3. 升级到最新版本',
    'footer.tagline': '原生 macOS 工具集 · Apple Silicon',
    'footer.apps': '软件',
    'footer.links': '链接',
    'footer.copy': '© 2026 leftrk. 通过 Homebrew Cask 分发。'
  },
  en: {
    docTitle: 'leftrk — macOS Utilities',
    'hero.title': 'Minimal macOS utilities.',
    'hero.subtitle': 'Three native apps, distributed via Homebrew.',
    'hero.desc': 'TypeBack, ontop, and Wordroot — signed, notarized, and maintained cleanly through one Homebrew tap.',
    'hero.copyTap': 'Copy tap command',
    'cards.typeback': 'Input source indicator & auto-switch to English',
    'cards.ontop': 'Keep any window always on top',
    'cards.wordroot': 'Offline dictionary with root & etyma analysis',
    'common.copyInstall': 'Copy brew command',
    'common.downloadDmg': 'Download DMG',
    'common.downloadZip': 'Download ZIP',
    'common.viewGithub': 'View on GitHub',
    'common.featuresTitle': 'Features',
    'common.copyShort': 'Copy',
    'common.copiedShort': 'Copied',
    'common.toastCopied': 'Copied: ',
    'tb.meta': 'v3.0.0 · macOS 14+ · Apple Silicon',
    'tb.subtitle': 'Switch back to English without thinking twice.',
    'tb.desc': 'A floating indicator ring shows your active input source and automatically switches back to English after a pause, or instantly via shortcut.',
    'tb.stageLabel': 'Click the ring or controls to preview state transitions',
    'tb.btnToggle': 'Toggle state',
    'tb.btnShortcut': 'Simulate ⌃Space',
    'tb.stageCaption': 'Driven by system input-source notifications with zero background polling, synced across app switches and wake.',
    'tb.privacyTitle': 'Privacy',
    'tb.privacyBody': 'Accessibility permission is used solely for shortcut detection and idle timing.<br>No keystrokes are logged, no network requests are made, and the source is open.',
    'tb.f1Title': 'Floating Status Ring',
    'tb.f1Body': 'High-contrast indicator with ambient glow and ripple feedback, stepping aside automatically in full-screen spaces.',
    'tb.f2Title': 'Notification-Driven Sync',
    'tb.f2Body': 'Reacts within milliseconds to system input-source changes and cancels pending timers when you switch back manually.',
    'tb.f3Title': 'Candidate Box Aware',
    'tb.f3Body': 'Pauses countdown while an IME candidate window is open; includes custom shortcut recording and optional Caps Lock guard.',
    'tb.statusEnMain': 'Active input: English',
    'tb.statusEnSub': 'Switch to Chinese to start the idle timer, or press ⌃Space anytime to return to English.',
    'tb.statusCnMain': (s) => `Active input: Chinese · ${s}s`,
    'tb.statusCnSub': 'Counting down after typing pauses; switches back to English at zero.',
    'ot.meta': 'v1.0.0 · macOS 15+ · Apple Silicon',
    'ot.subtitle': 'Keep any window always on top.',
    'ot.desc': 'Mirrors your chosen window in place using ScreenCaptureKit without disabling SIP, modifying other apps, or running a daemon.',
    'ot.stageLabel': 'Click the pinned window to preview click-through and auto-restore',
    'ot.editorTitle': 'ontop.swift — Editor',
    'ot.docHeader': 'Reference Window',
    'ot.docBody': 'Click the overlay to reveal and interact with the real window; move away to re-pin.',
    'ot.stageCaption': 'Bind a one-line ontop script in Raycast or Alfred to toggle pinning on the frontmost window.',
    'ot.privacyTitle': 'Privacy & Architecture',
    'ot.privacyBody': 'Requires only Screen Recording permission to mirror the window you select.<br>Single ~450-line Swift file, zero background daemon — unpinning exits cleanly.',
    'ot.moreLink': 'How it works ↗',
    'ot.f1Title': 'Three Focused Commands',
    'ot.f1Body': 'Run ontop for the frontmost window, ontop mouse for the window under the cursor, or ontop off to unpin.',
    'ot.f2Title': 'Click-Through Passthrough',
    'ot.f2Body': 'Clicking the mirrored overlay hides it and activates the underlying window, then restores it when the pointer leaves.',
    'ot.f3Title': 'No Background Footprint',
    'ot.f3Body': 'No menu bar icon and no persistent agent; the process terminates as soon as you unpin or close the target window.',
    'ot.badgePinned': 'Pinned',
    'ot.badgePassthrough': 'Passthrough',
    'ot.badgeUnpinned': 'Exited',
    'ot.btnPin': 'Run ontop',
    'ot.btnUnpin': 'Run ontop off',
    'wr.meta': 'v17.0 · macOS 13+ · Apple Silicon',
    'wr.subtitle': 'Offline dictionary built around roots and etyma.',
    'wr.desc': 'Native SwiftUI lookup with 167,194 entries, 6,964 roots, and 158,162 word-root links bundled completely offline.',
    'wr.stageLabel': 'Sample entry · switch words to inspect syllables and roots',
    'wr.stageCaption': 'Homebrew automatically clears quarantine attributes after installation.',
    'wr.privacyTitle': 'Offline & Private',
    'wr.privacyBody': 'All dictionary data is bundled locally with zero network requests, analytics, or tracking.<br>Provided strictly for personal study and educational use.',
    'wr.releasesBtn': 'Releases & Info',
    'wr.supportBtn': 'Support',
    'wr.privacyBtn': 'Privacy Policy',
    'wr.f1Title': 'Root & Etyma Graph',
    'wr.f1Body': 'Break words into prefixes, roots, and suffixes to connect and retain related vocabulary.',
    'wr.f2Title': 'Syllables & KK Phonetics',
    'wr.f2Body': 'Aligned spelling and IPA syllable splits (e.g. fir / st · fɜr / st) with local speech synthesis.',
    'wr.f3Title': 'Exam Filters & Review Flow',
    'wr.f3Body': 'Combine spoken-frequency, CET-4/6, TOEFL, IELTS, and GRE filters, and swipe continuously through details.',
    'hb.title': 'Distributed via Homebrew.',
    'hb.sub': 'All three apps are signed, Apple-notarized, and built natively for Apple Silicon (arm64).',
    'hb.step1': '1. Add the tap',
    'hb.step2': '2. Install one or all apps',
    'hb.step3': '3. Upgrade anytime',
    'footer.tagline': 'Native macOS utilities · Apple Silicon',
    'footer.apps': 'Apps',
    'footer.links': 'Links',
    'footer.copy': '© 2026 leftrk. Distributed via Homebrew Cask.'
  }
};

const WORD_SAMPLES = {
  predict: {
    word: 'predict',
    syllables: 'pre / dict',
    ipa: '/prɪˈdɪkt/',
    tags: { zh: ['口语', 'CET-4', 'TOEFL', 'GRE'], en: ['Spoken', 'CET-4', 'TOEFL', 'GRE'] },
    def: { zh: 'v. 预言，预测，预告', en: 'v. to foretell, forecast, or declare in advance' },
    roots: {
      zh: [
        ['pre-', '在…之前（before）'],
        ['dict', '说，言（to say, speak）']
      ],
      en: [
        ['pre-', 'before'],
        ['dict', 'to say, speak']
      ]
    }
  },
  spectacle: {
    word: 'spectacle',
    syllables: 'spec / ta / cle',
    ipa: '/ˈspɛktəkəl/',
    tags: { zh: ['CET-6', 'IELTS', 'GRE'], en: ['CET-6', 'IELTS', 'GRE'] },
    def: { zh: 'n. 奇观，壮观场面；[pl.] 眼镜', en: 'n. a visually striking display; [pl.] eyeglasses' },
    roots: {
      zh: [
        ['spect', '看，注视（to look, see）'],
        ['-acle', '名词后缀，表示物或场所']
      ],
      en: [
        ['spect', 'to look, see'],
        ['-acle', 'noun suffix (instrument or place)']
      ]
    }
  },
  first: {
    word: 'first',
    syllables: 'fir / st',
    ipa: '/fɜrst/',
    tags: { zh: ['口语', 'CET-4', '考研'], en: ['Spoken', 'CET-4', 'Grad'] },
    def: { zh: 'num. 第一；adv. 首先，最初', en: 'num. earliest in time or order; adv. before all others' },
    roots: {
      zh: [['fore / fer-', '在最前面（foremost, front）']],
      en: [['fore / fer-', 'foremost, front']]
    }
  }
};

const params = new URLSearchParams(window.location.search);
const initialLang = params.get('lang') === 'en' || localStorage.getItem('leftrk_lang') === 'en' ? 'en' : 'zh';
let currentLang = initialLang;

// Scroll reveal via IntersectionObserver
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

// Toast & Clipboard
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

  const dict = I18N[currentLang];
  showToast(`${dict['common.toastCopied']}${text}`);
  const label = triggerEl.querySelector('.btn-label');
  if (label) {
    const key = label.dataset.i18n;
    label.textContent = dict['common.copiedShort'];
    setTimeout(() => {
      label.textContent = dict[key] || dict['common.copyShort'];
    }, 1500);
  }
}

document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', () => copyCommand(btn.dataset.copy, btn));
});

// TypeBack demo state
let tbRender = () => {};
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

  tbRender = () => {
    const dict = I18N[currentLang];
    indicator.classList.toggle('is-cn', isChinese);
    glyph.textContent = isChinese ? 'CN' : 'EN';
    const ratio = isChinese ? countdown / 60 : 1;
    arcProgress.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - ratio));

    if (isChinese) {
      statusMain.textContent = dict['tb.statusCnMain'](countdown);
      statusSub.textContent = dict['tb.statusCnSub'];
    } else {
      statusMain.textContent = dict['tb.statusEnMain'];
      statusSub.textContent = dict['tb.statusEnSub'];
    }
  };

  function setMode(cn, flash = false) {
    clearInterval(timer);
    if (isChinese !== cn) triggerRipples();
    isChinese = cn;
    countdown = 60;
    if (flash) {
      indicator.classList.add('is-flashing');
      setTimeout(() => indicator.classList.remove('is-flashing'), 260);
    }
    tbRender();
    if (isChinese) {
      timer = setInterval(() => {
        countdown -= 1;
        if (countdown <= 0) {
          setMode(false, true);
          return;
        }
        tbRender();
      }, 250);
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
})();

// ontop demo state
let otRender = () => {};
(() => {
  const pinnedWin = document.getElementById('ot-pinned-win');
  const pinBtn = document.getElementById('ot-pin-btn');
  const badge = document.getElementById('ot-badge');
  if (!pinnedWin || !pinBtn || !badge) return;

  let pinned = true;
  let passthrough = false;

  otRender = () => {
    const dict = I18N[currentLang];
    pinnedWin.classList.toggle('is-unpinned', !pinned);
    pinnedWin.classList.toggle('is-passthrough', pinned && passthrough);
    if (!pinned) {
      badge.textContent = dict['ot.badgeUnpinned'];
      pinBtn.textContent = dict['ot.btnPin'];
    } else if (passthrough) {
      badge.textContent = dict['ot.badgePassthrough'];
      pinBtn.textContent = dict['ot.btnUnpin'];
    } else {
      badge.textContent = dict['ot.badgePinned'];
      pinBtn.textContent = dict['ot.btnUnpin'];
    }
  };

  pinBtn.addEventListener('click', () => {
    pinned = !pinned;
    passthrough = false;
    otRender();
  });

  pinnedWin.addEventListener('click', () => {
    if (!pinned) return;
    passthrough = !passthrough;
    otRender();
  });

  pinnedWin.addEventListener('mouseleave', () => {
    if (pinned && passthrough) {
      passthrough = false;
      otRender();
    }
  });
})();

// Wordroot demo state
let wrActiveWord = 'predict';
let wrRender = () => {};
(() => {
  const wordEl = document.getElementById('wr-word');
  const sylEl = document.getElementById('wr-syllables');
  const tagsEl = document.getElementById('wr-tags');
  const defEl = document.getElementById('wr-def');
  const rootsEl = document.getElementById('wr-roots');
  const buttons = document.querySelectorAll('[data-word]');
  if (!wordEl || !sylEl || !tagsEl || !defEl || !rootsEl) return;

  wrRender = () => {
    const item = WORD_SAMPLES[wrActiveWord];
    if (!item) return;

    buttons.forEach((b) => b.classList.toggle('is-active', b.dataset.word === wrActiveWord));
    wordEl.textContent = item.word;
    sylEl.innerHTML = `<span>${item.syllables}</span><span class="wr-sep">·</span><span class="wr-ipa">${item.ipa}</span>`;
    tagsEl.innerHTML = item.tags[currentLang].map((t) => `<span>${t}</span>`).join('');
    defEl.textContent = item.def[currentLang];
    rootsEl.innerHTML = item.roots[currentLang]
      .map(([root, gloss]) => `<div class="wr-root-pill"><strong>${root}</strong>${gloss}</div>`)
      .join('');
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      wrActiveWord = btn.dataset.word;
      wrRender();
    });
  });
})();

// Language switching (pure ZH or pure EN)
function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'zh';
  localStorage.setItem('leftrk_lang', currentLang);
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-Hans';

  const dict = I18N[currentLang];
  document.title = dict.docTitle;

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.langBtn === currentLang);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const val = dict[key];
    if (typeof val === 'string') {
      if (val.includes('<br>')) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    }
  });

  tbRender();
  otRender();
  wrRender();
}

document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.langBtn));
});

applyLanguage(initialLang);
