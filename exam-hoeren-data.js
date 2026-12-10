'use strict';
/* Hören — الامتحان التجريبي B1 (نصوص أصلية مستوحاة من مواضيع Nicos Weg B1، صيغة ÖSD B1)
   ---------------------------------------------------------------------------
   بنية DW / Goethe-/ÖSD-Zertifikat B1 (الامتحان الحقيقي): Hören فيه 4 أجزاء
   و 30 سؤالاً: Teil 1 خمسة نصوص قصيرة (كل نص يُسمع مرتين: سؤال richtig/falsch
   + سؤال اختيار من متعدد)، Teil 2 نص واحد أطول (يُسمع مرة واحدة، 5 أسئلة اختيار)،
   Teil 3 حوار بين شخصين (مرة واحدة، 7 أسئلة richtig/falsch)، Teil 4 نقاش إذاعي
   (مرتين، 8 أسئلة مطابقة الأقوال مع المتحدثين).
   هذا الامتحان التجريبي يتبع نفس أنواع التمارين لكن مضغوطاً إلى 3 أجزاء
   و 15 سؤالاً (حسب المطلوب وحتى يبقى حجم ملف الصوت ≤ ~3MB):
   Teil 1 = 3 نصوص قصيرة (كل نص: richtig/falsch + اختيار)، Teil 2 = مكالمة
   هاتفية أطول (5 أسئلة اختيار)، Teil 3 = إعلان إذاعي (4 أسئلة اختيار).
   حقل plays = عدد مرات التشغيل في الامتحان الحقيقي (للعلم فقط؛ في التطبيق
   يمكن إعادة الاستماع بحرية أثناء التدريب).
   ---------------------------------------------------------------------------
   ملاحظة للبناء (زر Reset مثل DW): هذه البيانات stateless تماماً — لا تحفظ أي
   حالة (إجابات، نقاط، تقدّم) داخل هذا الملف. زر «إعادة الامتحان» في الواجهة
   يمسح الإجابات من ذاكرة التطبيق فقط ويعيد التشغيل من جديد.
   ---------------------------------------------------------------------------
   كل النصوص والأسئلة أصلية 100%، أُلّفت خصيصاً لهذا الامتحان ولم تُنسخ من DW
   أو من ÖSD أو من أي نموذج امتحان. الصوت في exam-audio.js (window.EXAM_AUDIO)
   مولّد بـ Google Translate TTS من نفس النصوص حرفياً. */

