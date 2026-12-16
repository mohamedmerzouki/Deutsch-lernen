/* exam-hoeren-tts-data.js — Hören (الاستماع) بصوت Google Translate TTS (آلي)
   ----------------------------------------------------------------------------
   3 أجزاء و15 سؤالاً، بنفس نوعيات ورقة ÖSD B1 (Ansagen / Gespräch / Radiobeitrag).
   النصوص والأسئلة مكتوبة عندنا، والصوت كيتولد بـ Google Translate TTS (آلي)
   (SpeechSynthesis) — ما كنستعملوش ولا كنعاودو ننشرو أي تسجيل ديال غيرنا.

   علاش ماشي صوت ÖSD الرسمي؟ الروابط اللي تعطاو (CIB) رجعو 404، والملف الرسمي
   ديال ÖSD كاين غير داخل ZIP (28MB) ما كيتشغلش فمشغل صوت. الرابط الرسمي ديال
   النموذج كاين تحت فـ credit باش المتعلم يسمع النسخة الأصلية من عندهم.

   صيغة الجزء:
     { id, teil, title, titleAr, instructions, instructionsAr,
       script: [{ s: اسم المتحدث, t: النص }, ...], questions: [...] }
   صيغة السؤال: { n, q, qAr, opts: [3], answer: فهرس, why: شرح عربي في سطر }
   -------------------------------------------------------------------------- */
