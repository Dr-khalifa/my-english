// Anglais médical, module 1 : interroger un patient. Même format que cours-a1.js.
window.COURS = window.COURS || [];
COURS.push({
  id: 'med', niv: 'med', titre: ['Anglais médical · Module 1', 'الإنجليزية الطبية · الوحدة 1'],
  sous: ['Interroger un patient, pour soignants et pharmaciens', 'سؤال المريض، للعاملين في الصحة والصيادلة'],
  avis: ['Ce module enseigne la langue. Ce n’est pas un guide de soins.', 'هذه الوحدة لتعليم اللغة وليست دليلًا للعلاج.'],
  lecons: [
  {
    id: 'med-1', titre: ['Le corps et la douleur', 'الجسم والألم'],
    but: ['Nommer les parties du corps et demander où et comment ça fait mal.', 'أن تسمّي أعضاء الجسم وتسأل عن مكان الألم ونوعه.'],
    sec: [
      { h: ['Les parties du corps', 'أعضاء الجسم'],
        p: ['L’anglais utilise le possessif, pas l’article : *my head*, « ma tête », là où le français dit « la tête ». Avec un patient, *stomach* ou *belly* passe mieux que *abdomen*, réservé au dossier.',
            'نستعمل ضمير الملكية قبل العضو: *my head* أي «رأسي». ومع المريض استعمل كلمات بسيطة مثل *stomach* أو *belly* بدل *abdomen* التي تُكتب في الملف الطبي.'],
        t: [['head', ['tête', 'رأس']], ['throat', ['gorge', 'حلق']], ['chest', ['poitrine', 'صدر']], ['stomach, belly', ['ventre', 'معدة، بطن']], ['back', ['dos', 'ظهر']], ['arm, leg', ['bras, jambe', 'ذراع، ساق']], ['skin', ['peau', 'جلد']]] },
      { h: ['Demander où ça fait mal', 'السؤال عن مكان الألم'],
        p: ['*To hurt* est un verbe : *My back hurts*. *Pain* est un nom : *I have a pain in my back*. La question clé est *Where does it hurt?*',
            '*To hurt* فعل: *My back hurts*. و*pain* اسم: *I have a pain in my back*. والسؤال الأساسي هو *Where does it hurt?*'],
        t: [['Where does it hurt?', ['Où avez-vous mal ?', 'أين تشعر بالألم؟']], ['Can you show me?', ['Pouvez-vous me montrer ?', 'هل يمكنك أن تريني؟']], ['Does it hurt here?', ['Ça fait mal ici ?', 'هل يؤلمك هنا؟']], ['My back hurts.', ['J’ai mal au dos.', 'ظهري يؤلمني.']]] },
      { h: ['Les mots en -ache', 'كلمات تنتهي بـ -ache'],
        p: ['*-ache* se prononce « eïk ». Il forme quelques mots fixes. Pour les autres parties du corps, dites *I have a pain in my…*',
            'تُنطق *-ache* «إيك» وتكوّن كلمات محددة. ومع باقي الأعضاء قل *I have a pain in my…*'],
        t: [['headache', ['mal de tête', 'صداع']], ['stomach ache', ['mal de ventre', 'ألم في المعدة']], ['toothache', ['mal de dents', 'ألم في الأسنان']], ['sore throat', ['mal de gorge', 'التهاب في الحلق']]] },
      { h: ['Décrire et mesurer la douleur', 'وصف الألم وقياسه'],
        p: ['Proposez des mots au patient, puis une échelle : *From zero to ten, how bad is the pain?* Zéro = aucune douleur, dix = la pire.',
            'اقترح كلمات على المريض، ثم استعمل سلّمًا: *From zero to ten, how bad is the pain?* الصفر يعني لا ألم، والعشرة أشد ألم.'],
        t: [['a sharp pain', ['une douleur vive', 'ألم حاد']], ['a dull pain', ['une douleur sourde', 'ألم خفيف مستمر']], ['a burning pain', ['une brûlure', 'ألم حارق']], ['It comes and goes.', ['Ça va et ça vient.', 'يأتي ويذهب.']]] }
    ],
    dialogue: [['A', 'Good morning. What’s the problem today?', ['Bonjour. Qu’est-ce qui vous amène ?', 'صباح الخير. ما المشكلة اليوم؟']], ['B', 'I have a pain in my stomach.', ['J’ai mal au ventre.', 'لدي ألم في بطني.']], ['A', 'Can you show me where it hurts?', ['Montrez-moi où vous avez mal.', 'هل يمكنك أن تريني مكان الألم؟']], ['B', 'Here, on the right side.', ['Ici, du côté droit.', 'هنا، في الجهة اليمنى.']], ['A', 'From zero to ten, how bad is the pain?', ['De zéro à dix, quelle est l’intensité ?', 'من صفر إلى عشرة، ما شدة الألم؟']], ['B', 'About six.', ['Environ six.', 'حوالي ستة.']]],
    oral: ['Where does it hurt?', 'Can you show me, please?', 'How bad is the pain?'],
    exo: [
      { ecoute: 'My chest hurts.', o: [['La poitrine', 'الصدر'], ['Le ventre', 'البطن'], ['Le dos', 'الظهر']], w: ['*chest* = poitrine.', '*chest* هي الصدر.'] },
      { q: 'Where ___ it hurt?', o: ['does', 'is', 'do'], w: ['*hurt* est un verbe : il faut *does*.', '*hurt* فعل، فنحتاج إلى *does*.'] },
      { q: ['« J’ai mal à la gorge » :', '«حلقي يؤلمني»:'], o: ['I have a sore throat.', 'I have a throatache.', 'I am sore the throat.'], w: ['Expression fixe : *a sore throat*.', 'عبارة ثابتة: *a sore throat*.'] },
      { ordre: 'I have a pain in my back', q: ['« J’ai une douleur dans le dos. »', '«لدي ألم في ظهري.»'], w: ['*in my back*, avec le possessif.', '*in my back* مع ضمير الملكية.'] },
      { ecrit: ['headache', 'a headache'], q: ['Écrivez « mal de tête » en un mot.', 'اكتب «صداع» في كلمة واحدة.'], w: ['*headache*.', '*headache*.'] }
    ]
  },
  {
    id: 'med-2', titre: ['Depuis quand ? Les symptômes', 'منذ متى؟ الأعراض'],
    but: ['Demander le début, la durée et les signes associés.', 'أن تسأل عن بداية الأعراض ومدتها وما يصاحبها.'],
    sec: [
      { h: ['Le début et la durée', 'البداية والمدة'],
        p: ['Pour le début, le passé : *When did it start?* Pour une durée qui continue, *have you had* : *How long have you had this pain?* Apprenez cette phrase en bloc. En réponse, *for* + durée et *since* + point de départ.',
            'للسؤال عن البداية نستعمل الماضي: *When did it start?* وللمدة التي ما زالت مستمرة: *How long have you had this pain?* احفظ هذه الجملة كاملة. وفي الجواب: *for* مع المدة، و*since* مع نقطة البداية.'],
        t: [['When did it start?', ['Quand cela a-t-il commencé ?', 'متى بدأ؟']], ['How long have you had this pain?', ['Depuis combien de temps avez-vous cette douleur ?', 'منذ متى لديك هذا الألم؟']], ['for three days', ['depuis trois jours', 'منذ ثلاثة أيام (مدة)']], ['since Monday', ['depuis lundi', 'منذ يوم الاثنين']]] },
      { h: ['Les symptômes courants', 'أعراض شائعة'],
        p: ['La question type est *Do you have…?* On dit *a fever* et *a cough* avec article, mais *diarrhoea* sans article. L’orthographe américaine est *diarrhea*.',
            'السؤال المعتاد هو *Do you have…?* نقول *a fever* و*a cough* مع أداة، لكن *diarrhoea* دون أداة. وتُكتب في الإنجليزية الأمريكية *diarrhea*.'],
        t: [['a fever', ['de la fièvre', 'حمى']], ['a cough', ['une toux', 'سعال']], ['a rash', ['une éruption cutanée', 'طفح جلدي']], ['nausea', ['des nausées', 'غثيان']], ['vomiting', ['des vomissements', 'قيء']], ['diarrhoea', ['de la diarrhée', 'إسهال']], ['shortness of breath', ['un essoufflement', 'ضيق في التنفس']]] },
      { h: ['Demander l’évolution', 'السؤال عن التطور'],
        p: ['*Better* = mieux, *worse* = pire. *What makes it worse?* demande ce qui aggrave ; *What makes it better?* ce qui soulage.',
            '*Better* تعني أفضل، و*worse* تعني أسوأ. *What makes it worse?* للسؤال عمّا يزيد الألم، و*What makes it better?* عمّا يخففه.'],
        t: [['Is it getting better or worse?', ['Est-ce que ça s’améliore ou s’aggrave ?', 'هل يتحسن أم يسوء؟']], ['What makes it worse?', ['Qu’est-ce qui l’aggrave ?', 'ما الذي يزيده سوءًا؟']], ['Do you have any other symptoms?', ['Avez-vous d’autres symptômes ?', 'هل لديك أعراض أخرى؟']]] },
      { h: ['Le faux ami à connaître', 'كلمة خادعة'],
        p: ['*Constipated* veut dire constipé du ventre, pas « nez bouché ». Pour un rhume, le patient dit *I have a cold* et *My nose is blocked*. Et *I’m cold* signifie « j’ai froid », pas « j’ai un rhume ».',
            'انتبه: *I have a cold* تعني «لدي زكام»، أما *I’m cold* فتعني «أشعر بالبرد». الفرق في الفعل والأداة.'],
        t: [['I have a cold.', ['J’ai un rhume.', 'لدي زكام.']], ['I’m cold.', ['J’ai froid.', 'أشعر بالبرد.']], ['My nose is blocked.', ['J’ai le nez bouché.', 'أنفي مسدود.']]] }
    ],
    dialogue: [['A', 'How long have you had this cough?', ['Depuis quand toussez-vous ?', 'منذ متى لديك هذا السعال؟']], ['B', 'For about five days.', ['Depuis environ cinq jours.', 'منذ خمسة أيام تقريبًا.']], ['A', 'Do you have a fever?', ['Avez-vous de la fièvre ?', 'هل لديك حمى؟']], ['B', 'Yes, since yesterday.', ['Oui, depuis hier.', 'نعم، منذ أمس.']], ['A', 'Is it getting better or worse?', ['Ça s’améliore ou ça s’aggrave ?', 'هل يتحسن أم يسوء؟']], ['B', 'Worse, at night.', ['Ça s’aggrave, la nuit.', 'يسوء في الليل.']]],
    oral: ['When did it start?', 'How long have you had this pain?', 'Do you have a fever?', 'Is it getting better or worse?'],
    exo: [
      { q: 'I’ve had this cough ___ Monday.', o: ['since', 'for', 'from'], w: ['*since* + point de départ.', '*since* مع نقطة البداية.'] },
      { q: 'I’ve had this pain ___ two weeks.', o: ['for', 'since', 'at'], w: ['*for* + durée.', '*for* مع المدة.'] },
      { q: ['Le patient dit *I have a cold*. Il a :', 'يقول المريض *I have a cold*. ماذا لديه؟'], o: [['un rhume', 'زكام'], ['froid', 'يشعر بالبرد'], ['de la fièvre', 'حمى']], w: ['*I’m cold* = j’ai froid.', '*I’m cold* تعني «أشعر بالبرد».'] },
      { ecoute: 'I have a rash on my arm.', o: [['Une éruption sur le bras', 'طفح جلدي على الذراع'], ['Une douleur à la jambe', 'ألم في الساق'], ['Une toux', 'سعال']], w: ['*rash* = éruption cutanée.', '*rash* هو الطفح الجلدي.'] },
      { ordre: 'When did it start ?', q: ['« Quand cela a-t-il commencé ? »', '«متى بدأ؟»'], w: ['*did* porte le passé, *start* reste simple.', '*did* تدل على الماضي ويبقى *start* بسيطًا.'] }
    ]
  },
  {
    id: 'med-3', titre: ['Antécédents, traitements, allergies', 'السوابق والأدوية والحساسية'],
    but: ['Poser les questions indispensables avant de conseiller un médicament.', 'أن تطرح الأسئلة الضرورية قبل النصح بدواء.'],
    sec: [
      { h: ['Les antécédents', 'السوابق المرضية'],
        p: ['*Have you ever had…?* demande si c’est déjà arrivé dans la vie. *Do you have any medical conditions?* demande les maladies connues. En anglais, *condition* veut dire ici « maladie », pas « condition ».',
            '*Have you ever had…?* تسأل إن حدث ذلك في أي وقت من الحياة. و*Do you have any medical conditions?* تسأل عن الأمراض المعروفة. وكلمة *condition* هنا تعني «مرض».'],
        t: [['Do you have any medical conditions?', ['Avez-vous des maladies connues ?', 'هل لديك أي أمراض؟']], ['Have you ever had surgery?', ['Avez-vous déjà été opéré ?', 'هل أجريت عملية جراحية من قبل؟']], ['high blood pressure', ['hypertension', 'ارتفاع ضغط الدم']], ['diabetes', ['diabète', 'السكري']], ['asthma', ['asthme', 'الربو']]] },
      { h: ['Les traitements en cours', 'الأدوية الحالية'],
        p: ['On « prend » un médicament avec *take*. *Medicine* ou *medication* convient toujours. Évitez *drugs* avec un patient : il peut comprendre « drogue ». Demandez aussi les plantes et les remèdes traditionnels.',
            'نستعمل الفعل *take* مع الدواء. كلمة *medicine* أو *medication* مناسبة دائمًا. تجنب *drugs* مع المريض فقد يفهمها «مخدرات». واسأل أيضًا عن الأعشاب والعلاجات التقليدية.'],
        t: [['Are you taking any medication?', ['Prenez-vous des médicaments ?', 'هل تتناول أي أدوية؟']], ['a tablet', ['un comprimé', 'قرص']], ['a syrup', ['un sirop', 'شراب']], ['traditional medicine', ['médecine traditionnelle', 'طب تقليدي']], ['Do you have the box with you?', ['Avez-vous la boîte avec vous ?', 'هل العلبة معك؟']]] },
      { h: ['Les allergies', 'الحساسية'],
        p: ['On est allergique « à » : *allergic to*. Si la réponse est oui, demandez toujours la réaction : *What happened?*',
            'نقول *allergic to*. وإذا كان الجواب نعم فاسأل دائمًا عن رد الفعل: *What happened?*'],
        t: [['Are you allergic to any medicine?', ['Êtes-vous allergique à un médicament ?', 'هل لديك حساسية من أي دواء؟']], ['I’m allergic to penicillin.', ['Je suis allergique à la pénicilline.', 'لدي حساسية من البنسلين.']], ['What happened when you took it?', ['Que s’est-il passé quand vous l’avez pris ?', 'ماذا حدث عندما تناولته؟']]] },
      { h: ['La grossesse et l’allaitement', 'الحمل والرضاعة'],
        p: ['La question se pose avec tact : *Could you be pregnant?* est plus douce que *Are you pregnant?* Faux ami : *pregnant* veut dire « enceinte ».',
            'اطرح السؤال بلطف: *Could you be pregnant?* ألطف من *Are you pregnant?*'],
        t: [['Could you be pregnant?', ['Pourriez-vous être enceinte ?', 'هل من الممكن أن تكوني حاملًا؟']], ['Are you breastfeeding?', ['Allaitez-vous ?', 'هل ترضعين؟']]] }
    ],
    dialogue: [['A', 'Before I help you, I have a few questions.', ['Avant de vous aider, j’ai quelques questions.', 'قبل أن أساعدك، لدي بعض الأسئلة.']], ['B', 'Of course.', ['Bien sûr.', 'بالطبع.']], ['A', 'Are you taking any medication?', ['Prenez-vous des médicaments ?', 'هل تتناول أي أدوية؟']], ['B', 'Yes, for high blood pressure.', ['Oui, pour la tension.', 'نعم، لارتفاع ضغط الدم.']], ['A', 'Are you allergic to any medicine?', ['Êtes-vous allergique à un médicament ?', 'هل لديك حساسية من أي دواء؟']], ['B', 'Yes, I’m allergic to penicillin.', ['Oui, à la pénicilline.', 'نعم، من البنسلين.']], ['A', 'What happened when you took it?', ['Que s’est-il passé quand vous l’avez prise ?', 'ماذا حدث عندما تناولته؟']]],
    oral: ['Are you taking any medication?', 'Are you allergic to any medicine?', 'Do you have any medical conditions?'],
    exo: [
      { q: 'I’m allergic ___ penicillin.', o: ['to', 'at', 'of'], w: ['*allergic to*.', '*allergic to*.'] },
      { q: ['Avec un patient, quel mot éviter pour « médicaments » ?', 'أي كلمة نتجنبها مع المريض لمعنى «أدوية»؟'], o: ['drugs', 'medicine', 'medication'], w: ['Il peut comprendre « drogue ».', 'قد يفهمها «مخدرات».'] },
      { ecoute: 'Are you breastfeeding?', o: [['Allaitez-vous ?', 'هل ترضعين؟'], ['Êtes-vous enceinte ?', 'هل أنت حامل؟'], ['Avez-vous mal ?', 'هل تتألمين؟']], w: ['*breastfeeding* = allaitement.', '*breastfeeding* هي الرضاعة.'] },
      { ordre: 'Have you ever had surgery ?', q: ['« Avez-vous déjà été opéré ? »', '«هل أجريت عملية جراحية من قبل؟»'], w: ['*ever* se place après le sujet.', 'تأتي *ever* بعد الفاعل.'] },
      { q: ['*high blood pressure* :', '*high blood pressure*:'], o: [['hypertension', 'ارتفاع ضغط الدم'], ['diabète', 'السكري'], ['fièvre', 'حمى']], w: ['*blood pressure* = tension artérielle.', '*blood pressure* هو ضغط الدم.'] }
    ]
  }],
  examen: [
    { q: 'How long ___ you had this pain?', o: ['have', 'do', 'are'] },
    { q: 'Where does it ___?', o: ['hurt', 'hurts', 'pain'] },
    { ecoute: 'I have a sore throat and a fever.', o: [['Gorge et fièvre', 'الحلق والحمى'], ['Ventre et toux', 'البطن والسعال'], ['Tête et fièvre', 'الرأس والحمى']] },
    { q: 'She has had a cough ___ three days.', o: ['for', 'since', 'from'] },
    { q: 'Are you allergic ___ any medicine?', o: ['to', 'of', 'with'] },
    { ordre: 'Are you taking any medication ?', q: ['« Prenez-vous des médicaments ? »', '«هل تتناول أي أدوية؟»'] },
    { q: ['*Is it getting worse?* demande si :', '*Is it getting worse?* تسأل إن كان الألم:'], o: [['ça s’aggrave', 'يسوء'], ['ça s’améliore', 'يتحسن'], ['ça a disparu', 'اختفى']] },
    { ecrit: ['Where does it hurt'], q: ['Écrivez : « Où avez-vous mal ? »', 'اكتب: «أين تشعر بالألم؟»'] }
  ],
  examenOral: ['Where does it hurt?', 'When did it start?', 'Do you have a fever?', 'Are you taking any medication?', 'Are you allergic to any medicine?']
});

