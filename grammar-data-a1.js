'use strict';
/* قواعد المستوى A1 — 11 موضوعاً
   الصيغة: window.GRAMMAR_A1 = [ { id, level, titleAr, titleDe, summaryAr,
   explanation[], table?, examples[5], tips?, quiz[4] } ]
   كل المحتوى أصلي، والشرح بالعربية المبسّطة مع المصطلحات الألمانية بين قوسين. */

window.GRAMMAR_A1 = [
  {
    id: 'a1-personalpronomen',
    level: 'A1',
    titleAr: 'الضمائر الشخصية',
    titleDe: 'Personalpronomen',
    summaryAr: 'الضمائر الشخصية هي الكلمات التي تحل محل الأسماء، مثل: أنا، أنتَ، هو، هي.',
    explanation: [
      'في الألمانية نستعمل الضمير الشخصي (Personalpronomen) بدلاً من تكرار الاسم. مثلاً بدلاً من أن نقول «Mohamed lernt Deutsch. Mohamed wohnt in Tanger.» نقول: «Mohamed lernt Deutsch. Er wohnt in Tanger.»',
      'انتبه إلى ثلاثة أشياء: الضمير «sie» الصغير يعني «هي» أو «هم / هنّ» حسب السياق، والضمير «Sie» الكبير يعني «حضرتك» أو «حضراتكم» في الخطاب الرسمي، والضمير «ihr» يعني «أنتم» عند مخاطبة مجموعة من الأصدقاء.',
      'الضمير يحدد تصريف الفعل: مع «ich» نقول «ich lerne»، ومع «du» نقول «du lernst»، ومع «er / sie / es» نقول «er lernt». ستتعلم التصريف بالتفصيل في الموضوع التالي.'
    ],
    table: {
      headers: ['الضمير', 'المعنى', 'مثال'],
      rows: [
        ['ich', 'أنا', 'ich lerne'],
        ['du', 'أنتَ / أنتِ', 'du lernst'],
        ['er', 'هو', 'er lernt'],
        ['sie', 'هي', 'sie lernt'],
        ['es', 'هو / هي (لغير العاقل)', 'es ist kalt'],
        ['wir', 'نحن', 'wir lernen'],
        ['ihr', 'أنتم', 'ihr lernt'],
        ['sie', 'هم / هنّ', 'sie lernen'],
        ['Sie', 'حضرتك / حضراتكم (رسمي)', 'Sie lernen']
      ]
    },
    examples: [
      { de: 'Ich bin Mohamed.', ar: 'أنا محمد.' },
      { de: 'Du bist mein Freund.', ar: 'أنت صديقي.' },
      { de: 'Er wohnt in Tanger.', ar: 'هو يسكن في طنجة.' },
      { de: 'Wir lernen Deutsch.', ar: 'نحن نتعلم الألمانية.' },
      { de: 'Sie sprechen gut Deutsch.', ar: 'حضرتك تتحدث الألمانية جيداً.' }
    ],
    tips: [
      'تدرّب على الضمائر مع فعل واحد، مثلاً: ich lerne، du lernst، er lernt، wir lernen، ihr lernt، sie lernen.'
    ],
    quiz: [
      { q: 'ما الضمير المناسب للجملة؟ «___ bist mein Freund.»', opts: ['ich', 'du', 'wir'], answer: 1, explainAr: 'الفعل «bist» يأتي مع الضمير «du» فقط.' },
      { q: 'ما معنى الضمير «wir»؟', opts: ['أنا', 'نحن', 'أنتم'], answer: 1, explainAr: '«wir» تعني «نحن» وتستعمل للجمع.' },
      { q: 'أي ضمير نستعمله لمخاطبة شخص لا نعرفه باحترام؟', opts: ['du', 'ihr', 'Sie'], answer: 2, explainAr: '«Sie» بالحرف الكبير تستعمل في الخطاب الرسمي مع الغرباء.' },
      { q: 'أكمل: «Mohamed lernt Deutsch. ___ wohnt in Tanger.»', opts: ['Ich', 'Er', 'Du'], answer: 1, explainAr: 'محمد مذكّر، لذلك نستعمل الضمير «er» (هو).' }
    ]
  },
  {
    id: 'a1-praesens',
    level: 'A1',
    titleAr: 'تصريف الأفعال في الحاضر',
    titleDe: 'Präsens – regelmäßige Verben',
    summaryAr: 'في الحاضر نضيف نهايات ثابتة إلى جذر الفعل: ich lerne، du lernst، er lernt...',
    explanation: [
      'الفعل النظامي (regelmäßiges Verb) في الحاضر (Präsens) يُصرَّف بإضافة نهايات ثابتة إلى جذر الفعل (الفعل بدون «-en»). مثلاً جذر «lernen» هو «lern-»، فنقول: ich lerne، du lernst، er lernt، wir lernen، ihr lernt، sie lernen.',
      'إذا انتهى الجذر بـ «-t» أو «-d» مثل «arbeiten» و«finden»، نضيف حرف «e» قبل النهاية عند «du» و«er / sie / es» و«ihr» حتى يسهل النطق: du arbeitest، er arbeitet، ihr arbeitet. أما «ich» و«wir» و«sie» فتبقى كما هي: ich arbeite، wir arbeiten.',
      'إذا انتهى الجذر بـ «-s» أو «-ß» أو «-x» أو «-z» مثل «reisen» و«heißen»، فلا نضيف «s» أخرى عند «du»: du reist (وليس «reisst»)، du heißt.'
    ],
    table: {
      headers: ['الضمير', 'lernen', 'arbeiten'],
      rows: [
        ['ich', 'lerne', 'arbeite'],
        ['du', 'lernst', 'arbeitest'],
        ['er / sie / es', 'lernt', 'arbeitet'],
        ['wir', 'lernen', 'arbeiten'],
        ['ihr', 'lernt', 'arbeitet'],
        ['sie / Sie', 'lernen', 'arbeiten']
      ]
    },
    examples: [
      { de: 'Ich lerne Deutsch.', ar: 'أنا أتعلم الألمانية.' },
      { de: 'Du wohnst in Tanger.', ar: 'أنت تسكن في طنجة.' },
      { de: 'Er arbeitet in einem Restaurant.', ar: 'هو يعمل في مطعم.' },
      { de: 'Wir spielen Fußball.', ar: 'نحن نلعب كرة القدم.' },
      { de: 'Ihr lernt jeden Tag.', ar: 'أنتم تتعلمون كل يوم.' }
    ],
    tips: [
      'احفظ النهايات: -e، -st، -t، -en، -t، -en — وستصرف أي فعل نظامي.'
    ],
    quiz: [
      { q: 'ما التصريف الصحيح؟ «Du ___ Deutsch.» (lernen)', opts: ['lerne', 'lernst', 'lernt'], answer: 1, explainAr: 'مع «du» نضيف النهاية «-st»: du lernst.' },
      { q: 'ما التصريف الصحيح؟ «Er ___ in Berlin.» (arbeiten)', opts: ['arbeitet', 'arbeitest', 'arbeiten'], answer: 0, explainAr: 'جذر «arbeiten» ينتهي بـ «-t»، فنضيف «e» قبل النهاية: er arbeitet.' },
      { q: 'أي جملة صحيحة؟', opts: ['Ich lernst Deutsch.', 'Wir lernt Deutsch.', 'Wir lernen Deutsch.'], answer: 2, explainAr: 'مع «wir» نستعمل صيغة المصدر نفسها: wir lernen.' },
      { q: 'ما التصريف الصحيح؟ «___ heißt Mohamed.» (heißen)', opts: ['Du heißt', 'Du heißst', 'Du heißest'], answer: 0, explainAr: 'جذر «heißen» ينتهي بـ «-ß»، فلا نضيف «s» عند «du»: du heißt.' }
    ]
  },
  {
    id: 'a1-sein-haben',
    level: 'A1',
    titleAr: 'sein و haben في الحاضر',
    titleDe: 'sein und haben im Präsens',
    summaryAr: '«sein» تعني «يكون» و«haben» تعني «يملك / لديه»، وهما أهم فعلين في الألمانية وتصريفهما غير نظامي.',
    explanation: [
      'الفعلان «sein» (يكون) و«haben» (يملك / لديه) غير نظاميين، أي أن تصريفهما لا يتبع قاعدة النهايات العادية، لذلك يجب حفظهما عن ظهر قلب. وهما من أكثر الأفعال استعمالاً في اللغة الألمانية.',
      'نستعمل «sein» لوصف الشخص أو الشيء (الجنسية، المهنة، المكان، الحالة): «Ich bin Marokkaner»، «Er ist Lehrer». ونستعمل «haben» للتعبير عن الملكية أو ما لدى الشخص: «Ich habe ein Auto»، «Er hat keine Zeit».'
    ],
    table: {
      headers: ['الضمير', 'sein', 'haben'],
      rows: [
        ['ich', 'bin', 'habe'],
        ['du', 'bist', 'hast'],
        ['er / sie / es', 'ist', 'hat'],
        ['wir', 'sind', 'haben'],
        ['ihr', 'seid', 'habt'],
        ['sie / Sie', 'sind', 'haben']
      ]
    },
    examples: [
      { de: 'Ich bin Mohamed.', ar: 'أنا محمد.' },
      { de: 'Du bist mein Freund.', ar: 'أنت صديقي.' },
      { de: 'Er ist Lehrer.', ar: 'هو معلم.' },
      { de: 'Wir haben ein Haus.', ar: 'نحن لدينا بيت.' },
      { de: 'Sie hat einen Hund.', ar: 'هي لديها كلب.' }
    ],
    tips: [
      '«sein» و«haben» فعلان مساعدان أيضاً: ستستعملهما كثيراً في زمن الماضي، فاحفظهما جيداً من الآن.'
    ],
    quiz: [
      { q: 'أكمل: «Ich ___ aus Marokko.»', opts: ['bin', 'bist', 'ist'], answer: 0, explainAr: 'مع «ich» نقول «bin»: Ich bin aus Marokko.' },
      { q: 'أكمل: «Er ___ ein Auto.»', opts: ['habe', 'hast', 'hat'], answer: 2, explainAr: 'مع «er» نقول «hat»: Er hat ein Auto.' },
      { q: 'ما معنى «Wir sind Studenten»؟', opts: ['نحن لدينا طلاب', 'نحن طلاب', 'أنتم طلاب'], answer: 1, explainAr: '«sind» هي صيغة «sein» مع «wir»، والجملة تعني «نحن طلاب».' },
      { q: 'أي جملة صحيحة؟', opts: ['Du hast Hunger.', 'Du haben Hunger.', 'Du habt Hunger.'], answer: 0, explainAr: 'مع «du» نقول «hast»: Du hast Hunger (أنت جائع).' }
    ]
  },
  {
    id: 'a1-artikel',
    level: 'A1',
    titleAr: 'أدوات التعريف der / die / das',
    titleDe: 'Der, die, das – bestimmter Artikel',
    summaryAr: 'كل اسم في الألمانية له جنس: مذكّر (der) أو مؤنث (die) أو محايد (das)، ويجب حفظ أداة كل اسم معه.',
    explanation: [
      'في الألمانية لكل اسم جنس نحوي (Genus): مذكّر مع الأداة «der»، ومؤنث مع «die»، ومحايد مع «das». جنس الاسم لا يتبع دائماً المنطق: فالشمس مؤنثة (die Sonne) والقمر مذكّر (der Mond)، لذلك احفظ كل اسم مع أداته.',
      'هناك قواعد تساعدك: معظم الكلمات المنتهية بـ «-ung» و«-heit» و«-keit» و«-schaft» و«-e» مؤنثة (die)، والكلمات المنتهية بـ «-chen» و«-lein» محايدة (das)، وكثير من الكلمات المنتهية بـ «-er» و«-en» مذكّرة (der). لكن هذه قواعد تقريبية، والقاموس هو المرجع.',
      'الأداة مهمة جداً لأنها تتغير حسب حالة الإعراب (Nominativ و Akkusativ و Dativ)، وستتعلم ذلك في الموضوع السادس.'
    ],
    table: {
      headers: ['الأداة', 'الجنس', 'أمثلة'],
      rows: [
        ['der', 'مذكّر', 'der Mann، der Tisch، der Lehrer'],
        ['die', 'مؤنث', 'die Frau، die Lampe، die Wohnung'],
        ['das', 'محايد', 'das Kind، das Buch، das Haus']
      ]
    },
    examples: [
      { de: 'Der Mann arbeitet.', ar: 'الرجل يعمل.' },
      { de: 'Die Frau kocht.', ar: 'المرأة تطبخ.' },
      { de: 'Das Kind spielt.', ar: 'الطفل يلعب.' },
      { de: 'Der Tisch ist groß.', ar: 'الطاولة كبيرة.' },
      { de: 'Das Buch ist interessant.', ar: 'الكتاب ممتع.' }
    ],
    tips: [
      'عند حفظ كلمة جديدة، احفظها دائماً مع أداتها: «der Tisch» وليس «Tisch» فقط.'
    ],
    quiz: [
      { q: 'ما أداة كلمة «Frau» (امرأة)؟', opts: ['der', 'die', 'das'], answer: 1, explainAr: '«Frau» مؤنثة، وأداتها «die».' },
      { q: 'ما أداة كلمة «Kind» (طفل)؟', opts: ['der', 'die', 'das'], answer: 2, explainAr: '«Kind» محايدة، وأداتها «das».' },
      { q: 'أي كلمة من هذه مؤنثة غالباً لأنها تنتهي بـ «-ung»؟', opts: ['die Wohnung', 'der Wohnung', 'das Wohnung'], answer: 0, explainAr: 'الكلمات المنتهية بـ «-ung» مؤنثة، فنقول «die Wohnung».' },
      { q: 'أي جملة صحيحة؟', opts: ['Das Mann arbeitet.', 'Der Mann arbeitet.', 'Die Mann arbeitet.'], answer: 1, explainAr: '«Mann» مذكّر، وأداته «der».' }
    ]
  },
  {
    id: 'a1-plural',
    level: 'A1',
    titleAr: 'الجمع',
    titleDe: 'Plural',
    summaryAr: 'في الجمع تصبح أداة كل الأسماء «die»، وتتغير نهاية الاسم بطرق مختلفة يجب حفظها مع كل كلمة.',
    explanation: [
      'في الجمع (Plural) تصبح أداة التعريف «die» لجميع الأسماء، سواء كانت مذكّرة أو مؤنثة أو محايدة في المفرد: der Tisch ← die Tische، das Kind ← die Kinder.',
      'نهاية الجمع لها خمسة أشكال رئيسية: «-e» مثل Tische، و«-er» مثل Kinder، و«-en» مثل Frauen، و«-s» مثل Autos، وبدون تغيير مثل Lehrer. وأحياناً يضاف Umlaut (ä، ö، ü) إلى حرف العلة: der Stuhl ← die Stühle.',
      'لا توجد قاعدة واحدة تتنبأ بصيغة الجمع، لذلك احفظ كل اسم مع مفرده وجمعه معاً، مثل: der Tisch، die Tische.'
    ],
    table: {
      headers: ['النهاية', 'مفرد', 'جمع'],
      rows: [
        ['-e', 'der Tisch', 'die Tische'],
        ['-er', 'das Kind', 'die Kinder'],
        ['-en', 'die Frau', 'die Frauen'],
        ['-s', 'das Auto', 'die Autos'],
        ['Umlaut + -e', 'der Stuhl', 'die Stühle'],
        ['بدون تغيير', 'der Lehrer', 'die Lehrer']
      ]
    },
    examples: [
      { de: 'Die Tische sind groß.', ar: 'الطاولات كبيرة.' },
      { de: 'Die Kinder spielen im Park.', ar: 'الأطفال يلعبون في الحديقة.' },
      { de: 'Die Frauen arbeiten hier.', ar: 'النساء يعملن هنا.' },
      { de: 'Die Autos sind neu.', ar: 'السيارات جديدة.' },
      { de: 'Die Lehrer sind nett.', ar: 'المعلمون لطيفون.' }
    ],
    tips: [
      'لا تنسَ: في الجمع الأداة دائماً «die»، مهما كان جنس الاسم في المفرد.'
    ],
    quiz: [
      { q: 'ما جمع «das Kind»؟', opts: ['die Kinde', 'die Kinder', 'die Kindes'], answer: 1, explainAr: 'جمع «Kind» هو «Kinder» مع النهاية «-er».' },
      { q: 'ما جمع «die Frau»؟', opts: ['die Fraus', 'die Frauen', 'die Fraue'], answer: 1, explainAr: 'جمع «Frau» هو «Frauen» مع النهاية «-en».' },
      { q: 'أي جملة صحيحة؟', opts: ['Die Kind spielen.', 'Die Kinder spielt.', 'Die Kinder spielen.'], answer: 2, explainAr: '«Kinder» جمع، والفعل مع الجمع «spielen»، والأداة «die».' },
      { q: 'ما جمع «der Stuhl» (كرسي)؟', opts: ['die Stuhle', 'die Stühle', 'die Stuhls'], answer: 1, explainAr: 'جمع «Stuhl» هو «Stühle» مع Umlaut ونهاية «-e».' }
    ]
  },
  {
    id: 'a1-nominativ-akkusativ',
    level: 'A1',
    titleAr: 'Nominativ و Akkusativ',
    titleDe: 'Nominativ und Akkusativ',
    summaryAr: 'الفاعل يكون في حالة الرفع (Nominativ) والمفعول به المباشر في حالة النصب (Akkusativ)، ويتغير «der» إلى «den» و«ein» إلى «einen».',
    explanation: [
      'في الألمانية تتغير أداة الاسم حسب وظيفته في الجملة. الفاعل (من يقوم بالفعل) يكون في حالة الرفع (Nominativ)، أما المفعول به المباشر (من يقع عليه الفعل) فيكون في حالة النصب (Akkusativ).',
      'التغيير الوحيد في حالة النصب يخص المذكّر: «der» تصبح «den»، و«ein» تصبح «einen»، و«mein» تصبح «meinen». أما «die» و«das» فتبقيان كما هما. مثال: «Der Mann sieht den Hund» — الرجل (فاعل) يرى الكلب (مفعول به).',
      'أفعال كثيرة تأخذ مفعولاً به في حالة النصب، مثل: sehen (يرى)، haben (يملك)، kaufen (يشتري)، brauchen (يحتاج)، trinken (يشرب)، essen (يأكل).'
    ],
    table: {
      headers: ['', 'Nominativ', 'Akkusativ'],
      rows: [
        ['مذكّر', 'der Mann', 'den Mann'],
        ['مذكّر (نكرة)', 'ein Mann', 'einen Mann'],
        ['مؤنث', 'die Frau', 'die Frau'],
        ['محايد', 'das Kind', 'das Kind'],
        ['جمع', 'die Kinder', 'die Kinder']
      ]
    },
    examples: [
      { de: 'Ich sehe den Mann.', ar: 'أنا أرى الرجل.' },
      { de: 'Ich kaufe einen Apfel.', ar: 'أنا أشتري تفاحة.' },
      { de: 'Die Frau trinkt das Wasser.', ar: 'المرأة تشرب الماء.' },
      { de: 'Er hat einen Hund.', ar: 'هو لديه كلب.' },
      { de: 'Sie liest ein Buch.', ar: 'هي تقرأ كتاباً.' }
    ],
    tips: [
      'اسأل نفسك: «من؟» للفاعل (Nominativ) و«ماذا؟ / مَن؟» للمفعول به (Akkusativ): «Wen siehst du? — Ich sehe den Mann.»'
    ],
    quiz: [
      { q: 'أكمل: «Ich sehe ___ Mann.»', opts: ['der', 'den', 'dem'], answer: 1, explainAr: '«Mann» مفعول به مذكّر، فتتغير «der» إلى «den».' },
      { q: 'أكمل: «Ich kaufe ___ Buch.» (Buch محايد)', opts: ['einen', 'einem', 'ein'], answer: 2, explainAr: '«das Buch» محايد، والأداة لا تتغير في حالة النصب: «ein Buch».' },
      { q: 'ما الفاعل في جملة «Der Mann sieht den Hund»؟', opts: ['den Hund', 'Der Mann', 'sieht'], answer: 1, explainAr: '«Der Mann» هو الفاعل (Nominativ) لأنه من يقوم بالفعل.' },
      { q: 'أي جملة صحيحة؟', opts: ['Ich habe ein Hund.', 'Ich habe einen Hund.', 'Ich habe einen Hundes.'], answer: 1, explainAr: '«Hund» مذكّر ومفعول به، فتتغير «ein» إلى «einen».' }
    ]
  },
  {
    id: 'a1-satzstellung',
    level: 'A1',
    titleAr: 'ترتيب الجملة والأسئلة',
    titleDe: 'Satzstellung und Fragen',
    summaryAr: 'الفعل المصرَّف يأتي دائماً في المرتبة الثانية في الجملة الخبرية، وفي البداية في سؤال نعم/لا، وبعد أداة الاستفهام في سؤال W.',
    explanation: [
      'في الجملة الخبرية (Aussagesatz) الفعل المصرَّف يكون دائماً في المرتبة الثانية، مهما بدأت الجملة بالفاعل أو بالزمان أو بالمكان: «Ich lerne Deutsch»، «Heute lerne ich Deutsch».',
      'سؤال الاستفهام (W-Frage) يبدأ بأداة استفهام مثل: Wer (من)، Was (ماذا)، Wo (أين)، Wann (متى)، Wie (كيف)، Warum (لماذا)، ثم يأتي الفعل، ثم الفاعل: «Wo wohnst du؟»، «Was lernst du؟».',
      'سؤال نعم / لا (Ja / Nein-Frage) يبدأ بالفعل المصرَّف، ثم الفاعل: «Lernst du Deutsch؟» — «Ja, ich lerne Deutsch» أو «Nein, ich lerne kein Deutsch».',
      'ترتيب المكملات في الجملة: الزمان ثم الكيفية ثم المكان (Te-Ka-Mo-Lo): «Ich fahre morgen mit dem Bus nach Berlin».'
    ],
    table: {
      headers: ['نوع الجملة', 'الصيغة', 'مثال'],
      rows: [
        ['خبرية', 'فاعل + فعل + ...', 'Ich lerne Deutsch.'],
        ['خبرية (تبدأ بالزمان)', 'زمان + فعل + فاعل + ...', 'Heute lerne ich Deutsch.'],
        ['سؤال W', 'أداة + فعل + فاعل', 'Wo wohnst du?'],
        ['سؤال نعم / لا', 'فعل + فاعل + ...', 'Lernst du Deutsch?']
      ]
    },
    examples: [
      { de: 'Ich lerne Deutsch.', ar: 'أنا أتعلم الألمانية.' },
      { de: 'Heute lerne ich Deutsch.', ar: 'اليوم أتعلم الألمانية.' },
      { de: 'Wo wohnst du?', ar: 'أين تسكن؟' },
      { de: 'Lernst du Deutsch?', ar: 'هل تتعلم الألمانية؟' },
      { de: 'Ich fahre morgen mit dem Bus nach Berlin.', ar: 'سأسافر غداً بالحافلة إلى برلين.' }
    ],
    tips: [
      'تذكّر دائماً: الفعل في المرتبة الثانية — إذا بدأت الجملة بكلمة أخرى، يأتي الفاعل بعد الفعل مباشرة.'
    ],
    quiz: [
      { q: 'أي جملة مرتبة صحيحاً؟', opts: ['Heute ich lerne Deutsch.', 'Heute lerne ich Deutsch.', 'Heute Deutsch ich lerne.'], answer: 1, explainAr: 'الفعل «lerne» يجب أن يكون في المرتبة الثانية، فيأتي الفاعل «ich» بعده.' },
      { q: 'أكمل السؤال: «___ wohnst du?»', opts: ['Wo', 'Was', 'Wer'], answer: 0, explainAr: '«Wo» تعني «أين» وتستعمل للسؤال عن المكان.' },
      { q: 'كيف نسأل سؤال نعم / لا من جملة «Du lernst Deutsch»؟', opts: ['Was lernst du?', 'Lernst du Deutsch?', 'Du lernst Deutsch?'], answer: 1, explainAr: 'سؤال نعم / لا يبدأ بالفعل المصرَّف: «Lernst du Deutsch؟».' },
      { q: 'ما الترتيب الصحيح للمكملات في الألمانية؟', opts: ['المكان ثم الزمان', 'الزمان ثم الكيفية ثم المكان', 'الكيفية ثم الزمان ثم المكان'], answer: 1, explainAr: 'الترتيب هو: الزمان ثم الكيفية ثم المكان (Te-Ka-Mo-Lo).' }
    ]
  },
  {
    id: 'a1-possessivartikel',
    level: 'A1',
    titleAr: 'أدوات الملكية',
    titleDe: 'Possessivartikel',
    summaryAr: 'أدوات الملكية مثل «mein» (لي) و«dein» (لك) و«sein» (له) تتبع جنس وحالة الاسم الذي بعدها مثل أداة النكرة «ein».',
    explanation: [
      'أداة الملكية (Possessivartikel) تأتي قبل الاسم وتدل على المالك: mein (لي)، dein (لكَ / لكِ)، sein (له)، ihr (لها)، unser (لنا)، euer (لكم)، ihr (لهم)، Ihr (لحضرتك / حضراتكم).',
      'أداة الملكية تُصرَّف مثل أداة النكرة «ein»: في حالة الرفع نقول «mein Bruder» و«meine Schwester» و«mein Kind»، وفي حالة النصب يأخذ المذكّر نهاية «-en»: «Ich sehe meinen Bruder».',
      'انتبه: «sein» تعني «له» (للمذكّر أو المحايد)، و«ihr» تعني «لها» (للمؤنث) أو «لهم» (للجمع) — المعنى يتضح من السياق.'
    ],
    table: {
      headers: ['المالك', 'أداة الملكية', 'مثال'],
      rows: [
        ['ich', 'mein', 'mein Buch'],
        ['du', 'dein', 'dein Buch'],
        ['er / es', 'sein', 'sein Buch'],
        ['sie', 'ihr', 'ihr Buch'],
        ['wir', 'unser', 'unser Buch'],
        ['ihr', 'euer', 'euer Buch'],
        ['sie / Sie', 'ihr / Ihr', 'ihr Buch / Ihr Buch']
      ]
    },
    examples: [
      { de: 'Das ist mein Buch.', ar: 'هذا كتابي.' },
      { de: 'Das ist meine Tasche.', ar: 'هذه حقيبتي.' },
      { de: 'Ich sehe deinen Hund.', ar: 'أنا أرى كلبك.' },
      { de: 'Das ist unser Haus.', ar: 'هذا بيتنا.' },
      { de: 'Wo ist dein Pass?', ar: 'أين جواز سفرك؟' }
    ],
    tips: [
      'احفظ أداة الملكية مع الضمير: ich ← mein، du ← dein، er ← sein، sie ← ihr، wir ← unser، ihr ← euer.'
    ],
    quiz: [
      { q: 'أكمل: «Das ist ___ Buch.» (المتحدث هو المالك)', opts: ['dein', 'mein', 'sein'], answer: 1, explainAr: 'المتحدث هو المالك، فنستعمل «mein».' },
      { q: 'أكمل: «Ich sehe ___ Bruder.» (أخوك)', opts: ['dein', 'deinen', 'deine'], answer: 1, explainAr: '«Bruder» مذكّر ومفعول به (Akkusativ)، فتصبح «dein» إلى «deinen».' },
      { q: 'ما أداة الملكية للضمير «wir»؟', opts: ['unser', 'euer', 'ihr'], answer: 0, explainAr: '«wir» (نحن) ← «unser» (لنا).' },
      { q: 'أي جملة صحيحة؟', opts: ['Das ist meine Bruder.', 'Das ist mein Bruder.', 'Das ist meinen Bruder.'], answer: 1, explainAr: '«Bruder» مذكّر في حالة الرفع، فتبقى الأداة «mein» بدون نهاية.' }
    ]
  },
  {
    id: 'a1-nicht-kein',
    level: 'A1',
    titleAr: 'النفي: nicht و kein',
    titleDe: 'Verneinung: nicht und kein',
    summaryAr: '«kein» تنفي الأسماء (لا كتاب، لا وقت)، و«nicht» تنفي الأفعال والصفات والأسماء المعرفة.',
    explanation: [
      'لنفي اسم نكرة أو اسم بدون أداة نستعمل «kein»: «Ich habe kein Auto» (ليس لدي سيارة)، «Er hat keine Zeit» (ليس لديه وقت). وتُصرَّف «kein» مثل «ein»: kein، keine، keinen.',
      'أما «nicht» فتنفي الفعل أو الصفة أو الاسم المعرف: «Ich lerne nicht» (أنا لا أتعلم)، «Das Buch ist nicht neu» (الكتاب ليس جديداً)، «Ich kaufe das Buch nicht» (أنا لا أشتري الكتاب).',
      'موضع «nicht»: تأتي بعد الفعل المصرَّف عادة، وفي نهاية الجملة عند نفي الفعل كله: «Ich gehe heute nicht zur Schule».'
    ],
    table: {
      headers: ['للنفي', 'نستعمل', 'مثال'],
      rows: [
        ['اسم نكرة', 'kein', 'Ich habe kein Auto.'],
        ['اسم بدون أداة', 'kein', 'Er hat keine Zeit.'],
        ['فعل', 'nicht', 'Ich lerne nicht.'],
        ['صفة', 'nicht', 'Das Buch ist nicht neu.'],
        ['اسم معرف', 'nicht', 'Ich kaufe das Buch nicht.']
      ]
    },
    examples: [
      { de: 'Ich habe kein Auto.', ar: 'ليس لدي سيارة.' },
      { de: 'Ich bin nicht müde.', ar: 'أنا لست متعباً.' },
      { de: 'Ich kaufe das Buch nicht.', ar: 'أنا لا أشتري الكتاب.' },
      { de: 'Er hat keine Zeit.', ar: 'هو ليس لديه وقت.' },
      { de: 'Ich trinke keinen Kaffee.', ar: 'أنا لا أشرب القهوة.' }
    ],
    tips: [
      'قاعدة سريعة: إذا كان بعد النفي اسم نكرة فاستعمل «kein»، وإلا فاستعمل «nicht».'
    ],
    quiz: [
      { q: 'أكمل: «Ich habe ___ Auto.»', opts: ['nicht', 'kein', 'keine'], answer: 1, explainAr: '«Auto» اسم نكرة محايد، فنستعمل «kein».' },
      { q: 'أكمل: «Ich bin ___ müde.»', opts: ['kein', 'keine', 'nicht'], answer: 2, explainAr: '«müde» صفة، والصفة تُنفى بـ «nicht».' },
      { q: 'أي جملة صحيحة؟', opts: ['Ich habe nicht Auto.', 'Ich habe kein Auto.', 'Ich habe keinen Auto.'], answer: 1, explainAr: '«Auto» محايد في حالة النصب، و«kein» لا تتغير مع المحايد: «kein Auto».' },
      { q: 'أكمل: «Er hat ___ Zeit.»', opts: ['kein', 'keine', 'nicht'], answer: 1, explainAr: '«Zeit» مؤنثة، فنقول «keine Zeit».' }
    ]
  },
  {
    id: 'a1-trennbare-verben',
    level: 'A1',
    titleAr: 'الأفعال المنفصلة',
    titleDe: 'Trennbare Verben',
    summaryAr: 'الأفعال المنفصلة مثل «aufstehen» تنقسم في الجملة: الفعل يبقى في مكانه، والمقطع الأول يذهب إلى نهاية الجملة.',
    explanation: [
      'الفعل المنفصل (trennbares Verb) يتكون من مقطع أول (Präfix) مثل «auf-» أو «an-» أو «ein-» ومن فعل أساسي. في الجملة الخبرية وفي الأسئلة يبقى الفعل الأساسي في موضعه (المرتبة الثانية)، ويذهب المقطع إلى نهاية الجملة: «Ich stehe um sieben Uhr auf».',
      'أشهر المقاطع المنفصلة: auf- (aufstehen: يستيقظ)، an- (anrufen: يتصل)، ein- (einkaufen: يتسوق)، ab- (abfahren: يغادر / ينطلق)، aus- (ausgehen: يخرج)، mit- (mitkommen: يأتي مع)، fern- (fernsehen: يشاهد التلفاز).',
      'في المصدر (Infinitiv) يبقى الفعل كاملاً: «Ich muss um sieben Uhr aufstehen»، وفي الماضي (Perfekt) تأتي «ge-» بين المقطع والفعل: «Ich bin um sieben Uhr aufgestanden».'
    ],
    table: {
      headers: ['الفعل', 'المعنى', 'في جملة'],
      rows: [
        ['aufstehen', 'يستيقظ', 'Ich stehe um 7 Uhr auf.'],
        ['anrufen', 'يتصل', 'Er ruft seine Mutter an.'],
        ['einkaufen', 'يتسوق', 'Wir kaufen am Samstag ein.'],
        ['fernsehen', 'يشاهد التلفاز', 'Sie sieht abends fern.'],
        ['abfahren', 'يغادر / ينطلق', 'Der Zug fährt um 8 Uhr ab.'],
        ['mitkommen', 'يأتي مع', 'Kommst du mit?']
      ]
    },
    examples: [
      { de: 'Ich stehe um sieben Uhr auf.', ar: 'أستيقظ في السابعة.' },
      { de: 'Er ruft seine Mutter an.', ar: 'هو يتصل بأمه.' },
      { de: 'Wir kaufen am Samstag ein.', ar: 'نحن نتسوق يوم السبت.' },
      { de: 'Sie sieht abends fern.', ar: 'هي تشاهد التلفاز مساءً.' },
      { de: 'Der Zug fährt um acht Uhr ab.', ar: 'القطار يغادر في الثامنة.' }
    ],
    tips: [
      'إذا رأيت مقطعاً في نهاية الجملة، فهو غالباً جزء من فعل منفصل — ابحث عن جزئه الأول في موضع الفعل.'
    ],
    quiz: [
      { q: 'أكمل: «Ich stehe um sieben Uhr ___.» (aufstehen)', opts: ['auf', 'an', 'ein'], answer: 0, explainAr: 'المقطع المنفصل من «aufstehen» هو «auf»، ويذهب إلى نهاية الجملة.' },
      { q: 'أي جملة صحيحة؟', opts: ['Ich aufstehe um 7 Uhr.', 'Ich stehe um 7 Uhr auf.', 'Ich stehe auf um 7 Uhr.'], answer: 1, explainAr: 'الفعل «stehe» في المرتبة الثانية، والمقطع «auf» في نهاية الجملة.' },
      { q: 'ما معنى «Er ruft seine Mutter an»؟', opts: ['هو يزور أمه', 'هو يتصل بأمه', 'هو يساعد أمه'], answer: 1, explainAr: '«anrufen» تعني «يتصل هاتفياً»، والمقطع «an» في نهاية الجملة.' },
      { q: 'ما صيغة الماضي (Perfekt) من «aufstehen»؟', opts: ['Ich habe aufgestanden.', 'Ich bin aufgestanden.', 'Ich bin aufstehen.'], answer: 1, explainAr: '«aufstehen» فعل حركة، فيأخذ «sein» في الماضي، و«ge-» تأتي بين المقطع والفعل: «aufgestanden».' }
    ]
  },
  {
    id: 'a1-praepositionen',
    level: 'A1',
    titleAr: 'حروف الجر الأساسية',
    titleDe: 'Präpositionen',
    summaryAr: 'حروف الجر الأساسية مثل «in» و«mit» و«nach» و«für» تربط الكلمات ببعضها، وكل حرف جر يفرض حالة إعراب معينة على الاسم بعده.',
    explanation: [
      'حروف الجر (Präpositionen) تأتي قبل الاسم أو الضمير وتحدد العلاقة بينه وبين بقية الجملة: المكان، الاتجاه، الوسيلة، أو السبب. وكل حرف جر يفرض حالة إعراب على الاسم بعده: فـ «mit» مثلاً تأتي دائماً مع حالة الجر (Dativ)، و«für» دائماً مع حالة النصب (Akkusativ).',
      'حروف الجر «in» و«auf» و«unter» و«neben» و«vor» و«hinter» تسمى حروف جر متغيرة (Wechselpräpositionen): إذا سألت «Wo؟» (أين؟) فالاسم بعدها في حالة الجر (Dativ): «Das Buch liegt auf dem Tisch»، وإذا سألت «Wohin؟» (إلى أين؟) فالاسم في حالة النصب (Akkusativ): «Ich lege das Buch auf den Tisch».',
      'حروف الاتجاه والأصل: «nach» للمدن والدول بدون أداة (nach Deutschland، nach Tanger)، و«zu» للأشخاص والأماكن (zum Arzt، zur Schule)، و«aus» للأصل (aus Marokko)، و«von» للشخص أو المكان (von Mohamed، vom Bahnhof).'
    ],
    table: {
      headers: ['حرف الجر', 'الحالة', 'مثال'],
      rows: [
        ['in', 'Dativ / Akkusativ', 'Ich wohne in Tanger.'],
        ['auf', 'Dativ / Akkusativ', 'Das Buch liegt auf dem Tisch.'],
        ['mit', 'Dativ', 'Ich fahre mit dem Bus.'],
        ['nach', 'Dativ', 'Ich fahre nach Deutschland.'],
        ['zu', 'Dativ', 'Ich gehe zum Arzt.'],
        ['aus', 'Dativ', 'Ich komme aus Marokko.'],
        ['von', 'Dativ', 'Das ist ein Geschenk von Mohamed.'],
        ['für', 'Akkusativ', 'Das ist ein Geschenk für dich.']
      ]
    },
    examples: [
      { de: 'Ich wohne in Tanger.', ar: 'أنا أسكن في طنجة.' },
      { de: 'Das Buch liegt auf dem Tisch.', ar: 'الكتاب على الطاولة.' },
      { de: 'Ich lege das Buch auf den Tisch.', ar: 'أنا أضع الكتاب على الطاولة.' },
      { de: 'Ich fahre mit dem Bus zur Arbeit.', ar: 'أنا أذهب بالحافلة إلى العمل.' },
      { de: 'Das ist ein Geschenk für dich.', ar: 'هذه هدية لك.' }
    ],
    tips: [
      'اسأل «Wo؟» أو «Wohin؟» لتحديد الحالة مع حروف الجر المتغيرة: «Wo؟» ← Dativ، و«Wohin؟» ← Akkusativ.'
    ],
    quiz: [
      { q: 'أكمل: «Ich wohne ___ Tanger.»', opts: ['nach', 'in', 'zu'], answer: 1, explainAr: 'للسكن في مكان نستعمل «in»: Ich wohne in Tanger.' },
      { q: 'أكمل: «Das Buch liegt auf ___ Tisch.» (مكان ثابت)', opts: ['den', 'dem', 'der'], answer: 1, explainAr: 'مكان ثابت (Wo؟) مع «auf» يأخذ Dativ، و«der Tisch» في Dativ تصبح «dem Tisch».' },
      { q: 'أكمل: «Ich fahre ___ Deutschland.»', opts: ['in', 'zu', 'nach'], answer: 2, explainAr: 'للسفر إلى دولة بدون أداة نستعمل «nach»: nach Deutschland.' },
      { q: 'أي حرف جر يأتي دائماً مع Akkusativ؟', opts: ['mit', 'für', 'aus'], answer: 1, explainAr: '«für» تأتي دائماً مع Akkusativ، مثل: «für dich»، أما «mit» و«aus» فمع Dativ.' }
    ]
  }
];
