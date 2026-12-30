// Classe A1, module 2 : la vie quotidienne. Même format que cours-a1.js.
window.COURS = window.COURS || [];
COURS.splice(1, 0, {
  id: 'a1m2', niv: 'A1', titre: ['Classe A1 · Module 2', 'المستوى A1 · الوحدة 2'],
  sous: ['La vie quotidienne : parler de soi, de sa famille et faire ses achats', 'الحياة اليومية: التحدث عن نفسك وعائلتك والتسوق'],
  lecons: [
  {
    id: 'a1m2-1', titre: ['Ma journée : le présent simple', 'يومي: المضارع البسيط'],
    but: ['Raconter ce que vous faites chaque jour.', 'أن تحكي ما تفعله كل يوم.'],
    sec: [
      { h: ['À quoi sert ce temps', 'متى نستعمل هذا الزمن'],
        p: ['Le présent simple décrit une habitude ou un fait toujours vrai : *I work in Niamey*. Pour ce qui se passe à l’instant même, l’anglais utilise un autre temps, que vous verrez à la leçon 6.',
            'نستعمل المضارع البسيط للعادات والحقائق الدائمة: *I work in Niamey*. أما ما يحدث الآن في هذه اللحظة فله زمن آخر ستراه في الدرس 6.'],
        t: [['I get up early.', ['Je me lève tôt.', 'أستيقظ مبكرًا.']], ['We work every day.', ['Nous travaillons tous les jours.', 'نعمل كل يوم.']], ['They live in Maradi.', ['Ils habitent à Maradi.', 'يسكنون في مارادي.']]] },
      { h: ['Le s de he, she, it', 'حرف s مع he وshe وit'],
        p: ['La conjugaison est très simple : le verbe ne change pas, sauf avec *he, she, it*, où il prend un *-s* qui se prononce. C’est l’erreur la plus fréquente des débutants.',
            'التصريف سهل جدًا: لا يتغير الفعل إلا مع *he, she, it* حيث نضيف *-s* وننطقها. نسيان هذا الحرف هو أكثر أخطاء المبتدئين.'],
        t: [['I work → she works', ['je travaille, elle travaille', 'أعمل، تعمل']], ['I eat → he eats', ['je mange, il mange', 'آكل، يأكل']], ['you live → she lives', ['tu habites, elle habite', 'تسكن، هي تسكن']]] },
      { h: ['L’orthographe à retenir', 'قواعد الكتابة'],
        p: ['Après *s, x, ch, sh, o* : *-es*. Consonne + *y* devient *-ies*. Un verbe est irrégulier : *have* devient *has*.',
            'بعد *s, x, ch, sh, o* نضيف *-es*. والحرف الساكن مع *y* يصبح *-ies*. وهناك فعل شاذ: *have* تصبح *has*.'],
        t: [['I go → he goes', ['je vais, il va', 'أذهب، يذهب']], ['I watch → she watches', ['je regarde, elle regarde', 'أشاهد، تشاهد']], ['I study → he studies', ['j’étudie, il étudie', 'أدرس، يدرس']], ['I have → she has', ['j’ai, elle a', 'لديّ، لديها']]] },
      { h: ['Les moments de la journée', 'أوقات اليوم'],
        p: ['La petite préposition change : *at* + heure, *in* + moment de la journée, *on* + jour. Exception : *at night*.',
            'يتغير حرف الجر: *at* مع الساعة، و*in* مع جزء من اليوم، و*on* مع اليوم. والاستثناء هو *at night*.'],
        t: [['at seven o’clock', ['à sept heures', 'في الساعة السابعة']], ['in the morning', ['le matin', 'في الصباح']], ['in the evening', ['le soir', 'في المساء']], ['on Friday', ['le vendredi', 'يوم الجمعة']], ['at night', ['la nuit', 'في الليل']]] }
    ],
    dialogue: [['A', 'What do you do in the morning?', ['Que faites-vous le matin ?', 'ماذا تفعل في الصباح؟']], ['B', 'I get up at six and I have breakfast.', ['Je me lève à six heures et je prends mon petit-déjeuner.', 'أستيقظ في السادسة وأتناول الفطور.']], ['A', 'And your wife?', ['Et votre femme ?', 'وزوجتك؟']], ['B', 'She goes to work at seven.', ['Elle va au travail à sept heures.', 'تذهب إلى العمل في السابعة.']]],
    oral: ['I get up early in the morning.', 'She works in a hospital.', 'He goes to school every day.', 'We have breakfast at home.'],
    exo: [
      { q: 'She ___ in a school.', o: ['works', 'work', 'working'], w: ['*she* → verbe + *s*.', 'مع *she* نضيف *s* إلى الفعل.'] },
      { q: 'My brother ___ a car.', o: ['has', 'have', 'haves'], w: ['*have* devient *has* avec *he, she, it*.', '*have* تصبح *has* مع *he, she, it*.'] },
      { q: 'We eat together ___ Friday.', o: ['on', 'in', 'at'], w: ['*on* + jour.', '*on* مع اليوم.'] },
      { ecoute: 'He goes to work at eight.', o: [['Il va au travail à 8 h', 'يذهب إلى العمل في الثامنة'], ['Il rentre à 8 h', 'يعود في الثامنة'], ['Il se lève à 6 h', 'يستيقظ في السادسة']], w: ['*goes to work* = va au travail.', '*goes to work* تعني يذهب إلى العمل.'] },
      { ordre: 'I get up at six o’clock', q: ['« Je me lève à six heures. »', '«أستيقظ في الساعة السادسة.»'], w: ['L’heure se place à la fin.', 'يأتي الوقت في آخر الجملة.'] },
      { ecrit: ['She works'], q: ['Écrivez : « Elle travaille ».', 'اكتب: «هي تعمل».'], w: ['N’oubliez pas le *s*.', 'لا تنسَ حرف *s*.'] }
    ]
  },
  {
    id: 'a1m2-2', titre: ['Dire non et parler de ses habitudes', 'النفي والتحدث عن العادات'],
    but: ['Nier, interroger et préciser la fréquence.', 'أن تنفي وتسأل وتحدد عدد المرات.'],
    sec: [
      { h: ['La négation', 'النفي'],
        p: ['On ajoute *don’t* devant le verbe, ou *doesn’t* avec *he, she, it*. Le verbe redevient simple : *She works* → *She doesn’t work*.',
            'نضع *don’t* قبل الفعل، أو *doesn’t* مع *he, she, it*. ويعود الفعل إلى صيغته البسيطة: *She works* تصبح *She doesn’t work*.'],
        t: [['I don’t smoke.', ['Je ne fume pas.', 'أنا لا أدخن.']], ['He doesn’t eat meat.', ['Il ne mange pas de viande.', 'هو لا يأكل اللحم.']], ['We don’t work on Sunday.', ['Nous ne travaillons pas le dimanche.', 'لا نعمل يوم الأحد.']]] },
      { h: ['La question et la réponse courte', 'السؤال والجواب القصير'],
        p: ['*Do you…?* ou *Does she…?* On répond avec l’auxiliaire, pas seulement par oui ou non : *Yes, I do. No, she doesn’t.*',
            '*Do you…?* أو *Does she…?* ونجيب بالفعل المساعد: *Yes, I do. No, she doesn’t.*'],
        t: [['Do you drink coffee?', ['Buvez-vous du café ?', 'هل تشرب القهوة؟']], ['Yes, I do.', ['Oui.', 'نعم.']], ['Does he work here?', ['Travaille-t-il ici ?', 'هل يعمل هنا؟']], ['No, he doesn’t.', ['Non.', 'لا.']]] },
      { h: ['Les mots de fréquence', 'كلمات التكرار'],
        p: ['Ils se placent avant le verbe, contrairement au français : *I always eat at home*. Mais ils viennent après *to be* : *She is always late*.',
            'تأتي قبل الفعل: *I always eat at home*. لكنها تأتي بعد فعل *to be*: *She is always late*.'],
        t: [['always', ['toujours', 'دائمًا']], ['usually', ['d’habitude', 'عادةً']], ['often', ['souvent', 'غالبًا']], ['sometimes', ['parfois', 'أحيانًا']], ['never', ['jamais', 'أبدًا']]] },
      { h: ['Never : une seule négation', 'Never: نفي واحد فقط'],
        p: ['*Never* est déjà négatif : on n’ajoute pas *don’t*. « Je ne bois jamais de café » = *I never drink coffee*.',
            'كلمة *never* تحمل معنى النفي، فلا نضيف *don’t*: «لا أشرب القهوة أبدًا» هي *I never drink coffee*.'],
        t: [['I never drink coffee.', ['Je ne bois jamais de café.', 'لا أشرب القهوة أبدًا.']], ['He is never late.', ['Il n’est jamais en retard.', 'لا يتأخر أبدًا.']]] }
    ],
    dialogue: [['A', 'Do you play football?', ['Jouez-vous au football ?', 'هل تلعب كرة القدم؟']], ['B', 'Yes, I do. I usually play on Sunday.', ['Oui. D’habitude, je joue le dimanche.', 'نعم. ألعب عادةً يوم الأحد.']], ['A', 'Does your brother play too?', ['Votre frère joue aussi ?', 'هل يلعب أخوك أيضًا؟']], ['B', 'No, he doesn’t. He never has time.', ['Non. Il n’a jamais le temps.', 'لا. ليس لديه وقت أبدًا.']]],
    oral: ['I don’t drink coffee.', 'Do you play football?', 'She is always late.', 'He never eats meat.'],
    exo: [
      { q: 'She ___ like tea.', o: ['doesn’t', 'don’t', 'isn’t'], w: ['*she* → *doesn’t*.', 'مع *she* نستعمل *doesn’t*.'] },
      { q: 'He doesn’t ___ on Sunday.', o: ['work', 'works', 'working'], w: ['Après *doesn’t*, verbe simple.', 'بعد *doesn’t* يكون الفعل بسيطًا.'] },
      { q: ['Laquelle est correcte ?', 'أي جملة صحيحة؟'], o: ['I always eat at home.', 'I eat always at home.', 'Always I eat at home.'], w: ['La fréquence se place avant le verbe.', 'كلمة التكرار تأتي قبل الفعل.'] },
      { q: ['« Je ne bois jamais de café » :', '«لا أشرب القهوة أبدًا»:'], o: ['I never drink coffee.', 'I don’t never drink coffee.', 'I never don’t drink coffee.'], w: ['Une seule négation.', 'نفي واحد يكفي.'] },
      { ordre: 'Does he work here ?', q: ['« Travaille-t-il ici ? »', '«هل يعمل هنا؟»'], w: ['*Does*, sujet, verbe simple.', '*Does* ثم الفاعل ثم الفعل البسيط.'] },
      { ecoute: 'Sometimes I walk to work.', o: [['Parfois', 'أحيانًا'], ['Toujours', 'دائمًا'], ['Jamais', 'أبدًا']], w: ['*sometimes* = parfois.', '*sometimes* تعني أحيانًا.'] }
    ]
  },
  {
    id: 'a1m2-3', titre: ['La famille et la possession', 'العائلة والملكية'],
    but: ['Présenter votre famille et dire à qui sont les choses.', 'أن تقدّم عائلتك وتقول لمن الأشياء.'],
    sec: [
      { h: ['Les membres de la famille', 'أفراد العائلة'],
        p: ['*Parents* désigne seulement le père et la mère. Pour la famille large, on dit *relatives*. *Cousin* sert pour un cousin comme pour une cousine.',
            'كلمة *parents* تعني الأب والأم فقط، وللأقارب نقول *relatives*. ولا تفرّق الإنجليزية بين العم والخال: كلاهما *uncle*، والعمة والخالة *aunt*، وكل أبناء العم والخال *cousin*.'],
        t: [['father, mother', ['père, mère', 'أب، أم']], ['brother, sister', ['frère, sœur', 'أخ، أخت']], ['son, daughter', ['fils, fille', 'ابن، ابنة']], ['husband, wife', ['mari, femme', 'زوج، زوجة']], ['uncle, aunt', ['oncle, tante', 'عم أو خال، عمة أو خالة']], ['grandfather, grandmother', ['grand-père, grand-mère', 'جد، جدة']]] },
      { h: ['Les possessifs', 'ضمائر الملكية'],
        p: ['L’accord se fait avec le possesseur, pas avec l’objet. « Son frère » se dit *his brother* si l’on parle d’un homme, *her brother* si l’on parle d’une femme.',
            'يأتي الضمير قبل الاسم وليس متصلًا به: «كتابي» هي *my book*. ونختار *his* أو *her* حسب المالك: «أخوه» هي *his brother*، و«أخوها» هي *her brother*.'],
        t: [['my, your', ['mon, ton / votre', 'ـي، ـك']], ['his, her', ['son (à lui), son (à elle)', 'ـه، ـها']], ['our, their', ['notre, leur', 'ـنا، ـهم']], ['her husband', ['son mari (à elle)', 'زوجها']], ['his wife', ['sa femme (à lui)', 'زوجته']]] },
      { h: ['Le ’s de possession', 'الملكية بـ ’s'],
        p: ['L’ordre est l’inverse du français : le possesseur vient d’abord. « La voiture de Moussa » = *Moussa’s car*.',
            'الترتيب عكس العربية: المالك يأتي أولًا. «سيارة موسى» هي *Moussa’s car*.'],
        t: [['Moussa’s car', ['la voiture de Moussa', 'سيارة موسى']], ['my sister’s house', ['la maison de ma sœur', 'بيت أختي']], ['the doctor’s name', ['le nom du médecin', 'اسم الطبيب']]] },
      { h: ['Dire ce que l’on a', 'التعبير عن الامتلاك'],
        p: ['On utilise *have* ou *has*. La question se forme avec *do / does* : *Do you have children?*',
            'نستعمل *have* أو *has*. ونسأل بـ *do / does*: *Do you have children?*'],
        t: [['I have two brothers.', ['J’ai deux frères.', 'لدي أخوان.']], ['She has a son.', ['Elle a un fils.', 'لديها ابن.']], ['Do you have children?', ['Avez-vous des enfants ?', 'هل لديك أطفال؟']]] }
    ],
    dialogue: [['A', 'Do you have a big family?', ['Avez-vous une grande famille ?', 'هل لديك عائلة كبيرة؟']], ['B', 'Yes. I have three sisters and a brother.', ['Oui. J’ai trois sœurs et un frère.', 'نعم. لدي ثلاث أخوات وأخ.']], ['A', 'Is this your brother’s house?', ['C’est la maison de votre frère ?', 'هل هذا بيت أخيك؟']], ['B', 'Yes, he lives here with his wife and their children.', ['Oui, il vit ici avec sa femme et leurs enfants.', 'نعم، يسكن هنا مع زوجته وأطفالهما.']]],
    oral: ['This is my sister.', 'Her husband is a teacher.', 'Do you have children?', 'This is my brother’s house.'],
    exo: [
      { q: ['Le mari d’Amina, « son mari » :', 'زوج أمينة، «زوجها»:'], o: ['her husband', 'his husband', 'she husband'], w: ['Le possesseur est une femme : *her*.', 'المالك امرأة: *her*.'] },
      { q: ['« La maison de ma sœur » :', '«بيت أختي»:'], o: ['my sister’s house', 'the house’s my sister', 'my sister house'], w: ['Possesseur + *’s* + objet.', 'المالك ثم *’s* ثم الشيء.'] },
      { q: 'She ___ two sons.', o: ['has', 'have', 'is'], w: ['*she* → *has*.', 'مع *she* نستعمل *has*.'] },
      { ecoute: 'My uncle has a shop.', o: [['Mon oncle a une boutique', 'لدى عمي متجر'], ['Ma tante a une boutique', 'لدى عمتي متجر'], ['Mon oncle a une voiture', 'لدى عمي سيارة']], w: ['*uncle* = oncle, *shop* = boutique.', '*uncle* عم أو خال، و*shop* متجر.'] },
      { ordre: 'Do you have children ?', q: ['« Avez-vous des enfants ? »', '«هل لديك أطفال؟»'], w: ['*Do*, sujet, *have*.', '*Do* ثم الفاعل ثم *have*.'] },
      { ecrit: ['daughter', 'a daughter'], q: ['Écrivez « une fille » (de ses parents).', 'اكتب «ابنة».'], w: ['*daughter*. Le *gh* est muet.', '*daughter*، والحرفان *gh* لا يُنطقان.'] }
    ]
  },
  {
    id: 'a1m2-4', titre: ['Décrire un lieu', 'وصف مكان'],
    but: ['Dire ce qu’il y a, où cela se trouve, et indiquer un chemin.', 'أن تقول ما يوجد وأين يوجد وتدل على الطريق.'],
    sec: [
      { h: ['Il y a : there is, there are', 'يوجد: there is وthere are'],
        p: ['Le français a une seule forme, l’anglais deux : *there is* au singulier, *there are* au pluriel. On regarde le premier nom qui suit.',
            'للمفرد نقول *there is*، وللجمع *there are*. أما *It is* فتعني «هو» أو «هي» وليس «يوجد».'],
        t: [['There is a bank here.', ['Il y a une banque ici.', 'يوجد بنك هنا.']], ['There are two schools.', ['Il y a deux écoles.', 'توجد مدرستان.']], ['There isn’t a hotel.', ['Il n’y a pas d’hôtel.', 'لا يوجد فندق.']], ['Is there a pharmacy near here?', ['Y a-t-il une pharmacie près d’ici ?', 'هل توجد صيدلية قريبة من هنا؟']]] },
      { h: ['Les prépositions de lieu', 'حروف المكان'],
        p: ['Attention : *near* s’emploie sans *of* ni *to* : *near the market*. En revanche, *next* demande *to* : *next to the market*.',
            'انتبه: *near* دون حرف بعدها: *near the market*. أما *next* فتحتاج إلى *to*: *next to the market*.'],
        t: [['in', ['dans', 'في']], ['on', ['sur', 'على']], ['under', ['sous', 'تحت']], ['next to', ['à côté de', 'بجانب']], ['near', ['près de', 'قرب']], ['between', ['entre', 'بين']], ['opposite', ['en face de', 'مقابل']]] },
      { h: ['Les lieux de la ville', 'أماكن المدينة'],
        p: ['Deux faux amis : *library* est une bibliothèque ; une librairie se dit *bookshop*.', 'لا تخلط بين *library* وهي مكتبة لاستعارة الكتب، و*bookshop* وهي مكتبة لبيع الكتب.'],
        t: [['the market', ['le marché', 'السوق']], ['the station', ['la gare', 'المحطة']], ['the hospital', ['l’hôpital', 'المستشفى']], ['the mosque', ['la mosquée', 'المسجد']], ['the library', ['la bibliothèque', 'المكتبة العامة']], ['the airport', ['l’aéroport', 'المطار']]] },
      { h: ['Indiquer le chemin', 'وصف الطريق'],
        p: ['Pour donner une indication, on utilise le verbe seul, sans sujet : *Turn left*. Pour interdire : *Don’t turn right*.',
            'لإعطاء توجيه نستعمل الفعل وحده دون فاعل: *Turn left*. وللنهي نضيف *don’t*: *Don’t turn right*.'],
        t: [['Go straight on.', ['Allez tout droit.', 'اذهب مباشرة.']], ['Turn left.', ['Tournez à gauche.', 'انعطف يسارًا.']], ['Turn right.', ['Tournez à droite.', 'انعطف يمينًا.']], ['It’s on your left.', ['C’est sur votre gauche.', 'إنه على يسارك.']]] }
    ],
    dialogue: [['A', 'Excuse me, is there a bank near here?', ['Excusez-moi, y a-t-il une banque près d’ici ?', 'عفوًا، هل يوجد بنك قريب من هنا؟']], ['B', 'Yes. Go straight on and turn left.', ['Oui. Allez tout droit et tournez à gauche.', 'نعم. اذهب مباشرة ثم انعطف يسارًا.']], ['A', 'Is it far?', ['C’est loin ?', 'هل هو بعيد؟']], ['B', 'No. It’s next to the market.', ['Non. C’est à côté du marché.', 'لا. إنه بجانب السوق.']]],
    oral: ['Is there a pharmacy near here?', 'Go straight on and turn left.', 'The bank is next to the market.', 'There are two schools here.'],
    exo: [
      { q: 'There ___ three rooms.', o: ['are', 'is', 'have'], w: ['Pluriel : *there are*.', 'جمع: *there are*.'] },
      { q: 'The school is next ___ the mosque.', o: ['to', 'of', 'from'], w: ['*next to*.', '*next to*.'] },
      { q: ['*library* veut dire :', '*library* تعني:'], o: [['bibliothèque', 'مكتبة عامة'], ['librairie', 'محل لبيع الكتب'], ['liberté', 'حرية']], w: ['Une librairie se dit *bookshop*.', 'محل بيع الكتب هو *bookshop*.'] },
      { ecoute: 'Turn right at the station.', o: [['À droite, à la gare', 'يمينًا عند المحطة'], ['À gauche, à la gare', 'يسارًا عند المحطة'], ['À droite, au marché', 'يمينًا عند السوق']], w: ['*right* = droite, *left* = gauche.', '*right* يمين، و*left* يسار.'] },
      { ordre: 'Is there a bank near here ?', q: ['« Y a-t-il une banque près d’ici ? »', '«هل يوجد بنك قريب من هنا؟»'], w: ['À la question, *is* passe devant *there*.', 'في السؤال تأتي *is* قبل *there*.'] },
      { ecrit: ['Turn left'], q: ['Écrivez : « Tournez à gauche ».', 'اكتب: «انعطف يسارًا».'], w: ['Le verbe seul, sans sujet.', 'الفعل وحده دون فاعل.'] }
    ]
  },
  {
    id: 'a1m2-5', titre: ['Manger et faire ses achats', 'الطعام والتسوق'],
    but: ['Demander poliment un produit, une quantité et un prix.', 'أن تطلب بأدب منتجًا وكمية وتسأل عن السعر.'],
    sec: [
      { h: ['Demander poliment', 'الطلب بأدب'],
        p: ['*I want* paraît sec. Dites *I’d like* (= *I would like*), suivi de *please*. Le vendeur demande souvent *Can I help you?*',
            'عبارة *I want* تبدو جافة. قل *I’d like* وهي اختصار *I would like*، ثم *please*. وغالبًا يسألك البائع *Can I help you?*'],
        t: [['I’d like some bread, please.', ['Je voudrais du pain, s’il vous plaît.', 'أريد بعض الخبز من فضلك.']], ['Can I have a coffee?', ['Puis-je avoir un café ?', 'هل يمكنني الحصول على قهوة؟']], ['Can I help you?', ['Puis-je vous aider ?', 'هل يمكنني مساعدتك؟']]] },
      { h: ['Ce qui se compte et ce qui ne se compte pas', 'ما يُعدّ وما لا يُعدّ'],
        p: ['*Water, rice, bread, money, milk* ne se comptent pas en anglais : pas de *a*, pas de *-s*. Pour compter, on ajoute un contenant : *a bottle of water*.',
            'كلمات مثل *water, rice, bread, money, milk* لا تُعدّ: لا نضع قبلها *a* ولا نضيف *-s*. وللعدّ نستعمل وعاء أو قطعة: *a bottle of water*.'],
        t: [['an egg, two eggs', ['un œuf, deux œufs', 'بيضة، بيضتان']], ['rice', ['du riz', 'أرز']], ['a bottle of water', ['une bouteille d’eau', 'زجاجة ماء']], ['a kilo of tomatoes', ['un kilo de tomates', 'كيلو طماطم']]] },
      { h: ['Some et any', 'some وany'],
        p: ['*Some* = du, de la, des, dans une phrase affirmative. *Any* dans une négation ou une question. Mais pour offrir ou demander poliment, on garde *some* : *Would you like some tea?*',
            '*Some* تعني «بعض» في الجملة المثبتة. و*any* في النفي والسؤال. لكن عند العرض أو الطلب بأدب نستعمل *some*: *Would you like some tea?*'],
        t: [['We have some rice.', ['Nous avons du riz.', 'لدينا بعض الأرز.']], ['We don’t have any milk.', ['Nous n’avons pas de lait.', 'ليس لدينا حليب.']], ['Do you have any eggs?', ['Avez-vous des œufs ?', 'هل لديك بيض؟']], ['Would you like some tea?', ['Voulez-vous du thé ?', 'هل تريد بعض الشاي؟']]] },
      { h: ['Le prix', 'السعر'],
        p: ['Un article : *How much is it?* Plusieurs : *How much are they?* Pour dire que c’est cher : *It’s expensive*, le contraire est *cheap*.',
            'لشيء واحد: *How much is it?* ولأكثر من شيء: *How much are they?* و«غالٍ» هي *expensive*، وعكسها *cheap*.'],
        t: [['How much are the oranges?', ['Combien coûtent les oranges ?', 'بكم البرتقال؟']], ['It’s too expensive.', ['C’est trop cher.', 'إنه غالٍ جدًا.']], ['Here is your change.', ['Voici votre monnaie.', 'تفضل الباقي.']]] }
    ],
    dialogue: [['A', 'Good morning. Can I help you?', ['Bonjour. Puis-je vous aider ?', 'صباح الخير. هل يمكنني مساعدتك؟']], ['B', 'Yes, I’d like some rice and a bottle of water, please.', ['Oui, je voudrais du riz et une bouteille d’eau, s’il vous plaît.', 'نعم، أريد بعض الأرز وزجاجة ماء من فضلك.']], ['A', 'Here you are. Anything else?', ['Voici. Autre chose ?', 'تفضل. هل تريد شيئًا آخر؟']], ['B', 'Do you have any milk?', ['Avez-vous du lait ?', 'هل لديك حليب؟']], ['A', 'Sorry, we don’t have any milk today.', ['Désolé, nous n’avons pas de lait aujourd’hui.', 'آسف، ليس لدينا حليب اليوم.']], ['B', 'OK. How much is it?', ['D’accord. Ça fait combien ?', 'حسنًا. كم الحساب؟']]],
    oral: ['I would like some bread, please.', 'Do you have any milk?', 'It is too expensive.', 'Would you like some tea?'],
    exo: [
      { q: ['Demande la plus polie :', 'الطلب الأكثر أدبًا:'], o: ['I’d like a coffee, please.', 'I want a coffee.', 'Give me a coffee.'], w: ['*I’d like… please*.', '*I’d like… please*.'] },
      { q: 'We don’t have ___ bread.', o: ['any', 'some', 'a'], w: ['Négation : *any*.', 'في النفي: *any*.'] },
      { q: ['Laquelle est correcte ?', 'أي عبارة صحيحة؟'], o: ['a bottle of water', 'two waters bottle', 'a water of bottle'], w: ['Contenant + *of* + produit.', 'الوعاء ثم *of* ثم المنتج.'] },
      { q: 'How much ___ the oranges?', o: ['are', 'is', 'do'], w: ['*oranges* est au pluriel.', '*oranges* جمع.'] },
      { ecoute: 'It’s too expensive.', o: [['C’est trop cher', 'إنه غالٍ جدًا'], ['C’est bon marché', 'إنه رخيص'], ['C’est gratuit', 'إنه مجاني']], w: ['*expensive* = cher, *cheap* = bon marché.', '*expensive* غالٍ، و*cheap* رخيص.'] },
      { ordre: 'Do you have any eggs ?', q: ['« Avez-vous des œufs ? »', '«هل لديك بيض؟»'], w: ['Question : *any*.', 'في السؤال: *any*.'] }
    ]
  },
  {
    id: 'a1m2-6', titre: ['Maintenant et ce que je sais faire', 'الآن وما أستطيع فعله'],
    but: ['Décrire une action en cours et parler de vos capacités.', 'أن تصف ما يحدث الآن وتتحدث عن قدراتك.'],
    sec: [
      { h: ['L’action en cours', 'ما يحدث الآن'],
        p: ['On prend *am, is* ou *are* + verbe en *-ing*. C’est « être en train de ». Il faut les deux morceaux : *I am working*, jamais « I working ».',
            'نستعمل *am* أو *is* أو *are* ثم الفعل مع *-ing*. ولا بد من الجزأين: *I am working* وليس «I working».'],
        t: [['I’m working.', ['Je travaille, là, maintenant.', 'أنا أعمل الآن.']], ['She’s sleeping.', ['Elle dort.', 'هي نائمة.']], ['What are you doing?', ['Que faites-vous ?', 'ماذا تفعل الآن؟']], ['It isn’t raining.', ['Il ne pleut pas.', 'لا تمطر الآن.']]] },
      { h: ['Habitude ou instant présent ?', 'عادة أم الآن؟'],
        p: ['Le français dit « je travaille » dans les deux cas. L’anglais choisit : *I work here* (habitude), *I’m working* (en ce moment). Repères : *every day* contre *now*.',
            'في العربية نقول «أعمل» في الحالتين. أما الإنجليزية فتفرّق: *I work here* عادة، و*I’m working* الآن. وتساعدك كلمات مثل *every day* و*now*.'],
        t: [['I work every day.', ['Je travaille tous les jours.', 'أعمل كل يوم.']], ['I’m working now.', ['Je travaille en ce moment.', 'أعمل الآن.']]] },
      { h: ['L’orthographe en -ing', 'كتابة -ing'],
        p: ['Le *e* final tombe : *make* → *making*. Une voyelle courte entre deux consonnes : la dernière double, *sit* → *sitting*.',
            'يُحذف حرف *e* في آخر الفعل: *make* تصبح *making*. وفي أفعال قصيرة مثل *sit* يتضاعف الحرف الأخير: *sitting*.'],
        t: [['make → making', ['faire, fabriquer', 'يصنع']], ['write → writing', ['écrire', 'يكتب']], ['sit → sitting', ['être assis', 'يجلس']], ['run → running', ['courir', 'يركض']]] },
      { h: ['Can : pouvoir et savoir faire', 'can: الاستطاعة'],
        p: ['*Can* ne change jamais et se place devant un verbe simple, sans *to* : *She can swim*. Négation : *can’t*. Question : *Can you drive?* Il sert aussi pour « savoir » : « je sais nager » = *I can swim*.',
            '*Can* لا تتغير أبدًا ويأتي بعدها فعل بسيط دون *to*: *She can swim*. النفي *can’t*، والسؤال *Can you drive?*'],
        t: [['I can swim.', ['Je sais nager.', 'أستطيع السباحة.']], ['He can’t come today.', ['Il ne peut pas venir aujourd’hui.', 'لا يستطيع الحضور اليوم.']], ['Can you help me?', ['Pouvez-vous m’aider ?', 'هل يمكنك مساعدتي؟']]] }
    ],
    dialogue: [['A', 'Hello, what are you doing?', ['Allô, que fais-tu ?', 'مرحبًا، ماذا تفعل الآن؟']], ['B', 'I’m cooking. Can you call me later?', ['Je cuisine. Peux-tu me rappeler plus tard ?', 'أطبخ الآن. هل يمكنك الاتصال بي لاحقًا؟']], ['A', 'Of course. Can you cook rice and fish?', ['Bien sûr. Tu sais faire le riz au poisson ?', 'بالطبع. هل تستطيع طبخ الأرز بالسمك؟']], ['B', 'Yes, I can. I cook every weekend.', ['Oui. Je cuisine tous les week-ends.', 'نعم. أطبخ كل نهاية أسبوع.']]],
    oral: ['What are you doing?', 'I am working now.', 'Can you help me, please?', 'She can speak English.'],
    exo: [
      { q: 'Look! The baby ___.', o: ['is sleeping', 'sleeps', 'sleeping'], w: ['Action en cours : *is* + *-ing*.', 'حدث يجري الآن: *is* مع *-ing*.'] },
      { q: 'I ___ to work every day.', o: ['walk', 'am walking', 'walking'], w: ['*every day* : habitude, présent simple.', '*every day* تدل على عادة: المضارع البسيط.'] },
      { q: 'She can ___ English.', o: ['speak', 'speaks', 'to speak'], w: ['Après *can*, verbe simple.', 'بعد *can* يأتي فعل بسيط.'] },
      { ecrit: ['writing'], q: ['Mettez *write* à la forme en *-ing*.', 'حوّل *write* إلى صيغة *-ing*.'], w: ['Le *e* tombe : *writing*.', 'يُحذف حرف *e*: *writing*.'] },
      { ordre: 'What are you doing ?', q: ['« Que faites-vous ? » (maintenant)', '«ماذا تفعل الآن؟»'], w: ['*What* + *are* + sujet + *-ing*.', '*What* ثم *are* ثم الفاعل ثم *-ing*.'] },
      { ecoute: 'He can’t come today.', o: [['Il ne peut pas venir', 'لا يستطيع الحضور'], ['Il peut venir', 'يستطيع الحضور'], ['Il est en train de venir', 'هو في الطريق']], w: ['*can’t* = *cannot*.', '*can’t* هي نفي *can*.'] }
    ]
  }],
  examen: [
    { q: 'My sister ___ in Agadez.', o: ['lives', 'live', 'living'] },
    { q: 'They ___ eat meat.', o: ['don’t', 'doesn’t', 'aren’t'] },
    { q: ['« Sa femme » (en parlant d’un homme) :', '«زوجته»:'], o: ['his wife', 'her wife', 'he wife'] },
    { q: 'There ___ a market near my house.', o: ['is', 'are', 'has'] },
    { q: 'Would you like ___ tea?', o: ['some', 'any', 'a'] },
    { q: ['Laquelle est correcte ?', 'أي جملة صحيحة؟'], o: ['He is never late.', 'He never is not late.', 'He is late never.'] },
    { q: 'Be quiet, the children ___.', o: ['are sleeping', 'sleep', 'is sleeping'] },
    { q: 'I ___ drive, but my wife drives very well.', o: ['can’t', 'don’t can', 'am not can'] },
    { ecoute: 'The pharmacy is opposite the station.', o: [['En face de la gare', 'مقابل المحطة'], ['À côté de la gare', 'بجانب المحطة'], ['Près du marché', 'قرب السوق']] },
    { ecoute: 'She usually gets up at seven.', o: [['D’habitude à 7 h', 'عادةً في السابعة'], ['Toujours à 6 h', 'دائمًا في السادسة'], ['Jamais à 7 h', 'أبدًا في السابعة']] },
    { ordre: 'This is my brother’s car', q: ['« C’est la voiture de mon frère. »', '«هذه سيارة أخي.»'] },
    { ecrit: ['Do you have children'], q: ['Écrivez : « Avez-vous des enfants ? »', 'اكتب: «هل لديك أطفال؟»'] }
  ],
  examenOral: ['She works in a hospital.', 'I don’t drink coffee.', 'Is there a bank near here?', 'I would like some water, please.', 'What are you doing?']
});
