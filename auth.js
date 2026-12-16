/* ============================================================================
   auth.js — تسجيل الدخول الاختياري (Google / Facebook) + الدخول كضيف
   لتطبيق "تعلّم الألمانية — بطاقات"
   ----------------------------------------------------------------------------
   ⚠️ لم يتم إعداد Firebase بعد — ضع هنا إعدادات مشروع Firebase
   (انظر FIREBASE_SETUP.md). بدون هذا الإعداد، تسجيل الدخول غير مفعّل
   والدخول كضيف يعمل بشكل عادي.
   ----------------------------------------------------------------------------
   ⚠️ Firebase is NOT set up yet — put your Firebase project settings here
   (see FIREBASE_SETUP.md). Without these settings, sign-in is disabled
   and guest mode works normally.
   ============================================================================
   كيف يعمل هذا الملف:
   - الدخول كضيف هو الوضع الافتراضي ويعمل دائما، حتى دون إنترنت،
     لأن كل التقدم محفوظ في localStorage (المفتاح 'deKarten.v1').
   - مكتبات Firebase لا تُحمَّل أبدا عند فتح الصفحة، بل فقط عندما
     يضغط المستخدم على زر "تسجيل الدخول" — حتى لا يتأثر الضيف.
   - إذا لم يوجد إعداد Firebase، أو لم تكن هناك إنترنت، أو فشل تحميل
     المكتبات، يظهر رسالة بالعربية ولا يحدث أي خطأ.
   - عند تسجيل الدخول بنجاح، يُحفظ الاسم والبريد والصورة في
     localStorage (المفتاح 'deKarten.authName') حتى يظهر الاسم
     حتى دون إنترنت، ويُزامَن التقدم مع Firestore (users/{uid}).
   - لا توجد أي قيمة إعداد حقيقية هنا — لا تخترع قيما أبدا.
   ========================================================================== */
'use strict';

/* ⚠️ ضع إعدادات Firebase هنا بعد إنشاء المشروع (انظر FIREBASE_SETUP.md).
   ⚠️ Put your Firebase project settings here after creating the project. */
window.FIREBASE_CONFIG = null;

