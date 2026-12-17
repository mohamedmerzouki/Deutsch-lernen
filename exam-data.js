'use strict';
/* الامتحان التجريبي B1 — محتوى Lesen وHören وSchreiben وSprechen
   ============================================================
   البنية على نموذج مدرب DW المجاني «Goethe-Zertifikat B1 / ÖSD Zertifikat B1»
   (learngerman.dw.com) — 4 أقسام قابلة للفتح: Lesen، Hören، Schreiben، Sprechen —
   وبصيغة ÖSD B1 الرسمية: كل قسم من 100 نقطة، والنجاح 60 نقطة.
   التوقيت: Lesen 65 دقيقة، Hören ≈ 40 دقيقة، Schreiben 60 دقيقة، Sprechen ≈ 15 دقيقة.
   أنواع التمارين كما في DW/Goethe: قراءة (بريد إلكتروني، مقال صحفي، منشور منتدى؛
   اختيار من متعدد + صح/خطأ)، استماع (إعلان، رسالة هاتفية، حوار يومي، تقرير إذاعي)،
   كتابة (بريد شخصي + بريد رسمي + منشور رأي في منتدى)، تحدث (تقديم النفس، وصف
   صورة/موضوع، التخطيط المشترك).

   ملاحظة للبناء: كل النصوص والأسئلة هنا أصلية بالكامل — مستوحاة من مواضيع
   Nicos Weg B1 (العمل، التكوين، السكن، الصحة، البيئة، الإعلام، النقل) — ولم
   يُنسخ أي نص أو تمرين من DW أو ÖSD حرفياً.

   ملاحظة Reset: بيانات هذا الملف stateless تماماً — لا تحفظ أي حالة (إجابات،
   نتائج، مؤقتات) داخل ملف البيانات نفسه. زر Reset في التطبيق يعيد الامتحان
   من جديد ببساطة بإعادة تهيئة الحالة في واجهة التطبيق فقط.
*/