// Test de niveau : quatre questions par niveau. Bonne réponse en premier.
window.TEST = {
  A1: [
    { q: 'She ___ a doctor.', o: ['is', 'are', 'be'] },
    { q: 'Where ___ you live?', o: ['do', 'does', 'are'] },
    { q: 'There are three ___ in the room.', o: ['women', 'woman', 'womans'] },
    { q: 'I get up ___ seven o’clock.', o: ['at', 'on', 'in'] }],
  A2: [
    { q: 'Yesterday we ___ to the market.', o: ['went', 'go', 'have gone'] },
    { q: 'This bag is ___ than that one.', o: ['cheaper', 'more cheap', 'cheapest'] },
    { q: 'I’m tired. I ___ to bed early tonight.', o: ['’m going to go', 'went', 'go yesterday'] },
    { q: 'There isn’t ___ milk in the fridge.', o: ['any', 'some', 'many'] }],
  B1: [
    { q: 'I ___ here since 2019.', o: ['have worked', 'work', 'am working'] },
    { q: 'If it rains, we ___ at home.', o: ['will stay', 'would stay', 'stayed'] },
    { q: 'She was cooking when the phone ___.', o: ['rang', 'was ringing', 'rings'] },
    { q: 'He stopped ___ ten years ago.', o: ['smoking', 'smoke', 'to smoking'] }],
  B2: [
    { q: 'If I ___ more time, I would learn Spanish.', o: ['had', 'have', 'would have'] },
    { q: 'The report ___ by Friday.', o: ['must be finished', 'must finish', 'must to be finished'] },
    { q: 'She asked me where I ___.', o: ['lived', 'did live', 'do I live'] },
    { q: '___ the traffic, we arrived on time.', o: ['Despite', 'Although', 'Even'] }],
  C1: [
    { q: 'Had I known, I ___ you.', o: ['would have called', 'would call', 'had called'] },
    { q: 'Not only ___ late, but he also forgot the files.', o: ['was he', 'he was', 'he were'] },
    { q: 'The new rules are likely to ___ a lot of criticism.', o: ['attract', 'pull', 'bring up'] },
    { q: 'I’d rather you ___ tell anyone.', o: ['didn’t', 'don’t', 'won’t'] }]
};