(function () {
  /* ---------------- ثوابت ---------------- */
  var SDK_VERSION = '10.12.2';
  var SDK_BASE = 'https://www.gstatic.com/firebasejs/' + SDK_VERSION + '/';
  var SDK_FILES = ['firebase-app-compat.js', 'firebase-auth-compat.js', 'firebase-firestore-compat.js'];
  var AUTH_NAME_KEY = 'deKarten.authName'; /* اسم/بريد/صورة المستخدم للعرض دون إنترنت */
  var SYNC_THROTTLE_MS = 10000; /* لا نزامن أكثر من مرة كل 10 ثوانٍ */

  /* ---------------- حالة داخلية ---------------- */
  var currentUser = null;      /* { uid, name, email, photoURL, cached } أو null */
  var listeners = [];          /* مستمعو onAuthChange */
  var sdkLoading = null;       /* وعد تحميل الـ SDK (حتى لا نحمله مرتين) */
  var firebaseReady = false;   /* هل تم تهيئة firebase بنجاح؟ */
  var statusMessage = '';      /* رسالة تظهر في واجهة الحساب */
  var lastContainer = null;    /* آخر عنصر عُرض فيه الحساب (لإعادة الرسم) */
  var lastSyncAt = 0;
  var pendingSync = false;

  /* ---------------- أدوات صغيرة ---------------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function setStatus(msg) {
    statusMessage = msg || '';
    if (lastContainer) { renderAccount(lastContainer); }
  }

  function notify() {
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](currentUser); } catch (e) { /* مستمع معطوب: نتجاهله */ }
    }
  }

  /* ---------------- حفظ/قراءة المستخدم محليا ---------------- */
  function saveCachedUser(user) {
    try {
      if (user) {
        localStorage.setItem(AUTH_NAME_KEY, JSON.stringify({
          uid: user.uid || '',
          name: user.name || user.displayName || '',
          email: user.email || '',
          photoURL: user.photoURL || ''
        }));
      } else {
        localStorage.removeItem(AUTH_NAME_KEY);
      }
    } catch (e) { /* التخزين ممتلئ أو محظور: نكمل دون حفظ */ }
  }

  function readCachedUser() {
    try {
      var raw = localStorage.getItem(AUTH_NAME_KEY);
      if (!raw) return null;
      var u = JSON.parse(raw);
      if (!u || typeof u !== 'object') return null;
      return {
        uid: u.uid || '',
        name: u.name || '',
        email: u.email || '',
        photoURL: u.photoURL || '',
        cached: true
      };
    } catch (e) { return null; }
  }

  /* ---------------- تحميل مكتبات Firebase عند الحاجة فقط ---------------- */
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      var done = false;
      var timer = setTimeout(function () {
        if (!done) { done = true; reject(new Error('timeout')); }
      }, 20000);
      s.onload = function () { if (!done) { done = true; clearTimeout(timer); resolve(); } };
      s.onerror = function () { if (!done) { done = true; clearTimeout(timer); reject(new Error('load failed')); } };
      s.src = src;
      s.async = true;
      document.head.appendChild(s);
    });
  }

  function loadSdk() {
    if (sdkLoading) return sdkLoading;
    sdkLoading = (function () {
      var chain = Promise.resolve();
      SDK_FILES.forEach(function (file) {
        chain = chain.then(function () { return loadScript(SDK_BASE + file); });
      });
      return chain.then(function () {
        if (typeof window.firebase === 'undefined' || !window.firebase.auth) {
          throw new Error('firebase sdk missing');
        }
      });
    })();
    /* إذا فشل التحميل، نسمح بإعادة المحاولة في المرة المقبلة */
    sdkLoading.catch(function () { sdkLoading = null; });
    return sdkLoading;
  }

  /* تهيئة Firebase (فقط إذا وُجد الإعداد). تعيد true عند الجاهزية. */
  function ensureFirebase() {
    if (firebaseReady) return Promise.resolve(true);
    if (!window.FIREBASE_CONFIG) {
      setStatus('تسجيل الدخول مازال ما تفعلّش — غادي يتفعل من بعد ما يكمل إعداد Firebase. الدخول كضيف خدام عادي بلا مشكل.');
      return Promise.resolve(false);
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setStatus('ماكايناش إنترنت دابا — تسجيل الدخول يحتاج الإنترنت. تقدر تكمل كضيف، وتقدمك محفوظ في هاتفك.');
      return Promise.resolve(false);
    }
    return loadSdk().then(function () {
      try {
        if (!window.firebase.apps || window.firebase.apps.length === 0) {
          window.firebase.initializeApp(window.FIREBASE_CONFIG);
        }
        firebaseReady = true;
        /* إذا كان هناك تسجيل دخول سابق عبر إعادة التوجيه، نلتقطه هنا */
        return window.firebase.auth().getRedirectResult().catch(function () { /* لا نتيجة: عادي */ })
          .then(function () { return true; });
      } catch (e) {
        setStatus('تعذّر تشغيل تسجيل الدخول دابا — جرّب من بعد. الدخول كضيف خدام عادي.');
        return false;
      }
    }).catch(function () {
      setStatus('ما قدرناش نحمّلوا خدمة تسجيل الدخول (مشكل في الإنترنت أو الخادم) — جرّب من بعد. الدخول كضيف خدام عادي.');
      return false;
    });
  }

  /* مراقبة تغيّر حالة الدخول (مرة واحدة فقط) */
  var authListenerAttached = false;
  function attachAuthListener() {
    if (authListenerAttached || !firebaseReady) return;
    try {
      authListenerAttached = true;
      window.firebase.auth().onAuthStateChanged(function (fbUser) {
        if (fbUser) {
          currentUser = {
            uid: fbUser.uid,
            name: fbUser.displayName || '',
            email: fbUser.email || '',
            photoURL: fbUser.photoURL || '',
            cached: false
          };
          saveCachedUser(currentUser);
        } else {
          currentUser = null;
          saveCachedUser(null);
        }
        notify();
        if (lastContainer) { renderAccount(lastContainer); }
      });
    } catch (e) { authListenerAttached = false; }
  }

  /* ---------------- تسجيل الدخول ---------------- */
  function signInWithProvider(providerName) {
    /* بدون إعداد Firebase: لا نحاول شيئا، فقط رسالة واضحة */
    if (!window.FIREBASE_CONFIG) {
      setStatus('تسجيل الدخول مازال ما تفعلّش — غادي يتفعل من بعد ما يكمل إعداد Firebase. الدخول كضيف خدام عادي بلا مشكل.');
      return Promise.resolve(null);
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setStatus('ماكايناش إنترنت دابا — تسجيل الدخول يحتاج الإنترنت. تقدر تكمل كضيف، وتقدمك محفوظ في هاتفك.');
      return Promise.resolve(null);
    }
    return ensureFirebase().then(function (ready) {
      if (!ready) return null;
      attachAuthListener();
      var auth = window.firebase.auth();
      var provider;
      try {
        provider = providerName === 'google'
          ? new window.firebase.auth.GoogleAuthProvider()
          : new window.firebase.auth.FacebookAuthProvider();
        if (providerName === 'google') { provider.addScope('profile'); provider.addScope('email'); }
        if (providerName === 'facebook') { provider.addScope('email'); provider.addScope('public_profile'); }
      } catch (e) {
        setStatus('تعذّر تشغيل تسجيل الدخول دابا — جرّب من بعد. الدخول كضيف خدام عادي.');
        return null;
      }
      setStatus('جارٍ فتح نافذة تسجيل الدخول...');
      return auth.signInWithPopup(provider).then(function (result) {
        var fbUser = result && result.user;
        if (fbUser) {
          currentUser = {
            uid: fbUser.uid,
            name: fbUser.displayName || '',
            email: fbUser.email || '',
            photoURL: fbUser.photoURL || '',
            cached: false
          };
          saveCachedUser(currentUser);
          setStatus('');
          notify();
          if (lastContainer) { renderAccount(lastContainer); }
          /* زامِن التقدم الحالي مباشرة بعد الدخول */
          try { window.__authSyncStore(); } catch (e) { /* لا نرمي أبدا */ }
        }
        return currentUser;
      }).catch(function (err) {
        var code = (err && err.code) || '';
        /* النافذة المنبثقة محظورة: جرّب إعادة التوجيه كبديل */
        if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
          setStatus('المتصفح حظر النافذة المنبثقة — جارٍ التحويل لصفحة تسجيل الدخول...');
          try {
            return auth.signInWithRedirect(provider).then(function () { return null; });
          } catch (e2) {
            setStatus('تعذّر فتح تسجيل الدخول — جرّب من بعد. الدخول كضيف خدام عادي.');
            return null;
          }
        }
        if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
          setStatus('ألغيتَ تسجيل الدخول — تقدر تكمل كضيف، أو تعاود المحاولة.');
          return null;
        }
        if (code === 'auth/network-request-failed') {
          setStatus('مشكل في الإنترنت — ما قدرناش نكملوا تسجيل الدخول. جرّب من بعد. الدخول كضيف خدام عادي.');
          return null;
        }
        setStatus('تعذّر تسجيل الدخول دابا — جرّب من بعد. الدخول كضيف خدام عادي.');
        return null;
      });
    }).catch(function () {
      setStatus('تعذّر تسجيل الدخول دابا — جرّب من بعد. الدخول كضيف خدام عادي.');
      return null;
    });
  }

  /* ---------------- الواجهة العامة ---------------- */
  function init() {
    /* الضيف هو الافتراضي: نقرأ فقط الاسم المحفوظ محليا للعرض، بلا أي اتصال */
    try {
      var cached = readCachedUser();
      if (cached) {
        currentUser = cached;
        notify();
      }
    } catch (e) { /* لا نرمي أبدا */ }
  }

  function renderAccount(containerEl) {
    try {
      if (!containerEl) return;
      lastContainer = containerEl;
      var html = '<div class="panel"><h2>👤 حسابي</h2>';
      if (statusMessage) {
        html += '<p class="muted">' + esc(statusMessage) + '</p>';
      }
      if (currentUser) {
        var displayName = currentUser.name || currentUser.email || 'مستخدم';
        html += '<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">';
        if (currentUser.photoURL) {
          html += '<img src="' + esc(currentUser.photoURL) + '" alt="" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid #d4a017">';
        }
        html += '<div><div style="font-weight:800;font-size:17px;color:#0f2a4a">' + esc(displayName) + '</div>';
        if (currentUser.email) {
          html += '<div class="muted" dir="ltr" style="text-align:right">' + esc(currentUser.email) + '</div>';
        }
        html += '</div></div>';
        html += '<p class="muted">تقدمك يُحفظ في حسابك ويُزامَن بين الأجهزة.</p>';
        html += '<button class="btn btn-outline" data-auth-action="signout">تسجيل الخروج</button>';
      } else {
        html += '<p>أنت تدخل كضيف — تقدمك محفوظ في هاتفك فقط.</p>';
        /* بدون إعداد Firebase، أزرار الدخول ما كتدير والو: كنخفيوهم حتى يتفعّل الإعداد. */
        if (window.FIREBASE_CONFIG) {
          html += '<button class="btn btn-gold" data-auth-action="google">تسجيل الدخول بـ Google</button>';
          html += '<button class="btn btn-navy" data-auth-action="facebook">تسجيل الدخول بـ Facebook</button>';
          html += '<p class="muted">اختياري — الدخول كضيف يعمل دائما حتى دون إنترنت.</p>';
        } else {
          html += '<p class="muted">تسجيل الدخول بـ Google/Facebook مازال ما تفعّلش — غادي يتفعل من بعد ما يكمل إعداد Firebase. الدخول كضيف خدام عادي، وتقدمك محفوظ في هاتفك.</p>';
        }
      }
      html += '</div>';
      containerEl.innerHTML = html;
      /* ربط الأزرار */
      var buttons = containerEl.querySelectorAll('[data-auth-action]');
      for (var i = 0; i < buttons.length; i++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            var action = btn.getAttribute('data-auth-action');
            try {
              if (action === 'google') { window.AppAuth.signInGoogle(); }
              else if (action === 'facebook') { window.AppAuth.signInFacebook(); }
              else if (action === 'signout') { window.AppAuth.signOut(); }
            } catch (e) { /* لا نرمي أبدا */ }
          });
        })(buttons[i]);
      }
    } catch (e) { /* لا نرمي أبدا — واجهة الحساب لا يجب أن تكسر التطبيق */ }
  }

  function signOut() {
    var done = function () {
      currentUser = null;
      saveCachedUser(null);
      setStatus('');
      notify();
      if (lastContainer) { renderAccount(lastContainer); }
      return null;
    };
    /* إذا لم تكن Firebase مهيأة، يكفي مسح الاسم المحفوظ محليا */
    if (!firebaseReady || typeof window.firebase === 'undefined' || !window.firebase.auth) {
      return Promise.resolve(done());
    }
    try {
      return window.firebase.auth().signOut().then(done).catch(function () { return done(); });
    } catch (e) {
      return Promise.resolve(done());
    }
  }

  /* ---------------- المزامنة مع Firestore ----------------
     تُستدعى من saveStore() في التطبيق (بعد ربطها في index.html).
     لا ترمي أبدا، ولا تفعل شيئا إذا لم يكن المستخدم مسجّلا أو لم تكن
     Firebase مهيأة. ------------------------------------------------ */
  window.__authSyncStore = function () {
    try {
      if (!firebaseReady) return;
      if (typeof window.firebase === 'undefined' || !window.firebase.auth || !window.firebase.firestore) return;
      var auth = window.firebase.auth();
      var user = auth.currentUser;
      if (!user || !user.uid) return;
      var store = null;
      if (typeof window.__flashcards !== 'undefined' && window.__flashcards && window.__flashcards.store) {
        store = window.__flashcards.store;
      }
      if (!store) return;
      /* خنق بسيط: لا نزامن أكثر من مرة كل 10 ثوانٍ، ونؤجل المزامنة
         التالية بدل إسقاطها. */
      var now = Date.now();
      if (now - lastSyncAt < SYNC_THROTTLE_MS) {
        if (!pendingSync) {
          pendingSync = true;
          setTimeout(function () {
            pendingSync = false;
            try { window.__authSyncStore(); } catch (e) { /* لا نرمي أبدا */ }
          }, SYNC_THROTTLE_MS);
        }
        return;
      }
      lastSyncAt = now;
      var data = { progress: store, updatedAt: window.firebase.firestore.FieldValue.serverTimestamp() };
      window.firebase.firestore().collection('users').doc(user.uid)
        .set(data, { merge: true })
        .catch(function () { /* فشل المزامنة: التقدم محفوظ محليا، نعاود في المرة المقبلة */ });
    } catch (e) { /* لا نرمي أبدا */ }
  };

  /* ---------------- التصدير ---------------- */
  window.AppAuth = {
    init: init,
    renderAccount: renderAccount,
    signInGoogle: function () { return signInWithProvider('google'); },
    signInFacebook: function () { return signInWithProvider('facebook'); },
    signOut: signOut,
    getUser: function () { return currentUser; },
    onAuthChange: function (cb) {
      if (typeof cb === 'function') {
        listeners.push(cb);
        /* أخبر المستمع فورا بالحالة الحالية (قد يكون ضيفا = null) */
        try { cb(currentUser); } catch (e) { /* مستمع معطوب */ }
      }
    }
  };

  /* تهيئة تلقائية خفيفة عند جاهزية الصفحة (قراءة الاسم المحفوظ فقط، بلا شبكة) */
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  } else {
    init();
  }
})();