window.EXAM_DATA = {
  meta: {
    title: 'ÖSD Zertifikat B1 — الامتحان التجريبي',
    titleAr: 'امتحان B1 التجريبي (صيغة ÖSD)',
    level: 'B1',
    exam: 'ÖSD Zertifikat B1 / Goethe-Zertifikat B1',
    maxPoints: 100,
    passPoints: 60,
    sections: ['lesen', 'hoeren', 'schreiben', 'sprechen'],
    /* النسخة الكاملة من Goethe/ÖSD فيها 5 أجزاء قراءة (30 سؤالاً)؛
       هذا الامتحان التجريبي مختصر: 3 نصوص و15 سؤالاً في Lesen. */
    noteAr: 'كل قسم من 100 نقطة، والنجاح 60 نقطة. القراءة والاستماع تصحيح تلقائي، والكتابة والتحدث بتقييم ذاتي مع نماذج إجابة.'
  },

  /* ============================ LESEN ============================ */
  lesen: {
    title: 'Lesen',
    titleAr: 'القراءة',
    durationMin: 65,
    maxPoints: 100,
    passPoints: 60,
    instructionsAr: 'اقرأ كل نص ثم أجب عن الأسئلة الخمسة. أسئلة الاختيار من متعدد لها إجابة واحدة صحيحة، وأسئلة صح/خطأ أجب عنها بـ Richtig أو Falsch.',
    parts: [
      {
        id: 'lesen1',
        type: 'email',
        typeAr: 'بريد إلكتروني',
        title: 'E-Mail: Neuer B1-Kurs beginnt im September',
        titleAr: 'بريد إلكتروني: دورة B1 جديدة تبدأ في سبتمبر',
        text: 'Liebe Kursteilnehmerinnen und Kursteilnehmer,\n\nim September beginnt unser neuer Deutschkurs auf dem Niveau B1. Der Kurs findet jeden Dienstag und Donnerstag von 18:00 bis 20:15 Uhr in unserer Sprachschule in der Bahnhofstraße 12 statt. In dem Kurs üben wir besonders das Sprechen und das Schreiben, denn viele Teilnehmer möchten im Februar die Prüfung ÖSD Zertifikat B1 machen.\n\nDie Kursgebühr beträgt 240 Euro für drei Monate. Das Lehrbuch kostet 25 Euro und kann in der Schule gekauft werden. Am ersten Kurstag machen wir einen kleinen Einstufungstest, damit wir Ihr Niveau genau kennen.\n\nBitte melden Sie sich bis zum 25. August in unserem Büro an. Sie können auch eine E-Mail schreiben oder uns anrufen. Wir freuen uns auf Sie!\n\nMit freundlichen Grüßen\nIhr Team der Sprachschule „Deutsch aktiv“',
        questions: [
          {
            q: 'Wann beginnt der neue B1-Kurs?',
            qAr: 'متى تبدأ دورة B1 الجديدة؟',
            type: 'mc',
            opts: ['Im August', 'Im September', 'Im Februar'],
            answer: 1
          },
          {
            q: 'An welchen Tagen findet der Kurs statt?',
            qAr: 'في أي أيام يُعقد الكورس؟',
            type: 'mc',
            opts: ['Montag und Mittwoch', 'Dienstag und Donnerstag', 'Samstag und Sonntag'],
            answer: 1
          },
          {
            q: 'Der Kurs kostet 240 Euro für drei Monate.',
            qAr: 'الكورس يكلف 240 يورو لثلاثة أشهر.',
            type: 'tf',
            answer: true
          },
          {
            q: 'Das Lehrbuch ist kostenlos.',
            qAr: 'الكتاب المدرسي مجاني.',
            type: 'tf',
            answer: false
          },
          {
            q: 'Bis wann muss man sich anmelden?',
            qAr: 'حتى متى يجب التسجيل؟',
            type: 'mc',
            opts: ['Bis zum 25. August', 'Bis zum 25. September', 'Bis zum 25. Februar'],
            answer: 0
          }
        ]
      },
      {
        id: 'lesen2',
        type: 'article',
        typeAr: 'مقال صحفي',
        title: 'Gesund leben ohne Stress: Sport hilft',
        titleAr: 'عيش بصحة بلا توتر: الرياضة تساعد',
        text: 'Viele Menschen in Deutschland arbeiten lange und haben wenig Zeit für sich. Am Abend sind sie müde und sitzen nur noch vor dem Fernseher. Ärzte sagen: Das ist nicht gesund. Schon 30 Minuten Sport am Tag können viel verändern. Man muss nicht ins Fitnessstudio gehen. Ein Spaziergang in der Mittagspause, Fahrradfahren zur Arbeit oder Treppensteigen statt Aufzug – das reicht schon.\n\nSport macht den Kopf frei und hilft gegen Stress. Wer regelmäßig Sport macht, schläft auch besser und ist am nächsten Tag konzentrierter. Wichtig ist, dass man etwas findet, das Spaß macht. Man kann allein joggen oder mit Freunden Fußball spielen. Hauptsache, man bewegt sich jeden Tag ein bisschen. Eine neue Studie zeigt: Menschen, die sich jeden Tag bewegen, werden seltener krank und fühlen sich glücklicher.',
        questions: [
          {
            q: 'Was sagen Ärzte über das Leben ohne Sport?',
            qAr: 'ماذا يقول الأطباء عن الحياة بدون رياضة؟',
            type: 'mc',
            opts: ['Man soll abends fernsehen.', 'Man soll sich jeden Tag bewegen.', 'Man soll lange arbeiten.'],
            answer: 1
          },
          {
            q: 'Man muss unbedingt ins Fitnessstudio gehen.',
            qAr: 'يجب الذهاب إلى قاعة الرياضة حتماً.',
            type: 'tf',
            answer: false
          },
          {
            q: 'Was hilft gegen Stress?',
            qAr: 'ما الذي يساعد ضد التوتر؟',
            type: 'mc',
            opts: ['Lange arbeiten', 'Sport', 'Fernsehen'],
            answer: 1
          },
          {
            q: 'Wer regelmäßig Sport macht, schläft besser.',
            qAr: 'من يمارس الرياضة بانتظام ينام بشكل أفضل.',
            type: 'tf',
            answer: true
          },
          {
            q: 'Was ist beim Sport am wichtigsten?',
            qAr: 'ما الأهم في ممارسة الرياضة؟',
            type: 'mc',
            opts: ['Dass man viel Geld für Sport ausgibt', 'Dass man etwas findet, das Spaß macht', 'Dass man jeden Tag joggt'],
            answer: 1
          }
        ]
      },
      {
        id: 'lesen3',
        type: 'forum',
        typeAr: 'منشور منتدى',
        title: 'Müll trennen – sinnvoll oder nur Arbeit?',
        titleAr: 'فرز النفايات — مفيد أم مجرد عمل إضافي؟',
        text: 'Hallo zusammen,\n\nich wohne seit zwei Monaten in einer neuen Wohnung in Köln. In meinem Haus gibt es vier verschiedene Mülltonnen: für Papier, für Plastik, für Glas und für Restmüll. Am Anfang war das sehr kompliziert für mich. Ich musste immer wieder nachdenken: Wohin gehört die Milchpackung? Wohin gehört der Joghurtbecher? Aber jetzt geht es schon viel besser. Meine Nachbarin hat mir eine kleine Tabelle gegeben, die hängt jetzt in meiner Küche.\n\nIch finde Mülltrennung wichtig, denn so kann man viele Materialien wiederverwenden und die Umwelt schützen. Leider machen nicht alle Nachbarn mit. Manche werfen alles in den Restmüll. Ich denke, die Stadt sollte mehr Informationen geben, besonders für Menschen, die neu in Deutschland sind. Was denkt ihr? Trennt ihr euren Müll?',
        questions: [
          {
            q: 'Wie viele Mülltonnen gibt es im Haus?',
            qAr: 'كم عدد حاويات النفايات في العمارة؟',
            type: 'mc',
            opts: ['Zwei', 'Drei', 'Vier'],
            answer: 2
          },
          {
            q: 'Am Anfang war die Mülltrennung für den Autor einfach.',
            qAr: 'في البداية كان فرز النفايات سهلاً على الكاتب.',
            type: 'tf',
            answer: false
          },
          {
            q: 'Wer hat dem Autor geholfen?',
            qAr: 'من ساعد الكاتب؟',
            type: 'mc',
            opts: ['Die Stadt', 'Die Nachbarin', 'Ein Freund'],
            answer: 1
          },
          {
            q: 'Alle Nachbarn trennen ihren Müll richtig.',
            qAr: 'كل الجيران يفرزون نفاياتهم بشكل صحيح.',
            type: 'tf',
            answer: false
          },
          {
            q: 'Was wünscht sich der Autor?',
            qAr: 'ماذا يتمنى الكاتب؟',
            type: 'mc',
            opts: ['Mehr Informationen von der Stadt', 'Weniger Mülltonnen', 'Einen neuen Nachbarn'],
            answer: 0
          }
        ]
      }
    ]
  },

  /* ============================ HÖREN ============================ */
  hoeren: {
    title: 'Hören',
    titleAr: 'الاستماع',
    durationMin: 40,
    maxPoints: 100,
    passPoints: 60,
    instructionsAr: 'استمع إلى كل نص صوتياً (يُقرأ عبر TTS في التطبيق) مرتين، ثم أجب عن الأسئلة. النص المكتوب (audioText) هو نص الاستماع — يُعرض فقط بعد الإجابة، للمراجعة.',
    parts: [
      {
        id: 'hoeren1',
        type: 'announcement',
        typeAr: 'إعلان (في محطة القطار)',
        title: 'Durchsage am Bahnhof',
        titleAr: 'إعلان في محطة القطار',
        audioText: 'Achtung, bitte! Der Zug nach Hamburg fährt heute nicht von Gleis 5, sondern von Gleis 8 ab. Die Abfahrt ist um 14:35 Uhr. Wegen Bauarbeiten dauert die Fahrt heute etwa 20 Minuten länger. Fahrgäste nach Hamburg steigen bitte am Gleis 8 ein. Wir bitten um Verständnis und wünschen Ihnen eine gute Reise.',
        questions: [
          {
            q: 'Von welchem Gleis fährt der Zug nach Hamburg ab?',
            qAr: 'من أي رصيف ينطلق القطار إلى هامبورغ؟',
            type: 'mc',
            opts: ['Gleis 5', 'Gleis 8', 'Gleis 3'],
            answer: 1
          },
          {
            q: 'Die Fahrt dauert heute 20 Minuten länger.',
            qAr: 'الرحلة اليوم أطول بـ 20 دقيقة.',
            type: 'tf',
            answer: true
          },
          {
            q: 'Wohin fährt der Zug?',
            qAr: 'إلى أين يتجه القطار؟',
            type: 'mc',
            opts: ['Nach Berlin', 'Nach München', 'Nach Hamburg'],
            answer: 2
          }
        ]
      },
      {
        id: 'hoeren2',
        type: 'phone',
        typeAr: 'رسالة هاتفية',
        title: 'Nachricht auf dem Anrufbeantworter',
        titleAr: 'رسالة على المجيب الآلي',
        audioText: 'Hallo Anna, hier ist Peter vom Fitnessstudio. Ich rufe an, weil der Yogakurs am Mittwoch leider ausfällt. Die Trainerin ist krank. Stattdessen kannst du am Donnerstag um 19 Uhr zum Kurs kommen. Bitte ruf mich kurz zurück und sag mir, ob dir der Termin passt. Meine Nummer ist 0172 345 6789. Bis dann!',
        questions: [
          {
            q: 'Warum fällt der Yogakurs am Mittwoch aus?',
            qAr: 'لماذا أُلغي درس اليوغا يوم الأربعاء؟',
            type: 'mc',
            opts: ['Die Trainerin ist krank.', 'Das Studio ist geschlossen.', 'Es gibt zu wenige Teilnehmer.'],
            answer: 0
          },
          {
            q: 'Der Ersatztermin ist am Donnerstag um 19 Uhr.',
            qAr: 'الموعد البديل يوم الخميس على الساعة 19:00.',
            type: 'tf',
            answer: true
          },
          {
            q: 'Was soll Anna tun?',
            qAr: 'ماذا يجب على آنا أن تفعل؟',
            type: 'mc',
            opts: ['Sie soll Peter zurückrufen.', 'Sie soll eine E-Mail schreiben.', 'Sie soll nichts tun.'],
            answer: 0
          }
        ]
      },
      {
        id: 'hoeren3',
        type: 'dialogue',
        typeAr: 'حوار يومي',
        title: 'Gespräch: Max hat eine neue Stelle',
        titleAr: 'حوار: ماكس حصل على وظيفة جديدة',
        audioText: 'Sara: Hallo Max! Du siehst heute so glücklich aus. Was ist passiert? Max: Ich habe gute Nachrichten! Ich habe die Stelle als Verkäufer in dem neuen Supermarkt bekommen. Sara: Herzlichen Glückwunsch! Wann fängst du an? Max: Am ersten September. Ich arbeite von Montag bis Freitag, von 9 bis 17 Uhr. Sara: Das klingt gut. Ist der Supermarkt weit von deiner Wohnung? Max: Nein, nur zehn Minuten mit dem Fahrrad. Sara: Super! Dann können wir uns nach der Arbeit öfter sehen.',
        questions: [
          {
            q: 'Welche Stelle hat Max bekommen?',
            qAr: 'ما الوظيفة التي حصل عليها ماكس؟',
            type: 'mc',
            opts: ['Als Verkäufer', 'Als Fahrer', 'Als Koch'],
            answer: 0
          },
          {
            q: 'Max arbeitet am Wochenende.',
            qAr: 'ماكس يعمل في عطلة نهاية الأسبوع.',
            type: 'tf',
            answer: false
          },
          {
            q: 'Wie kommt Max zur Arbeit?',
            qAr: 'كيف يذهب ماكس إلى العمل؟',
            type: 'mc',
            opts: ['Mit dem Bus', 'Mit dem Fahrrad', 'Zu Fuß'],
            answer: 1
          }
        ]
      },
      {
        id: 'hoeren4',
        type: 'radio',
        typeAr: 'تقرير إذاعي قصير',
        title: 'Radio: Immer mehr Fahrräder in der Stadt',
        titleAr: 'إذاعة: دراجات أكثر في المدينة',
        audioText: 'In vielen deutschen Städten fahren immer mehr Menschen mit dem Fahrrad zur Arbeit. Die Stadt Freiburg zum Beispiel baut jedes Jahr neue Radwege. Die Stadt möchte, dass weniger Autos in der Innenstadt fahren. Das ist gut für die Umwelt und für die Gesundheit. Aber es gibt auch Probleme: An manchen Kreuzungen ist es für Radfahrer gefährlich, und es gibt zu wenige Fahrradparkplätze am Bahnhof. Die Stadt plant deshalb 500 neue Parkplätze bis zum nächsten Jahr.',
        questions: [
          {
            q: 'Was baut die Stadt Freiburg jedes Jahr?',
            qAr: 'ماذا تبني مدينة فرايبورغ كل سنة؟',
            type: 'mc',
            opts: ['Neue Straßen', 'Neue Radwege', 'Neue Parkhäuser'],
            answer: 1
          },
          {
            q: 'Die Stadt möchte mehr Autos in der Innenstadt.',
            qAr: 'المدينة تريد سيارات أكثر في وسط المدينة.',
            type: 'tf',
            answer: false
          },
          {
            q: 'Was plant die Stadt bis zum nächsten Jahr?',
            qAr: 'ماذا تخطط المدينة حتى السنة المقبلة؟',
            type: 'mc',
            opts: ['500 neue Fahrradparkplätze', '500 neue Busse', '500 neue Autos'],
            answer: 0
          }
        ]
      }
    ]
  },

  /* ========================== SCHREIBEN ========================== */
  schreiben: {
    title: 'Schreiben',
    titleAr: 'الكتابة',
    durationMin: 60,
    maxPoints: 100,
    passPoints: 60,
    instructionsAr: 'اكتب نصاً لكل مهمة (حوالي 80 كلمة). بعد الكتابة قارن نصك مع نموذج الإجابة واستعمل لائحة التحقق لتقييم نفسك. الكتابة بلا تصحيح تلقائي.',
    tasks: [
      {
        id: 'schreiben1',
        kind: 'personal-email',
        title: 'Persönliche E-Mail: Einladung zum Geburtstag',
        titleAr: 'بريد شخصي: دعوة إلى عيد ميلاد',
        prompt: 'Ihre Freundin Lena hat Ihnen geschrieben. Antworten Sie ihr. Schreiben Sie eine E-Mail (ca. 80 Wörter) und gehen Sie auf diese Punkte ein:\n- Bedanken Sie sich für ihre Nachricht.\n- Laden Sie Lena zu Ihrem Geburtstag ein (Tag, Uhrzeit, Ort).\n- Schreiben Sie, was Sie auf der Party machen möchten.\n- Bitten Sie Lena um eine Antwort bis Freitag.',
        promptAr: 'صديقتك لينا كتبت لك. ردّ عليها ببريد إلكتروني (حوالي 80 كلمة) وتطرّق إلى هذه النقاط: اشكرها على رسالتها، ادعُها إلى عيد ميلادك (اليوم، الساعة، المكان)، اكتب ماذا ستفعلون في الحفلة، واطلب منها الرد قبل يوم الجمعة.',
        minWords: 80,
        maxWords: 120,
        modelAnswer: 'Liebe Lena,\n\nvielen Dank für deine letzte Nachricht! Ich freue mich sehr, dass es dir gut geht.\n\nIch schreibe dir, weil ich bald Geburtstag habe. Am Samstag, den 14. März, feiere ich meinen 24. Geburtstag bei mir zu Hause. Die Party beginnt um 19 Uhr. Es kommen auch unsere Freunde aus dem Deutschkurs. Wir werden zusammen essen, Musik hören und viel Spaß haben. Ich hoffe, du kannst kommen! Bitte bring nichts mit, nur gute Laune. Kannst du mir bis Freitag Bescheid geben, ob du Zeit hast?\n\nIch freue mich auf dich!\n\nViele Grüße\nMohamed',
        checklist: [
          'استعملتُ التحية المناسبة (Liebe Lena,) والختام (Viele Grüße) — بدون أخطاء في الاسم.',
          'ذكرتُ المناسبة والتاريخ والساعة والمكان بوضوح (السبت 14 مارس، 19:00، في بيتي).',
          'تطرقتُ إلى كل النقاط الأربعة المطلوبة في المهمة.',
          'استعملتُ روابط بين الجمل (weil, und, aber) وجملاً مترابطة، لا جملاً منفصلة.',
          'عدد الكلمات حوالي 80، وراجعتُ الإملاء وعلامات الترقيم قبل الانتهاء.'
        ]
      },
      {
        id: 'schreiben2',
        kind: 'formal-email',
        title: 'Formelle E-Mail: Anfrage an eine Sprachschule',
        titleAr: 'بريد رسمي: استفسار إلى مدرسة لغة',
        prompt: 'Sie möchten einen Deutschkurs auf dem Niveau B1 machen. Schreiben Sie eine formelle E-Mail an eine Sprachschule (ca. 80 Wörter) und gehen Sie auf diese Punkte ein:\n- Stellen Sie sich kurz vor und schreiben Sie, was Sie möchten.\n- Fragen Sie nach den Kurstagen und dem Preis.\n- Fragen Sie, ob man ein Lehrbuch kaufen muss und ob es einen Einstufungstest gibt.\n- Schreiben Sie, warum der Kurs für Sie wichtig ist.',
        promptAr: 'تريد الالتحاق بدورة ألمانية مستوى B1. اكتب بريداً رسمياً إلى مدرسة لغة (حوالي 80 كلمة) وتطرّق إلى: قدّم نفسك باختصار واكتب ماذا تريد، اسأل عن أيام الكورس والثمن، اسأل هل يجب شراء كتاب وهل يوجد اختبار تحديد مستوى، واكتب لماذا الكورس مهم بالنسبة لك.',
        minWords: 80,
        maxWords: 120,
        modelAnswer: 'Sehr geehrte Damen und Herren,\n\nich interessiere mich für Ihren Deutschkurs auf dem Niveau B1. Ich habe im Internet gelesen, dass im September ein neuer Kurs beginnt.\n\nIch habe ein paar Fragen: An welchen Tagen findet der Kurs statt und wie viel kostet er? Muss ich ein Lehrbuch kaufen? Gibt es auch einen Einstufungstest vor dem Kurs?\n\nIch lerne seit zwei Jahren Deutsch und möchte im Februar die Prüfung ÖSD Zertifikat B1 machen. Deshalb ist ein guter Kurs für mich sehr wichtig.\n\nÜber eine Antwort würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nMohamed El Merzouki',
        checklist: [
          'استعملتُ التحية الرسمية (Sehr geehrte Damen und Herren,) والختام (Mit freundlichen Grüßen).',
          'استعملتُ صيغة مهذبة ورسمية (ich interessiere mich / ich würde mich freuen) — لا لغة عامية.',
          'طرحتُ كل الأسئلة المطلوبة: الأيام، الثمن، الكتاب، اختبار تحديد المستوى.',
          'ذكرتُ هدفي بوضوح (امتحان ÖSD B1 في فبراير) وربطتُ الجمل بـ deshalb و weil.',
          'عدد الكلمات حوالي 80، وراجعتُ الإملاء (خاصة Großschreibung للأسماء) قبل الانتهاء.'
        ]
      },
      {
        id: 'schreiben3',
        kind: 'forum-opinion',
        title: 'Forenbeitrag: Ist Homeoffice gut?',
        titleAr: 'منشور رأي في منتدى: هل العمل من المنزل جيد؟',
        prompt: 'In einem Internetforum diskutieren die Teilnehmer über das Thema „Arbeiten im Homeoffice“. Schreiben Sie einen Forenbeitrag (ca. 80 Wörter) und gehen Sie auf diese Punkte ein:\n- Schreiben Sie Ihre Meinung zum Homeoffice.\n- Nennen Sie einen Vorteil und einen Nachteil.\n- Schreiben Sie, was für Sie die beste Lösung ist.',
        promptAr: 'في منتدى على الإنترنت يناقش المشاركون موضوع «العمل من المنزل». اكتب منشور رأي (حوالي 80 كلمة) وتطرّق إلى: رأيك في العمل من المنزل، ميزة واحدة وعيب واحد، وما هو الحل الأفضل بالنسبة لك.',
        minWords: 80,
        maxWords: 120,
        modelAnswer: 'Meiner Meinung nach ist Homeoffice eine gute Sache, aber nicht für jeden Beruf. Ein großer Vorteil ist, dass man keine Zeit im Verkehr verliert und zu Hause konzentrierter arbeiten kann. Außerdem spart man Geld für Benzin oder Fahrkarten.\n\nAndererseits fehlt im Homeoffice der direkte Kontakt zu den Kollegen. Man kann nicht so schnell eine Frage stellen, und manche Menschen fühlen sich zu Hause einsam.\n\nIch denke, eine Mischung ist am besten: zwei oder drei Tage zu Hause und den Rest im Büro. So hat man die Vorteile von beiden Seiten.',
        checklist: [
          'عبّرتُ عن رأيي بوضوح من البداية (Meiner Meinung nach / Ich denke).',
          'ذكرتُ ميزة واحدة على الأقل وعيباً واحداً على الأقل.',
          'استعملتُ روابط لإظهار المقارنة (Außerdem, Andererseits, Deshalb).',
          'ختمتُ بحل واضح (مزيج بين المنزل والمكتب) وليس بجملة مفتوحة.',
          'عدد الكلمات حوالي 80، وراجعتُ الإملاء وترتيب الأفكار قبل الانتهاء.'
        ]
      }
    ]
  },

  /* ========================== SPRECHEN ========================== */
  sprechen: {
    title: 'Sprechen',
    titleAr: 'التحدث',
    durationMin: 15,
    maxPoints: 100,
    passPoints: 60,
    instructionsAr: 'تحدث بصوت عالٍ واستعمل المؤقت. الجزء الأول أسئلة شخصية، والثاني وصف صورة أو موضوع، والثالث تخطيط مشترك مع زميل. بعد كل جزء قارن كلامك مع نموذج الإجابة.',
    parts: [
      {
        id: 'sprechen1',
        title: 'Teil 1: Sich vorstellen',
        titleAr: 'الجزء 1: تقديم النفس',
        durationMin: 3,
        instructions: 'أجب عن الأسئلة التالية بصوت عالٍ، بجمل كاملة (دقيقة لكل سؤال تقريباً). تدرّب وكأنك أمام الممتحِن.',
        prompt: 'Stellen Sie sich kurz vor und beantworten Sie diese Fragen:\n1. Wie heißen Sie und woher kommen Sie?\n2. Wo wohnen Sie zurzeit und was machen Sie beruflich?\n3. Was machen Sie in Ihrer Freizeit?\n4. Warum lernen Sie Deutsch?',
        promptAr: 'قدّم نفسك باختصار وأجب عن هذه الأسئلة: 1) ما اسمك ومن أين أنت؟ 2) أين تسكن حالياً وماذا تعمل؟ 3) ماذا تفعل في وقت فراغك؟ 4) لماذا تتعلم الألمانية؟',
        modelAnswer: 'Hallo, mein Name ist Mohamed El Merzouki. Ich bin 24 Jahre alt und komme aus Tanger in Marokko. Ich wohne zurzeit in Tanger, aber ich möchte bald nach Deutschland gehen. Dort möchte ich eine Ausbildung in der Systemgastronomie machen. Ich habe schon anderthalb Jahre bei McDonald’s gearbeitet. In meiner Freizeit lerne ich Deutsch und treffe mich gern mit Freunden. Am Wochenende spiele ich oft Fußball oder gehe ins Café. Deutsch lerne ich, weil ich in Deutschland arbeiten und leben möchte.',
        phrases: [
          'Ich heiße … und komme aus …',
          'Ich wohne seit … in …',
          'Ich arbeite als … / Ich mache eine Ausbildung als …',
          'In meiner Freizeit … / Am Wochenende …',
          'Ich lerne Deutsch, weil ich … möchte.'
        ],
        tips: [
          'تكلّم بجمل كاملة، لا بكلمات منفردة (مثلاً: «Ich komme aus Tanger» وليس فقط «Tanger»).',
          'تدرّب بصوت عالٍ، وليس في رأسك فقط — النطق يحتاج إلى تمرين فعلي.',
          'لا تحفظ نصاً حرفياً؛ تدرّب على الأفكار ثم عبّر عنها بكلماتك.',
          'انتبه لنطق الأصوات الصعبة (ch, sch, ü) وتكلّم ببطء ووضوح.'
        ]
      },
      {
        id: 'sprechen2',
        title: 'Teil 2: Ein Bild beschreiben',
        titleAr: 'الجزء 2: وصف صورة',
        durationMin: 4,
        instructions: 'خذ دقيقة للتحضير، ثم تحدث عن الصورة لمدة 2-3 دقائق. لا توجد صورة مرفقة: تخيّل الصورة الموصوفة أدناه وتحدث عنها.',
        prompt: 'Stellen Sie sich dieses Foto vor: Eine Familie ist an einem sonnigen Sommertag in einem Park. Ein Vater und eine Mutter sitzen auf einer Decke und essen zusammen. Neben ihnen spielen zwei Kinder mit einem Ball. Im Hintergrund sieht man große Bäume und andere Menschen, die spazieren gehen. Beschreiben Sie das Foto und sprechen Sie über diese Punkte:\n- Was sehen Sie auf dem Foto?\n- Wie ist die Stimmung?\n- Was denken Sie: Warum ist die gemeinsame Zeit mit der Familie wichtig?',
        promptAr: 'تخيّل هذه الصورة: عائلة في يوم صيفي مشمس في حديقة. أب وأم جالسان على بطانية ويأكلان معاً. بجانبهما طفلان يلعبان بالكرة. في الخلفية أشجار كبيرة وأناس آخرون يتنزهون. صِف الصورة وتحدث عن: ماذا ترى في الصورة؟ كيف هو الجو العام؟ ولماذا برأيك وقت العائلة المشترك مهم؟',
        modelAnswer: 'Auf dem Foto sehe ich eine Familie in einem Park. Es ist ein sonniger Tag im Sommer. Ein Vater und eine Mutter sitzen auf einer Decke und essen zusammen. Neben ihnen spielen zwei Kinder mit einem Ball. Im Hintergrund sieht man große Bäume und andere Menschen, die spazieren gehen. Die Familie sieht glücklich und entspannt aus. Ich finde das Foto schön, weil es zeigt, wie wichtig die gemeinsame Zeit mit der Familie ist. Auch in Marokko gehen viele Familien am Wochenende in den Park oder ans Meer.',
        phrases: [
          'Auf dem Bild sehe ich …',
          'Im Vordergrund / Im Hintergrund …',
          'Die Person links / rechts …',
          'Es sieht so aus, als ob …',
          'Das Bild erinnert mich an …'
        ],
        tips: [
          'ابدأ بما تراه: «Auf dem Foto sehe ich …» ثم «Im Vordergrund / Im Hintergrund …».',
          'صِف الأشخاص والمكان والجو، ولا تكتفِ بسرد الأشياء.',
          'عبّر عن رأيك في النهاية: «Ich finde das Foto schön, weil …».',
          'استعمل المضارع (Präsens) — وصف الصورة يكون دائماً في المضارع.'
        ]
      },
      {
        id: 'sprechen3',
        title: 'Teil 3: Gemeinsam etwas planen',
        titleAr: 'الجزء 3: التخطيط المشترك',
        durationMin: 5,
        instructions: 'تخيّل أنك تخطط مع زميل في الكورس. تحدث بصوت عالٍ وقدّم اقتراحات، واسأل عن رأي شريكك، واتفقا في النهاية على خطة. يمكنك تسجيل نفسك ثم الاستماع.',
        prompt: 'Sie möchten mit einem Kollegen aus dem Deutschkurs eine Geburtstagsparty für eine Freundin organisieren. Planen Sie die Party gemeinsam und sprechen Sie über diese Punkte:\n- Wann und wo soll die Party stattfinden?\n- Wen möchten Sie einladen?\n- Was brauchen Sie (Essen, Getränke, Dekoration)?\n- Wer macht was?',
        promptAr: 'تريد مع زميل في دورة الألمانية تنظيم حفلة عيد ميلاد لصديقة. خططا للحفلة معاً وتحدثا عن: متى وأين ستقام الحفلة؟ من تريدان دعوته؟ ماذا تحتاجان (أكل، مشروبات، زينة)؟ ومن سيفعل ماذا؟',
        modelAnswer: 'Ich schlage vor, dass wir die Party am Samstagabend feiern. Wir können sie in unserer Wohnung machen, weil das gemütlich und nicht so teuer ist. Zuerst müssen wir eine Gästeliste schreiben und die Freunde einladen. Dann kaufen wir Essen und Getränke ein. Ich kann einen Kuchen backen, und du kannst Musik vorbereiten. Außerdem brauchen wir noch Dekoration. Was hältst du davon, wenn wir auch Spiele machen? Ich denke, die Party wird sehr schön. Bist du damit einverstanden? Dann fangen wir morgen mit den Vorbereitungen an.',
        phrases: [
          'Was hältst du davon, wenn wir …?',
          'Gute Idee, aber ich finde, wir sollten lieber …',
          'Einverstanden. Dann machen wir das so.',
          'Könnten wir uns um … Uhr treffen?',
          'Sollen wir noch jemanden einladen?'
        ],
        tips: [
          'اقترح بصيغ B1: «Ich schlage vor, dass …» و «Wie wäre es, wenn wir …?».',
          'وافق أو اعترض بأدب: «Das finde ich gut» / «Das ist eine gute Idee, aber …».',
          'اسأل شريكك عن رأيه: «Was meinst du?» / «Bist du damit einverstanden?».',
          'لخّص الاتفاق في النهاية: «Also, wir machen … und du machst …».'
        ]
      }
    ]
  }
};