window.EXAM_HOEREN_TTS = {
  title: 'Hören',
  titleAr: 'الاستماع',
  durationMin: 30,
  maxPoints: 100,
  passPoints: 60,
  totalItems: 15,
  credit: {
    label: 'الصوت هنا آلي (Google Translate TTS) على نصوص كتبناها — ماشي تسجيل رسمي. للاستماع للتسجيل الرسمي: نموذج ÖSD Zertifikat B1 على موقع ÖSD.',
    url: 'https://osd.at/portfolio-item/osd-zertifikat-b1-zb1/',
    labelAr: 'ملاحظة: صوت ÖSD الرسمي ما عندوش رابط مباشر — كاين غير داخل ZIP، وصفحة CIB القديمة رجع 404. لهذا كنستعملو هنا صوت آلي (Google Translate TTS)، والصوت البشري الحقيقي كاين فقسم «استماع حقيقي».'
  },
  parts: [
    {
      id: 'HT1',
      teil: 1,
      title: 'Teil 1 — Kurze Ansagen und Nachrichten',
      titleAr: 'الجزء 1 — إعلانات ورسائل قصيرة',
      instructions: 'Sie hören fünf kurze Texte. Zu jedem Text gibt es eine Aufgabe. Wählen Sie die richtige Lösung a, b oder c.',
      instructionsAr: 'غادي تسمع خمسة نصوص قصيرة. لكل نص سؤال واحد. اختار الجواب الصحيح a أو b أو c.',
      script: [
        { s: 'Ansage am Bahnhof', t: 'Achtung, eine Änderung für Reisende nach Salzburg: Der Zug um 14 Uhr 20 fährt heute nicht von Gleis 3, sondern von Gleis 7 ab. Der Zug hat außerdem fünf Minuten Verspätung.' },
        { s: 'Nachricht auf dem Handy', t: 'Hallo Sara, ich bin es, Yassin. Ich komme heute leider zwanzig Minuten später. Mein Bus ist nicht gekommen und ich musste zu Fuß gehen. Warte bitte im Café neben der Bibliothek, ich bestelle uns dann einen Kaffee.' },
        { s: 'Ansage im Supermarkt', t: 'Liebe Kundinnen und Kunden, wir möchten Sie daran erinnern: Unser Markt schließt heute wegen einer Schulung für alle Mitarbeiter schon um 18 Uhr. Morgen sind wir wieder wie gewohnt bis 21 Uhr für Sie da.' },
        { s: 'Ansage am Flughafen', t: 'Information für die Passagiere des Fluges LH 2345 nach Berlin: Der Abflug verschiebt sich um 40 Minuten. Neuer Abflug ist um 19 Uhr 10. Bitte bleiben Sie im Wartebereich.' },
        { s: 'Nachricht von der Arztpraxis', t: 'Guten Tag, hier ist die Praxis Doktor Berger. Ihr Termin am Donnerstag um 16 Uhr muss leider ausfallen, weil die Ärztin krank ist. Wir haben am Freitag um 9 Uhr einen neuen Termin für Sie. Bitte rufen Sie uns zurück.' }
      ],
      questions: [
        { n: 1, q: 'Von welchem Gleis fährt der Zug nach Salzburg heute ab?', qAr: 'من أشمن رصيف غادي يخرج الطرين لسالزبورغ اليوم؟', opts: ['Gleis 3', 'Gleis 7', 'Gleis 14'], answer: 1, why: 'الإعلان كيقول: «nicht von Gleis 3, sondern von Gleis 7».' },
        { n: 2, q: 'Warum kommt Yassin später?', qAr: 'علاش ياسين غادي يجي متأخر؟', opts: ['Er hat verschlafen.', 'Sein Bus ist nicht gekommen.', 'Er muss noch arbeiten.'], answer: 1, why: 'النص: «Mein Bus ist nicht gekommen und ich musste zu Fuß gehen».' },
        { n: 3, q: 'Wann schließt der Supermarkt heute?', qAr: 'امتى كيسد السوبر ماركت اليوم؟', opts: ['um 18 Uhr', 'um 20 Uhr', 'um 21 Uhr'], answer: 0, why: '«schließt heute … schon um 18 Uhr» — 21 ساعة هي ساعة السد العادية غدا.' },
        { n: 4, q: 'Was passiert mit dem Flug nach Berlin?', qAr: 'شنو غادي يوقع مع الطيارة ديال برلين؟', opts: ['Der Flug fällt aus.', 'Der Flug hat 40 Minuten Verspätung.', 'Der Flug startet früher.'], answer: 1, why: '«Der Abflug verschiebt sich um 40 Minuten» — تأخير، ماشي إلغاء.' },
        { n: 5, q: 'Wann ist der neue Termin in der Praxis?', qAr: 'امتى هو الموعد الجديد في العيادة؟', opts: ['am Donnerstag um 16 Uhr', 'am Freitag um 9 Uhr', 'am Montag um 8 Uhr'], answer: 1, why: '«Wir haben am Freitag um 9 Uhr einen neuen Termin für Sie».' }
      ]
    },
    {
      id: 'HT2',
      teil: 2,
      title: 'Teil 2 — Gespräch im Büro',
      titleAr: 'الجزء 2 — محادثة في المكتب',
      instructions: 'Sie hören ein Gespräch zwischen Frau Weber und Herrn Yilmaz. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      instructionsAr: 'غادي تسمع محادثة بين السيدة فيبر والسيد يلماز. اختار الجواب الصحيح a أو b أو c لكل سؤال.',
      script: [
        { s: 'Frau Weber', t: 'Herr Yilmaz, Sie wollten mit mir über Ihren Urlaub sprechen. Wann möchten Sie denn wegfahren?' },
        { s: 'Herr Yilmaz', t: 'Am liebsten im August, Frau Weber. Drei Wochen, damit ich meine Familie in der Türkei besuchen kann.' },
        { s: 'Frau Weber', t: 'Im August ist das schwierig. Zwei Kolleginnen sind auch im Urlaub, und wir haben gerade die meisten Bestellungen des Jahres. Im September wäre es viel besser.' },
        { s: 'Herr Yilmaz', t: 'Im September ist es bei uns aber schon ruhiger. Dann könnte ich zwei Wochen im September nehmen und eine Woche im Juli?' },
        { s: 'Frau Weber', t: 'Das geht. Aber bevor Sie fahren, müssen Sie noch jemanden für Ihre Aufgaben einarbeiten. Am besten Herrn Klein, er kennt die Kunden schon.' },
        { s: 'Herr Yilmaz', t: 'In Ordnung. Ich spreche diese Woche mit Herrn Klein und schreibe alles auf, was er wissen muss.' },
        { s: 'Frau Weber', t: 'Sehr gut. Und vergessen Sie nicht, den Urlaubsantrag bis Ende des Monats abzugeben.' }
      ],
      questions: [
        { n: 6, q: 'Wann möchte Herr Yilmaz ursprünglich Urlaub nehmen?', qAr: 'في الأصل، امتى كان باغي ياخد السيد يلماز العطلة؟', opts: ['im Juli', 'im August', 'im September'], answer: 1, why: '«Am liebsten im August» — هادي هي رغبتو الأصلية.' },
        { n: 7, q: 'Warum ist der August problematisch?', qAr: 'علاش غشت مشكل؟', opts: ['Weil das Büro umzieht.', 'Weil zwei Kolleginnen Urlaub haben und viel Arbeit da ist.', 'Weil Frau Weber selbst wegfährt.'], answer: 1, why: '«Zwei Kolleginnen sind auch im Urlaub, und wir haben gerade die meisten Bestellungen».' },
        { n: 8, q: 'Was schlägt Frau Weber vor?', qAr: 'شنو اقترحات السيدة فيبر؟', opts: ['den Urlaub im September zu nehmen', 'den Urlaub ganz zu verschieben', 'nur eine Woche Urlaub zu nehmen'], answer: 0, why: '«Im September wäre es viel besser» — كتقترح شتنبر.' },
        { n: 9, q: 'Was muss Herr Yilmaz vor dem Urlaub machen?', qAr: 'شنو خاص السيد يلماز يدير قبل العطلة؟', opts: ['einen neuen Computer kaufen', 'einen Kollegen einarbeiten', 'seine Kunden anrufen'], answer: 1, why: '«müssen Sie noch jemanden für Ihre Aufgaben einarbeiten» — يكوّن شخص آخر.' },
        { n: 10, q: 'Wie lange ist der Urlaub am Ende?', qAr: 'فالأخير، شحال غادي تكون مدة العطلة؟', opts: ['zwei Wochen', 'drei Wochen', 'vier Wochen'], answer: 1, why: 'الجواب: أسبوعان في شتنبر + أسبوع في يوليوز = ثلاثة أسابيع.' }
      ]
    },
    {
      id: 'HT3',
      teil: 3,
      title: 'Teil 3 — Radiobeitrag: Bibliothek der Dinge',
      titleAr: 'الجزء 3 — تقرير إذاعي: مكتبة الأشياء',
      instructions: 'Sie hören einen kurzen Radiobeitrag. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      instructionsAr: 'غادي تسمع تقرير إذاعي قصير. اختار الجواب الصحيح a أو b أو c لكل سؤال.',
      script: [
        { s: 'Moderatorin', t: 'In immer mehr Städten gibt es jetzt eine besondere Bibliothek: die Bibliothek der Dinge. Man leiht dort keine Bücher aus, sondern Werkzeuge und Geräte, zum Beispiel eine Bohrmaschine, eine Nähmaschine oder einen Campingkocher.' },
        { s: 'Moderatorin', t: 'Die Mitgliedschaft kostet zwanzig Euro pro Jahr. Danach kann man ein Gerät eine Woche lang ausleihen. Wer länger braucht, kann einmal verlängern.' },
        { s: 'Moderatorin', t: 'Die Idee kommt aus Schweden und ist gut für die Umwelt: Wer eine Bohrmaschine nur zweimal im Jahr braucht, muss sie nicht kaufen. In Wien gibt es die Bibliothek seit zwei Jahren, und schon jetzt haben mehr als achthundert Familien ein Gerät ausgeliehen.' },
        { s: 'Moderatorin', t: 'Das Projekt hat aber auch ein Problem: Es fehlen Freiwillige. Die Bibliothek sucht Menschen, die am Samstag drei Stunden arbeiten können, zum Beispiel beim Ausgeben und Reparieren der Geräte. Wer helfen möchte, kann sich auf der Internetseite anmelden.' }
      ],
      questions: [
        { n: 11, q: 'Was kann man in der Bibliothek der Dinge ausleihen?', qAr: 'شنو كيقدر الواحد يستلف من مكتبة الأشياء؟', opts: ['Bücher und Zeitungen', 'Werkzeuge und Geräte', 'Fahrräder und Autos'], answer: 1, why: '«Man leiht dort keine Bücher aus, sondern Werkzeuge und Geräte».' },
        { n: 12, q: 'Wie lange kann man ein Gerät ausleihen?', qAr: 'شحال كتقدر تستلف جهاز؟', opts: ['einen Tag', 'eine Woche', 'einen Monat'], answer: 1, why: '«kann man ein Gerät eine Woche lang ausleihen».' },
        { n: 13, q: 'Was kostet die Mitgliedschaft?', qAr: 'شحال كيتكلف الانخراط؟', opts: ['20 Euro pro Jahr', '20 Euro pro Monat', 'nichts'], answer: 0, why: '«Die Mitgliedschaft kostet zwanzig Euro pro Jahr».' },
        { n: 14, q: 'Warum ist die Bibliothek gut für die Umwelt?', qAr: 'علاش المكتبة مفيدة للبيئة؟', opts: ['Weil die Geräte leiser sind.', 'Weil man Geräte nicht kaufen muss, die man selten braucht.', 'Weil sie Solarstrom benutzt.'], answer: 1, why: '«Wer eine Bohrmaschine nur zweimal im Jahr braucht, muss sie nicht kaufen».' },
        { n: 15, q: 'Was fehlt dem Projekt?', qAr: 'شنو ناقص للمشروع؟', opts: ['Geld für neue Geräte', 'Freiwillige, die samstags helfen', 'ein größeres Gebäude'], answer: 1, why: '«Es fehlen Freiwillige … die am Samstag drei Stunden arbeiten können».' }
      ]
    }
  ]
};
