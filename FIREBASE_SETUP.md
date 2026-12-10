# إعداد Firebase لتسجيل الدخول (Google و Facebook) — خطوة بخطوة

هذا الدليل لمحمد: كيف تفعّل تسجيل الدخول في تطبيق بطاقات الألمانية.
**أنت وحدك من يقدر يعمل هاد الخطوات**، لأن المشروع غادي يكون في حساب Google ديالك.
الخطوات ساهلة، وغادي تاخذ منك تقريبا 15–20 دقيقة.

> ✅ **حتى تكمل هاد الخطوات، التطبيق خدام 100% كضيف — ما كاين حتى مشكل، وما كاين حتى حاجة خاسرة.**

---

## 1️⃣ دخول إلى Firebase

1. افتح هاد الرابط: **https://console.firebase.google.com**
2. سجّل الدخول بحساب Google ديالك.
   - يُفضَّل حساب المدونة: **ausbildungmorocco@gmail.com**
   - أي حساب Google آخر يصلح أيضا، المهم يكون حسابك أنت.

## 2️⃣ إنشاء مشروع جديد

1. اضغط على زر **Add project** (أو **Create a project**).
2. في خانة اسم المشروع، اكتب بالضبط: **deutsch-lernen**
3. اضغط **Continue**.
4. غادي يسولك على Google Analytics — تقدر تختار **Enable** أو **Not right now**، بجوجهم مزيانين. إذا اخترت التفعيل، اختر حساب Analytics الافتراضي.
5. اضغط **Create project** واستنى شوية حتى يتسالى، ثم اضغط **Continue**.

## 3️⃣ تفعيل تسجيل الدخول (Authentication)

1. من القائمة اليسرى، اضغط على **Build** ثم **Authentication**.
2. اضغط على زر **Get started**.
3. اضغط على تبويب **Sign-in method**.
4. فعّل **Google**:
   - اضغط على سطر **Google**، ثم فعّل زر **Enable**.
   - في خانة **Project support email**، اختر بريدك (مثلا ausbildungmorocco@gmail.com).
   - اضغط **Save**.
5. فعّل **Facebook**:
   - اضغط على سطر **Facebook**، ثم فعّل زر **Enable**.
   - غادي يطلب منك **App ID** و **App Secret** — هادو غادي تجيبهم من الخطوة 4 الجاية. خلي هاد الصفحة مفتوحة وكمّل الخطوة 4، ثم رجع هنا.

## 4️⃣ إنشاء تطبيق Facebook (باش يخدم الدخول بـ Facebook)

> إذا بغيتي غير الدخول بـ Google في الأول، تقدر تتخطى هاد الخطوة دابا وترجع ليها من بعد.

1. افتح هاد الرابط في تبويب جديد: **https://developers.facebook.com**
2. سجّل الدخول بحساب Facebook ديالك.
3. اضغط على **My Apps** (أعلى اليمين) ثم **Create App**.
4. اختر نوع التطبيق **Consumer** (أو اختر حالة الاستخدام **Facebook Login** إذا ظهرت لك).
5. اكتب اسم التطبيق مثلا: **deutsch-lernen**، ثم اضغط **Create App**.
6. من لوحة التطبيق، اضغط **Add Product** (أو **Set up**) بجانب **Facebook Login**.
7. من القائمة اليسرى، اضغط **Facebook Login** ثم **Settings**.
8. انسخ رقم **App ID** و **App Secret**:
   - كتلقاهم في: **Settings** (أعلى اليسرى) ← **Basic** — انسخ **App ID**، واضغط **Show** بجانب **App Secret** باش يبان لك وانسخو.
9. رجع لصفحة Firebase (الخطوة 3، نقطة 5) والصق **App ID** و **App Secret** في خانات Facebook، ثم اضغط **Save**.
10. **مهم جدا — رابط إعادة التوجيه:** في نفس صفحة Facebook في Firebase، غادي تلقى رابط اسمو **OAuth redirect URI** (كيشبه `https://deutsch-lernen-XXXX.firebaseapp.com/__/auth/handler`). انسخو.
11. رجع لصفحة Facebook Developers ← **Facebook Login** ← **Settings**، والصق هاد الرابط في خانة **Valid OAuth Redirect URIs**، ثم اضغط **Save Changes** (أسفل الصفحة).

