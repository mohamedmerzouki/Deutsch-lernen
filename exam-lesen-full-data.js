/* exam-lesen-full-data.js — Lesen كامل على شكل ورقة ÖSD Zertifikat B1
   ----------------------------------------------------------------------------
   بنية الورقة الحقيقية (مصدرها مواد ÖSD الرسمية: 5 أجزاء، 30 سؤالاً، 65 دقيقة،
   والنجاح 60 من 100 أي 18 سؤالاً صحيحاً):
     Teil 1: نص شخصي (مدونة/بريد) — 6 أسئلة Richtig/Falsch        (الأسئلة 1–6)
     Teil 2: نصان صحفيان — 3 أسئلة اختيار من 3 لكل نص             (الأسئلة 7–12)
     Teil 3: 7 حالات + 10 إعلانات صغيرة (a–j) — لكل حالة إعلانة واحدة،
             وحالة واحدة بلا إعلانة مناسبة (الجواب 0)              (الأسئلة 13–19)
     Teil 4: 7 تعليقات قراء — هل الشخص مع الاقتراح (Ja) أم ضده (Nein)؟ (الأسئلة 20–26)
     Teil 5: نص قوانين (Hausordnung) — 4 أسئلة اختيار من 3        (الأسئلة 27–30)
   الأسئلة والنصوص مكتوبة عندنا للتدريب على مستوى B1، ليس نسخة رسمية من ÖSD.
   كل سؤال فيه: الجواب الصحيح + شرح عربي في سطر واحد (why).

   صيغة السؤال:
     { n: رقم السؤال، q: نص السؤال بالألمانية، qAr: ترجمته، answer، why، text?: نص خاص بالسؤال }
   answer:
     - في أسئلة Richtig/Falsch: true أو false
     - في أسئلة الاختيار: فهرس الجواب في opts (0، 1، 2)
     - في أسئلة الإعلانات (select): مفتاح الإعلانة مثل 'h'، أو '0' إذا ما كانتش إعلانة مناسبة
   -------------------------------------------------------------------------- */
