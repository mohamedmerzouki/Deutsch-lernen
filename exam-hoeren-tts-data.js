/* exam-hoeren-tts-data.js — Hören (الاستماع) بصوت Google Translate TTS (آلي)
   ----------------------------------------------------------------------------
   امتحان كامل: 4 أجزاء و30 سؤالاً، ~40 دقيقة، من 100 نقطة والنجاح 60 —
   بنية ورقة ÖSD Zertifikat B1 (ZB1) الرسمية:
     Teil 1: 5 نصوص قصيرة × 2 سؤال = 10 أسئلة (Richtig/Falsch + اختيار من 3)
     Teil 2: نص واحد طويل، 5 أسئلة اختيار من 3
     Teil 3: حوار بين متحدثين، 7 أسئلة Richtig/Falsch
     Teil 4: نقاش إذاعي بثلاثة أشخاص، 8 أسئلة (كل جملة تنسبها لواحد منهم)
   النصوص والأسئلة مكتوبة عندنا، والصوت يُولَّد بـ Google Translate TTS (آلي)
   (SpeechSynthesis) — ما كنستعملوش ولا كنعاودو ننشرو أي تسجيل الخاص بـ غيرنا.

   لماذا ليس صوت ÖSD الرسمي؟ الملف الرسمي موجود غير داخل ZIP لا يعمل في مشغل
   صوت، وحقوق النشر ما كتسمحش لينا نرفعوه. الرابط الرسمي الخاص بـ النموذج موجود تحت
   فـ credit، والصوت البشري الحقيقي موجود فقسم «استماع حقيقي — أصوات رسمية».

   صيغة الجزء:
     { id, teil, title, titleAr, instructions, instructionsAr,
       script: [{ s: اسم المتحدث, t: النص }, ...], questions: [...] }
   صيغة السؤال: { n, q, qAr, opts: [2 أو 3], answer: فهرس, why: شرح عربي في سطر }
   -------------------------------------------------------------------------- */