## 5️⃣ أخذ إعدادات تطبيق الويب (firebaseConfig)

1. في Firebase، اضغط على أيقونة الترس **⚙️** (أعلى اليسرى بجانب **Project Overview**) ثم **Project settings**.
2. انزل لتحت لقسم **Your apps**، واضغط على أيقونة الويب **</>** (Web).
3. في خانة **App nickname** اكتب: **deutsch-lernen-web**
4. **لا** تفعّل خيار Firebase Hosting (التطبيق مستضاف أصلا في GitHub Pages).
5. اضغط **Register app**.
6. غادي يبان لك كود فيه `firebaseConfig` — انسخ الكود كامل.

### ⚠️ كيفاش توصل هاد الكود لـ Muse؟

- **أرسل الكود لـ Muse عبر البطاقة الآمنة (secure card) — ماشي في رسالة عادية، وماشي في مكان عام.**
- Muse غادي يلصقو في ملف `auth.js` بدل السطر ديال placeholder، وغادي يعاود نشر التطبيق.

**السطر اللي غادي يتبدل في `auth.js` (هادا هو الحالي):**

```js
window.FIREBASE_CONFIG = null;
```

**وكيفاش غادي يولي من بعد ما تلصق الإعدادات (هادو قيم وهمية للتوضيح فقط — ماشي قيم حقيقية):**

```js
window.FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

> ⚠️ **القيم اللي فوق كلها وهمية (YOUR_API_KEY...) — ما تستعملهمش. القيم الحقيقية هي اللي غادي تنسخها أنت من Firebase في هاد الخطوة.**

## 6️⃣ السماح لنطاق GitHub Pages

1. في Firebase، من القائمة اليسرى: **Build** ← **Authentication** ← تبويب **Settings**.
2. انزل لقسم **Authorized domains**.
3. اضغط **Add domain**، واكتب بالضبط: **mohamedmerzouki.github.io**
4. اضغط **Add**.

> هاد الخطوة ضرورية — بلا هاد النطاق، تسجيل الدخول غادي يترفض من الموقع.

## 7️⃣ إنشاء قاعدة بيانات Firestore (باش يتزامن التقدم)

1. من القائمة اليسرى: **Build** ← **Firestore Database**.
2. اضغط **Create database**.
3. اختر **Start in production mode**، ثم اضغط **Next**.
4. اختر المنطقة **europe-west** (أو أقرب منطقة لأوروبا)، ثم اضغط **Enable**.
5. من بعد ما تتسالى، اضغط على تبويب **Rules**، وبدّل القواعد كاملة بهاد النص:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

6. اضغط **Publish**.

> هاد القواعد كتعني: كل مستخدم يقدر يقرأ ويكتب **غير** الوثيقة ديالو هو — ما يقدرش يشوف تقدم ديال شي حد آخر.

## 8️⃣ إعادة نشر التطبيق

- من بعد ما توصل الإعدادات لـ Muse ويلصقها في `auth.js`، **Muse غادي يعاود نشر التطبيق** على GitHub Pages.
- من بعد النشر، تسجيل الدخول بـ Google و Facebook غادي يخدم.

---

## ✅ الخلاصة

- **حتى تكمل الخطوات 1–8، التطبيق خدام 100% كضيف — ما كاين حتى مشكل، وما كاين حتى حاجة خاسرة.**
- الدخول كضيف يبقى ديما خدام، حتى من بعد تفعيل تسجيل الدخول، وحتى دون إنترنت.
- تسجيل الدخول **اختياري** — غير باش يتزامن التقدم بين الأجهزة (مثلا بين الهاتف والحاسوب).
- إذا واجهت أي مشكل في خطوة من الخطوات، صوّر الشاشة وأرسلها لـ Muse وغادي يعاونك.