window.EXAM_LESEN_FULL = {
  title: 'Lesen',
  titleAr: 'القراءة',
  durationMin: 65,
  maxPoints: 100,
  passPoints: 60,
  totalItems: 30,
  instructionsAr: '5 أجزاء و30 سؤالاً في 65 دقيقة. لكل سؤال جواب صحيح واحد فقط. تقدر تبدا من أي جزء أردت.',
  parts: [
    /* ================= Teil 1 ================= */
    {
      id: 'LF1',
      teil: 1,
      type: 'tf',
      title: 'Teil 1 — Blog: Mein erster Monat in Graz',
      titleAr: 'الجزء 1 — مدونة: شهري الأول في غراتس',
      instructions: 'Lesen Sie den Text und die Aufgaben 1 bis 6. Sind die Aussagen richtig oder falsch?',
      instructionsAr: 'اقرأ النص والأسئلة من 1 إلى 6، وقرر: الجملة صحيحة أم خاطئة؟',
      text:
        'Mein erster Monat in Graz\n\n' +
        'Vor fünf Wochen bin ich von Casablanca nach Graz gezogen, weil ich hier eine Ausbildung als Hotelkauffrau mache. Am Anfang war alles schwierig: Die Wohnung war klein, die Möbel fehlten, und ich habe fast nichts verstanden, wenn die Leute schnell gesprochen haben. In der ersten Woche habe ich fast jeden Abend Nudeln gegessen, weil ich den Supermarkt in meiner Straße nicht gefunden habe. Heute lache ich darüber.\n\n' +
        'Die Arbeit im Hotel gefällt mir besser, als ich gedacht habe. Ich arbeite von Dienstag bis Samstag, meistens von 7 bis 15 Uhr. Am Anfang hatte ich Angst vor den Telefongesprächen, denn viele Gäste sprechen Dialekt. Meine Kollegin Eva hat mir geholfen: Sie hat mir jeden Tag drei neue Wörter beigebracht, und ich habe sie abends in ein Heft geschrieben. Jetzt verstehe ich schon fast alles.\n\n' +
        'Das Schwierigste ist für mich der Dialekt in der Küche. Die Köche sagen „Erdapfel“ und nicht „Kartoffel“, und das hat mich am Anfang sehr verwirrt. Meine Deutschlehrerin in Marokko hat mir das nie erklärt.\n\n' +
        'Am Wochenende bin ich oft müde und bleibe zu Hause. Nur sonntags gehe ich mit Eva wandern. Sie kennt viele Wege in den Bergen, und die Luft ist dort so klar, dass ich manchmal vergesse, dass ich am Montag arbeiten muss. Nächsten Monat beginnt mein Deutschkurs B1. Ich hoffe, dass ich dann auch die Briefe von der Versicherung verstehe — die sind nämlich noch ein Rätsel für mich.',
      questions: [
        {
          n: 1,
          q: 'Amina lebt seit fünf Wochen in Graz.',
          qAr: 'أمينة كتعيش في غراتس من خمسة أسابيع.',
          answer: true,
          why: 'النص كيقول في السطر الأول: «Vor fünf Wochen bin ich … nach Graz gezogen».'
        },
        {
          n: 2,
          q: 'In der ersten Woche hat sie oft im Restaurant gegessen.',
          qAr: 'في الأسبوع الأول كانت كتأكل كثيراً في المطاعم.',
          answer: false,
          why: 'النص كيقول كانت كتأكل النودلز في الدار لأن ما لقاوش السوبر ماركت، لا يوجد أي ذكر للمطاعم.'
        },
        {
          n: 3,
          q: 'Sie arbeitet von Montag bis Freitag.',
          qAr: 'كتخدم من الاثنين حتى الجمعة.',
          answer: false,
          why: 'النص كيقول: «Ich arbeite von Dienstag bis Samstag» — من الثلاثاء حتى السبت.'
        },
        {
          n: 4,
          q: 'Eva hat ihr geholfen, neue Wörter zu lernen.',
          qAr: 'إيفا عاونتها لكي تتعلم كلمات جديدة.',
          answer: true,
          why: 'النص كيقول: «Sie hat mir jeden Tag drei neue Wörter beigebracht».'
        },
        {
          n: 5,
          q: 'Der Dialekt in der Küche war am Anfang kein Problem für sie.',
          qAr: 'اللهجة في المطبخ ما كانتش مشكل ليها في الأول.',
          answer: false,
          why: 'النص كيقول بالعكس: «das hat mich am Anfang sehr verwirrt» — كانت كتخلطها.'
        },
        {
          n: 6,
          q: 'Nächsten Monat beginnt sie einen Deutschkurs.',
          qAr: 'الشهر الجاي سوف تبدا دورة في الألمانية.',
          answer: true,
          why: 'النص كيقول: «Nächsten Monat beginnt mein Deutschkurs B1».'
        }
      ]
    },

    /* ================= Teil 2 ================= */
    {
      id: 'LF2A',
      teil: 2,
      type: 'mc',
      title: 'Teil 2 — Text A: Freie Fahrt für Lehrlinge',
      titleAr: 'الجزء 2 — النص A: تنقل مجاني للمتدربين',
      instructions: 'Lesen Sie den Text und die Aufgaben 7 bis 9. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      instructionsAr: 'اقرأ النص والأسئلة 7 حتى 9، واختار الجواب الصحيح a أو b أو c.',
      text:
        'Freie Fahrt für Lehrlinge\n\n' +
        'Seit dem 1. September fahren alle Lehrlinge in Linz kostenlos mit Bus und Straßenbahn. Die Stadt will damit Jugendliche unterstützen, die während der Ausbildung wenig Geld haben. Wer in Ausbildung ist, meldet sich einmal online an und bekommt die Fahrkarte dann mit der Post. Bisher haben sich rund 3.000 Jugendliche angemeldet, das ist etwa ein Drittel aller Lehrlinge in der Stadt.\n\n' +
        'Kritik kommt von den Verkehrsbetrieben. Sie verlieren durch die Aktion jedes Jahr etwa zwei Millionen Euro, und die Stadt zahlt nur die Hälfte davon zurück. Trotzdem will der Stadtrat das Angebot in zwei Jahren auf alle Schülerinnen und Schüler ausweiten. Ob das Geld dafür reicht, ist noch offen.',
      questions: [
        {
          n: 7,
          q: 'Wer kann kostenlos mit Bus und Straßenbahn fahren?',
          qAr: 'شكون الذي كيقدر يركب البوس والطرامواي بالمجان؟',
          opts: ['alle Schülerinnen und Schüler in Linz', 'Lehrlinge in Linz', 'alle Jugendlichen unter 18 Jahren'],
          answer: 1,
          why: 'النص كيهضر على «alle Lehrlinge in Linz» — المتدربين فقط، ليس كل التلاميذ ولا كل الشباب.'
        },
        {
          n: 8,
          q: 'Wie bekommt man die Fahrkarte?',
          qAr: 'كيف كيتاخد تيكي التنقل؟',
          opts: ['Man holt sie im Rathaus ab.', 'Man meldet sich online an und bekommt sie mit der Post.', 'Man kauft sie beim Busfahrer.'],
          answer: 1,
          why: 'النص: «meldet sich einmal online an und bekommt die Fahrkarte dann mit der Post».'
        },
        {
          n: 9,
          q: 'Was ist ein Problem für die Verkehrsbetriebe?',
          qAr: 'شنو هو المشكل الخاص بـ شركة النقل؟',
          opts: ['Es fahren zu viele Busse.', 'Sie verlieren Geld durch die Aktion.', 'Die Lehrlinge beschweren sich oft.'],
          answer: 1,
          why: 'النص: «Sie verlieren durch die Aktion jedes Jahr etwa zwei Millionen Euro».'
        }
      ]
    },
    {
      id: 'LF2B',
      teil: 2,
      type: 'mc',
      title: 'Teil 2 — Text B: Vier Tage arbeiten, drei Tage frei',
      titleAr: 'الجزء 2 — النص B: أربعة أيام خدمة وثلاثة أيام راحة',
      instructions: 'Lesen Sie den Text und die Aufgaben 10 bis 12. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      instructionsAr: 'اقرأ النص والأسئلة 10 حتى 12، واختار الجواب الصحيح a أو b أو c.',
      text:
        'Kürzer arbeiten, gleich viel verdienen\n\n' +
        'Die Firma Holzbau Ritter in Vorarlberg testet seit Januar die Vier-Tage-Woche. Die 24 Mitarbeiterinnen und Mitarbeiter arbeiten nur noch vier Tage pro Woche, bekommen aber denselben Lohn wie vorher. Dafür ist jeder Arbeitstag länger: Statt acht Stunden bleiben die meisten neun Stunden im Betrieb.\n\n' +
        'Der Chef, Martin Ritter, ist zufrieden. „Am Anfang hatten wir Angst, dass wir weniger schaffen. Aber die Leute sind konzentrierter, und niemand fehlt mehr ohne Grund.“ Auch die Zahl der Krankmeldungen ist um ein Drittel gesunken.\n\n' +
        'Nicht alle sind glücklich. Zwei Mitarbeiter sagen, dass sie abends zu müde für ihre Familien sind. Nach einem Jahr will die Firma entscheiden, ob die Vier-Tage-Woche bleibt. Andere Betriebe in der Region haben schon Interesse angemeldet.',
      questions: [
        {
          n: 10,
          q: 'Wie viel verdienen die Mitarbeiter jetzt?',
          qAr: 'كم كيخلصو المستخدمين دابا؟',
          opts: ['weniger als vorher', 'gleich viel wie vorher', 'mehr als vorher'],
          answer: 1,
          why: 'النص: «bekommen aber denselben Lohn wie vorher» — نفس الأجر، غير الأيام قلّت.'
        },
        {
          n: 11,
          q: 'Warum ist der Chef zufrieden?',
          qAr: 'لماذا الشيف راضي؟',
          opts: ['Die Firma hat viele neue Mitarbeiter gefunden.', 'Die Mitarbeiter arbeiten konzentrierter und sind seltener krank.', 'Alle arbeiten nur noch acht Stunden am Tag.'],
          answer: 1,
          why: 'النص: «die Leute sind konzentrierter» و«die Zahl der Krankmeldungen ist um ein Drittel gesunken».'
        },
        {
          n: 12,
          q: 'Was sagen zwei Mitarbeiter?',
          qAr: 'شنو قالو جوج من المستخدمين؟',
          opts: ['Sie möchten mehr Geld.', 'Sie sind abends zu müde für ihre Familien.', 'Sie wollen wieder fünf Tage arbeiten.'],
          answer: 1,
          why: 'النص: «dass sie abends zu müde für ihre Familien sind».'
        }
      ]
    },

    /* ================= Teil 3 ================= */
    {
      id: 'LF3',
      teil: 3,
      type: 'select',
      title: 'Teil 3 — Situationen und Anzeigen',
      titleAr: 'الجزء 3 — حالات وإعلانات',
      instructions: 'Lesen Sie die Situationen 13 bis 19 und die Anzeigen a bis j. Welche Anzeige passt zu welcher Situation? Jede Anzeige können Sie nur einmal verwenden. Die Anzeige aus dem Beispiel ist schon vergeben. Wenn keine Anzeige passt, wählen Sie 0.',
      instructionsAr: 'اقرأ الحالات من 13 إلى 19 والإعلانات من a إلى j. أشمن إعلانة كتناسب كل حالة؟ كل إعلانة تُستخدم مرة واحدة. إعلانة المثال مستعملة. إذا ما كانتش إعلانة مناسبة، اختار 0.',
      exampleAdKey: 'b',
      example: {
        n: 0,
        q: 'Beispiel: Herr Novak möchte einen Deutschkurs für Anfänger machen.',
        qAr: 'مثال: السيد نوفاك يريد يدير دورة ألمانية للمبتدئين.',
        answer: 'b',
        why: 'الإعلانة b هي دورة A1 للمبتدئين — هذه مثال محلول، ما تُحسبش في النقط.'
      },
      ads: [
        { key: 'a', text: 'Sprachcafé im Nachbarschaftszentrum: jeden Mittwoch von 18 bis 20 Uhr. Wer schon etwas Deutsch spricht, kann hier gratis üben. Ohne Anmeldung.' },
        { key: 'b', text: 'Deutschkurs A1 für Anfänger: Montag und Donnerstag, 18 bis 19.30 Uhr. 90 Euro pro Monat. Anmeldung im Büro.' },
        { key: 'c', text: 'Fahrradwerkstatt „Speiche“: Reparatur ab 15 Euro, Dienstag bis Freitag 14 bis 18 Uhr. Ersatzteile auf Lager.' },
        { key: 'd', text: 'Second-Hand-Laden „Kleiderkammer“: Kleidung für Erwachsene und Kinder, Montag bis Samstag 9 bis 17 Uhr. Alles unter 10 Euro.' },
        { key: 'e', text: 'Laufgruppe im Stadtpark: jeden Samstag um 9 Uhr, ohne Anmeldung. Für Anfänger und Fortgeschrittene. Erste Stunde gratis.' },
        { key: 'f', text: 'Nachhilfe in Mathe und Deutsch für Schüler der 5. bis 9. Klasse: 20 Euro pro Stunde, auch am Wochenende.' },
        { key: 'g', text: 'Computerkurs für Seniorinnen und Senioren: Dienstag 10 bis 12 Uhr im Gemeindehaus. E-Mails, Fotos und Internet. 5 Euro pro Termin.' },
        { key: 'h', text: 'Möbel zu verschenken: Sofa, Tisch und zwei Stühle. Nur Selbstabholung am Wochenende im 4. Bezirk.' },
        { key: 'i', text: 'Chor „Bunt“ sucht neue Sängerinnen und Sänger: jeden Donnerstag 19 Uhr, keine Notenkenntnisse nötig.' },
        { key: 'j', text: 'Reparaturcafé im Jugendzentrum: Samstag 10 bis 13 Uhr. Kleine Elektrogeräte, Fahrräder und Kleidung. Wir helfen beim Reparieren, kostenlos.' }
      ],
      questions: [
        {
          n: 13,
          q: 'Youssef zieht in eine neue Wohnung und braucht ein Sofa. Er hat im Moment fast kein Geld.',
          qAr: 'يوسف كينتقل لدار جديدة ومحتاج صوفا. الآن ما عندوش فلوس.',
          answer: 'h',
          why: 'الإعلانة h فيها صوفا وطابلة وكراسي بالمجان، غير خاصك تمشي تجيبهم.'
        },
        {
          n: 14,
          q: 'Fatima möchte mehr Deutsch sprechen. Sie hat kein Geld für einen Kurs und möchte nicht allein lernen.',
          qAr: 'فاطمة باغية تهضر الألمانية أكثر. ما عندهاش فلوس لدورة وما باغياش تتعلم بوحدها.',
          answer: 'a',
          why: 'الإعلانة a: Sprachcafé بالمجان لكل من كيهضر شوية ألمانية، بلا تسجيل.'
        },
        {
          n: 15,
          q: 'Der Reißverschluss an Karims Jacke ist kaputt. Er möchte die Jacke reparieren lassen und wenig bezahlen.',
          qAr: 'السحاب الخاص بـ الجاكيط الخاص بـ كريم تخرب. يريد يصلح الجاكيط ويخلص شوية.',
          answer: 'j',
          why: 'الإعلانة j: Reparaturcafé كيعاون في إصلاح الملابس بالمجان نهار السبت.'
        },
        {
          n: 16,
          q: 'Leila möchte am Wochenende Sport machen. Sie ist noch nie gelaufen und will mit anderen zusammen anfangen.',
          qAr: 'ليلى باغية تدير رياضة في نهاية الأسبوع. عمرها ما جرات وباغية تبدا مع ناس آخرين.',
          answer: 'e',
          why: 'الإعلانة e: مجموعة الجري نهار السبت، للمبتدئين، بلا تسجيل.'
        },
        {
          n: 17,
          q: 'Omar ist 68 Jahre alt. Er möchte lernen, wie man E-Mails schreibt und Fotos verschickt.',
          qAr: 'عمر عندو 68 عام. يريد يتعلم كيف يكتب الإيميلات ويصيفط التصاور.',
          answer: 'g',
          why: 'الإعلانة g: دورة حاسوب للمتقاعدين، فيها الإيميل والتصاور والإنترنت.'
        },
        {
          n: 18,
          q: 'Saras Fahrrad hat einen platten Reifen. Sie braucht eine Werkstatt in der Nähe.',
          qAr: 'البنكة الخاص بـ سارة خاوية. كتقلب على ورشة قريبة.',
          answer: 'c',
          why: 'الإعلانة c: ورشة الدراجات، الإصلاح من 15 يورو.'
        },
        {
          n: 19,
          q: 'Ali sucht eine kleine Wohnung mit Balkon für seine Familie, höchstens 500 Euro pro Monat.',
          qAr: 'علي كيقلب على دار صغيرة فيها بلكون لعائلته، بحد أقصى 500 يورو في الشهر.',
          answer: '0',
          why: 'ما كايناش إعلانة الخاص بـ السكن — كل الإعلانات دورات وخدمات وحوايج، إذن الجواب 0.'
        }
      ]
    },

    /* ================= Teil 4 ================= */
    {
      id: 'LF4',
      teil: 4,
      type: 'mc',
      title: 'Teil 4 — Meinungen: Handyverbot in der Schule',
      titleAr: 'الجزء 4 — آراء: منع الهاتف في المدرسة',
      instructions: 'Lesen Sie die Texte 20 bis 26. Ist die Person für das Handyverbot (Ja) oder dagegen (Nein)?',
      instructionsAr: 'اقرأ التعليقات 20 حتى 26 وقرر: الشخص مع منع الهاتف (Ja) ولا ضدو (Nein)؟',
      intro:
        'Eine Schule in Wien hat beschlossen: Ab dem nächsten Jahr sind Handys im ganzen Gebäude verboten. Die Schülerinnen und Schüler geben ihre Geräte morgens ab und bekommen sie nach dem Unterricht zurück. Leserinnen und Leser haben dazu geschrieben.',
      questions: [
        {
          n: 20,
          text: 'Ich bin Lehrerin an einer Mittelschule. Seit wir die Handys einsammeln, reden die Kinder in der Pause wieder miteinander. Für mich ist das Verbot ein Gewinn.',
          q: 'Ist die Person für das Handyverbot?',
          qAr: 'هل الشخص مع منع الهاتف؟',
          opts: ['Ja', 'Nein'],
          answer: 0,
          why: 'المعلمة كتقول «Für mich ist das Verbot ein Gewinn» — مع المنع.'
        },
        {
          n: 21,
          text: 'Meine Tochter ist 14. Ich verstehe die Angst der Schule, aber ein totales Verbot löst kein Problem. Man muss den Kindern zeigen, wie sie das Handy vernünftig benutzen.',
          q: 'Ist die Person für das Handyverbot?',
          qAr: 'هل الشخص مع منع الهاتف؟',
          opts: ['Ja', 'Nein'],
          answer: 1,
          why: 'كيقول «ein totales Verbot löst kein Problem» — ضد المنع الكامل.'
        },
        {
          n: 22,
          text: 'Endlich! In unserem Büro ist es auch nicht anders: Wer ständig aufs Handy schaut, arbeitet schlechter. Warum sollte das in der Schule anders sein?',
          q: 'Ist die Person für das Handyverbot?',
          qAr: 'هل الشخص مع منع الهاتف؟',
          opts: ['Ja', 'Nein'],
          answer: 0,
          why: '«Endlich!» وكيقارن مع الشغل — مع المنع.'
        },
        {
          n: 23,
          text: 'Ich habe Angst, meine Tochter nicht zu erreichen, wenn etwas passiert. Ein Verbot in der Pause wäre genug, aber nicht den ganzen Tag.',
          q: 'Ist die Person für das Handyverbot?',
          qAr: 'هل الشخص مع منع الهاتف؟',
          opts: ['Ja', 'Nein'],
          answer: 1,
          why: 'يريد منع في الاستراحة فقط ليس النهار كامل — ضد المنع الكامل.'
        },
        {
          n: 24,
          text: 'Wir haben es drei Monate getestet. Die Noten sind nicht besser geworden, aber die Schüler sind ruhiger. Deshalb finde ich das Verbot richtig.',
          q: 'Ist die Person für das Handyverbot?',
          qAr: 'هل الشخص مع منع الهاتف؟',
          opts: ['Ja', 'Nein'],
          answer: 0,
          why: 'واخا النقط ما تحسناتش، كيقول «finde ich das Verbot richtig» — مع المنع.'
        },
        {
          n: 25,
          text: 'Mein Sohn braucht das Handy für den Bus und für den Stundenplan. Wenn er es morgens abgeben muss, weiß ich nicht, wie er nach Hause findet.',
          q: 'Ist die Person für das Handyverbot?',
          qAr: 'هل الشخص مع منع الهاتف؟',
          opts: ['Ja', 'Nein'],
          answer: 1,
          why: 'خايفة الولد ما يلقاش الطريق للدار — ضد المنع.'
        },
        {
          n: 26,
          text: 'Es ist Aufgabe der Eltern, nicht der Schule. Ich möchte selbst entscheiden, wann mein Kind sein Handy benutzt.',
          q: 'Ist die Person für das Handyverbot?',
          qAr: 'هل الشخص مع منع الهاتف؟',
          opts: ['Ja', 'Nein'],
          answer: 1,
          why: 'يريد هو الذي يقرر ليس المدرسة — ضد المنع.'
        }
      ]
    },

    /* ================= Teil 5 ================= */
    {
      id: 'LF5',
      teil: 5,
      type: 'mc',
      title: 'Teil 5 — Hausordnung',
      titleAr: 'الجزء 5 — قوانين العمارة',
      instructions: 'Lesen Sie die Aufgaben 27 bis 30 und den Text. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      instructionsAr: 'اقرأ الأسئلة 27 حتى 30 والنص، واختار الجواب الصحيح a أو b أو c.',
      text:
        'Hausordnung für das Haus Lindengasse 12\n\n' +
        '1. Ruhezeiten: Von 22 bis 7 Uhr und von 13 bis 15 Uhr ist im ganzen Haus Ruhe zu halten. In dieser Zeit sind laute Musik, Staubsaugen und laute Gespräche im Stiegenhaus nicht erlaubt.\n\n' +
        '2. Müll: Papier, Plastik, Glas und Restmüll werden getrennt. Die Tonnen stehen im Hof. Sperrmüll wird nur nach Anmeldung beim Hausmeister abgeholt.\n\n' +
        '3. Fahrräder: Fahrräder und Kinderwagen gehören in den Keller. Im Stiegenhaus und im Hof dürfen sie nicht stehen, weil der Fluchtweg frei bleiben muss.\n\n' +
        '4. Waschen: Die Waschmaschine im Keller darf täglich von 8 bis 20 Uhr benutzt werden. Nach dem Waschen bitte den Platz putzen.\n\n' +
        '5. Haustiere: Hunde und Katzen sind nur mit schriftlicher Erlaubnis der Hausverwaltung erlaubt. Kleine Tiere im Käfig, zum Beispiel Hamster, brauchen keine Erlaubnis.\n\n' +
        '6. Treppenhaus: Das Stiegenhaus wird jede Woche geputzt. Bitte keine Schuhe, Taschen oder Kartons im Gang stehen lassen.\n\n' +
        '7. Grillen: Grillen ist im Hof nicht erlaubt. Auf dem Balkon darf nur mit einem Elektrogrill gegrillt werden.\n\n' +
        '8. Beschwerden: Bei Problemen sprechen Sie zuerst mit den Nachbarn. Wenn das nicht hilft, wenden Sie sich an die Hausverwaltung.',
      questions: [
        {
          n: 27,
          q: 'Wann muss es im Haus ruhig sein?',
          qAr: 'امتى خاص السكات يكون في العمارة؟',
          opts: ['nur am Wochenende', 'von 22 bis 7 Uhr und von 13 bis 15 Uhr', 'nur von 22 bis 7 Uhr'],
          answer: 1,
          why: 'النقطة 1 كتقول: من 22 حتى 7 ومن 13 حتى 15 — الجوج مع بعضهم.'
        },
        {
          n: 28,
          q: 'Wo dürfen Fahrräder stehen?',
          qAr: 'أين مسموح تحط الدراجات؟',
          opts: ['im Keller', 'im Hof', 'im Stiegenhaus'],
          answer: 0,
          why: 'النقطة 3: «Fahrräder und Kinderwagen gehören in den Keller» — في القبو.'
        },
        {
          n: 29,
          q: 'Wofür braucht man keine Erlaubnis der Hausverwaltung?',
          qAr: 'شنو ما خاصوش إذن من إدارة العمارة؟',
          opts: ['einen Hund', 'einen Hamster im Käfig', 'eine Katze'],
          answer: 1,
          why: 'النقطة 5: الحيوانات الصغيرة في قفص «brauchen keine Erlaubnis» — بلا إذن.'
        },
        {
          n: 30,
          q: 'Bis wann darf man die Waschmaschine benutzen?',
          qAr: 'حتى امتى مسموح تستعمل الماكينة الخاص بـ الغسيل؟',
          opts: ['bis 20 Uhr', 'bis 22 Uhr', 'jederzeit'],
          answer: 0,
          why: 'النقطة 4: «darf täglich von 8 bis 20 Uhr benutzt werden» — حتى 20:00.'
        }
      ]
    }
  ]
};