window.EXAM_HOEREN = {
  timeMin: 40,
  maxPoints: 100,
  passPoints: 60,
  parts: [
    {
      id: 'h1',
      title: 'Kurze Ansagen und Gespräche',
      titleAr: 'إعلانات وحوارات قصيرة',
      audioKey: 'h1',
      plays: 2,
      intro: 'Sie hören drei kurze Texte. Hören Sie jeden Text und lösen Sie die Aufgaben dazu.',
      introAr: 'ستسمع ثلاثة نصوص قصيرة. استمع إلى كل نص وأجب عن الأسئلة المتعلقة به.',
      texts: [
        {
          label: 'Text 1',
          labelAr: 'النص 1',
          text: 'Sehr geehrte Fahrgäste, bitte beachten Sie: Der Regionalexpress nach München, Abfahrt 14 Uhr 20, fährt heute von Gleis 7 und nicht von Gleis 5. Der Zug hat etwa zehn Minuten Verspätung. Wir bitten um Ihr Verständnis. Der nächste Zug nach Augsburg fährt um 14 Uhr 35 von Gleis 3.'
        },
        {
          label: 'Text 2',
          labelAr: 'النص 2',
          text: 'Hallo Anna, hier ist Jonas. Ich rufe wegen morgen an. Unser Treffen im Café am Markt muss leider eine Stunde später beginnen, also um 16 Uhr und nicht um 15 Uhr. Ich habe bis 15 Uhr 30 einen Termin bei der Arbeit. Bitte ruf mich kurz zurück, wenn das für dich in Ordnung ist. Bis morgen!'
        },
        {
          label: 'Text 3',
          labelAr: 'النص 3',
          text: 'Liebe Kundinnen und Kunden, bitte beachten Sie: Unser Geschäft ist heute bis 20 Uhr geöffnet. Am Samstag gibt es frisches Brot aus unserer Bäckerei, und alle Kunden bekommen einen Kaffee gratis. Außerdem ist der Eingang ab morgen wieder der Haupteingang und nicht der Seiteneingang. Vielen Dank für Ihren Besuch.'
        }
      ],
      transcript: 'Sehr geehrte Fahrgäste, bitte beachten Sie: Der Regionalexpress nach München, Abfahrt 14 Uhr 20, fährt heute von Gleis 7 und nicht von Gleis 5. Der Zug hat etwa zehn Minuten Verspätung. Wir bitten um Ihr Verständnis. Der nächste Zug nach Augsburg fährt um 14 Uhr 35 von Gleis 3. Hallo Anna, hier ist Jonas. Ich rufe wegen morgen an. Unser Treffen im Café am Markt muss leider eine Stunde später beginnen, also um 16 Uhr und nicht um 15 Uhr. Ich habe bis 15 Uhr 30 einen Termin bei der Arbeit. Bitte ruf mich kurz zurück, wenn das für dich in Ordnung ist. Bis morgen! Liebe Kundinnen und Kunden, bitte beachten Sie: Unser Geschäft ist heute bis 20 Uhr geöffnet. Am Samstag gibt es frisches Brot aus unserer Bäckerei, und alle Kunden bekommen einen Kaffee gratis. Außerdem ist der Eingang ab morgen wieder der Haupteingang und nicht der Seiteneingang. Vielen Dank für Ihren Besuch.',
      questions: [
        {
          q: 'Der Zug nach München fährt heute von Gleis 5.',
          qAr: 'قطار ميونخ ينطلق اليوم من الرصيف 5.',
          type: 'tf',
          opts: ['Richtig', 'Falsch'],
          answer: 1
        },
        {
          q: 'Wann fährt der nächste Zug nach Augsburg?',
          qAr: 'متى ينطلق القطار التالي إلى أوغسبورغ؟',
          type: 'mc',
          opts: ['Um 14 Uhr 20', 'Um 14 Uhr 35', 'Um 15 Uhr 35'],
          answer: 1
        },
        {
          q: 'Jonas möchte das Treffen absagen.',
          qAr: 'يوناس يريد إلغاء اللقاء.',
          type: 'tf',
          opts: ['Richtig', 'Falsch'],
          answer: 1
        },
        {
          q: 'Um wie viel Uhr beginnt das Treffen jetzt?',
          qAr: 'في أي ساعة يبدأ اللقاء الآن؟',
          type: 'mc',
          opts: ['Um 15 Uhr', 'Um 16 Uhr', 'Um 15 Uhr 30'],
          answer: 1
        },
        {
          q: 'Das Geschäft ist heute bis 20 Uhr geöffnet.',
          qAr: 'المحل مفتوح اليوم حتى الساعة 20:00.',
          type: 'tf',
          opts: ['Richtig', 'Falsch'],
          answer: 0
        },
        {
          q: 'Was bekommen die Kunden am Samstag gratis?',
          qAr: 'ماذا يحصل الزبائن مجاناً يوم السبت؟',
          type: 'mc',
          opts: ['Ein Brot', 'Einen Kaffee', 'Einen Kuchen'],
          answer: 1
        }
      ]
    },
    {
      id: 'h2',
      title: 'Ein Anruf beim Arzt',
      titleAr: 'مكالمة هاتفية لحجز موعد عند الطبيب',
      audioKey: 'h2',
      plays: 1,
      intro: 'Sie hören ein Telefongespräch. Hören Sie gut zu und lösen Sie die Aufgaben.',
      introAr: 'ستسمع مكالمة هاتفية. استمع جيداً وأجب عن الأسئلة.',
      transcript: 'Guten Tag, Praxis Doktor Weber, hier spricht Frau Berger. Wie kann ich Ihnen helfen? Guten Tag, Frau Berger, mein Name ist Ali Kaya. Ich habe seit gestern starke Kopfschmerzen und möchte gern einen Termin bei Doktor Weber. Einen Moment, ich schaue in den Kalender. Am Donnerstag um 10 Uhr 30 ist noch ein Termin frei. Passt Ihnen das? Am Donnerstag kann ich leider nicht, ich arbeite bis 12 Uhr. Gibt es einen Termin am Nachmittag? Ja, am Freitag um 15 Uhr 45 ist noch etwas frei. Bitte bringen Sie Ihre Versichertenkarte mit. Vielen Dank, Freitag um 15 Uhr 45 passt mir gut. Ich komme dann mit meiner Versichertenkarte. Auf Wiederhören! Gern geschehen, Herr Kaya. Auf Wiederhören!',
      questions: [
        {
          q: 'Warum ruft Herr Kaya an?',
          qAr: 'لماذا يتصل السيد كايا؟',
          type: 'mc',
          opts: ['Er hat starke Kopfschmerzen', 'Er möchte ein Rezept abholen', 'Er sucht eine neue Ärztin'],
          answer: 0
        },
        {
          q: 'Wann ist der erste freie Termin?',
          qAr: 'متى أول موعد متاح؟',
          type: 'mc',
          opts: ['Am Donnerstag um 10 Uhr 30', 'Am Freitag um 15 Uhr 45', 'Am Donnerstag um 12 Uhr'],
          answer: 0
        },
        {
          q: 'Warum kann Herr Kaya am Donnerstag nicht kommen?',
          qAr: 'لماذا لا يستطيع السيد كايا الحضور يوم الخميس؟',
          type: 'mc',
          opts: ['Er arbeitet bis 12 Uhr', 'Er hat einen Termin beim Zahnarzt', 'Er ist an diesem Tag krank'],
          answer: 0
        },
        {
          q: 'Wann ist der Termin von Herrn Kaya?',
          qAr: 'متى موعد السيد كايا؟',
          type: 'mc',
          opts: ['Freitag um 15 Uhr 45', 'Donnerstag um 10 Uhr 30', 'Freitag um 10 Uhr 30'],
          answer: 0
        },
        {
          q: 'Herr Kaya muss seine Versichertenkarte mitbringen.',
          qAr: 'على السيد كايا أن يحضر معه بطاقة التأمين الصحي.',
          type: 'tf',
          opts: ['Richtig', 'Falsch'],
          answer: 0
        }
      ]
    },
    {
      id: 'h3',
      title: 'Radioansage: Wetter und Veranstaltungen',
      titleAr: 'إعلان إذاعي: الطقس وفعاليات المدينة',
      audioKey: 'h3',
      plays: 2,
      intro: 'Sie hören eine Radioansage mit dem Wetter und den Veranstaltungen für das Wochenende.',
      introAr: 'ستسمع إعلاناً إذاعياً عن الطقس وفعاليات عطلة نهاية الأسبوع.',
      transcript: 'Guten Morgen, liebe Hörerinnen und Hörer, hier ist Radio Hamburg mit dem Wetter und den Veranstaltungen für das Wochenende. Am Samstag wird es sonnig und warm, mit Temperaturen bis 24 Grad. Am Sonntag gibt es am Vormittag Regen, am Nachmittag wird es wieder trocken. Am Samstag findet in der Stadtmitte ein großes Straßenfest statt, mit Musik und Essen aus vielen Ländern. Der Eintritt ist frei. Am Sonntag um 11 Uhr gibt es im Stadtpark ein kostenloses Konzert für Familien. Bitte bringen Sie eine Decke mit. Wir wünschen Ihnen ein schönes Wochenende!',
      questions: [
        {
          q: 'Wie wird das Wetter am Samstag?',
          qAr: 'كيف سيكون الطقس يوم السبت؟',
          type: 'mc',
          opts: ['Sonnig und warm', 'Regnerisch und kalt', 'Bewölkt und windig'],
          answer: 0
        },
        {
          q: 'Am Sonntag regnet es den ganzen Tag.',
          qAr: 'سيمطر طوال يوم الأحد.',
          type: 'tf',
          opts: ['Richtig', 'Falsch'],
          answer: 1
        },
        {
          q: 'Was findet am Samstag in der Stadtmitte statt?',
          qAr: 'ماذا سيقام يوم السبت في وسط المدينة؟',
          type: 'mc',
          opts: ['Ein Straßenfest', 'Ein Konzert im Stadtpark', 'Ein Markt für Bücher'],
          answer: 0
        },
        {
          q: 'Was sollen die Besucher am Sonntag mitbringen?',
          qAr: 'ماذا يجب أن يحضر الزوار معهم يوم الأحد؟',
          type: 'mc',
          opts: ['Eine Decke', 'Einen Regenschirm', 'Ein Ticket'],
          answer: 0
        }
      ]
    }
  ]
};
