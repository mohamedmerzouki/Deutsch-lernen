'use strict';
/* قواعد المستوى B1 — 13 موضوعاً بصيغة امتحان ÖSD B1
   كل موضوع: شرح بالعربية + جدول اختياري + 5 أمثلة + نصائح + 4 أسئلة.
   كل المحتوى أصلي من تأليف فريق التطبيق، حسب المنهج القياسي (Goethe / Duden / ÖSD). */

window.GRAMMAR_B1 = [
  {
    id: 'b1-konjunktiv2',
    level: 'B1',
    titleAr: 'Konjunktiv II مع würde / hätte / wäre',
    titleDe: 'Konjunktiv II mit würde, hätte und wäre',
    summaryAr: 'تعلّم كيف تعبّر عن الأمنيات والفرضيات والمواقف غير الواقعية باستعمال würde و hätte و wäre.',
    explanation: [
      'الـ (Konjunktiv II) هو صيغة نحوية نستعملها عندما نتكلم عن شيء غير حقيقي أو غير مؤكد: أمنية، فرضية، أو موقف نتخيّله. أشهر صيغها هي (würde + Infinitiv) مع معظم الأفعال، و (wäre) للفعل (sein) و (hätte) للفعل (haben).',
      'مع الأفعال العادية نستعمل غالباً (würde): مثلاً (Ich würde gern reisen) تعني «أودّ أن أسافر». أما مع (sein) و (haben) والأفعال الناقصة (können، müssen، sollen...) فالأصح أن نستعمل الصيغة الحقيقية: (wäre، hätte، könnte، müsste...). فلا نقُل (Ich würde sein) بل (Ich wäre).',
      'في جمل الشرط غير الواقعية (irreale Bedingungssätze) يأتي الفعل في صيغة (Konjunktiv II) في الجملتين: (Wenn ich mehr Zeit hätte, würde ich mehr lernen). انتبه: الفعل المصرّف في الجملة الفرعية يأتي في الآخر.'
    ],
    table: {
      headers: ['الفعل', 'Konjunktiv II', 'مثال'],
      rows: [
        ['sein', 'ich wäre', 'Ich wäre gern in Deutschland.'],
        ['haben', 'ich hätte', 'Wenn ich Geld hätte, würde ich reisen.'],
        ['arbeiten', 'ich würde arbeiten', 'Ich würde gern als Koch arbeiten.'],
        ['können', 'ich könnte', 'Ich könnte dir helfen.'],
        ['gehen', 'ich würde gehen', 'Ich würde gern nach Berlin gehen.']
      ]
    },
    examples: [
      { de: 'Ich würde gern in Deutschland arbeiten.', ar: 'أودّ أن أعمل في ألمانيا.' },
      { de: 'Wenn ich mehr Zeit hätte, würde ich jeden Tag Deutsch lernen.', ar: 'لو كان لديّ وقت أكثر، لتعلمت الألمانية كل يوم.' },
      { de: 'Ich wäre gern schon in Deutschland.', ar: 'أتمنى لو كنت الآن في ألمانيا.' },
      { de: 'Wenn ich viel Geld hätte, würde ich einen Deutschkurs in Berlin machen.', ar: 'لو كان لديّ مال كثير، لأخذت دورة ألمانية في برلين.' },
      { de: 'Er würde dir gern helfen, aber er hat heute keine Zeit.', ar: 'هو يودّ مساعدتك، لكن ليس لديه وقت اليوم.' }
    ],
    tips: ['في امتحان ÖSD B1 يظهر (Konjunktiv II) كثيراً في قسم الكتابة والتحدث، خصوصاً في الأمنيات والطلبات المهذبة. تدرّب على جمل (Ich würde gern...) و (Wenn ich ... hätte, würde ich...).'],
    quiz: [
      { q: 'أي جملة صحيحة للتعبير عن أمنية؟', opts: ['Ich will gern in Deutschland arbeiten.', 'Ich würde gern in Deutschland arbeiten.', 'Ich werde gern in Deutschland arbeiten.'], answer: 1, explainAr: 'صيغة (würde + Infinitiv) هي الصيغة الصحيحة للتعبير عن الأمنية.' },
      { q: 'أكمل الجملة: Wenn ich mehr Geld ___, würde ich nach Deutschland reisen.', opts: ['habe', 'hätte', 'hatte'], answer: 1, explainAr: 'في جملة الشرط غير الواقعية نستعمل (hätte)، وهي صيغة Konjunktiv II من الفعل (haben).' },
      { q: 'ما صيغة Konjunktiv II الصحيحة من الفعل sein للضمير ich؟', opts: ['ich bin', 'ich würde sein', 'ich wäre'], answer: 2, explainAr: 'مع (sein) نستعمل الصيغة الحقيقية (wäre)، وليس (würde sein).' },
      { q: 'أي جملة تعبّر عن فرضية غير واقعية؟', opts: ['Wenn es regnet, bleibe ich zu Hause.', 'Wenn ich reich wäre, würde ich ein Haus kaufen.', 'Ich gehe morgen zur Schule.'], answer: 1, explainAr: '(wäre) و (würde) يدلان على موقف متخيّل غير واقعي.' }
    ]
  },
  {
    id: 'b1-konjunktiv2-hoeflich',
    level: 'B1',
    titleAr: 'Konjunktiv II للّباقة والتمني والاقتراح',
    titleDe: 'Konjunktiv II: Höfliche Bitten, Wünsche und Vorschläge',
    summaryAr: 'تعلّم كيف تطلب بأدب وتتمنّى وتقترح باستعمال صيغ مهذبة مثل Könnten Sie...؟ و Ich hätte gern...',
    explanation: [
      'في الألمانية نستعمل (Konjunktiv II) لنكون أكثر أدباً ولطفاً. فبدلاً من (Hilf mir!) نقول (Könnten Sie mir bitte helfen؟) أي «هل يمكن أن تساعدني من فضلك؟». هذه الصيغ مهمة جداً في الحياة اليومية وفي العمل وفي الامتحان.',
      'للتمني نستعمل (Ich wünschte, ...) أو (Ich hätte gern...) أو (Wenn ich nur ... könnte!). وللاقتراح نستعمل (Wir könnten...) أو (Wie wäre es, wenn...؟) أو (Ich würde vorschlagen, dass...).',
      'انتبه إلى الفرق بين (Ich will einen Kaffee) وهي مباشرة وفظّة قليلاً، و (Ich hätte gern einen Kaffee) وهي مهذبة ومناسبة في المطعم أو المقهى.'
    ],
    table: {
      headers: ['الموقف', 'الصيغة المهذبة', 'المعنى'],
      rows: [
        ['طلب', 'Könnten Sie mir bitte helfen?', 'هل يمكن أن تساعدني من فضلك؟'],
        ['طلب في المطعم', 'Ich hätte gern einen Kaffee.', 'أودّ قهوة من فضلك.'],
        ['تمنٍّ', 'Ich wünschte, ich könnte besser Deutsch sprechen.', 'أتمنى لو أستطيع التحدث بالألمانية بشكل أفضل.'],
        ['اقتراح', 'Wie wäre es, wenn wir zusammen lernen?', 'ما رأيك لو درسنا معاً؟']
      ]
    },
    examples: [
      { de: 'Könnten Sie mir bitte helfen? Ich suche die Bahnhofstraße.', ar: 'هل يمكن أن تساعدني من فضلك؟ أبحث عن شارع المحطة.' },
      { de: 'Ich hätte gern einen Termin beim Arzt.', ar: 'أودّ موعداً عند الطبيب.' },
      { de: 'Ich wünschte, ich hätte mehr Zeit zum Lernen.', ar: 'أتمنى لو كان لديّ وقت أكثر للدراسة.' },
      { de: 'Wie wäre es, wenn wir morgen zusammen Deutsch lernen?', ar: 'ما رأيك لو درسنا الألمانية معاً غداً؟' },
      { de: 'Wir könnten am Wochenende einen Ausflug in die Berge machen.', ar: 'يمكننا أن نقوم برحلة إلى الجبال في عطلة نهاية الأسبوع.' }
    ],
    tips: ['في قسم التحدث (Sprechen) في امتحان ÖSD B1 ستحتاج إلى تقديم اقتراحات والرد عليها بأدب — احفظ صيغ (Wir könnten...) و (Wie wäre es, wenn...؟) جيداً.'],
    quiz: [
      { q: 'أي جملة هي الأمهذب لطلب المساعدة؟', opts: ['Hilf mir!', 'Könnten Sie mir bitte helfen?', 'Du musst mir helfen.'], answer: 1, explainAr: '(Könnten Sie...؟) هي الصيغة المهذبة، أما الأمر المباشر فيبدو فظاً.' },
      { q: 'أكمل: Ich ___ gern einen Kaffee.', opts: ['habe', 'hätte', 'will'], answer: 1, explainAr: '(Ich hätte gern) هي الصيغة المهذبة للطلب في المطعم أو المقهى.' },
      { q: 'أي جملة تعبّر عن اقتراح؟', opts: ['Ich wünschte, ich wäre in Deutschland.', 'Wie wäre es, wenn wir morgen zusammen lernen?', 'Ich habe keine Zeit.'], answer: 1, explainAr: '(Wie wäre es, wenn...؟) تعني «ما رأيك لو...؟» وهي صيغة اقتراح.' },
      { q: 'ماذا تعني جملة: Ich wünschte, ich könnte besser Deutsch sprechen.', opts: ['أستطيع التحدث بالألمانية جيداً.', 'أتمنى لو أستطيع التحدث بالألمانية بشكل أفضل.', 'سأتحدث الألمانية غداً.'], answer: 1, explainAr: '(Ich wünschte, ich könnte...) تعبّر عن تمنٍّ لشيء غير متحقق الآن.' }
    ]
  },
  {
    id: 'b1-passiv',
    level: 'B1',
    titleAr: 'المبني للمجهول Passiv في الحاضر والماضي',
    titleDe: 'Passiv: Präsens und Perfekt',
    summaryAr: 'تعلّم كيف تبني جملة مبنية للمجهول عندما يكون الفاعل غير مهم أو غير معروف.',
    explanation: [
      'نستعمل (Passiv) عندما يكون الفعل أهم من الفاعل، أو عندما لا نعرف من قام بالفعل. مثلاً: (Das Haus wird gebaut) أي «البيت يُبنى» — لا يهمّنا من يبنيه.',
      'في الحاضر (Präsens) تتكوّن الصيغة من: (werden + Partizip II). مثال: (Die E-Mails werden gelesen). أما في الماضي (Perfekt) فتتكوّن من: (sein + Partizip II + worden). مثال: (Die E-Mails sind gelesen worden). انتبه: نقول (worden) وليس (geworden) في المبني للمجهول.',
      'إذا أردنا ذكر الفاعل نستعمل (von + Dativ): (Das Haus wird von Arbeitern gebaut) أي «يُبنى البيت من قِبل العمال».'
    ],
    table: {
      headers: ['الزمن', 'القاعدة', 'مثال'],
      rows: [
        ['Präsens', 'werden + Partizip II', 'Das Haus wird gebaut.'],
        ['Perfekt', 'sein + Partizip II + worden', 'Das Haus ist gebaut worden.'],
        ['Präsens + von', 'werden + Partizip II + von + Dativ', 'Das Haus wird von Arbeitern gebaut.']
      ]
    },
    examples: [
      { de: 'Das neue Krankenhaus wird gerade gebaut.', ar: 'المستشفى الجديد يُبنى الآن.' },
      { de: 'Die E-Mails werden jeden Morgen gelesen.', ar: 'تُقرأ رسائل البريد الإلكتروني كل صباح.' },
      { de: 'Der Vertrag ist gestern unterschrieben worden.', ar: 'تم توقيع العقد أمس.' },
      { de: 'Die Wohnung ist schon verkauft worden.', ar: 'الشقة بيعت بالفعل.' },
      { de: 'Im Restaurant wird jeden Tag frisch gekocht.', ar: 'في المطعم يُطبخ طعام طازج كل يوم.' }
    ],
    tips: ['المبني للمجهول (Passiv) يظهر كثيراً في نصوص القراءة (Lesen) في امتحان B1، خصوصاً في الأخبار والإعلانات الرسمية. تدرّب على تمييز (wird + Partizip II) و (ist + Partizip II + worden).'],
    quiz: [
      { q: 'ما الصيغة الصحيحة للمبني للمجهول في الحاضر؟', opts: ['Das Haus ist gebaut.', 'Das Haus wird gebaut.', 'Das Haus hat gebaut.'], answer: 1, explainAr: 'في الحاضر (Präsens) نستعمل (werden + Partizip II).' },
      { q: 'أكمل: Der Vertrag ist gestern ___ worden.', opts: ['unterschreibt', 'unterschrieben', 'unterschreiben'], answer: 1, explainAr: 'في (Perfekt Passiv) نستعمل (Partizip II + worden).' },
      { q: 'أي جملة مبنية للمجهول في الماضي (Perfekt)؟', opts: ['Die Wohnung wird verkauft.', 'Die Wohnung ist verkauft worden.', 'Die Wohnung verkauft der Mann.'], answer: 1, explainAr: '(ist + Partizip II + worden) هي صيغة Perfekt Passiv.' },
      { q: 'ما الخطأ في هذه الجملة: Das Haus ist gebaut geworden.', opts: ['الفعل sein خطأ', 'يجب أن نقول worden وليس geworden', 'الجملة صحيحة'], answer: 1, explainAr: 'في المبني للمجهول نقول (worden) وليس (geworden).' }
    ]
  },
  {
    id: 'b1-damit-umzu',
    level: 'B1',
    titleAr: 'الجمل الفرعية: damit و um...zu (الهدف)',
    titleDe: 'Finalsätze: damit und um ... zu',
    summaryAr: 'تعلّم الفرق بين damit و um...zu للتعبير عن الهدف والغاية.',
    explanation: [
      'نستعمل (damit) و (um...zu) للتعبير عن الهدف: «لكي» أو «من أجل أن». الفرق الأساسي هو الفاعل: إذا كان فاعل الجملتين نفسه نستعمل (um...zu + Infinitiv)، أما إذا كان الفاعلان مختلفين فنستعمل (damit + Nebensatz).',
      'مثال: (Ich lerne Deutsch, um in Deutschland zu arbeiten) — الفاعل واحد (أنا) في الجملتين. لكن (Ich lerne Deutsch, damit meine Familie stolz auf mich ist) — الفاعلان مختلفان (أنا / عائلتي)، لذلك نستعمل (damit).',
      'تذكّر: في الجملة الفرعية مع (damit) يأتي الفعل المصرّف في الآخر. وفي (um...zu) يأتي (zu) قبل المصدر مباشرة، وإذا كان الفعل منفصلاً يأتي (zu) بين البادئة والفعل: (um aufzustehen).'
    ],
    table: {
      headers: ['الحالة', 'الأداة', 'مثال'],
      rows: [
        ['نفس الفاعل', 'um ... zu + Infinitiv', 'Ich lerne Deutsch, um in Deutschland zu arbeiten.'],
        ['فاعلان مختلفان', 'damit + Nebensatz', 'Ich lerne Deutsch, damit meine Familie stolz ist.'],
        ['فعل منفصل', 'um ... zu بين البادئة والفعل', 'Ich gehe früh ins Bett, um fit aufzustehen.']
      ]
    },
    examples: [
      { de: 'Ich lerne Deutsch, um in Deutschland zu arbeiten.', ar: 'أتعلم الألمانية لكي أعمل في ألمانيا.' },
      { de: 'Ich lerne Deutsch, damit ich in Deutschland eine Ausbildung machen kann.', ar: 'أتعلم الألمانية لكي أستطيع القيام بتكوين مهني في ألمانيا.' },
      { de: 'Er spart Geld, um ein Auto zu kaufen.', ar: 'هو يوفّر المال لكي يشتري سيارة.' },
      { de: 'Sie ruft den Arzt an, damit er ihr einen Termin gibt.', ar: 'هي تتصل بالطبيب لكي يعطيها موعداً.' },
      { de: 'Ich gehe früh ins Bett, um morgen fit zu sein.', ar: 'أذهب إلى الفراش مبكراً لكي أكون نشيطاً غداً.' }
    ],
    tips: ['هذا الموضوع من أكثر المواضيع التي تظهر في قسم الكتابة (Schreiben) في امتحان B1. تدرّب على جمل (um...zu) لأنها أسهل وأكثر استعمالاً.'],
    quiz: [
      { q: 'متى نستعمل um...zu؟', opts: ['عندما يكون الفاعل في الجملتين نفسه', 'عندما يكون الفاعلان مختلفين', 'دائماً'], answer: 0, explainAr: '(um...zu) تستعمل فقط عندما يكون فاعل الجملتين هو نفسه.' },
      { q: 'أكمل: Ich lerne Deutsch, ___ in Deutschland zu arbeiten.', opts: ['damit', 'um', 'dass'], answer: 1, explainAr: 'الفاعل واحد (أنا)، لذلك نستعمل (um + Infinitiv mit zu).' },
      { q: 'أي جملة صحيحة؟', opts: ['Ich lerne Deutsch, damit ich arbeiten kann.', 'Ich lerne Deutsch, um ich arbeiten kann.', 'Ich lerne Deutsch, damit zu arbeiten.'], answer: 0, explainAr: 'مع (damit) تأتي جملة فرعية كاملة بفعل مصرّف في الآخر. أما (um) فلا يأتي بعدها فاعل.' },
      { q: 'أكمل: Sie lernt Deutsch, damit ___ Sohn in Deutschland studieren kann.', opts: ['ihr', 'sie', 'mein'], answer: 0, explainAr: 'مع (damit) يكون الفاعل مختلفاً: هي تتعلم لكي يستطيع ابنها (ihr Sohn) الدراسة في ألمانيا.' }
    ]
  },
  {
    id: 'b1-obwohl-waehrend',
    level: 'B1',
    titleAr: 'الجمل الفرعية: obwohl و während (رغم / بينما)',
    titleDe: 'Nebensätze: obwohl und während',
    summaryAr: 'تعلّم كيف تعبّر عن التناقض مع obwohl، وعن حدثين في نفس الوقت أو التناقض مع während.',
    explanation: [
      '(obwohl) تعني «رغم أن» أو «بالرغم من أن»، وتستعمل للتعبير عن التناقض: شيء يحدث رغم وجود سبب يمنعه. الفعل المصرّف في الجملة الفرعية يأتي في الآخر: (Obwohl es regnet, gehen wir spazieren).',
      '(während) لها معنيان: الأول زمني «بينما / أثناء» — حدثان يقعان في نفس الوقت: (Während ich lerne, hört meine Schwester Musik). والثاني للمقارنة والتناقض: (Während Anna gern kocht, isst Peter lieber im Restaurant).',
      'انتبه: بعد (obwohl) و (während) في بداية الجملة تأتي الفاصلة، ثم يبدأ الفعل في الجملة الرئيسية (الفعل في المرتبة الثانية).'
    ],
    examples: [
      { de: 'Obwohl es regnet, gehen wir spazieren.', ar: 'رغم أن المطر ينزل، نذهب في نزهة.' },
      { de: 'Er lernt Deutsch, obwohl er sehr müde ist.', ar: 'هو يتعلم الألمانية رغم أنه متعب جداً.' },
      { de: 'Während ich lerne, hört meine Schwester Musik.', ar: 'بينما أدرس، تستمع أختي إلى الموسيقى.' },
      { de: 'Während er in Deutschland arbeitet, lebt seine Familie in Marokko.', ar: 'بينما يعمل هو في ألمانيا، تعيش عائلته في المغرب.' },
      { de: 'Obwohl die Prüfung schwer war, hat er sie bestanden.', ar: 'رغم أن الامتحان كان صعباً، إلا أنه نجح فيه.' }
    ],
    tips: ['في امتحان B1 يُطلب منك غالباً أن تربط بين فكرتين متناقضتين في الكتابة — (obwohl) هي الأداة المثالية لذلك.'],
    quiz: [
      { q: 'ماذا تعني obwohl؟', opts: ['لأن', 'رغم أن', 'عندما'], answer: 1, explainAr: '(obwohl) تعني «رغم أن» وتستعمل للتعبير عن التناقض.' },
      { q: 'أكمل: ___ es regnet, gehen wir spazieren.', opts: ['Weil', 'Obwohl', 'Während'], answer: 1, explainAr: 'المطر سبب يمنع النزهة، لكننا نذهب رغم ذلك — لذلك نستعمل (obwohl).' },
      { q: 'أي جملة تستعمل während بمعنى «بينما» الزمني؟', opts: ['Während ich lerne, hört meine Schwester Musik.', 'Während Anna gern kocht, isst Peter lieber im Restaurant.', 'Ich lerne, während ich müde bin.'], answer: 0, explainAr: 'هنا يقع الحدثان في نفس الوقت: الدراسة وسماع الموسيقى.' },
      { q: 'أين يأتي الفعل المصرّف في الجملة الفرعية مع obwohl؟', opts: ['في المرتبة الثانية', 'في الآخر', 'في الأول'], answer: 1, explainAr: 'في كل الجمل الفرعية (Nebensätze) يأتي الفعل المصرّف في الآخر.' }
    ]
  },
  {
    id: 'b1-bevor-nachdem',
    level: 'B1',
    titleAr: 'الجمل الفرعية: bevor و nachdem (قبل / بعد)',
    titleDe: 'Nebensätze: bevor und nachdem',
    summaryAr: 'تعلّم كيف ترتّب حدثين زمنياً: ماذا حدث قبل وماذا حدث بعد.',
    explanation: [
      '(bevor) تعني «قبل أن»، و (nachdem) تعني «بعد أن». كلتاهما تبدآن جملة فرعية يأتي فيها الفعل المصرّف في الآخر.',
      'مع (bevor) يكون زمن الجملتين غالباً نفسه: (Bevor ich ins Bett gehe, lerne ich Vokabeln) — الحدثان في الحاضر. ومع (nachdem) يجب أن يكون الحدث في الجملة الفرعية أقدم زمنياً من الحدث في الجملة الرئيسية: نستعمل (Plusquamperfekt) في الجملة الفرعية و (Perfekt) أو (Präteritum) في الرئيسية: (Nachdem ich gegessen hatte, bin ich spazieren gegangen).',
      'قاعدة ذهبية: بعد (nachdem) يأتي زمن أقدم بدرجة واحدة: بعد الحاضر يأتي (Perfekt)، وبعد (Perfekt) يأتي (Plusquamperfekt).'
    ],
    table: {
      headers: ['الأداة', 'زمن الجملة الفرعية', 'زمن الجملة الرئيسية'],
      rows: [
        ['bevor', 'نفس الزمن (غالباً Präsens)', 'Präsens — Bevor ich gehe, lerne ich.'],
        ['nachdem', 'Perfekt', 'Präsens — Nachdem ich gegessen habe, gehe ich.'],
        ['nachdem', 'Plusquamperfekt', 'Perfekt — Nachdem ich gegessen hatte, bin ich gegangen.']
      ]
    },
    examples: [
      { de: 'Bevor ich ins Bett gehe, lerne ich noch Vokabeln.', ar: 'قبل أن أذهب إلى الفراش، أتعلم بعض المفردات.' },
      { de: 'Nachdem ich gegessen hatte, bin ich spazieren gegangen.', ar: 'بعد أن أكلت، ذهبت في نزهة.' },
      { de: 'Bevor er zur Arbeit geht, trinkt er einen Kaffee.', ar: 'قبل أن يذهب إلى العمل، يشرب قهوة.' },
      { de: 'Nachdem er den Kurs beendet hatte, hat er die Prüfung gemacht.', ar: 'بعد أن أنهى الدورة، اجتاز الامتحان.' },
      { de: 'Ruf mich bitte an, bevor du kommst.', ar: 'اتصل بي من فضلك قبل أن تأتي.' }
    ],
    tips: ['الخطأ الأكثر شيوعاً في الامتحان هو استعمال (Perfekt) بعد (nachdem) مع (Perfekt) في الجملة الرئيسية. تذكّر: بعد (nachdem) يجب أن يكون الزمن أقدم بدرجة.'],
    quiz: [
      { q: 'ماذا تعني bevor؟', opts: ['بعد أن', 'قبل أن', 'عندما'], answer: 1, explainAr: '(bevor) تعني «قبل أن».' },
      { q: 'أكمل: Nachdem ich gegessen ___, bin ich spazieren gegangen.', opts: ['habe', 'hatte', 'haben'], answer: 1, explainAr: 'بعد (nachdem) نستعمل (Plusquamperfekt): (hatte + Partizip II)، لأن الأكل حدث قبل الذهاب.' },
      { q: 'أي جملة صحيحة؟', opts: ['Nachdem ich gegessen habe, bin ich spazieren gegangen.', 'Nachdem ich gegessen hatte, bin ich spazieren gegangen.', 'Nachdem ich esse, bin ich spazieren gegangen.'], answer: 1, explainAr: '(nachdem + Plusquamperfekt) مع (Perfekt) في الجملة الرئيسية هو التركيب الصحيح.' },
      { q: 'أين يأتي الفعل المصرّف في الجملة الفرعية مع bevor؟', opts: ['في المرتبة الثانية', 'في الآخر', 'في الأول'], answer: 1, explainAr: 'في كل الجمل الفرعية (Nebensätze) يأتي الفعل المصرّف في الآخر.' }
    ]
  },
  {
    id: 'b1-relativsaetze',
    level: 'B1',
    titleAr: 'الجمل الموصولة Relativsätze',
    titleDe: 'Relativsätze',
    summaryAr: 'تعلّم كيف تصف شخصاً أو شيئاً بجملة موصولة باستعمال der و die و das و wo و wann.',
    explanation: [
      'الجملة الموصولة (Relativsatz) تصف اسماً سبقها، وتبدأ بضمير موصول (Relativpronomen) مثل (der، die، das). جنس الضمير وعدده يتبعان الاسم الذي يصفه، أما حالته الإعرابية فتتحدد حسب وظيفته داخل الجملة الموصولة نفسها.',
      'مثال: (Das ist der Mann, der in Deutschland arbeitet) — (der) لأنه مذكر ومفرد، وفي حالة (Nominativ) لأنه فاعل في الجملة الموصولة. أما في (Die Frau, die ich getroffen habe) فـ (die) في حالة (Akkusativ) لأنها مفعول به.',
      'للمكان نستعمل (wo): (Tanger ist die Stadt, wo ich geboren bin) أو بصيغة أدق (in der ich geboren bin). وللزمان نستعمل (an dem): (der Tag, an dem ich meine Prüfung bestanden habe)؛ كما يمكن استعمال (wann) كأداة موصولة للزمان في الأسلوب الأدبي: (der Tag, wann ich angekommen bin).'
    ],
    table: {
      headers: ['الاسم', 'Nominativ', 'Akkusativ', 'Dativ'],
      rows: [
        ['der Mann (مذكر)', 'der', 'den', 'dem'],
        ['die Frau (مؤنث)', 'die', 'die', 'der'],
        ['das Kind (محايد)', 'das', 'das', 'dem'],
        ['die Leute (جمع)', 'die', 'die', 'denen']
      ]
    },
    examples: [
      { de: 'Das ist der Mann, der in Deutschland arbeitet.', ar: 'هذا هو الرجل الذي يعمل في ألمانيا.' },
      { de: 'Die Frau, die ich gestern getroffen habe, ist meine Lehrerin.', ar: 'المرأة التي قابلتها أمس هي معلمتي.' },
      { de: 'Das ist das Buch, das mir mein Freund gegeben hat.', ar: 'هذا هو الكتاب الذي أعطاني إياه صديقي.' },
      { de: 'Tanger ist die Stadt, wo ich geboren bin.', ar: 'طنجة هي المدينة التي وُلدت فيها.' },
      { de: 'Ich erinnere mich an den Tag, an dem ich meine Prüfung bestanden habe.', ar: 'أتذكر اليوم الذي نجحت فيه في امتحاني.' }
    ],
    tips: ['الجمل الموصولة تظهر في كل أقسام امتحان B1. القاعدة الذهبية: انظر إلى الاسم الموصوف لتحديد الجنس والعدد، ثم انظر إلى وظيفة الضمير في الجملة الموصولة لتحديد الحالة الإعرابية.'],
    quiz: [
      { q: 'أكمل: Das ist der Mann, ___ in Deutschland arbeitet.', opts: ['den', 'der', 'dem'], answer: 1, explainAr: '(der) لأن الرجل فاعل في الجملة الموصولة (Nominativ).' },
      { q: 'أكمل: Die Frau, ___ ich gestern getroffen habe, ist meine Lehrerin.', opts: ['der', 'die', 'den'], answer: 1, explainAr: '(die) لأنها مفعول به (Akkusativ) مؤنث مفرد.' },
      { q: 'أي أداة موصولة نستعملها للمكان؟', opts: ['wann', 'wo', 'dass'], answer: 1, explainAr: '(wo) تستعمل للمكان: (die Stadt, wo ich wohne).' },
      { q: 'أكمل: Das ist das Buch, ___ ich gerade lese.', opts: ['der', 'die', 'das'], answer: 2, explainAr: '(das) لأن الكتاب محايد (das Buch) ومفعول به في الجملة الموصولة.' }
    ]
  },
  {
    id: 'b1-adjektivdeklination',
    level: 'B1',
    titleAr: 'تصريف الصفات الكامل Adjektivdeklination',
    titleDe: 'Adjektivdeklination',
    summaryAr: 'تعلّم نهايات الصفات بعد der و ein وبدون أداة، في كل الحالات الإعرابية.',
    explanation: [
      'في الألمانية تأخذ الصفة قبل الاسم نهاية تتغير حسب ثلاثة أشياء: جنس الاسم، حالته الإعرابية، ونوع الأداة التي قبله. هناك ثلاثة أنواع: بعد أداة التعريف (der-Typ)، وبعد أداة النكرة (ein-Typ)، وبدون أداة (starke Deklination).',
      'القاعدة المبسّطة: بعد (der) تأخذ الصفة غالباً (-en) ما عدا في حالة (Nominativ) المفرد فتأخذ (-e): (der gute Mann، den guten Mann، dem guten Mann). أما بعد (ein) فتأخذ الصفة في (Nominativ) و (Akkusativ) للمذكر والمحايد نفس نهاية الأداة: (ein guter Mann، ein gutes Kind).',
      'بدون أداة تأخذ الصفة نفسها نهاية الأداة: (guter Mann، gutes Kind، gute Frau) — كأن الصفة نفسها أصبحت هي الأداة. أما الجمع بدون أداة فيأخذ (-e) في (Nominativ) و (Akkusativ) و (-en) في (Dativ): (gute Leute، mit guten Leuten).',
      'الجدول أدناه للمذكر المفرد كمثال. تذكّر: المؤنث يأخذ (-e) بعد (der) في (Nominativ) و (Akkusativ)، والمحايد يأخذ (-e) بعد (der) في (Nominativ) و (Akkusativ)، والجمع يأخذ (-en) بعد (der) في كل الحالات ما عدا (Dativ) فيأخذ (-en) أيضاً مع (-n) في الاسم: (den guten Leuten).'
    ],
    table: {
      headers: ['الحالة', 'der-Typ', 'ein-Typ', 'بدون أداة'],
      rows: [
        ['Nominativ', 'der gute Mann', 'ein guter Mann', 'guter Mann'],
        ['Akkusativ', 'den guten Mann', 'einen guten Mann', 'guten Mann'],
        ['Dativ', 'dem guten Mann', 'einem guten Mann', 'gutem Mann'],
        ['Genitiv', 'des guten Mannes', 'eines guten Mannes', 'guten Mannes']
      ]
    },
    examples: [
      { de: 'Der neue Kollege ist sehr nett.', ar: 'الزميل الجديد لطيف جداً.' },
      { de: 'Ich habe einen guten Job gefunden.', ar: 'وجدت عملاً جيداً.' },
      { de: 'Mit einem guten Freund lernt man besser Deutsch.', ar: 'مع صديق جيد تتعلم الألمانية بشكل أفضل.' },
      { de: 'Das ist das Haus eines guten Freundes.', ar: 'هذا بيت صديق جيد.' },
      { de: 'Die Kinder spielen mit dem neuen Ball.', ar: 'الأطفال يلعبون بالكرة الجديدة.' }
    ],
    tips: ['في الامتحان ركّز أولاً على نهايات (der-Typ) لأنها الأسهل: (-e) في Nominativ المفرد و (-en) في كل الحالات الأخرى. وفي (ein-Typ) احفظ أن (Nominativ) المذكر يأخذ (-er) والمحايد (-es).'],
    quiz: [
      { q: 'أكمل: Ich habe einen ___ Job gefunden.', opts: ['gute', 'guten', 'gutes'], answer: 1, explainAr: 'بعد (einen) — مذكر في (Akkusativ) — تأخذ الصفة (-en).' },
      { q: 'أكمل: Der ___ Kollege ist sehr nett.', opts: ['neue', 'neuen', 'neuer'], answer: 0, explainAr: 'بعد (der) في (Nominativ) تأخذ الصفة (-e).' },
      { q: 'أكمل: Das ist das Haus ___ guten Freundes.', opts: ['einen', 'eines', 'einem'], answer: 1, explainAr: '(Genitiv) بعد (ein) هو (eines) + الصفة بـ (-en).' },
      { q: 'أكمل: Mit ___ Freund lernt man besser.', opts: ['ein guter', 'einem guten', 'einen guten'], answer: 1, explainAr: 'بعد (mit) يأتي (Dativ): (einem guten Freund).' }
    ]
  },
  {
    id: 'b1-n-deklination',
    level: 'B1',
    titleAr: 'N-Deklination (الأسماء المذكرة التي تأخذ -n / -en)',
    titleDe: 'N-Deklination',
    summaryAr: 'تعلّم لماذا نقول den Studenten و dem Kollegen: أسماء مذكرة تأخذ -n أو -en في كل الحالات ما عدا Nominativ.',
    explanation: [
      'بعض الأسماء المذكرة تسمى (schwache Nomen) وتأخذ نهاية (-n) أو (-en) في حالات (Akkusativ) و (Dativ) و (Genitiv) المفرد، بينما تبقى بدون نهاية في (Nominativ). مثلاً: (der Student — den Studenten — dem Studenten — des Studenten).',
      'القاعدة: الأسماء المنتهية بـ (-e) تأخذ (-n) مثل (der Junge — den Jungen، der Kollege — den Kollegen)، والأسماء المنتهية بـ (-ent، -ant، -ist، -oge، -at) تأخذ (-en) مثل (der Student — den Studenten، der Polizist — den Polizisten). والاسم (der Herr) استثناء: يأخذ (-n) في كل الحالات: (den Herrn، des Herrn).',
      'انتبه: هذه القاعدة تخص المفرد فقط. في الجمع لا تتغير النهاية عن صيغة الجمع العادية: (die Studenten، den Studenten).'
    ],
    table: {
      headers: ['Nominativ', 'Akkusativ / Dativ', 'Genitiv'],
      rows: [
        ['der Junge', 'den / dem Jungen', 'des Jungen'],
        ['der Student', 'den / dem Studenten', 'des Studenten'],
        ['der Kollege', 'den / dem Kollegen', 'des Kollegen'],
        ['der Herr', 'den / dem Herrn', 'des Herrn'],
        ['der Nachbar', 'den / dem Nachbarn', 'des Nachbarn']
      ]
    },
    examples: [
      { de: 'Ich kenne den neuen Kollegen sehr gut.', ar: 'أعرف الزميل الجديد جيداً.' },
      { de: 'Der Lehrer spricht mit dem Studenten über die Prüfung.', ar: 'المعلم يتحدث مع الطالب عن الامتحان.' },
      { de: 'Das Auto des Nachbarn ist neu.', ar: 'سيارة الجار جديدة.' },
      { de: 'Ich helfe dem Kunden im Geschäft.', ar: 'أساعد الزبون في المتجر.' },
      { de: 'Der Polizist fragt den Touristen nach dem Weg.', ar: 'الشرطي يسأل السائح عن الطريق.' }
    ],
    tips: ['إذا رأيت اسماً مذكراً ينتهي بـ (-e) أو (-ent / -ant / -ist)، فكّر مباشرة في (N-Deklination). هذا الموضوع يظهر كثيراً في أسئلة القواعد في امتحان B1.'],
    quiz: [
      { q: 'أكمل: Ich kenne den neuen ___ sehr gut.', opts: ['Kollege', 'Kollegen', 'Kolleges'], answer: 1, explainAr: '(der Kollege) من الأسماء الضعيفة: في (Akkusativ) يصبح (den Kollegen).' },
      { q: 'أكمل: Das Auto des ___ ist neu.', opts: ['Nachbar', 'Nachbarn', 'Nachbars'], answer: 1, explainAr: '(Genitiv) من (der Nachbar) هو (des Nachbarn).' },
      { q: 'أي اسم لا ينتمي إلى N-Deklination؟', opts: ['der Student', 'der Junge', 'der Lehrer'], answer: 2, explainAr: '(der Lehrer) اسم عادي: (den Lehrer) بدون (-n) أو (-en).' },
      { q: 'أكمل: Der Lehrer spricht mit dem ___ über die Prüfung.', opts: ['Student', 'Studenten', 'Students'], answer: 1, explainAr: 'بعد (mit) يأتي (Dativ): (dem Studenten).' }
    ]
  },
  {
    id: 'b1-verben-praepositionen',
    level: 'B1',
    titleAr: 'الأفعال مع حروف الجر Verben mit Präpositionen',
    titleDe: 'Verben mit Präpositionen',
    summaryAr: 'تعلّم أهم الأفعال التي تأتي مع حرف جر ثابت وحالة إعرابية ثابتة، مثل sich freuen auf و denken an.',
    explanation: [
      'في الألمانية كثير من الأفعال تأتي مع حرف جر ثابت لا يتغير، ومع حالة إعرابية ثابتة (Akkusativ أو Dativ). يجب حفظ الفعل مع حرف الجر والحالة معاً كوحدة واحدة، لأن الترجمة الحرفية من العربية لا تنفع.',
      'أمثلة مهمة: (sich freuen auf + Akkusativ) للفرح بشيء في المستقبل، و (sich freuen über + Akkusativ) للفرح بشيء حدث بالفعل. و (denken an + Akkusativ) تعني «يفكر في»، و (warten auf + Akkusativ) تعني «ينتظر».',
      'للسؤال عن هذه الأفعال نستعمل حرف الجر + (wo-): (Worauf؟ Woran؟ Wofür؟)، وللإجابة عن شخص نستعمل حرف الجر + ضمير: (Ich warte auf ihn) و (Ich denke an dich).'
    ],
    table: {
      headers: ['الفعل', 'حرف الجر + الحالة', 'المعنى'],
      rows: [
        ['sich freuen auf', 'auf + Akkusativ', 'يفرح بشيء قادم'],
        ['denken an', 'an + Akkusativ', 'يفكر في'],
        ['warten auf', 'auf + Akkusativ', 'ينتظر'],
        ['sich interessieren für', 'für + Akkusativ', 'يهتم بـ'],
        ['sich bewerben um', 'um + Akkusativ', 'يتقدم بطلب لـ'],
        ['Angst haben vor', 'vor + Dativ', 'يخاف من'],
        ['sich erinnern an', 'an + Akkusativ', 'يتذكر'],
        ['teilnehmen an', 'an + Dativ', 'يشارك في']
      ]
    },
    examples: [
      { de: 'Ich freue mich auf meinen Urlaub in Deutschland.', ar: 'أنا متشوق لعطلتي في ألمانيا.' },
      { de: 'Ich denke oft an meine Familie in Marokko.', ar: 'أفكر كثيراً في عائلتي في المغرب.' },
      { de: 'Wir warten schon lange auf den Bus.', ar: 'ننتظر الحافلة منذ وقت طويل.' },
      { de: 'Ich interessiere mich für eine Ausbildung als Koch.', ar: 'أنا مهتم بتكوين مهني كطاهٍ.' },
      { de: 'Er bewirbt sich um einen Job in einem Restaurant.', ar: 'هو يتقدم بطلب لوظيفة في مطعم.' }
    ],
    tips: ['احفظ كل فعل مع حرف جره وحالته كوحدة واحدة، واكتب جملة مثال لكل فعل. في امتحان B1 تُسأل غالباً عن حرف الجر الصحيح، وليس عن معنى الفعل.'],
    quiz: [
      { q: 'أكمل: Ich freue mich ___ meinen Urlaub.', opts: ['über', 'auf', 'an'], answer: 1, explainAr: '(sich freuen auf + Akkusativ) للفرح بشيء في المستقبل.' },
      { q: 'أكمل: Ich denke oft ___ meine Familie.', opts: ['an', 'auf', 'über'], answer: 0, explainAr: '(denken an + Akkusativ) تعني «يفكر في».' },
      { q: 'أي حرف جر يأتي مع sich interessieren؟', opts: ['an', 'für', 'auf'], answer: 1, explainAr: '(sich interessieren für + Akkusativ) تعني «يهتم بـ».' },
      { q: 'أكمل: Er bewirbt sich ___ einen Job als Koch.', opts: ['für', 'um', 'an'], answer: 1, explainAr: '(sich bewerben um + Akkusativ) تعني «يتقدم بطلب لـ».' }
    ]
  },
  {
    id: 'b1-plusquamperfekt',
    level: 'B1',
    titleAr: 'Plusquamperfekt (الماضي التام)',
    titleDe: 'Plusquamperfekt',
    summaryAr: 'تعلّم كيف تتحدث عن حدث وقع قبل حدث آخر في الماضي باستعمال hatte / war + Partizip II.',
    explanation: [
      'نستعمل (Plusquamperfekt) عندما نتحدث عن حدث وقع قبل حدث آخر في الماضي: أي «الماضي قبل الماضي». يتكوّن من: (hatte / war + Partizip II).',
      'غالباً يأتي مع (nachdem) أو (als) أو (bevor): (Nachdem ich gegessen hatte, bin ich gegangen) — الأكل حدث أولاً، ثم الذهاب. و (Als wir ankamen, hatte der Film schon begonnen) — الفيلم بدأ قبل وصولنا.',
      'اختيار (hatte) أو (war) هو نفسه كما في (Perfekt): الأفعال التي تدل على حركة أو تغيّر حالة تأخذ (war) مثل (gehen، kommen، sein)، وباقي الأفعال تأخذ (hatte).'
    ],
    table: {
      headers: ['الفعل', 'Plusquamperfekt', 'مثال'],
      rows: [
        ['essen', 'ich hatte gegessen', 'Nachdem ich gegessen hatte, ging ich.'],
        ['gehen', 'ich war gegangen', 'Er war schon gegangen, als ich ankam.'],
        ['lernen', 'ich hatte gelernt', 'Ich hatte schon gelernt, bevor er anrief.'],
        ['ankommen', 'wir waren angekommen', 'Als wir angekommen waren, hatte der Film begonnen.']
      ]
    },
    examples: [
      { de: 'Nachdem ich gegessen hatte, bin ich spazieren gegangen.', ar: 'بعد أن أكلت، ذهبت في نزهة.' },
      { de: 'Er war schon gegangen, als ich ankam.', ar: 'كان قد ذهب بالفعل عندما وصلت.' },
      { de: 'Ich hatte den Brief schon gelesen, bevor er anrief.', ar: 'كنت قد قرأت الرسالة بالفعل قبل أن يتصل.' },
      { de: 'Sie hatte in Tanger gewohnt, bevor sie nach Deutschland zog.', ar: 'كانت قد عاشت في طنجة قبل أن تنتقل إلى ألمانيا.' },
      { de: 'Als wir ankamen, hatte der Film schon begonnen.', ar: 'عندما وصلنا، كان الفيلم قد بدأ بالفعل.' }
    ],
    tips: ['الخطأ الأكثر شيوعاً هو استعمال (Perfekt) بدل (Plusquamperfekt) بعد (nachdem). إذا كان الحدثان في الماضي وأحدهما أقدم من الآخر، فالأقدم يأخذ (Plusquamperfekt).'],
    quiz: [
      { q: 'كيف يتكوّن Plusquamperfekt؟', opts: ['haben/sein + Partizip II', 'hatte/war + Partizip II', 'werden + Infinitiv'], answer: 1, explainAr: '(Plusquamperfekt) = (hatte / war + Partizip II).' },
      { q: 'أكمل: Er war schon ___, als ich ankam.', opts: ['geht', 'gegangen', 'gehen'], answer: 1, explainAr: 'بعد (war) يأتي (Partizip II): (war gegangen).' },
      { q: 'أكمل: Nachdem ich gegessen ___, bin ich spazieren gegangen.', opts: ['habe', 'hatte', 'haben'], answer: 1, explainAr: 'بعد (nachdem) نستعمل (Plusquamperfekt): (hatte gegessen).' },
      { q: 'متى نستعمل Plusquamperfekt؟', opts: ['للحديث عن المستقبل', 'للحديث عن حدث وقع قبل حدث آخر في الماضي', 'للحديث عن عادة يومية'], answer: 1, explainAr: '(Plusquamperfekt) هو «الماضي قبل الماضي»: حدث أقدم من حدث آخر في الماضي.' }
    ]
  },
  {
    id: 'b1-infinitiv-mit-zu',
    level: 'B1',
    titleAr: 'Infinitiv mit zu',
    titleDe: 'Infinitiv mit zu',
    summaryAr: 'تعلّم متى نضع zu قبل المصدر، ومتى لا نضعها، وكيف تتعامل مع الأفعال المنفصلة.',
    explanation: [
      'بعد كثير من الأفعال والصفات يأتي المصدر مع (zu): (Ich versuche, Deutsch zu lernen) و (Es ist wichtig, pünktlich zu sein). أشهر الأفعال التي تأخذ (zu): (versuchen، anfangen، vergessen، hoffen، versprechen، vorhaben، aufhören).',
      'إذا كان الفعل منفصلاً (trennbares Verb) يأتي (zu) بين البادئة والفعل: (anzufangen، einzukaufen، aufzustehen). مثال: (Ich habe vergessen, Brot einzukaufen).',
      'لكن هناك أفعال لا تأخذ (zu) أبداً: الأفعال الناقصة (Modalverben) مثل (können، müssen)، و (lassen، sehen، hören)، وأفعال الحركة مثل (gehen، kommen) عندما تعبّر عن غرض: (Ich gehe einkaufen) بدون (zu).'
    ],
    table: {
      headers: ['الحالة', 'أمثلة', 'مثال'],
      rows: [
        ['مع zu', 'versuchen, anfangen, hoffen', 'Ich versuche, Deutsch zu lernen.'],
        ['فعل منفصل', 'anzufangen, einzukaufen', 'Ich habe vergessen, Brot einzukaufen.'],
        ['بدون zu', 'Modalverben, lassen, gehen', 'Ich kann Deutsch sprechen. / Ich gehe einkaufen.']
      ]
    },
    examples: [
      { de: 'Ich versuche, jeden Tag Deutsch zu lernen.', ar: 'أحاول أن أتعلم الألمانية كل يوم.' },
      { de: 'Es ist wichtig, pünktlich zur Arbeit zu kommen.', ar: 'من المهم أن تأتي إلى العمل في الوقت المحدد.' },
      { de: 'Ich habe vergessen, den Brief zu schreiben.', ar: 'نسيت أن أكتب الرسالة.' },
      { de: 'Er fängt an, Deutsch zu lernen.', ar: 'هو يبدأ في تعلم الألمانية.' },
      { de: 'Ich hoffe, bald einen Job in Deutschland zu finden.', ar: 'آمل أن أجد وظيفة في ألمانيا قريباً.' }
    ],
    tips: ['تدرّب على الأفعال المنفصلة: (anzufangen) وليس (zu anfangen) — هذا خطأ شائع في الامتحان.'],
    quiz: [
      { q: 'أكمل: Ich versuche, jeden Tag Deutsch ___ lernen.', opts: ['zu', 'um', 'für'], answer: 0, explainAr: 'بعد (versuchen) يأتي (Infinitiv mit zu).' },
      { q: 'أكمل: Ich habe vergessen, Brot ___.', opts: ['zu einkaufen', 'einzukaufen', 'einkaufen zu'], answer: 1, explainAr: 'مع الفعل المنفصل (einkaufen) يأتي (zu) بين البادئة والفعل: (einzukaufen).' },
      { q: 'أي جملة صحيحة بدون zu؟', opts: ['Ich kann zu Deutsch sprechen.', 'Ich kann Deutsch sprechen.', 'Ich kann Deutsch zu sprechen.'], answer: 1, explainAr: 'الأفعال الناقصة (Modalverben) مثل (können) لا تأخذ (zu) أبداً.' },
      { q: 'أكمل: Es ist wichtig, pünktlich ___ sein.', opts: ['zu', 'um', 'für'], answer: 0, explainAr: 'بعد (Es ist wichtig) يأتي (Infinitiv mit zu).' }
    ]
  },
  {
    id: 'b1-partizipien-adjektiv',
    level: 'B1',
    titleAr: 'Partizip I و Partizip II كصفة',
    titleDe: 'Partizip I und Partizip II als Adjektiv',
    summaryAr: 'تعلّم كيف تستعمل اسم الفاعل واسم المفعول كصفة قبل الاسم، مثل der lachende Mann و das geschlossene Fenster.',
    explanation: [
      'يمكن استعمال (Partizip I) و (Partizip II) كصفة قبل الاسم، وتأخذان عندها نفس نهايات الصفات. (Partizip I) يتكوّن من جذر الفعل + (-end): (lachend، wartend، spielend)، ويعني أن الفعل يحدث الآن وبصورة نشطة: (der lachende Mann) أي «الرجل الضاحك».',
      '(Partizip II) كصفة يعني أن الفعل اكتمل أو أن الاسم هو مفعول الفعل: (das geschlossene Fenster) أي «النافذة المغلقة»، و (die gekochten Kartoffeln) أي «البطاطس المطبوخة».',
      'انتبه: (Partizip I) يدل على فعل جارٍ ونشط، بينما (Partizip II) يدل على فعل مكتمل أو مبني للمجهول. فـ (der wartende Mann) هو رجل ينتظر الآن، أما (der gebrochene Arm) فهو ذراع انكسرت.'
    ],
    table: {
      headers: ['الصيغة', 'التكوين', 'المعنى', 'مثال'],
      rows: [
        ['Partizip I', 'Verbstamm + -end', 'فعل جارٍ ونشط', 'der lachende Mann'],
        ['Partizip II', 'ge- + Verbstamm + -t/-en', 'فعل مكتمل أو مبني للمجهول', 'das geschlossene Fenster']
      ]
    },
    examples: [
      { de: 'Der lachende Mann ist mein Lehrer.', ar: 'الرجل الضاحك هو معلمي.' },
      { de: 'Das weinende Kind braucht Hilfe.', ar: 'الطفل الباكي يحتاج إلى المساعدة.' },
      { de: 'Das geschlossene Fenster ist kaputt.', ar: 'النافذة المغلقة معطلة.' },
      { de: 'Die gekochten Kartoffeln sind schon fertig.', ar: 'البطاطس المطبوخة جاهزة بالفعل.' },
      { de: 'Der wartende Mann steht vor der Tür.', ar: 'الرجل المنتظر يقف أمام الباب.' }
    ],
    tips: ['في قسم القراءة (Lesen) في امتحان B1 ستقابل كثيراً صفات من (Partizip II) مثل (geöffnet، geschlossen، gebucht). تدرّب على تمييزها عن (Partizip I).'],
    quiz: [
      { q: 'ماذا يعني der lachende Mann؟', opts: ['الرجل الذي ضحك وانتهى', 'الرجل الذي يضحك الآن', 'الرجل الذي سيضحك'], answer: 1, explainAr: '(Partizip I) يدل على فعل جارٍ ونشط: الرجل يضحك الآن.' },
      { q: 'أكمل: Das ___ Fenster ist kaputt.', opts: ['schließende', 'geschlossene', 'geschlossenen'], answer: 1, explainAr: 'النافذة مغلقة (فعل مكتمل) فنستعمل (Partizip II)، وبعد (das) في (Nominativ) تأخذ الصفة (-e).' },
      { q: 'كيف يتكوّن Partizip I؟', opts: ['جذر الفعل + -end', 'ge- + جذر الفعل + -t', 'الفعل + -en'], answer: 0, explainAr: '(Partizip I) = جذر الفعل + (-end)، مثل (lachend) و (wartend).' },
      { q: 'أي جملة فيها Partizip II كصفة؟', opts: ['Der wartende Mann steht vor der Tür.', 'Die gekochten Kartoffeln sind fertig.', 'Das spielende Kind lacht.'], answer: 1, explainAr: '(gekochten) هو (Partizip II) من (kochen) ويعني أن البطاطس طُبخت بالفعل.' }
    ]
  }
];