window.EXAM_HOEREN_TTS = {
  title: 'Hören',
  titleAr: 'الاستماع',
  durationMin: 40,
  maxPoints: 100,
  passPoints: 60,
  totalItems: 30,
  credit: {
    label: 'الصوت هنا آلي (Google Translate TTS) على نصوص كتبناها — ليس تسجيل رسمي. للاستماع للتسجيل الرسمي: نموذج ÖSD Zertifikat B1 على موقع ÖSD.',
    url: 'https://osd.at/portfolio-item/osd-zertifikat-b1-zb1/',
    labelAr: 'ملاحظة: صوت ÖSD الرسمي لا يوجد له رابط مباشر — موجود فقط داخل ZIP. لهذا نستعمل هنا صوتاً آلياً (Google Translate TTS) على نصوص كتبناها، والصوت البشري الحقيقي موجود فقسم «استماع حقيقي».'
  },
  parts: [
    {
      id: 'HT1',
      teil: 1,
      title: 'Teil 1 — Kurze Ansagen und Nachrichten',
      titleAr: 'الجزء 1 — إعلانات ورسائل قصيرة',
      instructions: 'Sie hören fünf kurze Texte. Zu jedem Text gibt es zwei Aufgaben. Wählen Sie die richtige Lösung.',
      instructionsAr: 'سوف تسمع خمسة نصوص قصيرة. لكل نص سؤالان. اختار الجواب الصحيح.',
      script: [
        { s: 'Ansage am Bahnhof', t: 'Achtung, eine Änderung für Reisende nach Salzburg: Der Zug um 14 Uhr 20 fährt heute nicht von Gleis 3, sondern von Gleis 7 ab. Der Zug hat außerdem fünf Minuten Verspätung.' },
        { s: 'Nachricht auf dem Handy', t: 'Hallo Sara, ich bin es, Yassin. Ich komme heute leider zwanzig Minuten später. Mein Bus ist nicht gekommen und ich musste zu Fuß gehen. Warte bitte im Café neben der Bibliothek, ich bestelle uns dann einen Kaffee.' },
        { s: 'Ansage im Supermarkt', t: 'Liebe Kundinnen und Kunden, wir möchten Sie daran erinnern: Unser Markt schließt heute wegen einer Schulung für alle Mitarbeiter schon um 18 Uhr. Morgen sind wir wieder wie gewohnt bis 21 Uhr für Sie da.' },
        { s: 'Ansage am Flughafen', t: 'Information für die Passagiere des Fluges LH 2345 nach Berlin: Der Abflug verschiebt sich um 40 Minuten. Neuer Abflug ist um 19 Uhr 10. Bitte bleiben Sie im Wartebereich.' },
        { s: 'Nachricht von der Arztpraxis', t: 'Guten Tag, hier ist die Praxis Doktor Berger. Ihr Termin am Donnerstag um 16 Uhr muss leider ausfallen, weil die Ärztin krank ist. Wir haben am Freitag um 9 Uhr einen neuen Termin für Sie. Bitte rufen Sie uns zurück.' }
      ],
      questions: [
        { n: 1, q: 'Von welchem Gleis fährt der Zug nach Salzburg heute ab?', qAr: 'من أشمن رصيف سوف يخرج الطرين لسالزبورغ اليوم؟', opts: ['Gleis 3', 'Gleis 7', 'Gleis 14'], answer: 1, why: 'الإعلان كيقول: «nicht von Gleis 3, sondern von Gleis 7».' },
        { n: 2, q: 'Der Zug nach Salzburg hat keine Verspätung.', qAr: 'الطرين الخاص بـ سالزبورغ ما عندو حتى تأخير.', opts: ['Richtig', 'Falsch'], answer: 1, why: '«Der Zug hat außerdem fünf Minuten Verspätung» — موجود تأخير الخاص بـ 5 دقائق.' },
        { n: 3, q: 'Warum kommt Yassin später?', qAr: 'لماذا ياسين سوف يجي متأخر؟', opts: ['Er hat verschlafen.', 'Sein Bus ist nicht gekommen.', 'Er muss noch arbeiten.'], answer: 1, why: 'النص: «Mein Bus ist nicht gekommen und ich musste zu Fuß gehen».' },
        { n: 4, q: 'Yassin möchte, dass Sara im Café auf ihn wartet.', qAr: 'ياسين يريد سارة تسناه فالقافي.', opts: ['Richtig', 'Falsch'], answer: 0, why: '«Warte bitte im Café neben der Bibliothek».' },
        { n: 5, q: 'Wann schließt der Supermarkt heute?', qAr: 'امتى كيسد السوبر ماركت اليوم؟', opts: ['um 18 Uhr', 'um 20 Uhr', 'um 21 Uhr'], answer: 0, why: '«schließt heute … schon um 18 Uhr» — 21 ساعة هي ساعة السد العادية غدا.' },
        { n: 6, q: 'Morgen schließt der Markt auch um 18 Uhr.', qAr: 'غدا حتى هو كيسد السوبر ماركت فـ 18:00.', opts: ['Richtig', 'Falsch'], answer: 1, why: '«Morgen sind wir wieder wie gewohnt bis 21 Uhr für Sie da» — غدا حتى 21:00.' },
        { n: 7, q: 'Was passiert mit dem Flug nach Berlin?', qAr: 'شنو سوف يوقع مع الطيارة الخاص بـ برلين؟', opts: ['Der Flug fällt aus.', 'Der Flug hat 40 Minuten Verspätung.', 'Der Flug startet früher.'], answer: 1, why: '«Der Abflug verschiebt sich um 40 Minuten» — تأخير، ليس إلغاء.' },
        { n: 8, q: 'Der neue Abflug ist um 19 Uhr 10.', qAr: 'وقت الإقلاع الجديد هو 19:10.', opts: ['Richtig', 'Falsch'], answer: 0, why: '«Neuer Abflug ist um 19 Uhr 10».' },
        { n: 9, q: 'Wann ist der neue Termin in der Praxis?', qAr: 'امتى هو الموعد الجديد في العيادة؟', opts: ['am Donnerstag um 16 Uhr', 'am Freitag um 9 Uhr', 'am Montag um 8 Uhr'], answer: 1, why: '«Wir haben am Freitag um 9 Uhr einen neuen Termin für Sie».' },
        { n: 10, q: 'Warum fällt der Termin am Donnerstag aus?', qAr: 'لماذا تطيح الموعد الخاص بـ الخميس؟', opts: ['Weil die Ärztin krank ist.', 'Weil die Praxis umzieht.', 'Weil der Patient keine Zeit hat.'], answer: 0, why: '«weil die Ärztin krank ist».' }
      ]
    },
    {
      id: 'HT2',
      teil: 2,
      title: 'Teil 2 — Ein längerer Text (Radiofeature)',
      titleAr: 'الجزء 2 — نص طويل (ريبورتاج إذاعي)',
      instructions: 'Sie hören einen längeren Text. Zu dem Text gibt es fünf Aufgaben. Wählen Sie die richtige Lösung a, b oder c.',
      instructionsAr: 'سوف تسمع نصاً طويلاً واحداً، وعليه خمسة أسئلة. اختار الجواب الصحيح a أو b أو c.',
      script: [
        { s: 'Radiofeature: Bibliothek der Dinge', t: 'In der Stadtbibliothek von Freiburg gibt es seit zwei Jahren eine besondere Abteilung: die Bibliothek der Dinge. Man leiht dort keine Bücher aus, sondern Werkzeuge und Geräte. Wer eine Bohrmaschine nur zweimal im Jahr braucht, muss sie nicht kaufen, sondern kann sie eine Woche lang ausleihen. Im Regal stehen außerdem eine Nähmaschine, ein Projektor für Filmabende, Campinggeschirr und sogar ein Keyboard. Die Mitgliedschaft kostet zwanzig Euro pro Jahr. Am Anfang kamen vor allem junge Familien, heute nutzen auch viele ältere Menschen das Angebot. Besonders gefragt sind im Frühling Gartengeräte. Die Bibliothek will das Projekt jetzt ausweiten, denn es fehlen Freiwillige, die am Samstag drei Stunden arbeiten können, um die Geräte zu prüfen und zu reparieren. Die Leiterin sagt: „Wir wollen keine Konkurrenz zum Fachhandel sein. Wir wollen, dass Dinge geteilt werden und nicht in der Garage verstauben.“' }
      ],
      questions: [
        { n: 11, q: 'Was kann man in der Bibliothek der Dinge ausleihen?', qAr: 'شنو كيقدر الواحد يستلف من مكتبة الأشياء؟', opts: ['Bücher und Zeitungen', 'Werkzeuge und Geräte', 'Fahrräder und Autos'], answer: 1, why: '«Man leiht dort keine Bücher aus, sondern Werkzeuge und Geräte».' },
        { n: 12, q: 'Wie lange kann man ein Gerät ausleihen?', qAr: 'كم كتقدر تستلف جهاز؟', opts: ['einen Tag', 'eine Woche', 'einen Monat'], answer: 1, why: '«kann sie eine Woche lang ausleihen».' },
        { n: 13, q: 'Was kostet die Mitgliedschaft?', qAr: 'كم كيتكلف الانخراط؟', opts: ['20 Euro pro Jahr', '20 Euro pro Monat', 'nichts'], answer: 0, why: '«Die Mitgliedschaft kostet zwanzig Euro pro Jahr».' },
        { n: 14, q: 'Warum ist die Bibliothek gut für die Umwelt?', qAr: 'لماذا المكتبة مفيدة للبيئة؟', opts: ['Weil die Geräte leiser sind.', 'Weil man Geräte nicht kaufen muss, die man selten braucht.', 'Weil sie Solarstrom benutzt.'], answer: 1, why: '«Wer eine Bohrmaschine nur zweimal im Jahr braucht, muss sie nicht kaufen».' },
        { n: 15, q: 'Was fehlt dem Projekt?', qAr: 'شنو ناقص للمشروع؟', opts: ['Geld für neue Geräte', 'Freiwillige, die samstags helfen', 'ein größeres Gebäude'], answer: 1, why: '«es fehlen Freiwillige, die am Samstag drei Stunden arbeiten können».' }
      ]
    },
    {
      id: 'HT3',
      teil: 3,
      title: 'Teil 3 — Ein Gespräch',
      titleAr: 'الجزء 3 — حوار',
      instructions: 'Sie hören ein Gespräch zwischen zwei Personen. Sie hören das Gespräch einmal. Entscheiden Sie: Sind die Aussagen richtig oder falsch?',
      instructionsAr: 'سوف تسمع حواراً بين شخصين. قرر هل كل جملة صحيحة ولا خاطئة.',
      script: [
        { s: 'Frau Weber', t: 'Herr Yilmaz, haben Sie einen Moment? Es geht um Ihren Urlaubsantrag.' },
        { s: 'Herr Yilmaz', t: 'Ja, natürlich. Ich möchte im August drei Wochen frei nehmen, am liebsten ab dem 5.' },
        { s: 'Frau Weber', t: 'Im August ist es schwierig. Zwei Kolleginnen sind auch im Urlaub, und wir haben gerade die meisten Bestellungen.' },
        { s: 'Herr Yilmaz', t: 'Das wusste ich nicht. Ich habe schon Flüge gebucht.' },
        { s: 'Frau Weber', t: 'Können Sie die Flüge umbuchen? Im September wäre es viel besser. Da ist es ruhiger, und Sie können länger wegbleiben.' },
        { s: 'Herr Yilmaz', t: 'September wäre auch für meine Familie in Ordnung. Aber ich brauche trotzdem eine Woche im Juli, weil mein Bruder heiratet.' },
        { s: 'Frau Weber', t: 'Eine Woche im Juli geht. Dann nehmen Sie zwei Wochen im September und eine Woche im Juli. Aber vorher müssen Sie noch jemanden für Ihre Aufgaben einarbeiten.' },
        { s: 'Herr Yilmaz', t: 'Gut, das mache ich nächste Woche mit Frau Klein. Und wer unterschreibt den Antrag?' },
        { s: 'Frau Weber', t: 'Ich unterschreibe ihn, sobald der neue Plan im System steht.' }
      ],
      questions: [
        { n: 16, q: 'Herr Yilmaz möchte ursprünglich im August Urlaub nehmen.', qAr: 'السيد يلماز فالأصل يريد ياخد العطلة فغشت.', opts: ['Richtig', 'Falsch'], answer: 0, why: '«Ich möchte im August drei Wochen frei nehmen».' },
        { n: 17, q: 'Im August haben nur wenige Kollegen Urlaub.', qAr: 'فغشت غير شوية الخاص بـ الزملاء الذي كياخدو العطلة.', opts: ['Richtig', 'Falsch'], answer: 1, why: '«Zwei Kolleginnen sind auch im Urlaub» — يعني موجودة آخرين.' },
        { n: 18, q: 'Herr Yilmaz hat noch keine Flüge gebucht.', qAr: 'السيد يلماز مازال ما حجزش الطيارات.', opts: ['Richtig', 'Falsch'], answer: 1, why: '«Ich habe schon Flüge gebucht» — حجزهم من قبل.' },
        { n: 19, q: 'Frau Weber schlägt September vor.', qAr: 'السيدة فيبر كتقترح شتنبر.', opts: ['Richtig', 'Falsch'], answer: 0, why: '«Im September wäre es viel besser».' },
        { n: 20, q: 'Herr Yilmaz braucht im Juli eine Woche frei.', qAr: 'السيد يلماز محتاج أسبوع عطلة فـ يوليوز.', opts: ['Richtig', 'Falsch'], answer: 0, why: '«ich brauche trotzdem eine Woche im Juli, weil mein Bruder heiratet».' },
        { n: 21, q: 'Am Ende nimmt Herr Yilmaz insgesamt drei Wochen Urlaub.', qAr: 'فالأخير، مجموع العطلة الخاص بـ السيد يلماز ثلاثة أسابيع.', opts: ['Richtig', 'Falsch'], answer: 0, why: 'أسبوعان فشتنبر + أسبوع فيوليوز = ثلاثة أسابيع.' },
        { n: 22, q: 'Herr Yilmaz muss vor dem Urlaub niemanden einarbeiten.', qAr: 'السيد يلماز ما خاصوش يكوّن حتى شي حد قبل العطلة.', opts: ['Richtig', 'Falsch'], answer: 1, why: '«müssen Sie noch jemanden für Ihre Aufgaben einarbeiten».' }
      ]
    },
    {
      id: 'HT4',
      teil: 4,
      title: 'Teil 4 — Ein Radiogespräch mit drei Personen',
      titleAr: 'الجزء 4 — نقاش إذاعي بثلاثة أشخاص',
      instructions: 'Sie hören ein Radiogespräch mit drei Personen. Zu jeder Aussage sagen Sie, welche Person sie macht: Frau Aydin, Herr Brandt oder Frau Cizek.',
      instructionsAr: 'سوف تسمع نقاشاً إذاعياً بثلاثة أشخاص. لكل جملة، نسبها لصاحبها: Frau Aydin ولا Herr Brandt ولا Frau Cizek.',
      script: [
        { s: 'Moderatorin', t: 'Willkommen bei „Stadtgespräch“. Heute geht es um die autofreie Innenstadt. Bei mir sind Frau Aydin, die ein Schuhgeschäft in der Altstadt führt, Herr Brandt vom Verkehrsplanungsbüro und Frau Cizek, die seit zwanzig Jahren in der Altstadt wohnt.' },
        { s: 'Frau Aydin', t: 'Ich bin ehrlich: Am Anfang war ich dagegen. Ich hatte Angst, dass ohne Parkplätze niemand mehr kommt. Aber die letzten sechs Monate haben das Gegenteil gezeigt. Die Leute kommen mit dem Bus, und sie bleiben länger. Mein Umsatz ist um zehn Prozent gestiegen.' },
        { s: 'Herr Brandt', t: 'Die Zahlen bestätigen das. Wir haben die Luftqualität gemessen: Die Werte sind deutlich besser als vorher. Wichtig ist aber, dass die Busse häufiger fahren. Ohne einen Zehn-Minuten-Takt funktioniert das Modell nicht.' },
        { s: 'Frau Cizek', t: 'Für mich ist die Ruhe der größte Gewinn. Früher habe ich nachts die Autos gehört, jetzt höre ich die Vögel. Aber es gibt ein Problem: Die Lieferanten halten einfach in der zweiten Reihe, und morgens ist es chaotisch.' },
        { s: 'Frau Aydin', t: 'Das stimmt, die Lieferzeiten sind schwierig. Wir brauchen zwei feste Zeitfenster am Morgen, sonst verlieren wir die Waren.' },
        { s: 'Herr Brandt', t: 'Wir arbeiten an einer Lösung mit Sammelstellen am Rand der Altstadt. Die Waren werden dann mit kleinen Elektrofahrzeugen gebracht. Das testen wir ab März.' },
        { s: 'Frau Cizek', t: 'Ich hätte gern mehr Bäume und Bänke. Der Platz vor der Kirche ist jetzt leer, da könnte man etwas machen.' },
        { s: 'Moderatorin', t: 'Das waren viele Themen. Vielen Dank an alle drei.' }
      ],
      questions: [
        { n: 23, q: 'Wer war am Anfang gegen die autofreie Innenstadt?', qAr: 'شكون كان ضد المدينة بلا كرهبات فالبداية؟', opts: ['Frau Aydin', 'Herr Brandt', 'Frau Cizek'], answer: 0, why: '«Am Anfang war ich dagegen» — كتقولها Frau Aydin.' },
        { n: 24, q: 'Wer sagt, dass der Umsatz gestiegen ist?', qAr: 'شكون كيقول أن المدخول طلع؟', opts: ['Frau Aydin', 'Herr Brandt', 'Frau Cizek'], answer: 0, why: '«Mein Umsatz ist um zehn Prozent gestiegen» — Frau Aydin.' },
        { n: 25, q: 'Wer hat die Luftqualität gemessen?', qAr: 'شكون قاس جودة الهواء؟', opts: ['Frau Aydin', 'Herr Brandt', 'Frau Cizek'], answer: 1, why: '«Wir haben die Luftqualität gemessen» — Herr Brandt.' },
        { n: 26, q: 'Wer verlangt einen Zehn-Minuten-Takt für die Busse?', qAr: 'شكون كيطالب بأن الباصات تجي كل 10 دقائق؟', opts: ['Frau Aydin', 'Herr Brandt', 'Frau Cizek'], answer: 1, why: '«Ohne einen Zehn-Minuten-Takt funktioniert das Modell nicht» — Herr Brandt.' },
        { n: 27, q: 'Wer freut sich über die Ruhe in der Nacht?', qAr: 'شكون فرحان بالسكون فالليل؟', opts: ['Frau Aydin', 'Herr Brandt', 'Frau Cizek'], answer: 2, why: '«Für mich ist die Ruhe der größte Gewinn» — Frau Cizek.' },
        { n: 28, q: 'Wer kritisiert die Lieferanten, die in der zweiten Reihe halten?', qAr: 'شكون كينتقد الشوفورين الذي كيوقفو فالخط الثاني؟', opts: ['Frau Aydin', 'Herr Brandt', 'Frau Cizek'], answer: 2, why: '«Die Lieferanten halten einfach in der zweiten Reihe» — Frau Cizek.' },
        { n: 29, q: 'Wer möchte zwei feste Zeitfenster für Lieferungen?', qAr: 'شكون يريد جوج أوقات ثابتة للتوصيل؟', opts: ['Frau Aydin', 'Herr Brandt', 'Frau Cizek'], answer: 0, why: '«Wir brauchen zwei feste Zeitfenster am Morgen» — Frau Aydin.' },
        { n: 30, q: 'Wer möchte mehr Bäume und Bänke?', qAr: 'شكون يريد زيادة الشجر والبنكات؟', opts: ['Frau Aydin', 'Herr Brandt', 'Frau Cizek'], answer: 2, why: '«Ich hätte gern mehr Bäume und Bänke» — Frau Cizek.' }
      ]
    }
  ]
};
