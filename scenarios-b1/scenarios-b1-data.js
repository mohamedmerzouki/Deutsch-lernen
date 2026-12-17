'use strict';
/* Scenario packs B1 - GENERATED FILE, do not edit by hand.
   Source: the numbered JSON files in this folder. Regenerate with:
   node -e "const fs=require('fs');const d='scenarios-b1';const p=fs.readdirSync(d).filter(f=>/^\\d\\d-.*\\.json$/.test(f)).sort().map(f=>JSON.parse(fs.readFileSync(d+'/'+f,'utf8')));fs.writeFileSync(d+'/scenarios-b1-data.js',\"'use strict';\\nwindow.SCENARIO_PACKS_B1 = \"+JSON.stringify(p,null,2)+';\\n')"
*/
window.SCENARIO_PACKS_B1 = [
  {
    "id": "01-vorstellungsgespraech",
    "order": 1,
    "level": "B1",
    "title": {
      "de": "Vorstellungsgespräch",
      "ar": "مقابلة العمل"
    },
    "goal": {
      "de": "Ein Bewerbungsgespräch für eine Ausbildung führen",
      "ar": "إجراء مقابلة عمل من أجل التكوين المهني (الأوسبيلدونغ)"
    },
    "setting": {
      "de": "Personalabteilung im Hotel Sonnenhof: Bewerbung um eine Ausbildung zum Koch",
      "ar": "قسم الموارد البشرية في فندق زوننهوف: الترشح لتكوين مهني في الطبخ"
    },
    "roles": [
      {
        "key": "bewerber",
        "de": "Yassine, Bewerber",
        "ar": "ياسين، المترشح"
      },
      {
        "key": "chef",
        "de": "Herr Baumann, Restaurantleiter",
        "ar": "السيد باومان، مدير المطعم"
      }
    ],
    "dialogue": [
      {
        "speaker": "chef",
        "de": "Guten Tag, Herr El Amrani. Nehmen Sie bitte Platz. Schön, dass Sie gekommen sind.",
        "ar": "مرحبًا، السيد المرزوقي. تفضل بالجلوس. من دواعي سرورنا أنك حضرت."
      },
      {
        "speaker": "bewerber",
        "de": "Guten Tag, Herr Baumann. Vielen Dank für die Einladung. Ich freue mich, dass ich mich persönlich vorstellen darf.",
        "ar": "مرحبًا، السيد باومان. شكرًا جزيلًا على الدعوة. يسعدني أن أقدم نفسي شخصيًا."
      },
      {
        "speaker": "chef",
        "de": "Ihre Bewerbung hat uns gut gefallen. Warum möchten Sie gerade Koch werden?",
        "ar": "أعجبتنا بطلبك. لماذا تريد أن تصبح طاهيًا بالتحديد؟"
      },
      {
        "speaker": "bewerber",
        "de": "Ich koche seit meiner Kindheit sehr gern. In Marokko habe ich zwei Jahre in einem Restaurant gearbeitet, und jetzt möchte ich das Handwerk richtig lernen.",
        "ar": "أحب الطبخ منذ طفولتي. عملت في المغرب سنتين في مطعم، والآن أريد أن أتعلم المهنة بشكل صحيح."
      },
      {
        "speaker": "chef",
        "de": "Gut. Welchen Schulabschluss haben Sie, und wie ist Ihr Deutsch?",
        "ar": "جيد. ما الشهادة الدراسية التي لديك؟ وكيف مستوى لغتك الألمانية؟"
      },
      {
        "speaker": "bewerber",
        "de": "Ich habe das Baccalauréat, das ist vergleichbar mit dem Abitur. In Casablanca habe ich einen Deutschkurs bis Niveau B1 besucht und im Januar die B1-Prüfung bestanden.",
        "ar": "لدي شهادة البكالوريا المغربية، وهي تعادل الأبيتور الألماني. تابعت دورة في اللغة الألمانية بالدار البيضاء حتى مستوى B1، ونجحت في امتحان B1 في يناير."
      },
      {
        "speaker": "chef",
        "de": "In der Küche ist es oft stressig, besonders am Wochenende. Wie gehen Sie mit Stress um?",
        "ar": "المطبخ مرهق في كثير من الأحيان، خصوصًا في نهاية الأسبوع. كيف تتعامل مع الضغط؟"
      },
      {
        "speaker": "bewerber",
        "de": "Ich bleibe ruhig und arbeite Schritt für Schritt. Wenn ich unsicher bin, frage ich lieber einmal mehr nach.",
        "ar": "أبقى هادئًا وأعمل خطوة بخطوة. وإذا لم أكن متأكدًا، أفضّل أن أسأل مرة أخرى بدل أن أخطئ."
      },
      {
        "speaker": "chef",
        "de": "Die Ausbildung beginnt am ersten September und dauert drei Jahre. Wären Sie bereit, auch im Frühdienst und am Wochenende zu arbeiten?",
        "ar": "يبدأ التكوين في الأول من سبتمبر ويستمر ثلاث سنوات. هل تقبل العمل في الوردية الصباحية وفي نهاية الأسبوع أيضًا؟"
      },
      {
        "speaker": "bewerber",
        "de": "Ja, gern. Ich weiß, dass unregelmäßige Arbeitszeiten in der Gastronomie normal sind.",
        "ar": "نعم، بكل سرور. أعرف أن أوقات العمل غير المنتظمة أمر عادي في المطاعم."
      },
      {
        "speaker": "chef",
        "de": "Und was möchten Sie nach der Ausbildung machen?",
        "ar": "وماذا تريد أن تفعل بعد التكوين؟"
      },
      {
        "speaker": "bewerber",
        "de": "Am liebsten würde ich im Betrieb bleiben und später den Meister machen. Eine Frage hätte ich noch: Gibt es ein Zimmer im Personalwohnheim?",
        "ar": "أفضّل أن أبقى في المؤسسة وأحصل لاحقًا على شهادة المايستر. لدي سؤال آخر: هل يوجد سكن للعاملين؟"
      },
      {
        "speaker": "chef",
        "de": "Ja, das gibt es. Herr Klein von der Personalabteilung schickt Ihnen alle Informationen. Wir melden uns bis Ende der Woche.",
        "ar": "نعم، يوجد. السيد كلاين من قسم الموارد البشرية سيرسل لك كل المعلومات. سنتصل بك قبل نهاية الأسبوع."
      },
      {
        "speaker": "bewerber",
        "de": "Das ist gut zu wissen. Vielen Dank für das Gespräch, Herr Baumann. Ich freue mich auf Ihre Nachricht.",
        "ar": "من الجيد معرفة ذلك. شكرًا جزيلًا على المقابلة، السيد باومان. أنتظر رسالتكم."
      }
    ],
    "phrases": [
      {
        "de": "Ich habe mich um die Stelle als Koch beworben.",
        "ar": "تقدمت بطلب للحصول على وظيفة طاهٍ."
      },
      {
        "de": "Ich freue mich über die Einladung zum Gespräch.",
        "ar": "يسعدني دعوتكم للمقابلة."
      },
      {
        "de": "Ich möchte mich kurz vorstellen.",
        "ar": "أريد أن أقدم نفسي باختصار."
      },
      {
        "de": "Ich habe zwei Jahre Berufserfahrung in einem Restaurant.",
        "ar": "لدي سنتان من الخبرة المهنية في مطعم."
      },
      {
        "de": "Ich habe das Baccalauréat, das ist vergleichbar mit dem Abitur.",
        "ar": "لدي شهادة البكالوريا، وهي تعادل الأبيتور الألماني.",
        "note_ar": "لا تقل «Ich habe das Abitur» إذا كانت شهادتك بكالوريا مغربية، لأن صاحب العمل قد يتحقق من المعادلة في قاعدة anabin. الصيغة الصحيحة هي «vergleichbar mit dem Abitur»، أي «مقارَبة بالأبيتور»."
      },
      {
        "de": "Ich habe die B1-Prüfung bestanden.",
        "ar": "نجحت في امتحان B1."
      },
      {
        "de": "Ich arbeite gern im Team.",
        "ar": "أحب العمل ضمن فريق."
      },
      {
        "de": "Ich bleibe auch unter Stress ruhig.",
        "ar": "أبقى هادئًا حتى تحت الضغط."
      },
      {
        "de": "Ich bin bereit, am Wochenende zu arbeiten.",
        "ar": "أنا مستعد للعمل في نهاية الأسبوع."
      },
      {
        "de": "Ich bin flexibel und lernbereit.",
        "ar": "أنا مرن ومستعد للتعلم."
      },
      {
        "de": "Meine Stärken sind Geduld und Genauigkeit.",
        "ar": "نقاط قوتي هي الصبر والدقة."
      },
      {
        "de": "Ich möchte mich weiterbilden.",
        "ar": "أريد أن أطوّر نفسي مهنيًا."
      },
      {
        "de": "Wann beginnt die Ausbildung?",
        "ar": "متى يبدأ التكوين؟"
      },
      {
        "de": "Wie sind die Arbeitszeiten?",
        "ar": "كيف هي أوقات العمل؟"
      },
      {
        "de": "Gibt es eine Wohnmöglichkeit für Auszubildende?",
        "ar": "هل يوجد سكن للمتدربين؟"
      },
      {
        "de": "Ich hätte noch eine Frage.",
        "ar": "لدي سؤال آخر."
      },
      {
        "de": "Vielen Dank für das Gespräch.",
        "ar": "شكرًا جزيلًا على المقابلة."
      },
      {
        "de": "Ich freue mich auf Ihre Antwort.",
        "ar": "أنتظر ردكم."
      }
    ],
    "exercises": [
      {
        "id": "vg-01",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich habe mich ___ die Stelle als Koch beworben.",
          "ar": "تقدمت بطلب للحصول على وظيفة طاهٍ."
        },
        "options": [
          "um",
          "für",
          "auf",
          "an"
        ],
        "answer_index": 0,
        "answer": "um",
        "explanation_ar": "الفعل sich bewerben (يتقدم بطلب) يأتي دائمًا مع حرف الجر um وحالة النصب: sich um eine Stelle bewerben. حرف für لا يُستعمل مع هذا الفعل.",
        "rule": "sich bewerben um + Akkusativ",
        "example": {
          "de": "Sie hat sich um einen Ausbildungsplatz in der Pflege beworben.",
          "ar": "تقدمت بطلب للحصول على مقعد تكوين في مجال التمريض."
        },
        "alt_answers": []
      },
      {
        "id": "vg-02",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich freue mich ___ das Gespräch am Montag.",
          "ar": "أنتظر مقابلة يوم الاثنين بفارغ الصبر."
        },
        "options": [
          "auf",
          "über",
          "für",
          "von"
        ],
        "answer_index": 0,
        "answer": "auf",
        "explanation_ar": "sich freuen auf تعني انتظار شيء سيحدث في المستقبل بفرح، لذلك نستعمل auf مع المقابلة التي لم تحدث بعد. أما sich freuen über فتعني الفرح بشيء حصل الآن: Ich freue mich über die Einladung.",
        "rule": "sich freuen auf + Akkusativ (Zukunft)",
        "example": {
          "de": "Wir freuen uns auf die Reise im Sommer.",
          "ar": "ننتظر رحلة الصيف بفارغ الصبر."
        },
        "alt_answers": []
      },
      {
        "id": "vg-03",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Ich habe die Prüfung im Januar ___ (bestehen).",
          "ar": "نجحت في الامتحان في يناير."
        },
        "answer": "bestanden",
        "explanation_ar": "في الزمن الماضي (Perfekt) نستعمل haben مع الفعل bestehen، وتصريفه الثالث هو bestanden لأنه فعل قوي. التركيب: ich habe ... bestanden.",
        "rule": "Perfekt: haben + Partizip II (starkes Verb)",
        "example": {
          "de": "Er hat die Fahrprüfung beim ersten Mal bestanden.",
          "ar": "نجح في امتحان السياقة من المرة الأولى."
        },
        "alt_answers": []
      },
      {
        "id": "vg-04",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Am liebsten ___ ich später den Meister machen.",
          "ar": "أفضّل أن أحصل لاحقًا على شهادة المايستر."
        },
        "options": [
          "würde",
          "werde",
          "wurde",
          "wird"
        ],
        "answer_index": 0,
        "answer": "würde",
        "explanation_ar": "للتعبير عن رغبة مهذبة نستعمل صيغة الشرط الثاني: würde + المصدر في نهاية الجملة. werde تعني سوف (مستقبل) و wurde تعني أصبح (ماضٍ)، ولا تعبّران عن الرغبة.",
        "rule": "Konjunktiv II: würde + Infinitiv",
        "example": {
          "de": "Am liebsten würde ich in Deutschland arbeiten.",
          "ar": "أفضّل أن أعمل في ألمانيا."
        },
        "alt_answers": []
      },
      {
        "id": "vg-05",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich bin bereit, ___ Wochenende zu arbeiten.",
          "ar": "أنا مستعد للعمل في نهاية الأسبوع."
        },
        "options": [
          "am",
          "im",
          "an",
          "zum"
        ],
        "answer_index": 0,
        "answer": "am",
        "explanation_ar": "أيام الأسبوع ونهاية الأسبوع تأخذ am: am Montag, am Wochenende. أما im فتُستعمل مع الشهور والفصول: im Januar, im Sommer.",
        "rule": "Zeitangabe: am + Wochentag / am Wochenende",
        "example": {
          "de": "Am Samstag habe ich keine Zeit.",
          "ar": "يوم السبت ليس لدي وقت."
        },
        "alt_answers": []
      },
      {
        "id": "vg-06",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Die Ausbildung dauert drei Jahre. ___ der Ausbildung möchte ich im Betrieb bleiben.",
          "ar": "التكوين يستمر ثلاث سنوات. بعد التكوين أريد أن أبقى في المؤسسة."
        },
        "answer": "Nach",
        "explanation_ar": "للتعبير عن «بعد» نستعمل nach مع حالة الجر (Dativ): nach der Ausbildung. وهي عكس vor (قبل).",
        "rule": "nach + Dativ (zeitlich)",
        "example": {
          "de": "Nach dem Studium sucht er eine Stelle.",
          "ar": "بعد الدراسة يبحث عن وظيفة."
        },
        "alt_answers": []
      },
      {
        "id": "vg-07",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Ich habe zwei Jahre in einem Restaurant ___ (arbeiten).",
          "ar": "عملت سنتين في مطعم."
        },
        "answer": "gearbeitet",
        "explanation_ar": "الأفعال الضعيفة تكوّن التصريف الثالث بـ ge + جذر الفعل + t: arbeiten → gearbeitet. ونستعمل معها haben لأن الفعل لا يدل على انتقال من مكان إلى آخر.",
        "rule": "Perfekt: haben + ge-...-t (schwache Verben)",
        "example": {
          "de": "Sie hat drei Jahre in einem Hotel gearbeitet.",
          "ar": "عملت ثلاث سنوات في فندق."
        },
        "alt_answers": []
      },
      {
        "id": "vg-08",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "___ ich unsicher bin, frage ich lieber nach.",
          "ar": "إذا لم أكن متأكدًا، أفضّل أن أسأل."
        },
        "options": [
          "Wenn",
          "Dass",
          "Ob",
          "Damit"
        ],
        "answer_index": 0,
        "answer": "Wenn",
        "explanation_ar": "wenn تعني «إذا / عندما» وتفتح جملة ثانوية يأتي الفعل في نهايتها: ... ich unsicher bin. dass و ob و damit لا تعطي معنى الشرط هنا.",
        "rule": "Konditionalsatz mit wenn (Verb am Satzende)",
        "example": {
          "de": "Wenn ich Zeit habe, komme ich mit.",
          "ar": "إذا كان عندي وقت، سآتي معك."
        },
        "alt_answers": []
      },
      {
        "id": "vg-09",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Können Sie mir sagen, ___ die Ausbildung beginnt? – Am ersten September.",
          "ar": "هل يمكن أن تخبرني متى يبدأ التكوين؟ – في الأول من سبتمبر."
        },
        "options": [
          "wann",
          "wenn",
          "dass",
          "ob"
        ],
        "answer_index": 0,
        "answer": "wann",
        "explanation_ar": "السؤال غير المباشر يحتفظ بأداة الاستفهام: wann تعني «متى». wenn تعني «إذا» ولا تُستعمل للسؤال عن الوقت، و ob تُستعمل للسؤال بنعم أو لا.",
        "rule": "indirekte Frage mit Fragewort",
        "example": {
          "de": "Können Sie mir sagen, wann der Kurs anfängt?",
          "ar": "هل يمكن أن تخبرني متى تبدأ الدورة؟"
        },
        "alt_answers": []
      },
      {
        "id": "vg-10",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich interessiere mich sehr ___ die Gastronomie.",
          "ar": "أهتم كثيرًا بمجال المطاعم."
        },
        "options": [
          "für",
          "an",
          "auf",
          "um"
        ],
        "answer_index": 0,
        "answer": "für",
        "explanation_ar": "الفعل sich interessieren يأتي مع für + حالة النصب: sich für etwas interessieren. هذا مثل sich bewerben um، فكل فعل له حرف جر ثابت يجب حفظه.",
        "rule": "sich interessieren für + Akkusativ",
        "example": {
          "de": "Er interessiert sich für Technik.",
          "ar": "يهتم بالتقنية."
        },
        "alt_answers": []
      },
      {
        "id": "vg-11",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich hoffe, ___ ich die Stelle bekomme.",
          "ar": "أتمنى أن أحصل على الوظيفة."
        },
        "options": [
          "dass",
          "wer",
          "ob",
          "weil"
        ],
        "answer_index": 0,
        "answer": "dass",
        "explanation_ar": "بعد أفعال مثل hoffen و glauben و sagen نستعمل dass ويأتي الفعل في آخر الجملة: ..., dass ich die Stelle bekomme. أما wenn فتفيد الشرط.",
        "rule": "dass-Satz nach hoffen / glauben / sagen",
        "example": {
          "de": "Ich hoffe, dass wir uns bald sehen.",
          "ar": "أتمنى أن نلتقي قريبًا."
        },
        "alt_answers": []
      },
      {
        "id": "vg-12",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich lerne ___ drei Jahren Deutsch.",
          "ar": "أتعلم الألمانية منذ ثلاث سنوات."
        },
        "options": [
          "seit",
          "vor",
          "für",
          "in"
        ],
        "answer_index": 0,
        "answer": "seit",
        "explanation_ar": "seit تعني «منذ» وتُستعمل مع مدة مستمرة حتى الآن، مع حالة الجر: seit drei Jahren. أما vor فتعني «قبل» مع حدث انتهى: vor drei Jahren (قبل ثلاث سنوات).",
        "rule": "seit + Dativ (Zeitraum bis jetzt)",
        "example": {
          "de": "Sie wohnt seit zwei Jahren in München.",
          "ar": "تسكن في ميونخ منذ سنتين."
        },
        "alt_answers": []
      },
      {
        "id": "vg-13",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Ich bin im Januar nach Deutschland ___ (fliegen).",
          "ar": "سافرت إلى ألمانيا في يناير."
        },
        "answer": "geflogen",
        "explanation_ar": "أفعال الحركة مثل fliegen و gehen و fahren تكوّن الماضي مع sein + التصريف الثالث: ich bin ... geflogen. لأن الفعل يدل على انتقال من مكان إلى آخر.",
        "rule": "Perfekt mit sein bei Bewegungsverben",
        "example": {
          "de": "Wir sind letztes Jahr nach Berlin gefahren.",
          "ar": "سافرنا إلى برلين العام الماضي."
        },
        "alt_answers": []
      }
    ]
  },
  {
    "id": "02-hotelreservierung",
    "order": 2,
    "level": "B1",
    "title": {
      "de": "Hotelreservierung und Check-in",
      "ar": "حجز فندق وتسجيل الوصول"
    },
    "goal": {
      "de": "Ein Zimmer buchen, die Reservierung bestätigen und einchecken",
      "ar": "حجز غرفة وتأكيد الحجز وتسجيل الوصول"
    },
    "setting": {
      "de": "An der Rezeption im Hotel Sonnenhof, später Abend",
      "ar": "في مكتب استقبال فندق زوننهوف، في ساعة متأخرة من المساء"
    },
    "roles": [
      {
        "key": "gast",
        "de": "Gast",
        "ar": "الضيف"
      },
      {
        "key": "rezeption",
        "de": "Frau Novak, Rezeption",
        "ar": "السيدة نوفاك، الاستقبال"
      }
    ],
    "dialogue": [
      {
        "speaker": "rezeption",
        "de": "Guten Abend, willkommen im Hotel Sonnenhof. Wie kann ich Ihnen helfen?",
        "ar": "مساء الخير، مرحبًا بك في فندق زوننهوف. كيف يمكنني مساعدتك؟"
      },
      {
        "speaker": "gast",
        "de": "Guten Abend. Ich habe ein Zimmer für drei Nächte reserviert. Mein Name ist El Amrani.",
        "ar": "مساء الخير. حجزت غرفة لثلاث ليالٍ. اسمي المرزوقي."
      },
      {
        "speaker": "rezeption",
        "de": "Einen Moment bitte ... Ja, ich habe Ihre Reservierung. Ein Einzelzimmer mit Frühstück, vom zwölften bis zum fünfzehnten Mai, richtig?",
        "ar": "لحظة من فضلك... نعم، عندي حجزك. غرفة فردية مع الفطور، من الثاني عشر إلى الخامس عشر من مايو، صحيح؟"
      },
      {
        "speaker": "gast",
        "de": "Fast. Ich würde gern eine Nacht länger bleiben, bis zum sechzehnten. Ist das möglich?",
        "ar": "تقريبًا. أريد أن أبقى ليلة إضافية، إلى السادس عشر. هل هذا ممكن؟"
      },
      {
        "speaker": "rezeption",
        "de": "Ich schaue nach ... Ja, das Zimmer ist am fünfzehnten noch frei. Der Preis bleibt gleich, 89 Euro pro Nacht.",
        "ar": "سأتحقق... نعم، الغرفة ما زالت متاحة في الخامس عشر. السعر يبقى نفسه، 89 يورو في الليلة."
      },
      {
        "speaker": "gast",
        "de": "Das ist gut. Ist das Frühstück im Preis inbegriffen?",
        "ar": "هذا جيد. هل الفطور مشمول في السعر؟"
      },
      {
        "speaker": "rezeption",
        "de": "Ja, das Frühstück ist inklusive, von sieben bis zehn Uhr im Erdgeschoss. Das WLAN-Passwort steht auf der Karte an der Rezeption.",
        "ar": "نعم، الفطور مشمول، من السابعة إلى العاشرة في الطابق الأرضي. كلمة سر الإنترنت مكتوبة على البطاقة عند الاستقبال."
      },
      {
        "speaker": "gast",
        "de": "Danke. Ich muss morgen früh um acht Uhr auf der Messe sein. Kann ich schon um halb sieben frühstücken?",
        "ar": "شكرًا. يجب أن أكون غدًا في الثامنة صباحًا في المعرض. هل يمكنني أن أفطر في السادسة والنصف؟"
      },
      {
        "speaker": "rezeption",
        "de": "Das Frühstück beginnt leider erst um sieben. Aber ich kann Ihnen ein Lunchpaket vorbereiten.",
        "ar": "للأسف الفطور يبدأ في السابعة فقط. لكن يمكنني أن أجهّز لك وجبة خفيفة تأخذها معك."
      },
      {
        "speaker": "gast",
        "de": "Das wäre sehr nett. Kann ich mit Karte bezahlen?",
        "ar": "هذا لطف كبير. هل يمكنني الدفع بالبطاقة؟"
      },
      {
        "speaker": "rezeption",
        "de": "Natürlich. Hier ist Ihr Schlüssel, Zimmer 304 im dritten Stock. Der Aufzug ist gleich links.",
        "ar": "طبعًا. هذا مفتاحك، الغرفة 304 في الطابق الثالث. المصعد على اليسار مباشرة."
      },
      {
        "speaker": "gast",
        "de": "Vielen Dank. Und bis wann muss ich am Abreisetag auschecken?",
        "ar": "شكرًا جزيلًا. ومتى آخر موعد لإخلاء الغرفة يوم المغادرة؟"
      },
      {
        "speaker": "rezeption",
        "de": "Bis elf Uhr. Wenn Sie länger brauchen, sagen Sie bitte an der Rezeption Bescheid.",
        "ar": "قبل الحادية عشرة. وإذا احتجت وقتًا أطول، أخبرنا عند الاستقبال."
      },
      {
        "speaker": "gast",
        "de": "Alles klar. Gute Nacht und vielen Dank.",
        "ar": "كل شيء واضح. تصبحين على خير وشكرًا جزيلًا."
      }
    ],
    "phrases": [
      {
        "de": "Ich habe ein Zimmer für drei Nächte reserviert.",
        "ar": "حجزت غرفة لثلاث ليالٍ."
      },
      {
        "de": "Die Reservierung ist auf den Namen El Amrani.",
        "ar": "الحجز باسم المرزوقي."
      },
      {
        "de": "Ich möchte meine Reservierung bestätigen.",
        "ar": "أريد تأكيد حجزي."
      },
      {
        "de": "Haben Sie noch ein Zimmer frei?",
        "ar": "هل ما زالت عندكم غرفة متاحة؟"
      },
      {
        "de": "Was kostet die Nacht?",
        "ar": "كم سعر الليلة؟"
      },
      {
        "de": "Ist das Frühstück im Preis inbegriffen?",
        "ar": "هل الفطور مشمول في السعر؟"
      },
      {
        "de": "Ich würde gern eine Nacht länger bleiben.",
        "ar": "أريد أن أبقى ليلة إضافية."
      },
      {
        "de": "Ich hätte gern ein ruhiges Zimmer.",
        "ar": "أريد غرفة هادئة."
      },
      {
        "de": "Gibt es WLAN im Zimmer?",
        "ar": "هل يوجد إنترنت في الغرفة؟"
      },
      {
        "de": "Wo ist der Aufzug?",
        "ar": "أين المصعد؟"
      },
      {
        "de": "Kann ich mit Karte bezahlen?",
        "ar": "هل يمكنني الدفع بالبطاقة؟"
      },
      {
        "de": "Wann ist der Check-out?",
        "ar": "متى موعد إخلاء الغرفة؟"
      },
      {
        "de": "Können Sie mir ein Lunchpaket vorbereiten?",
        "ar": "هل يمكنكم تجهيز وجبة آخذها معي؟"
      },
      {
        "de": "Können Sie mir ein Taxi rufen?",
        "ar": "هل يمكنكم استدعاء سيارة أجرة لي؟"
      },
      {
        "de": "Hier ist mein Ausweis.",
        "ar": "هذه بطاقة هويتي."
      },
      {
        "de": "Ich muss leider eine Nacht stornieren.",
        "ar": "للأسف يجب أن ألغي ليلة واحدة."
      },
      {
        "de": "Vielen Dank, das ist sehr nett.",
        "ar": "شكرًا جزيلًا، هذا لطف كبير."
      },
      {
        "de": "Gute Nacht und vielen Dank.",
        "ar": "تصبح على خير وشكرًا جزيلًا."
      }
    ],
    "exercises": [
      {
        "id": "ho-01",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich habe ein Zimmer ___ drei Nächte reserviert.",
          "ar": "حجزت غرفة لثلاث ليالٍ."
        },
        "options": [
          "für",
          "auf",
          "um",
          "in"
        ],
        "answer_index": 0,
        "answer": "für",
        "explanation_ar": "للتعبير عن مدة محددة نستعمل für + حالة النصب: ein Zimmer für drei Nächte. حرف auf لا يُستعمل مع المدة الزمنية.",
        "rule": "reservieren für + Akkusativ (Zeitraum)",
        "example": {
          "de": "Ich habe einen Tisch für vier Personen reserviert.",
          "ar": "حجزت طاولة لأربعة أشخاص."
        },
        "alt_answers": []
      },
      {
        "id": "ho-02",
        "type": "gap_fill",
        "skill": "vocabulary",
        "sentence": {
          "de": "Ist das Frühstück im Preis ___?",
          "ar": "هل الفطور مشمول في السعر؟"
        },
        "answer": "inbegriffen",
        "explanation_ar": "التعبير الثابت هو im Preis inbegriffen sein، أي «مشمول في السعر». كلمة inklusive تعطي نفس المعنى لكنها لا تُستعمل في هذا التركيب بالضبط.",
        "rule": "im Preis inbegriffen sein",
        "example": {
          "de": "Die Kurtaxe ist im Preis inbegriffen.",
          "ar": "ضريبة الإقامة مشمولة في السعر."
        },
        "alt_answers": [
          "enthalten"
        ]
      },
      {
        "id": "ho-03",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Das Zimmer ist ___ zwölften bis zum fünfzehnten Mai reserviert.",
          "ar": "الغرفة محجوزة من الثاني عشر إلى الخامس عشر من مايو."
        },
        "options": [
          "vom",
          "von",
          "ab",
          "aus"
        ],
        "answer_index": 0,
        "answer": "vom",
        "explanation_ar": "عند تحديد فترة بالتواريخ نستعمل vom (von + dem) ... bis zum: vom zwölften bis zum fünfzehnten Mai. لأن von تحتاج حالة الجر، و dem هي أداة الجر.",
        "rule": "von ... bis: vom 12. bis zum 15. Mai",
        "example": {
          "de": "Der Kurs läuft vom dritten bis zum zwanzigsten Juni.",
          "ar": "الدورة تمتد من الثالث إلى العشرين من يونيو."
        },
        "alt_answers": []
      },
      {
        "id": "ho-04",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich würde gern eine Nacht länger ___.",
          "ar": "أريد أن أبقى ليلة إضافية."
        },
        "options": [
          "bleiben",
          "bleibe",
          "geblieben",
          "bleiben würde"
        ],
        "answer_index": 0,
        "answer": "bleiben",
        "explanation_ar": "بعد würde يأتي المصدر في نهاية الجملة: würde ... bleiben. لا نصرف الفعل بعد würde، ولا نضيف würde مرتين.",
        "rule": "würde + Infinitiv am Satzende",
        "example": {
          "de": "Ich würde gern mitkommen.",
          "ar": "أريد أن آتي معكم."
        },
        "alt_answers": []
      },
      {
        "id": "ho-05",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Ich muss morgen früh ___ acht Uhr auf der Messe sein.",
          "ar": "يجب أن أكون غدًا في الثامنة صباحًا في المعرض."
        },
        "answer": "um",
        "explanation_ar": "الساعة الزمنية تأخذ حرف um: um acht Uhr, um halb sieben. أما in فتعني «بعد مدة»: in zehn Minuten (بعد عشر دقائق).",
        "rule": "Uhrzeit mit um",
        "example": {
          "de": "Der Zug fährt um sieben Uhr ab.",
          "ar": "ينطلق القطار في الساعة السابعة."
        },
        "alt_answers": []
      },
      {
        "id": "ho-06",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Wann muss ich am Samstag ___?",
          "ar": "متى يجب أن أُخلي الغرفة يوم السبت؟"
        },
        "options": [
          "auschecken",
          "einchecken",
          "anchecken",
          "verchecken"
        ],
        "answer_index": 0,
        "answer": "auschecken",
        "explanation_ar": "auschecken تعني مغادرة الفندق، و einchecken تعني تسجيل الوصول. الفعل منفصل في الجملة الرئيسية: Ich checke um elf Uhr aus.",
        "rule": "trennbare Verben: aus|checken",
        "example": {
          "de": "Wir checken morgen früh aus.",
          "ar": "نُخلي الغرفة غدًا صباحًا."
        },
        "alt_answers": []
      },
      {
        "id": "ho-07",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Kann ich ___ Karte bezahlen?",
          "ar": "هل يمكنني الدفع بالبطاقة؟"
        },
        "options": [
          "mit",
          "bei",
          "von",
          "durch"
        ],
        "answer_index": 0,
        "answer": "mit",
        "explanation_ar": "الفعل bezahlen يأتي مع mit + حالة الجر للتعبير عن وسيلة الدفع: mit Karte, mit Bargeld.",
        "rule": "bezahlen mit + Dativ",
        "example": {
          "de": "Kann ich mit Bargeld bezahlen?",
          "ar": "هل يمكنني الدفع نقدًا؟"
        },
        "alt_answers": []
      },
      {
        "id": "ho-08",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Das Frühstück gibt es ___ sieben bis zehn Uhr.",
          "ar": "الفطور متوفر من السابعة إلى العاشرة."
        },
        "answer": "von",
        "explanation_ar": "للتعبير عن بداية ونهاية فترة نستعمل von ... bis: von sieben bis zehn Uhr. von تحتاج حالة الجر، لكن الساعات هنا بدون أداة.",
        "rule": "von ... bis (Zeitraum)",
        "example": {
          "de": "Die Rezeption ist von sechs bis zweiundzwanzig Uhr besetzt.",
          "ar": "الاستقبال مفتوح من السادسة إلى الثانية والعشرين."
        },
        "alt_answers": []
      },
      {
        "id": "ho-09",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich brauche ein ruhiges Zimmer, ___ gut schlafen zu können.",
          "ar": "أحتاج غرفة هادئة لكي أنام جيدًا."
        },
        "options": [
          "um",
          "damit",
          "dass",
          "weil"
        ],
        "answer_index": 0,
        "answer": "um",
        "explanation_ar": "للتعبير عن الهدف مع نفس الفاعل نستعمل um ... zu + المصدر: um gut schlafen zu können. أما damit فتُستعمل عندما يختلف الفاعل في الجملتين.",
        "rule": "um ... zu + Infinitiv (Ziel)",
        "example": {
          "de": "Ich stehe früh auf, um den Bus zu bekommen.",
          "ar": "أستيقظ مبكرًا لألحق بالحافلة."
        },
        "alt_answers": []
      },
      {
        "id": "ho-10",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Gibt es ___ der Nähe eine Haltestelle?",
          "ar": "هل توجد محطة قريبة؟"
        },
        "options": [
          "in",
          "an",
          "bei",
          "auf"
        ],
        "answer_index": 0,
        "answer": "in",
        "explanation_ar": "التعبير الثابت هو in der Nähe (قريب من)، وفيه in تأخذ حالة الجر: in der Nähe des Hotels.",
        "rule": "feste Wendung: in der Nähe",
        "example": {
          "de": "In der Nähe gibt es einen Supermarkt.",
          "ar": "يوجد سوبرماركت بالقرب من هنا."
        },
        "alt_answers": []
      },
      {
        "id": "ho-11",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Wenn Sie länger brauchen, ___ Sie bitte an der Rezeption Bescheid.",
          "ar": "إذا احتجت وقتًا أطول، أخبرنا من فضلك عند الاستقبال."
        },
        "options": [
          "sagen",
          "sagt",
          "sagst",
          "gesagt"
        ],
        "answer_index": 0,
        "answer": "sagen",
        "explanation_ar": "صيغة الأمر مع Sie هي: الفعل + Sie. لذلك نقول Sagen Sie bitte Bescheid. لا نضيف حرف t كما في du، ولا نصرف الفعل.",
        "rule": "Imperativ mit Sie: Verb + Sie",
        "example": {
          "de": "Rufen Sie mich bitte morgen an.",
          "ar": "اتصل بي من فضلك غدًا."
        },
        "alt_answers": []
      },
      {
        "id": "ho-12",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Können Sie ___ bitte ein Taxi rufen?",
          "ar": "هل يمكنكم استدعاء سيارة أجرة لي؟"
        },
        "options": [
          "mir",
          "mich",
          "ich",
          "meiner"
        ],
        "answer_index": 0,
        "answer": "mir",
        "explanation_ar": "الفعل rufen يأخذ مفعولين: الشخص في حالة الجر (Dativ) والشيء في حالة النصب. لذلك نقول Können Sie mir ein Taxi rufen?",
        "rule": "Dativ-Objekt: mir",
        "example": {
          "de": "Können Sie mir den Weg zeigen?",
          "ar": "هل يمكنكم أن تدلوني على الطريق؟"
        },
        "alt_answers": []
      },
      {
        "id": "ho-13",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "___ ich ein Zimmer reserviere, frage ich nach dem Preis.",
          "ar": "قبل أن أحجز غرفة، أسأل عن السعر."
        },
        "options": [
          "Bevor",
          "Nachdem",
          "Während",
          "Seitdem"
        ],
        "answer_index": 0,
        "answer": "Bevor",
        "explanation_ar": "bevor تعني «قبل أن»: الحدث في الجملة الرئيسية يقع أولًا. أما nachdem فتعني «بعد أن» ويجب أن يختلف الزمن بين الجملتين.",
        "rule": "Nebensatz mit bevor",
        "example": {
          "de": "Bevor ich buche, lese ich die Bewertungen.",
          "ar": "قبل أن أحجز، أقرأ التقييمات."
        },
        "alt_answers": []
      },
      {
        "id": "ho-14",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Das Zimmer ___ im dritten Stock.",
          "ar": "الغرفة تقع في الطابق الثالث."
        },
        "answer": "liegt",
        "explanation_ar": "فعل الموقع هو liegen ويأتي مع حالة الجر: Das Zimmer liegt im dritten Stock. أما legen فيعني «يضع» ويحتاج مفعولًا به: Ich lege den Schlüssel auf den Tisch.",
        "rule": "liegen (Ort) vs. legen (Bewegung)",
        "example": {
          "de": "Das Restaurant liegt im Erdgeschoss.",
          "ar": "المطعم يقع في الطابق الأرضي."
        },
        "alt_answers": [
          "ist",
          "befindet sich"
        ]
      }
    ]
  },
  {
    "id": "03-arztbesuch",
    "order": 3,
    "level": "B1",
    "title": {
      "de": "Beim Arzt",
      "ar": "عند الطبيب"
    },
    "goal": {
      "de": "Symptome beschreiben, einen Termin bekommen und eine Krankmeldung verstehen",
      "ar": "وصف الأعراض والحصول على موعد وفهم شهادة المرض"
    },
    "setting": {
      "de": "Praxis von Frau Dr. Weber, morgens ohne Termin",
      "ar": "عيادة الدكتورة فيبر، في الصباح بدون موعد مسبق"
    },
    "roles": [
      {
        "key": "patient",
        "de": "Patient",
        "ar": "المريض"
      },
      {
        "key": "mfa",
        "de": "Frau Kern, Arzthelferin",
        "ar": "السيدة كيرن، مساعدة الطبيبة"
      },
      {
        "key": "arzt",
        "de": "Frau Dr. Weber",
        "ar": "الدكتورة فيبر"
      }
    ],
    "dialogue": [
      {
        "speaker": "mfa",
        "de": "Guten Morgen. Haben Sie einen Termin?",
        "ar": "صباح الخير. هل عندك موعد؟"
      },
      {
        "speaker": "patient",
        "de": "Guten Morgen. Nein, leider nicht. Ich fühle mich seit drei Tagen sehr schlecht.",
        "ar": "صباح الخير. لا، للأسف. أشعر بحالة سيئة جدًا منذ ثلاثة أيام."
      },
      {
        "speaker": "mfa",
        "de": "Was fehlt Ihnen denn?",
        "ar": "ما الذي يؤلمك؟"
      },
      {
        "speaker": "patient",
        "de": "Ich habe Halsschmerzen und Fieber. Gestern waren es 38,5 Grad.",
        "ar": "عندي ألم في الحلق وحمى. أمس كانت الحرارة 38,5 درجة."
      },
      {
        "speaker": "mfa",
        "de": "Gut. Setzen Sie sich bitte ins Wartezimmer, die Ärztin kommt gleich. Ihre Versichertenkarte brauche ich noch.",
        "ar": "حسنًا. تفضل بالجلوس في غرفة الانتظار، الطبيبة ستأتي بعد قليل. أحتاج أيضًا بطاقة التأمين الصحي."
      },
      {
        "speaker": "patient",
        "de": "Hier bitte. Ich bin bei der AOK versichert.",
        "ar": "تفضلي. أنا مؤمّن عند صندوق AOK."
      },
      {
        "speaker": "arzt",
        "de": "Guten Tag, Herr El Amrani. Kommen Sie bitte herein. Seit wann haben Sie die Beschwerden?",
        "ar": "مرحبًا، السيد المرزوقي. تفضل بالدخول. منذ متى لديك هذه الأعراض؟"
      },
      {
        "speaker": "patient",
        "de": "Seit Montag. Zuerst tat nur der Hals weh, aber jetzt ist auch die Nase zu und ich huste viel.",
        "ar": "منذ الاثنين. في البداية كان الحلق فقط يؤلمني، أما الآن فأنفي مسدود وأسعل كثيرًا."
      },
      {
        "speaker": "arzt",
        "de": "Haben Sie Allergien oder nehmen Sie Medikamente?",
        "ar": "هل عندك حساسية أو تتناول أدوية؟"
      },
      {
        "speaker": "patient",
        "de": "Keine Allergien. Ich nehme nur manchmal Tabletten gegen Kopfschmerzen.",
        "ar": "لا حساسية. آخذ فقط أحيانًا حبوبًا ضد الصداع."
      },
      {
        "speaker": "arzt",
        "de": "Ich höre Sie mal ab ... Sie haben eine Erkältung, die Lunge ist frei. Ich verschreibe Ihnen ein Nasenspray und etwas gegen das Fieber.",
        "ar": "سأفحص صدرك بالسمع... عندك زكام، والرئتان سليمتان. سأصف لك بخاخًا للأنف وشيئًا ضد الحمى."
      },
      {
        "speaker": "patient",
        "de": "Muss ich zu Hause bleiben?",
        "ar": "هل يجب أن أبقى في البيت؟"
      },
      {
        "speaker": "arzt",
        "de": "Ja, bleiben Sie drei Tage im Bett und trinken Sie viel. Ich schreibe Sie bis Freitag krank. Die Krankmeldung bekommen Sie vorne am Empfang.",
        "ar": "نعم، ابقَ في السرير ثلاثة أيام واشرب كثيرًا. سأكتب لك شهادة مرض حتى الجمعة. تحصل عليها في الاستقبال."
      },
      {
        "speaker": "patient",
        "de": "Vielen Dank, Frau Doktor Weber. Auf Wiedersehen.",
        "ar": "شكرًا جزيلًا، دكتورة فيبر. إلى اللقاء."
      }
    ],
    "phrases": [
      {
        "de": "Ich brauche einen Termin.",
        "ar": "أحتاج موعدًا."
      },
      {
        "de": "Ich habe einen Termin um zehn Uhr.",
        "ar": "عندي موعد في الساعة العاشرة."
      },
      {
        "de": "Ich fühle mich nicht gut.",
        "ar": "لا أشعر أنني بحالة جيدة."
      },
      {
        "de": "Mir ist schlecht.",
        "ar": "أشعر بالغثيان."
      },
      {
        "de": "Ich habe Fieber und Halsschmerzen.",
        "ar": "عندي حمى وألم في الحلق."
      },
      {
        "de": "Seit wann haben Sie die Beschwerden?",
        "ar": "منذ متى لديك هذه الأعراض؟"
      },
      {
        "de": "Ich habe seit drei Tagen Kopfschmerzen.",
        "ar": "عندي صداع منذ ثلاثة أيام."
      },
      {
        "de": "Hier ist meine Versichertenkarte.",
        "ar": "هذه بطاقة التأمين الصحي."
      },
      {
        "de": "Ich bin bei der AOK versichert.",
        "ar": "أنا مؤمّن عند صندوق AOK."
      },
      {
        "de": "Ich habe keine Allergien.",
        "ar": "ليس عندي حساسية."
      },
      {
        "de": "Ich nehme Tabletten gegen Kopfschmerzen.",
        "ar": "آخذ حبوبًا ضد الصداع."
      },
      {
        "de": "Tut das weh?",
        "ar": "هل هذا يؤلم؟"
      },
      {
        "de": "Der Arzt verschreibt Ihnen ein Medikament.",
        "ar": "الطبيب يصف لك دواءً."
      },
      {
        "de": "Nehmen Sie die Tabletten dreimal täglich.",
        "ar": "تناول الحبوب ثلاث مرات يوميًا."
      },
      {
        "de": "Bleiben Sie im Bett und trinken Sie viel.",
        "ar": "ابقَ في السرير واشرب كثيرًا."
      },
      {
        "de": "Ich schreibe Sie krank.",
        "ar": "سأكتب لك شهادة مرض."
      },
      {
        "de": "Ich brauche eine Krankmeldung für meinen Arbeitgeber.",
        "ar": "أحتاج شهادة مرض لصاحب العمل."
      },
      {
        "de": "Gute Besserung!",
        "ar": "شفاءً عاجلًا!"
      },
      {
        "de": "Wann soll ich wiederkommen?",
        "ar": "متى يجب أن أعود؟"
      }
    ],
    "exercises": [
      {
        "id": "ar-01",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich fühle ___ seit drei Tagen schlecht.",
          "ar": "أشعر بحالة سيئة منذ ثلاثة أيام."
        },
        "options": [
          "mich",
          "mir",
          "ich",
          "sich"
        ],
        "answer_index": 0,
        "answer": "mich",
        "explanation_ar": "sich fühlen فعل انعكاسي يأخذ حالة النصب: ich fühle mich. أما mir فهي حالة الجر ولا تصلح مع هذا الفعل.",
        "rule": "sich fühlen + Akkusativ (reflexiv)",
        "example": {
          "de": "Fühlst du dich besser?",
          "ar": "هل تشعر بتحسن؟"
        },
        "alt_answers": []
      },
      {
        "id": "ar-02",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "___ wann haben Sie die Beschwerden? – Seit Montag.",
          "ar": "منذ متى لديك هذه الأعراض؟ – منذ الاثنين."
        },
        "answer": "Seit",
        "explanation_ar": "السؤال عن بداية مدة مستمرة يكون بـ seit wann، والجواب يكون أيضًا بـ seit + حالة الجر: seit Montag, seit drei Tagen.",
        "rule": "seit + Dativ bei Zeitraum",
        "example": {
          "de": "Seit wann wohnen Sie in Deutschland?",
          "ar": "منذ متى تسكن في ألمانيا؟"
        },
        "alt_answers": []
      },
      {
        "id": "ar-03",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich bin ___ der AOK versichert.",
          "ar": "أنا مؤمّن عند صندوق AOK."
        },
        "options": [
          "bei",
          "in",
          "an",
          "auf"
        ],
        "answer_index": 0,
        "answer": "bei",
        "explanation_ar": "نقول versichert bei einer Krankenkasse، أي «مؤمّن عند صندوق التأمين الصحي»، و bei تأخذ حالة الجر.",
        "rule": "versichert sein bei + Dativ",
        "example": {
          "de": "Sie ist bei ihrer Mutter versichert.",
          "ar": "هي مؤمّنة عند والدتها."
        },
        "alt_answers": []
      },
      {
        "id": "ar-04",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Der Arzt verschreibt mir Tabletten ___ das Fieber.",
          "ar": "الطبيب يصف لي حبوبًا ضد الحمى."
        },
        "answer": "gegen",
        "explanation_ar": "الدواء ضد شيء ما يُعبَّر عنه بـ gegen + حالة النصب: Tabletten gegen Fieber, etwas gegen Kopfschmerzen.",
        "rule": "Medikamente gegen + Akkusativ",
        "example": {
          "de": "Hast du etwas gegen Husten?",
          "ar": "هل عندك شيء ضد السعال؟"
        },
        "alt_answers": []
      },
      {
        "id": "ar-05",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich habe einen Termin ___ zehn Uhr.",
          "ar": "عندي موعد في الساعة العاشرة."
        },
        "options": [
          "um",
          "in",
          "an",
          "auf"
        ],
        "answer_index": 0,
        "answer": "um",
        "explanation_ar": "الساعة الزمنية تأخذ um: um zehn Uhr. لا نستعمل in للساعة المحددة.",
        "rule": "Uhrzeit mit um",
        "example": {
          "de": "Der Termin ist um halb neun.",
          "ar": "الموعد في الثامنة والنصف."
        },
        "alt_answers": []
      },
      {
        "id": "ar-06",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Mir ___ schlecht. Ich glaube, ich muss mich übergeben.",
          "ar": "أشعر بالغثيان. أظن أنني سأتقيأ."
        },
        "options": [
          "ist",
          "bin",
          "hat",
          "habe"
        ],
        "answer_index": 0,
        "answer": "ist",
        "explanation_ar": "التعبير الألماني للغثيان هو Mir ist schlecht أو Mir ist übel، مع ضمير الجر mir والفعل ist. لا نقول Ich bin schlecht.",
        "rule": "unpersönliche Wendung: mir ist schlecht/übel",
        "example": {
          "de": "Mir ist übel, ich brauche frische Luft.",
          "ar": "أشعر بالغثيان، أحتاج هواءً نقيًا."
        },
        "alt_answers": []
      },
      {
        "id": "ar-07",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Ich bleibe heute zu Hause, ___ ich Fieber habe.",
          "ar": "أبقى في البيت اليوم لأن عندي حمى."
        },
        "answer": "weil",
        "explanation_ar": "weil تعني «لأن» وتفتح جملة ثانوية يأتي الفعل في نهايتها: ..., weil ich Fieber habe. ولو استعملنا denn لوجب أن يبقى الفعل في المكان الثاني: denn ich habe Fieber.",
        "rule": "Kausalsatz mit weil (Verb am Satzende)",
        "example": {
          "de": "Ich gehe nicht zur Arbeit, weil ich krank bin.",
          "ar": "لا أذهب إلى العمل لأنني مريض."
        },
        "alt_answers": [
          "da"
        ]
      },
      {
        "id": "ar-08",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Nehmen Sie die Tabletten dreimal ___ nach dem Essen.",
          "ar": "تناول الحبوب ثلاث مرات يوميًا بعد الأكل."
        },
        "options": [
          "täglich",
          "Tag",
          "Tages",
          "tagen"
        ],
        "answer_index": 0,
        "answer": "täglich",
        "explanation_ar": "täglich ظرف يعني «يوميًا» ولا يتغير. أما Tag فهو اسم (اليوم) ولا يصلح في هذا الموضع.",
        "rule": "Adverb täglich",
        "example": {
          "de": "Ich gehe täglich eine halbe Stunde spazieren.",
          "ar": "أتمشى نصف ساعة يوميًا."
        },
        "alt_answers": []
      },
      {
        "id": "ar-09",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Die Ärztin sagt, ich ___ drei Tage im Bett bleiben.",
          "ar": "الطبيبة تقول إنني يجب أن أبقى في السرير ثلاثة أيام."
        },
        "answer": "soll",
        "alt_answers": [
          "muss"
        ],
        "explanation_ar": "لنقل طلب شخص آخر نستعمل sollen: Die Ärztin sagt, ich soll ... bleiben. الفعل soll يأتي في المكان الثاني لأن الجملة بعد sagt جملة رئيسية، والفاعل ich هو المتكلم. ويمكن أيضًا أن نقول muss، لأن الطبيبة تُلزمك: Die Ärztin sagt, ich muss drei Tage im Bett bleiben.",
        "rule": "indirekte Aufforderung mit sollen",
        "example": {
          "de": "Mein Chef sagt, ich soll früher kommen.",
          "ar": "مديري يقول إنني يجب أن آتي أبكر."
        }
      },
      {
        "id": "ar-10",
        "type": "gap_fill",
        "skill": "vocabulary",
        "sentence": {
          "de": "Ich brauche eine ___ für meinen Arbeitgeber.",
          "ar": "أحتاج شهادة مرض لصاحب العمل."
        },
        "answer": "Krankmeldung",
        "explanation_ar": "Krankmeldung هي الورقة التي تثبت المرض لصاحب العمل، وتُسمى أيضًا Arbeitsunfähigkeitsbescheinigung (AU).",
        "rule": "Wortschatz: die Krankmeldung",
        "example": {
          "de": "Die Krankmeldung muss ich am ersten Tag abgeben.",
          "ar": "يجب أن أسلّم شهادة المرض في اليوم الأول."
        },
        "alt_answers": [
          "Krankschreibung",
          "Arbeitsunfähigkeitsbescheinigung"
        ]
      },
      {
        "id": "ar-11",
        "type": "multiple_choice",
        "skill": "vocabulary",
        "question": {
          "de": "Tut das ___?",
          "ar": "هل هذا يؤلم؟"
        },
        "options": [
          "weh",
          "weht",
          "Schmerz",
          "wehe"
        ],
        "answer_index": 0,
        "answer": "weh",
        "explanation_ar": "التعبير هو wehtun، وفي السؤال ينفصل الفعل: Tut das weh? كلمة weh جزء من الفعل ولا تُصرّف.",
        "rule": "Wendung: wehtun (tut weh)",
        "example": {
          "de": "Mein Kopf tut weh.",
          "ar": "رأسي يؤلمني."
        },
        "alt_answers": []
      },
      {
        "id": "ar-12",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Ich habe mich stark ___ (erkälten).",
          "ar": "أصبت بزكام قوي."
        },
        "answer": "erkältet",
        "explanation_ar": "الأفعال التي تبدأ بسابقة غير منفصلة مثل er- أو be- أو ver- لا تأخذ ge- في التصريف الثالث: erkälten → erkältet. ونستعمل معها haben.",
        "rule": "Perfekt ohne ge- (untrennbare Vorsilbe)",
        "example": {
          "de": "Sie hat sich im Regen erkältet.",
          "ar": "أصيبت بالزكام بسبب المطر."
        },
        "alt_answers": []
      },
      {
        "id": "ar-13",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Wann soll ich ___?",
          "ar": "متى يجب أن أعود؟"
        },
        "options": [
          "wiederkommen",
          "wieder kommen",
          "kommen wieder",
          "wiedergekommen"
        ],
        "answer_index": 0,
        "answer": "wiederkommen",
        "explanation_ar": "في صيغة المصدر يبقى الفعل المنفصل ملتصقًا: wiederkommen. الانفصال يحدث فقط في الجملة الرئيسية: Ich komme morgen wieder.",
        "rule": "trennbare Verben: Infinitiv zusammen",
        "example": {
          "de": "Ich muss morgen wiederkommen.",
          "ar": "يجب أن أعود غدًا."
        },
        "alt_answers": []
      }
    ]
  },
  {
    "id": "04-flughafen",
    "order": 4,
    "level": "B1",
    "title": {
      "de": "Am Flughafen",
      "ar": "في المطار"
    },
    "goal": {
      "de": "Einchecken, Gepäck aufgeben und den Weg zum Gate finden",
      "ar": "تسجيل الوصول وتسليم الأمتعة وإيجاد الطريق إلى البوابة"
    },
    "setting": {
      "de": "Check-in-Schalter am Flughafen, zwei Stunden vor dem Abflug",
      "ar": "مكتب تسجيل الوصول في المطار، ساعتين قبل الإقلاع"
    },
    "roles": [
      {
        "key": "passagier",
        "de": "Passagier",
        "ar": "المسافر"
      },
      {
        "key": "agentin",
        "de": "Frau Roth, Check-in",
        "ar": "السيدة روث، موظفة تسجيل الوصول"
      }
    ],
    "dialogue": [
      {
        "speaker": "agentin",
        "de": "Guten Morgen. Ihren Pass und die Buchungsbestätigung, bitte.",
        "ar": "صباح الخير. جواز السفر وتأكيد الحجز، من فضلك."
      },
      {
        "speaker": "passagier",
        "de": "Guten Morgen. Hier sind mein Pass und mein Ticket. Ich fliege nach München.",
        "ar": "صباح الخير. هذا جواز سفري وتذكرتي. أنا مسافر إلى ميونخ."
      },
      {
        "speaker": "agentin",
        "de": "Danke. Haben Sie Gepäck dabei?",
        "ar": "شكرًا. هل معك أمتعة؟"
      },
      {
        "speaker": "passagier",
        "de": "Ja, einen Koffer und ein Handgepäckstück.",
        "ar": "نعم، حقيبة كبيرة وقطعة أمتعة يدوية."
      },
      {
        "speaker": "agentin",
        "de": "Stellen Sie den Koffer bitte auf die Waage ... 26 Kilo. Sie dürfen 23 Kilo mitnehmen.",
        "ar": "ضع الحقيبة على الميزان من فضلك... 26 كيلو. المسموح لك 23 كيلو."
      },
      {
        "speaker": "passagier",
        "de": "Oh, das wusste ich nicht. Was kostet das zusätzlich?",
        "ar": "أوه، لم أكن أعرف ذلك. كم يكلف الزائد؟"
      },
      {
        "speaker": "agentin",
        "de": "40 Euro für die drei Kilo. Sie können auch etwas ins Handgepäck umpacken.",
        "ar": "40 يورو مقابل الثلاثة كيلو. يمكنك أيضًا أن تنقل شيئًا إلى الأمتعة اليدوية."
      },
      {
        "speaker": "passagier",
        "de": "Dann packe ich schnell die Schuhe um. Moment bitte ... So, jetzt sind es 23 Kilo.",
        "ar": "إذن سأنقل الحذاء بسرعة. لحظة من فضلك... هكذا، الآن صارت 23 كيلو."
      },
      {
        "speaker": "agentin",
        "de": "Perfekt. Möchten Sie einen Platz am Fenster oder am Gang?",
        "ar": "ممتاز. هل تريد مقعدًا عند النافذة أم عند الممر؟"
      },
      {
        "speaker": "passagier",
        "de": "Am Gang, bitte. Und wann beginnt das Boarding?",
        "ar": "عند الممر، من فضلك. ومتى يبدأ الصعود إلى الطائرة؟"
      },
      {
        "speaker": "agentin",
        "de": "Ihr Flug geht um 10:40 Uhr von Gate B12. Das Boarding beginnt um zehn Uhr.",
        "ar": "رحلتك تنطلق في الساعة 10:40 من البوابة B12. الصعود يبدأ في الساعة العاشرة."
      },
      {
        "speaker": "passagier",
        "de": "Wie komme ich zum Gate B12?",
        "ar": "كيف أصل إلى البوابة B12؟"
      },
      {
        "speaker": "agentin",
        "de": "Gehen Sie durch die Sicherheitskontrolle und dann die Treppe hinunter. Der Weg ist ausgeschildert. Achten Sie auf die Durchsagen, manchmal ändert sich das Gate.",
        "ar": "اذهب عبر نقطة التفتيش الأمني ثم انزل بالدرج. الطريق مكتوب على اللوحات. انتبه إلى الإعلانات، أحيانًا تتغير البوابة."
      },
      {
        "speaker": "passagier",
        "de": "Alles klar, vielen Dank. Dann gehe ich jetzt zur Kontrolle.",
        "ar": "كل شيء واضح، شكرًا جزيلًا. إذن سأذهب الآن إلى التفتيش."
      }
    ],
    "phrases": [
      {
        "de": "Hier sind mein Pass und mein Ticket.",
        "ar": "هذا جواز سفري وتذكرتي."
      },
      {
        "de": "Ich fliege nach München.",
        "ar": "أنا مسافر إلى ميونخ."
      },
      {
        "de": "Ich habe einen Koffer und ein Handgepäckstück.",
        "ar": "معي حقيبة كبيرة وقطعة أمتعة يدوية."
      },
      {
        "de": "Wie viel Gepäck darf ich mitnehmen?",
        "ar": "كم كمية الأمتعة المسموح لي بها؟"
      },
      {
        "de": "Der Koffer ist zu schwer.",
        "ar": "الحقيبة ثقيلة جدًا."
      },
      {
        "de": "Was kostet das zusätzlich?",
        "ar": "كم يكلف ذلك إضافيًا؟"
      },
      {
        "de": "Ich möchte einen Platz am Gang.",
        "ar": "أريد مقعدًا عند الممر."
      },
      {
        "de": "Wann beginnt das Boarding?",
        "ar": "متى يبدأ الصعود إلى الطائرة؟"
      },
      {
        "de": "Von welchem Gate geht der Flug?",
        "ar": "من أي بوابة تنطلق الرحلة؟"
      },
      {
        "de": "Wo ist die Sicherheitskontrolle?",
        "ar": "أين نقطة التفتيش الأمني؟"
      },
      {
        "de": "Wie komme ich zum Gate B12?",
        "ar": "كيف أصل إلى البوابة B12؟"
      },
      {
        "de": "Mein Flug hat Verspätung.",
        "ar": "رحلتي متأخرة."
      },
      {
        "de": "Ich habe meinen Anschlussflug verpasst.",
        "ar": "فوّت رحلة الربط."
      },
      {
        "de": "Wo ist die Gepäckausgabe?",
        "ar": "أين مكان استلام الأمتعة؟"
      },
      {
        "de": "Mein Koffer ist nicht angekommen.",
        "ar": "حقيبتي لم تصل."
      },
      {
        "de": "Darf ich das im Handgepäck mitnehmen?",
        "ar": "هل يمكنني أخذ هذا في الأمتعة اليدوية؟"
      },
      {
        "de": "Ich möchte online einchecken.",
        "ar": "أريد تسجيل الوصول عبر الإنترنت."
      },
      {
        "de": "Gute Reise!",
        "ar": "رحلة سعيدة!"
      }
    ],
    "exercises": [
      {
        "id": "fl-01",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich fliege morgen ___ München.",
          "ar": "أسافر غدًا إلى ميونخ."
        },
        "options": [
          "nach",
          "zu",
          "in",
          "an"
        ],
        "answer_index": 0,
        "answer": "nach",
        "explanation_ar": "مع المدن ومعظم الدول بدون أداة نستعمل nach: nach München, nach Deutschland. أما in فتأتي مع الدول التي لها أداة: in die Türkei.",
        "rule": "Ortsangabe: nach + Stadt/Land ohne Artikel",
        "example": {
          "de": "Wir fliegen nach Wien.",
          "ar": "نسافر إلى فيينا."
        },
        "alt_answers": []
      },
      {
        "id": "fl-02",
        "type": "gap_fill",
        "skill": "vocabulary",
        "sentence": {
          "de": "Ich habe einen Koffer und ein ___ (Handgepäck).",
          "ar": "معي حقيبة كبيرة وقطعة أمتعة يدوية."
        },
        "answer": "Handgepäckstück",
        "explanation_ar": "قطعة واحدة من الأمتعة اليدوية تسمى Handgepäckstück، وجمعها Handgepäckstücke. كلمة Handgepäck وحدها تعني الأمتعة اليدوية بشكل عام.",
        "rule": "Wortschatz: das Handgepäckstück",
        "example": {
          "de": "Ihr Handgepäckstück ist zu groß für die Kabine.",
          "ar": "قطعة أمتعتك اليدوية كبيرة جدًا على المقصورة."
        },
        "alt_answers": []
      },
      {
        "id": "fl-03",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Sie ___ 23 Kilo Gepäck mitnehmen.",
          "ar": "المسموح لك بحمل 23 كيلو من الأمتعة."
        },
        "options": [
          "dürfen",
          "darf",
          "dürft",
          "gedurft"
        ],
        "answer_index": 0,
        "answer": "dürfen",
        "explanation_ar": "مع ضمير المخاطبة المهذبة Sie يأتي الفعل dürfen بدون نون إضافية: Sie dürfen. صيغة darf للمفرد الغائب، و dürft لضمير du.",
        "rule": "Modalverb: Sie dürfen",
        "example": {
          "de": "Sie dürfen hier nicht rauchen.",
          "ar": "لا يُسمح لك بالتدخين هنا."
        },
        "alt_answers": []
      },
      {
        "id": "fl-04",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Das Flugzeug ___ um 10:40 Uhr ab.",
          "ar": "الطائرة تقلع في الساعة 10:40."
        },
        "answer": "hebt",
        "explanation_ar": "abheben تعني «تقلع»، وهي من الأفعال المنفصلة. في الجملة الرئيسية تبقى السابقة ab في النهاية: Das Flugzeug hebt ... ab.",
        "rule": "abheben (trennbares Verb)",
        "example": {
          "de": "Wann hebt der nächste Flug ab?",
          "ar": "متى تقلع الرحلة القادمة؟"
        },
        "alt_answers": []
      },
      {
        "id": "fl-05",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Der Flug geht ___ Gate B12.",
          "ar": "الرحلة تنطلق من البوابة B12."
        },
        "options": [
          "von",
          "aus",
          "nach",
          "bei"
        ],
        "answer_index": 0,
        "answer": "von",
        "explanation_ar": "نقطة الانطلاق تُعبَّر عنها بـ von + حالة الجر: von Gate B12, von Gleis drei.",
        "rule": "von + Dativ (Ausgangspunkt)",
        "example": {
          "de": "Der Zug fährt von Gleis drei ab.",
          "ar": "القطار ينطلق من الرصيف الثالث."
        },
        "alt_answers": []
      },
      {
        "id": "fl-06",
        "type": "gap_fill",
        "skill": "vocabulary",
        "sentence": {
          "de": "Mein Flug ___ 40 Minuten Verspätung.",
          "ar": "رحلتي متأخرة 40 دقيقة."
        },
        "answer": "hat",
        "explanation_ar": "التعبير هو Verspätung haben: Mein Flug hat Verspätung. الفاعل Flug مفرد، لذلك نستعمل hat.",
        "rule": "Wendung: Verspätung haben",
        "example": {
          "de": "Der Bus hat heute zehn Minuten Verspätung.",
          "ar": "الحافلة متأخرة اليوم عشر دقائق."
        },
        "alt_answers": []
      },
      {
        "id": "fl-07",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich möchte einen Platz ___ Fenster.",
          "ar": "أريد مقعدًا عند النافذة."
        },
        "options": [
          "am",
          "im",
          "ans",
          "zum"
        ],
        "answer_index": 0,
        "answer": "am",
        "explanation_ar": "الموضع في الطائرة أو القطار يُعبَّر عنه بـ am + حالة الجر: am Fenster, am Gang. أما ans فتعني «إلى النافذة» وتدل على حركة.",
        "rule": "Ortsangabe: am Fenster / am Gang",
        "example": {
          "de": "Ich sitze gern am Gang.",
          "ar": "أحب الجلوس عند الممر."
        },
        "alt_answers": []
      },
      {
        "id": "fl-08",
        "type": "gap_fill",
        "skill": "vocabulary",
        "sentence": {
          "de": "Wo ist die ___? Ich muss durch die Kontrolle.",
          "ar": "أين نقطة التفتيش الأمني؟ يجب أن أمر عبر التفتيش."
        },
        "answer": "Sicherheitskontrolle",
        "explanation_ar": "Sicherheitskontrolle تعني «نقطة التفتيش الأمني»، وجمعها Sicherheitskontrollen. الفعل المصدري هو kontrollieren.",
        "rule": "Wortschatz: die Sicherheitskontrolle",
        "example": {
          "de": "An der Sicherheitskontrolle muss ich den Laptop auspacken.",
          "ar": "في التفتيش الأمني يجب أن أُخرج الحاسوب من الحقيبة."
        },
        "alt_answers": []
      },
      {
        "id": "fl-09",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Mein Koffer ist nicht ___.",
          "ar": "حقيبتي لم تصل."
        },
        "options": [
          "angekommen",
          "ankommen",
          "angekommt",
          "ankommt"
        ],
        "answer_index": 0,
        "answer": "angekommen",
        "explanation_ar": "kommen مع السابقة an تصبح في التصريف الثالث angekommen (an-ge-kommen). الفعل kommen قوي ويأخذ sein في الماضي: ist ... angekommen.",
        "rule": "Perfekt: an-ge-kommen",
        "example": {
          "de": "Der Zug ist pünktlich angekommen.",
          "ar": "وصل القطار في الوقت المحدد."
        },
        "alt_answers": []
      },
      {
        "id": "fl-10",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "___ ich das im Handgepäck mitnehmen?",
          "ar": "هل يمكنني أخذ هذا في الأمتعة اليدوية؟"
        },
        "answer": "Darf",
        "explanation_ar": "لطلب الإذن نستعمل dürfen: Darf ich ...? صيغة darf تأتي مع الفاعل ich في بداية السؤال.",
        "rule": "Modalverb dürfen: Erlaubnis",
        "example": {
          "de": "Darf ich hier sitzen?",
          "ar": "هل يمكنني الجلوس هنا؟"
        },
        "alt_answers": []
      },
      {
        "id": "fl-11",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Können Sie mir sagen, ___ ich zum Gate B12 komme?",
          "ar": "هل يمكنكم أن تخبروني كيف أصل إلى البوابة B12؟"
        },
        "options": [
          "wie",
          "wohin",
          "wo",
          "dass"
        ],
        "answer_index": 0,
        "answer": "wie",
        "explanation_ar": "نسأل عن الطريقة بـ wie. أما wohin فنسأل بها عن الوجهة، و wo عن المكان نفسه: Wo ist das Gate?",
        "rule": "indirekte Frage mit wie",
        "example": {
          "de": "Können Sie mir sagen, wie ich zum Bahnhof komme?",
          "ar": "هل يمكنكم أن تخبروني كيف أصل إلى المحطة؟"
        },
        "alt_answers": []
      },
      {
        "id": "fl-12",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Ich habe meinen Anschlussflug ___ (verpassen).",
          "ar": "فوّت رحلة الربط."
        },
        "answer": "verpasst",
        "explanation_ar": "السابقة ver- غير منفصلة، لذلك لا نضيف ge- في التصريف الثالث: verpassen → verpasst. ونستعمل معه haben.",
        "rule": "Perfekt ohne ge- (untrennbare Vorsilbe)",
        "example": {
          "de": "Wir haben den Bus verpasst.",
          "ar": "فوّتنا الحافلة."
        },
        "alt_answers": []
      },
      {
        "id": "fl-13",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Wie viel Gepäck darf ich ___nehmen?",
          "ar": "كم كمية الأمتعة المسموح لي بأخذها؟"
        },
        "options": [
          "mit",
          "auf",
          "an",
          "ein"
        ],
        "answer_index": 0,
        "answer": "mit",
        "explanation_ar": "الفعل هو mitnehmen (يأخذ معه)، وفي السؤال يبقى المصدر ملتصقًا: mitnehmen. في الجملة الرئيسية ينفصل: Ich nehme zwei Koffer mit.",
        "rule": "mitnehmen (trennbares Verb)",
        "example": {
          "de": "Ich nehme nur einen Rucksack mit.",
          "ar": "آخذ حقيبة ظهر واحدة فقط."
        },
        "alt_answers": []
      }
    ]
  },
  {
    "id": "05-alltag-kontakt",
    "order": 5,
    "level": "B1",
    "title": {
      "de": "Alltag mit Nachbarn: Telefon, Termine, Small Talk",
      "ar": "الحياة اليومية مع الجيران: الهاتف والمواعيد والحديث العابر"
    },
    "goal": {
      "de": "Am Telefon höflich sprechen, Termine abmachen und Small Talk mit Nachbarn führen",
      "ar": "التحدث بأدب في الهاتف وترتيب المواعيد والحديث العابر مع الجيران"
    },
    "setting": {
      "de": "Telefongespräch zwischen Nachbarn im selben Haus, abends",
      "ar": "مكالمة هاتفية بين جارين في نفس العمارة، في المساء"
    },
    "roles": [
      {
        "key": "nachbar",
        "de": "Nachbar",
        "ar": "الجار"
      },
      {
        "key": "nachbarin",
        "de": "Frau Sahin, Nachbarin aus dem dritten Stock",
        "ar": "السيدة شاهين، الجارة من الطابق الثالث"
      }
    ],
    "dialogue": [
      {
        "speaker": "nachbarin",
        "de": "Hallo, hier ist Sahin aus dem dritten Stock. Störe ich gerade?",
        "ar": "مرحبًا، أنا شاهين من الطابق الثالث. هل أزعجك الآن؟"
      },
      {
        "speaker": "nachbar",
        "de": "Hallo Frau Sahin, nein, gar nicht. Ich bin gerade zu Hause.",
        "ar": "مرحبًا السيدة شاهين، لا، أبدًا. أنا في البيت الآن."
      },
      {
        "speaker": "nachbarin",
        "de": "Gut. Ein Paket für Sie wurde bei mir abgegeben. Der Bote hat geklingelt, aber Sie waren nicht da.",
        "ar": "جيد. تُرك عندي طرد لك. عامل التوصيل قرع الجرس لكنك لم تكن موجودًا."
      },
      {
        "speaker": "nachbar",
        "de": "Ach, danke, dass Sie Bescheid sagen. Ich hole es gleich ab. Ist es groß?",
        "ar": "آه، شكرًا لأنك أخبرتني. سآتي لأخذه حالًا. هل هو كبير؟"
      },
      {
        "speaker": "nachbarin",
        "de": "Nein, ein kleiner Karton. Ich bin bis sechs Uhr zu Hause.",
        "ar": "لا، علبة صغيرة. سأكون في البيت حتى السادسة."
      },
      {
        "speaker": "nachbar",
        "de": "Super, ich komme in zehn Minuten runter. Übrigens: Am Samstag machen wir im Hof ein kleines Fest. Kommen Sie auch?",
        "ar": "رائع، سأنزل بعد عشر دقائق. بالمناسبة: يوم السبت نقيم حفلة صغيرة في الفناء. هل ستأتين أيضًا؟"
      },
      {
        "speaker": "nachbarin",
        "de": "Oh, schön. Um wie viel Uhr geht es los?",
        "ar": "أوه، جميل. في أي ساعة تبدأ؟"
      },
      {
        "speaker": "nachbar",
        "de": "Um fünf. Jeder bringt etwas zu essen mit. Ich mache einen Salat.",
        "ar": "في الخامسة. كل واحد يُحضر شيئًا للأكل. أنا سأحضّر سلطة."
      },
      {
        "speaker": "nachbarin",
        "de": "Ich könnte einen Kuchen backen. Soll ich noch etwas mitbringen?",
        "ar": "يمكنني أن أخبز كعكة. هل أحضر شيئًا آخر؟"
      },
      {
        "speaker": "nachbar",
        "de": "Wenn Sie möchten, bringen Sie gern Gläser mit. Wir haben nicht genug.",
        "ar": "إن أردتِ، أحضري أكوابًا. ليس عندنا ما يكفي."
      },
      {
        "speaker": "nachbarin",
        "de": "Mache ich. Übrigens bin ich nächste Woche von Dienstag bis Donnerstag weg. Könnten Sie vielleicht meine Blumen gießen?",
        "ar": "سأفعل ذلك. بالمناسبة، سأكون غائبة الأسبوع القادم من الثلاثاء إلى الخميس. هل يمكنك أن تسقي أزهاري؟"
      },
      {
        "speaker": "nachbar",
        "de": "Das mache ich gern. Schreiben Sie mir einfach eine Nachricht, wo die Gießkanne steht.",
        "ar": "سأفعل ذلك بكل سرور. أرسلي لي رسالة فقط تخبرينني فيها أين توجد المروية."
      },
      {
        "speaker": "nachbarin",
        "de": "Perfekt, vielen Dank. Bis Samstag dann!",
        "ar": "ممتاز، شكرًا جزيلًا. إذن إلى السبت!"
      },
      {
        "speaker": "nachbar",
        "de": "Bis Samstag. Tschüss!",
        "ar": "إلى السبت. إلى اللقاء!"
      }
    ],
    "phrases": [
      {
        "de": "Störe ich gerade?",
        "ar": "هل أزعجك الآن؟"
      },
      {
        "de": "Nein, gar nicht.",
        "ar": "لا، أبدًا."
      },
      {
        "de": "Ein Paket für Sie wurde bei mir abgegeben.",
        "ar": "تُرك عندي طرد لك."
      },
      {
        "de": "Danke, dass Sie Bescheid sagen.",
        "ar": "شكرًا لأنك أخبرتني."
      },
      {
        "de": "Ich hole es gleich ab.",
        "ar": "سآتي لأخذه حالًا."
      },
      {
        "de": "Ich komme in zehn Minuten runter.",
        "ar": "سأنزل بعد عشر دقائق."
      },
      {
        "de": "Übrigens, ...",
        "ar": "بالمناسبة، ..."
      },
      {
        "de": "Um wie viel Uhr geht es los?",
        "ar": "في أي ساعة تبدأ؟"
      },
      {
        "de": "Soll ich noch etwas mitbringen?",
        "ar": "هل أحضر شيئًا آخر؟"
      },
      {
        "de": "Könnten Sie vielleicht ...?",
        "ar": "هل يمكنك ربما أن ...؟"
      },
      {
        "de": "Das mache ich gern.",
        "ar": "سأفعل ذلك بكل سرور."
      },
      {
        "de": "Schreiben Sie mir einfach eine Nachricht.",
        "ar": "أرسل لي رسالة فقط."
      },
      {
        "de": "Ich bin nächste Woche weg.",
        "ar": "سأكون غائبًا الأسبوع القادم."
      },
      {
        "de": "Guten Tag, hier ist El Amrani. Kann ich bitte mit Frau Sahin sprechen?",
        "ar": "مرحبًا، أنا المرزوقي. هل يمكنني التحدث مع السيدة شاهين من فضلك؟"
      },
      {
        "de": "Könnten Sie mich bitte zurückrufen?",
        "ar": "هل يمكنكم أن تعاودوا الاتصال بي؟"
      },
      {
        "de": "Ich rufe später noch einmal an.",
        "ar": "سأتصل مرة أخرى لاحقًا."
      },
      {
        "de": "Es tut mir leid, ich habe mich verwählt.",
        "ar": "أعتذر، لقد أخطأت في الرقم."
      },
      {
        "de": "Würde es Ihnen am Donnerstag um vier passen?",
        "ar": "هل يناسبكم الخميس في الرابعة؟"
      },
      {
        "de": "Ich muss den Termin leider verschieben.",
        "ar": "للأسف يجب أن أؤجل الموعد."
      },
      {
        "de": "Bis Samstag dann!",
        "ar": "إذن إلى السبت!"
      }
    ],
    "exercises": [
      {
        "id": "al-01",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "___ ich gerade?",
          "ar": "هل أزعجك الآن؟"
        },
        "options": [
          "Störe",
          "Stören",
          "Stört",
          "Störest"
        ],
        "answer_index": 0,
        "answer": "Störe",
        "explanation_ar": "السؤال الذي جوابه نعم أو لا يبدأ بالفعل. مع الفاعل ich تكون الصيغة störe بدون نون: Störe ich? صيغة stören تُستعمل مع Sie أو wir.",
        "rule": "Fragesatz ohne Fragewort: Verb am Anfang",
        "example": {
          "de": "Brauche ich einen Termin?",
          "ar": "هل أحتاج موعدًا؟"
        },
        "alt_answers": []
      },
      {
        "id": "al-02",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Könnten Sie vielleicht meine Blumen ___ (gießen)?",
          "ar": "هل يمكنك أن تسقي أزهاري؟"
        },
        "answer": "gießen",
        "explanation_ar": "للطلب المهذب نستعمل Könnten Sie ...? ويأتي المصدر في نهاية الجملة: ... meine Blumen gießen. لا نصرّف الفعل بعد könnten.",
        "rule": "Konjunktiv II könnte + Infinitiv (höfliche Bitte)",
        "example": {
          "de": "Könnten Sie mir bitte helfen?",
          "ar": "هل يمكنكم مساعدتي من فضلكم؟"
        },
        "alt_answers": []
      },
      {
        "id": "al-03",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Um wie viel Uhr ___ es los?",
          "ar": "في أي ساعة تبدأ؟"
        },
        "options": [
          "geht",
          "gehen",
          "macht",
          "hat"
        ],
        "answer_index": 0,
        "answer": "geht",
        "explanation_ar": "التعبير هو es geht los من الفعل losgehen (يبدأ). الفاعل es مفرد، لذلك نستعمل geht.",
        "rule": "losgehen: es geht los",
        "example": {
          "de": "Wann geht das Konzert los?",
          "ar": "متى تبدأ الحفلة الموسيقية؟"
        },
        "alt_answers": []
      },
      {
        "id": "al-04",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Danke, ___ Sie Bescheid sagen.",
          "ar": "شكرًا لأنك أخبرتني."
        },
        "answer": "dass",
        "explanation_ar": "بعد التعبير Danke نستعمل جملة بـ dass ويأتي الفعل في نهايتها: Danke, dass Sie Bescheid sagen.",
        "rule": "dass-Satz nach Danke",
        "example": {
          "de": "Danke, dass du mir geholfen hast.",
          "ar": "شكرًا لأنك ساعدتني."
        },
        "alt_answers": []
      },
      {
        "id": "al-05",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich komme ___ zehn Minuten runter.",
          "ar": "سأنزل بعد عشر دقائق."
        },
        "options": [
          "in",
          "an",
          "auf",
          "bei"
        ],
        "answer_index": 0,
        "answer": "in",
        "explanation_ar": "للتعبير عن مدة تمر قبل حدث في المستقبل نستعمل in + حالة الجر: in zehn Minuten (بعد عشر دقائق). أما seit فتعني «منذ».",
        "rule": "in + Dativ (Zeitdauer in der Zukunft)",
        "example": {
          "de": "Der Arzt kommt in fünf Minuten.",
          "ar": "الطبيب سيأتي بعد خمس دقائق."
        },
        "alt_answers": []
      },
      {
        "id": "al-06",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Würde es Ihnen am Montag ___ vier passen?",
          "ar": "هل يناسبكم الاثنين في الرابعة؟"
        },
        "options": [
          "um",
          "in",
          "an",
          "auf"
        ],
        "answer_index": 0,
        "answer": "um",
        "explanation_ar": "الساعة الزمنية تأخذ um: um vier. و würden ... passen هي صيغة مهذبة للسؤال عن الموعد.",
        "rule": "Uhrzeit mit um; höfliche Frage mit würde",
        "example": {
          "de": "Würde es Ihnen um zwei passen?",
          "ar": "هل يناسبكم في الثانية؟"
        },
        "alt_answers": []
      },
      {
        "id": "al-07",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "Ich bin nächste Woche ___ Dienstag bis Donnerstag weg.",
          "ar": "سأكون غائبًا الأسبوع القادم من الثلاثاء إلى الخميس."
        },
        "answer": "von",
        "explanation_ar": "الفترة الزمنية تُعبَّر عنها بـ von ... bis: von Dienstag bis Donnerstag. von تأخذ حالة الجر، لكن أيام الأسبوع هنا بدون أداة.",
        "rule": "von ... bis (Zeitraum)",
        "example": {
          "de": "Ich arbeite von Montag bis Freitag.",
          "ar": "أعمل من الاثنين إلى الجمعة."
        },
        "alt_answers": []
      },
      {
        "id": "al-08",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Soll ich noch etwas ___?",
          "ar": "هل أحضر شيئًا آخر؟"
        },
        "options": [
          "mitbringen",
          "bringen mit",
          "mitgebracht",
          "mitbringt"
        ],
        "answer_index": 0,
        "answer": "mitbringen",
        "explanation_ar": "في السؤال الذي يبدأ بـ Soll يبقى الفعل في صيغة المصدر في النهاية: Soll ich ... mitbringen? الفعل mitbringen منفصل، لكنه يبقى ملتصقًا في المصدر.",
        "rule": "trennbare Verben: Infinitiv zusammen",
        "example": {
          "de": "Soll ich einen Kuchen mitbringen?",
          "ar": "هل أحضر كعكة؟"
        },
        "alt_answers": []
      },
      {
        "id": "al-09",
        "type": "gap_fill",
        "skill": "grammar",
        "sentence": {
          "de": "___ Sie mir bitte eine Nachricht, wenn Sie zu Hause sind.",
          "ar": "أرسل لي رسالة من فضلك عندما تكون في البيت."
        },
        "answer": "Schreiben",
        "explanation_ar": "صيغة الأمر المهذبة مع Sie هي: الفعل + Sie: Schreiben Sie ... لا نضيف حرف t ولا نستعمل صيغة du.",
        "rule": "Imperativ mit Sie: Verb + Sie",
        "example": {
          "de": "Rufen Sie mich bitte an.",
          "ar": "اتصل بي من فضلك."
        },
        "alt_answers": []
      },
      {
        "id": "al-10",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Es tut mir leid, ich habe mich ___.",
          "ar": "أعتذر، لقد أخطأت في الرقم."
        },
        "options": [
          "verwählt",
          "gewählt",
          "anwählt",
          "verwählen"
        ],
        "answer_index": 0,
        "answer": "verwählt",
        "explanation_ar": "sich verwählen تعني «يخطئ في رقم الهاتف». السابقة ver- غير منفصلة، لذلك التصريف الثالث هو verwählt بدون ge-.",
        "rule": "sich verwählen: Perfekt ohne ge-",
        "example": {
          "de": "Entschuldigung, ich habe mich verwählt.",
          "ar": "عذرًا، لقد أخطأت في الرقم."
        },
        "alt_answers": []
      },
      {
        "id": "al-11",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Ich rufe später noch einmal ___.",
          "ar": "سأتصل مرة أخرى لاحقًا."
        },
        "options": [
          "an",
          "auf",
          "zu",
          "mit"
        ],
        "answer_index": 0,
        "answer": "an",
        "explanation_ar": "الفعل anrufen (يتصل هاتفيًا) منفصل: في الجملة الرئيسية تبقى السابقة an في النهاية: Ich rufe ... an.",
        "rule": "anrufen (trennbares Verb)",
        "example": {
          "de": "Ich rufe dich heute Abend an.",
          "ar": "سأتصل بك هذا المساء."
        },
        "alt_answers": []
      },
      {
        "id": "al-12",
        "type": "gap_fill",
        "skill": "vocabulary",
        "sentence": {
          "de": "Ich muss den Termin leider ___ (verschieben).",
          "ar": "للأسف يجب أن أؤجل الموعد."
        },
        "answer": "verschieben",
        "explanation_ar": "verschieben تعني «يؤجل» أو «يزحزح». بعد muss يأتي المصدر في نهاية الجملة، والسابقة ver- غير منفصلة.",
        "rule": "Wortschatz: den Termin verschieben",
        "example": {
          "de": "Können wir das Treffen auf Freitag verschieben?",
          "ar": "هل يمكننا تأجيل اللقاء إلى الجمعة؟"
        },
        "alt_answers": []
      },
      {
        "id": "al-13",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "Könnten Sie mich bitte ___?",
          "ar": "هل يمكنكم أن تعاودوا الاتصال بي؟"
        },
        "options": [
          "zurückrufen",
          "zurück rufen",
          "rufen zurück",
          "zurückgerufen"
        ],
        "answer_index": 0,
        "answer": "zurückrufen",
        "explanation_ar": "في صيغة المصدر يبقى الفعل المنفصل ملتصقًا: zurückrufen. الانفصال يحدث في الجملة الرئيسية: Ich rufe Sie später zurück.",
        "rule": "trennbare Verben: zurück|rufen",
        "example": {
          "de": "Ich rufe Sie in einer Stunde zurück.",
          "ar": "سأعاود الاتصال بك بعد ساعة."
        },
        "alt_answers": []
      },
      {
        "id": "al-14",
        "type": "multiple_choice",
        "skill": "grammar",
        "question": {
          "de": "___ Sie mir bitte sagen, wann der Termin ist?",
          "ar": "هل يمكنكم أن تخبروني متى الموعد؟"
        },
        "options": [
          "Könnten",
          "Konnte",
          "Kann",
          "Können Sie"
        ],
        "answer_index": 0,
        "answer": "Könnten",
        "explanation_ar": "للطلب المهذب نستعمل صيغة الشرط الثاني Könnten Sie ...? أما Konnten فهي الماضي، و Kann لا تناسب ضمير Sie.",
        "rule": "Konjunktiv II könnte (höfliche Bitte)",
        "example": {
          "de": "Könnten Sie das bitte wiederholen?",
          "ar": "هل يمكنكم إعادة ذلك من فضلكم؟"
        },
        "alt_answers": []
      }
    ]
  }
];
