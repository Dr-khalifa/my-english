// Conversations guidées. e = étapes : [réplique, fr, ar, [[bonne ?, anglais, fr, ar, remarque fr, remarque ar], ...]]
// ico = dessin (24 x 24), c = dégradé de la carte, cap = ce que l'on sait faire ensuite.
window.SITUATIONS = [
  { id: 'rencontre', titre: ['Faire connaissance', 'التعارف'], qui: ['Vous rencontrez Emma, une collègue ghanéenne.', 'تلتقي إيما، زميلة من غانا.'], c: '#ff5a36,#c0392b', cap: ['Me présenter à quelqu’un', 'أن أعرّف بنفسي'],
    ico: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M15 14.5c4-.5 7 1.500 7 5.500"/>',
    e: [
      ['Hi! I’m Emma. Nice to meet you.', 'Salut ! Je suis Emma. Enchantée.', 'مرحبًا! أنا إيما. تشرفت بلقائك.', [
        [1, 'Nice to meet you too.', 'Enchanté également.', 'تشرفت بك أيضًا.', 'La réponse naturelle, avec *too*.', 'الرد الطبيعي مع *too*.'],
        [0, 'Good night, Emma.', 'Bonne nuit, Emma.', 'تصبحين على خير يا إيما.', '*Good night* se dit pour partir dormir. Emma est surprise !', '*Good night* تُقال عند النوم. إيما متفاجئة!'],
        [0, 'Yes, I am meet.', '(phrase incorrecte)', '(جملة غير صحيحة)', 'Cette phrase n’existe pas. Apprenez le bloc *Nice to meet you*.', 'هذه الجملة غير صحيحة. احفظ العبارة *Nice to meet you*.']]],
      ['Where are you from?', 'D’où venez-vous ?', 'من أين أنت؟', [
        [1, 'I’m from Niger.', 'Je viens du Niger.', 'أنا من النيجر.', '*I’m from* + pays.', '*I’m from* ثم البلد.'],
        [0, 'I’m at home.', 'Je suis à la maison.', 'أنا في البيت.', 'Elle demande votre pays, pas où vous êtes maintenant.', 'تسأل عن بلدك وليس عن مكانك الآن.'],
        [0, 'I go to Niger.', 'Je vais au Niger.', 'أذهب إلى النيجر.', 'Ici, *go* dit un déplacement, pas une origine.', '*go* تعني الذهاب وليس الأصل.']]],
      ['Great! And what do you do?', 'Super ! Et que faites-vous dans la vie ?', 'رائع! وما عملك؟', [
        [1, 'I’m a teacher.', 'Je suis professeur.', 'أنا معلم.', '*What do you do?* demande le métier.', '*What do you do?* سؤال عن المهنة.'],
        [1, 'I work in a bank.', 'Je travaille dans une banque.', 'أعمل في بنك.', 'Très bien : le lieu de travail répond aussi.', 'ممتاز: مكان العمل جواب صحيح أيضًا.'],
        [0, 'I’m fine, thank you.', 'Je vais bien, merci.', 'أنا بخير، شكرًا.', 'Cela répond à *How are you?*, pas à la question du métier.', 'هذا جواب *How are you?* وليس سؤال المهنة.']]],
      ['Your English is good! See you tomorrow.', 'Votre anglais est bon ! À demain.', 'لغتك الإنجليزية جيدة! أراك غدًا.', [
        [1, 'Thank you! See you tomorrow.', 'Merci ! À demain.', 'شكرًا! أراك غدًا.', 'Parfait pour finir.', 'ختام مثالي.'],
        [0, 'No, my English is bad.', 'Non, mon anglais est mauvais.', 'لا، إنجليزيتي سيئة.', 'La phrase est correcte, mais acceptez le compliment : *Thank you!*', 'الجملة صحيحة، لكن اقبل المجاملة: *Thank you!*']]]
    ] },
  { id: 'cafe', titre: ['Commander au café', 'الطلب في المقهى'], qui: ['Vous avez faim et soif. Le serveur arrive.', 'أنت جائع وعطشان. يأتي النادل.'], c: '#ff8a55,#b94a26', cap: ['Commander à boire et à manger', 'أن أطلب الطعام والشراب'],
    ico: '<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.500a2.500 2.500 0 0 1 0 5.500H17M8 3v3M12 3v3"/>',
    e: [
      ['Good afternoon. What would you like?', 'Bonjour. Que désirez-vous ?', 'مساء الخير. ماذا تريد؟', [
        [1, 'I’d like a coffee, please.', 'Je voudrais un café, s’il vous plaît.', 'أريد قهوة من فضلك.', 'Poli et naturel.', 'مهذب وطبيعي.'],
        [0, 'Give me coffee.', 'Donne-moi du café.', 'أعطني قهوة.', 'Compris, mais trop brusque. Le serveur ne sourit plus.', 'مفهوم لكنه جاف جدًا. النادل لم يعد يبتسم.'],
        [0, 'I like coffee.', 'J’aime le café.', 'أحب القهوة.', '*I like* = j’aime. Pour commander : *I’d like*.', '*I like* تعني أحب. للطلب نقول *I’d like*.']]],
      ['With milk or without milk?', 'Avec ou sans lait ?', 'مع حليب أم بدون حليب؟', [
        [1, 'Without milk, please.', 'Sans lait, s’il vous plaît.', 'بدون حليب من فضلك.', '*without* = sans.', '*without* تعني بدون.'],
        [1, 'With milk, please.', 'Avec du lait, s’il vous plaît.', 'مع حليب من فضلك.', '*with* = avec.', '*with* تعني مع.'],
        [0, 'Yes, please.', 'Oui, s’il vous plaît.', 'نعم من فضلك.', 'Il faut choisir : *with* ou *without*.', 'يجب أن تختار: *with* أو *without*.']]],
      ['Anything to eat?', 'Quelque chose à manger ?', 'هل تريد شيئًا للأكل؟', [
        [1, 'Yes, a sandwich, please.', 'Oui, un sandwich, s’il vous plaît.', 'نعم، شطيرة من فضلك.', 'Court et correct.', 'قصير وصحيح.'],
        [1, 'No, thank you.', 'Non, merci.', 'لا، شكرًا.', 'Toujours avec *thank you*.', 'دائمًا مع *thank you*.'],
        [0, 'I’m eat.', '(phrase incorrecte)', '(جملة غير صحيحة)', 'On dirait *I’m hungry* pour « j’ai faim ».', 'نقول *I’m hungry* بمعنى «أنا جائع».']]],
      ['Here you are. Enjoy!', 'Voilà. Bon appétit !', 'تفضل. بالهناء والشفاء!', [
        [1, 'Thank you. Can I have the bill, please?', 'Merci. L’addition, s’il vous plaît.', 'شكرًا. الحساب من فضلك.', '*the bill* = l’addition.', '*the bill* هي الحساب.'],
        [0, 'Goodbye, no money.', 'Au revoir, pas d’argent.', 'مع السلامة، لا نقود.', 'Le serveur appelle le patron ! Demandez *the bill*.', 'النادل ينادي المدير! اطلب *the bill*.']]]
    ] },
  { id: 'marche', titre: ['Négocier au marché', 'المساومة في السوق'], qui: ['Un sac vous plaît, mais le vendeur en demande cher.', 'أعجبتك حقيبة لكن سعرها مرتفع.'], c: '#8fe9dc,#1f7f80', cap: ['Demander et discuter un prix', 'أن أسأل عن السعر وأساوم'],
    ico: '<path d="M5 9h14l-1.500 11h-11zM9 9V7a3 3 0 0 1 6 0v2"/>',
    e: [
      ['Hello, my friend! Can I help you?', 'Bonjour mon ami ! Puis-je vous aider ?', 'مرحبًا يا صديقي! هل يمكنني مساعدتك؟', [
        [1, 'Yes, how much is this bag?', 'Oui, combien coûte ce sac ?', 'نعم، بكم هذه الحقيبة؟', '*How much is…?* pour un prix.', '*How much is…?* للسؤال عن السعر.'],
        [0, 'How many is this bag?', '(phrase incorrecte)', '(جملة غير صحيحة)', '*How many* compte des objets. Pour un prix : *How much*.', '*How many* للعدّ. وللسعر *How much*.'],
        [0, 'You are a bag.', 'Vous êtes un sac.', 'أنت حقيبة.', 'Le vendeur éclate de rire. Attention au sujet !', 'البائع يضحك. انتبه إلى الفاعل!']]],
      ['It’s fifty dollars.', 'C’est cinquante dollars.', 'خمسون دولارًا.', [
        [1, 'That’s too expensive for me.', 'C’est trop cher pour moi.', 'هذا غالٍ جدًا بالنسبة لي.', '*too expensive* = trop cher.', '*too expensive* تعني غالٍ جدًا.'],
        [0, 'It’s too cheap!', 'C’est trop bon marché !', 'هذا رخيص جدًا!', 'Oups : *cheap* = bon marché. Il va augmenter le prix !', 'انتبه: *cheap* تعني رخيص. سيرفع السعر!']]],
      ['OK. What’s your price?', 'D’accord. Quel est votre prix ?', 'حسنًا. ما سعرك؟', [
        [1, 'Can you do thirty?', 'Vous pouvez le faire à trente ?', 'هل يمكن بثلاثين؟', 'La formule des habitués.', 'عبارة يستعملها المتمرسون.'],
        [1, 'I can pay thirty dollars.', 'Je peux payer trente dollars.', 'أستطيع دفع ثلاثين دولارًا.', '*can* + verbe simple.', '*can* ثم فعل بسيط.'],
        [0, 'I have thirty years.', '(erreur : « j’ai trente ans »)', '(خطأ في التعبير عن العمر)', 'Il demande un prix. Et l’âge se dit *I’m thirty*.', 'يسأل عن السعر. والعمر نقوله *I’m thirty*.']]],
      ['Thirty-five, last price.', 'Trente-cinq, dernier prix.', 'خمسة وثلاثون، آخر سعر.', [
        [1, 'OK, I’ll take it.', 'D’accord, je le prends.', 'حسنًا، سآخذها.', '*I’ll take it* = je le prends.', '*I’ll take it* تعني سآخذه.'],
        [1, 'No, thank you. Maybe later.', 'Non merci. Plus tard peut-être.', 'لا شكرًا. ربما لاحقًا.', 'Une façon polie de partir.', 'طريقة مهذبة للانصراف.'],
        [0, 'I’ll take you.', 'Je vous prends, vous.', 'سآخذك أنت.', '*you* = vous. Pour le sac : *it*.', '*you* تعني أنت. وللحقيبة *it*.']]]
    ] },
  { id: 'taxi', titre: ['Prendre un taxi', 'ركوب سيارة أجرة'], qui: ['Vous sortez de l’aéroport d’Accra.', 'خرجت من مطار أكرا.'], c: '#ffb457,#b5611c', cap: ['Donner une destination et guider un chauffeur', 'أن أذكر وجهتي وأوجّه السائق'],
    ico: '<path d="M3 16v-3l2-5h14l2 5v3zM9 8V5h6v3M3 13h18"/><circle cx="7.500" cy="17" r="2"/><circle cx="16.500" cy="17" r="2"/>',
    e: [
      ['Taxi! Where are you going?', 'Taxi ! Où allez-vous ?', 'تاكسي! إلى أين تذهب؟', [
        [1, 'To the Palm Hotel, please.', 'À l’hôtel Palm, s’il vous plaît.', 'إلى فندق بالم من فضلك.', '*To* + destination suffit.', 'تكفي *To* ثم الوجهة.'],
        [0, 'I’m from the hotel.', 'Je viens de l’hôtel.', 'أنا قادم من الفندق.', '*from* = d’où l’on vient. Pour aller : *to*.', '*from* للأصل، و*to* للوجهة.'],
        [0, 'Yes, I’m going.', 'Oui, je pars.', 'نعم، أنا ذاهب.', 'Le chauffeur attend toujours l’adresse…', 'السائق ما زال ينتظر العنوان…']]],
      ['No problem. Get in.', 'Pas de problème. Montez.', 'لا مشكلة. اركب.', [
        [1, 'How much is it to the hotel?', 'Combien jusqu’à l’hôtel ?', 'بكم إلى الفندق؟', 'Demandez le prix avant de partir.', 'اسأل عن السعر قبل الانطلاق.'],
        [1, 'How long does it take?', 'Combien de temps faut-il ?', 'كم يستغرق الطريق؟', '*How long* pour une durée.', '*How long* للمدة.'],
        [0, 'How old is it?', 'Quel âge a-t-il ?', 'كم عمره؟', '*How old* demande un âge.', '*How old* للسؤال عن العمر.']]],
      ['Is it here, on the left?', 'C’est ici, à gauche ?', 'هل هو هنا على اليسار؟', [
        [1, 'No, turn right at the school.', 'Non, tournez à droite à l’école.', 'لا، انعطف يمينًا عند المدرسة.', '*Turn right* = tournez à droite.', '*Turn right* تعني انعطف يمينًا.'],
        [1, 'Yes, stop here, please.', 'Oui, arrêtez-vous ici, s’il vous plaît.', 'نعم، توقف هنا من فضلك.', '*Stop here* = arrêtez-vous ici.', '*Stop here* تعني توقف هنا.'],
        [0, 'You are right.', 'Vous avez raison.', 'أنت على حق.', 'Ici *right* veut dire « raison », pas « droite ». Il est perdu !', 'هنا *right* تعني «على حق» وليس «يمينًا».']]],
      ['Here we are!', 'Nous y voilà !', 'ها قد وصلنا!', [
        [1, 'Thank you. Keep the change.', 'Merci. Gardez la monnaie.', 'شكرًا. احتفظ بالباقي.', 'Très naturel.', 'طبيعي جدًا.'],
        [0, 'Thank you. Change the car.', 'Merci. Changez la voiture.', 'شكرًا. غيّر السيارة.', 'Oups ! *the change* = la monnaie.', 'انتبه! *the change* هو باقي النقود.']]]
    ] },
  { id: 'hotel', titre: ['Arriver à l’hôtel', 'الوصول إلى الفندق'], qui: ['La réceptionniste vous accueille.', 'تستقبلك موظفة الاستقبال.'], c: '#5cc7d6,#155e6b', cap: ['Prendre une chambre et demander un service', 'أن أحجز غرفة وأطلب خدمة'],
    ico: '<circle cx="8" cy="15" r="4.500"/><path d="M11.500 12L20 3.500M16 7.500l3 3"/>',
    e: [
      ['Good evening. Do you have a reservation?', 'Bonsoir. Avez-vous une réservation ?', 'مساء الخير. هل لديك حجز؟', [
        [1, 'Yes, I have a reservation.', 'Oui, j’ai une réservation.', 'نعم، لدي حجز.', 'Claire et complète.', 'واضحة وكاملة.'],
        [1, 'No, do you have a room for tonight?', 'Non, avez-vous une chambre pour ce soir ?', 'لا، هل لديكم غرفة لهذه الليلة؟', '*a room* = une chambre.', '*a room* غرفة.'],
        [0, 'Yes, I am reservation.', '(phrase incorrecte)', '(جملة غير صحيحة)', 'On « a » une réservation : *I have*.', 'نقول *I have* مع الحجز.']]],
      ['How many nights?', 'Combien de nuits ?', 'كم ليلة؟', [
        [1, 'Three nights, please.', 'Trois nuits, s’il vous plaît.', 'ثلاث ليالٍ من فضلك.', 'Pluriel : *nights*.', 'الجمع: *nights*.'],
        [0, 'Good night.', 'Bonne nuit.', 'تصبح على خير.', 'Elle demande un nombre de nuits !', 'تسأل عن عدد الليالي!']]],
      ['Here is your key. Room twelve.', 'Voici votre clé. Chambre douze.', 'تفضل مفتاحك. الغرفة اثنا عشر.', [
        [1, 'Thank you. What time is breakfast?', 'Merci. À quelle heure est le petit-déjeuner ?', 'شكرًا. متى الفطور؟', '*What time…?* pour une heure.', '*What time…?* للسؤال عن الوقت.'],
        [1, 'Is there Wi-Fi in the room?', 'Y a-t-il le Wi-Fi dans la chambre ?', 'هل يوجد واي فاي في الغرفة؟', '*Is there…?* = y a-t-il ?', '*Is there…?* تعني هل يوجد.'],
        [0, 'What time are you?', '(phrase incorrecte)', '(جملة غير صحيحة)', 'Une personne n’a pas d’heure. Dites *What time is breakfast?*', 'لا نسأل شخصًا هكذا. قل *What time is breakfast?*']]],
      ['Of course. Do you need anything else?', 'Bien sûr. Avez-vous besoin d’autre chose ?', 'بالطبع. هل تحتاج إلى شيء آخر؟', [
        [1, 'Can I have some water, please?', 'Puis-je avoir de l’eau, s’il vous plaît ?', 'هل يمكنني الحصول على ماء من فضلك؟', '*Can I have…?* pour tout demander.', '*Can I have…?* لطلب أي شيء.'],
        [1, 'No, that’s all. Thank you.', 'Non, c’est tout. Merci.', 'لا، هذا كل شيء. شكرًا.', '*That’s all* = c’est tout.', '*That’s all* تعني هذا كل شيء.'],
        [0, 'I need nothing you.', '(phrase incorrecte)', '(جملة غير صحيحة)', 'Dites simplement *No, thank you*.', 'قل ببساطة *No, thank you*.']]]
    ] },
  { id: 'telephone', titre: ['Répondre au téléphone', 'الرد على الهاتف'], qui: ['Un numéro étranger vous appelle.', 'يتصل بك رقم أجنبي.'], c: '#ff9468,#8c3a28', cap: ['Répondre au téléphone et faire répéter', 'أن أردّ على الهاتف وأطلب الإعادة'],
    ico: '<path d="M5 3h4l1.500 5-2.500 1.500a12 12 0 0 0 6.500 6.500L16 13.500l5 1.500v4a2 2 0 0 1-2 2C10.500 21 3 13.500 3 5a2 2 0 0 1 2-2z"/>',
    e: [
      ['Hello, can I speak to the manager, please?', 'Bonjour, puis-je parler au responsable ?', 'مرحبًا، هل يمكنني التحدث إلى المدير؟', [
        [1, 'Who’s calling, please?', 'Qui est à l’appareil, s’il vous plaît ?', 'من المتصل من فضلك؟', 'La formule professionnelle.', 'العبارة المهنية.'],
        [0, 'Who are you?', 'Qui êtes-vous ?', 'من أنت؟', 'Correct, mais sec au téléphone.', 'صحيحة لكنها جافة على الهاتف.'],
        [0, 'You can’t speak.', 'Vous ne savez pas parler.', 'أنت لا تستطيع الكلام.', 'Aïe ! C’est vexant. Demandez *Who’s calling?*', 'هذا جارح! اسأل *Who’s calling?*']]],
      ['My name is Daniel Brown, from London.', 'Je m’appelle Daniel Brown, de Londres.', 'اسمي دانيال براون من لندن.', [
        [1, 'Sorry, can you repeat that slowly?', 'Pardon, pouvez-vous répéter lentement ?', 'عذرًا، هل يمكنك الإعادة ببطء؟', 'La phrase la plus utile de l’appli !', 'أكثر جملة مفيدة في التطبيق!'],
        [1, 'Can you spell your name, please?', 'Pouvez-vous épeler votre nom ?', 'هل يمكنك تهجئة اسمك من فضلك؟', '*spell* = épeler.', '*spell* تعني التهجئة.'],
        [0, 'What? What? What?', 'Quoi ? Quoi ? Quoi ?', 'ماذا؟ ماذا؟ ماذا؟', 'Compréhensible, mais impoli. Dites *Sorry?*', 'مفهوم لكنه غير مهذب. قل *Sorry?*']]],
      ['Of course. Daniel Brown. Is she there?', 'Bien sûr. Daniel Brown. Est-elle là ?', 'بالطبع. دانيال براون. هل هي موجودة؟', [
        [1, 'No, she isn’t here today.', 'Non, elle n’est pas là aujourd’hui.', 'لا، ليست هنا اليوم.', '*isn’t here* = n’est pas là.', '*isn’t here* تعني ليست هنا.'],
        [0, 'No, she don’t here.', '(phrase incorrecte)', '(جملة غير صحيحة)', 'Avec *here*, il faut *to be* : *she isn’t here*.', 'مع *here* نستعمل *to be*: *she isn’t here*.']]],
      ['OK. Can I leave a message?', 'D’accord. Puis-je laisser un message ?', 'حسنًا. هل يمكنني ترك رسالة؟', [
        [1, 'Yes, of course. I’m listening.', 'Oui, bien sûr. Je vous écoute.', 'نعم بالطبع. أنا أستمع.', 'Accueillant et clair.', 'لطيف وواضح.'],
        [1, 'Can you send an email, please?', 'Pouvez-vous envoyer un e-mail ?', 'هل يمكنك إرسال بريد إلكتروني من فضلك؟', 'Très pratique si vous craignez de mal noter.', 'مفيدة إذا خفت من الخطأ في الكتابة.'],
        [0, 'Yes, leave.', 'Oui, partez.', 'نعم، ارحل.', '*leave* seul veut dire « partez » !', '*leave* وحدها تعني «ارحل»!']]]
    ] },
  { id: 'pharmacie', med: 1, titre: ['Accueillir un patient', 'استقبال مريض'], qui: ['Vous êtes au comptoir de la pharmacie.', 'أنت تعمل في الصيدلية.'], c: '#8fe9dc,#0a6b55', cap: ['Interroger un patient au comptoir', 'أن أسأل مريضًا في الصيدلية'],
    ico: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 7.500v9M7.500 12h9"/>',
    e: [
      ['Hello. I have a bad cough.', 'Bonjour. J’ai une mauvaise toux.', 'مرحبًا. لدي سعال شديد.', [
        [1, 'I’m sorry to hear that. When did it start?', 'Je suis désolé. Quand cela a-t-il commencé ?', 'يؤسفني ذلك. متى بدأ؟', 'Empathie, puis question.', 'تعاطف ثم سؤال.'],
        [0, 'How long are you?', '(phrase incorrecte)', '(جملة غير صحيحة)', 'Vous demandez sa taille ! Dites *How long have you had it?*', 'كأنك تسأل عن طوله! قل *How long have you had it?*'],
        [0, 'Good! Next, please.', 'Bien ! Au suivant.', 'جيد! التالي من فضلك.', 'Le patient n’a pas été écouté.', 'لم يُستمع إلى المريض.']]],
      ['Three weeks ago.', 'Il y a trois semaines.', 'منذ ثلاثة أسابيع.', [
        [1, 'Do you have any other symptoms?', 'Avez-vous d’autres symptômes ?', 'هل لديك أعراض أخرى؟', 'La question qui change tout.', 'السؤال الأهم.'],
        [1, 'Do you have a fever?', 'Avez-vous de la fièvre ?', 'هل لديك حمى؟', '*a fever*, avec article.', '*a fever* مع أداة.'],
        [0, 'Are you a fever?', '(phrase incorrecte)', '(جملة غير صحيحة)', 'On « a » de la fièvre : *Do you have*.', 'نستعمل *Do you have* مع الحمى.']]],
      ['Yes. I have a fever and I’m losing weight.', 'Oui. J’ai de la fièvre et je perds du poids.', 'نعم. لدي حمى وأفقد الوزن.', [
        [1, 'You need to see a doctor today.', 'Vous devez voir un médecin aujourd’hui.', 'يجب أن ترى طبيبًا اليوم.', '*You need to* + verbe : ferme et clair.', '*You need to* ثم الفعل: حازم وواضح.'],
        [0, 'Take this syrup and go home.', 'Prenez ce sirop et rentrez chez vous.', 'خذ هذا الشراب واذهب إلى البيت.', 'L’anglais est correct, mais ces signes demandent un avis médical.', 'اللغة صحيحة، لكن هذه الأعراض تحتاج إلى طبيب.']]],
      ['Is it serious?', 'Est-ce grave ?', 'هل الأمر خطير؟', [
        [1, 'I don’t know, but a doctor must check.', 'Je ne sais pas, mais un médecin doit vérifier.', 'لا أعرف، لكن يجب أن يفحصك طبيب.', 'Honnête, sans inquiéter inutilement.', 'صادق دون تخويف.'],
        [0, 'No, it’s nothing.', 'Non, ce n’est rien.', 'لا، ليس شيئًا.', 'Ne rassurez pas sans examen.', 'لا تطمئن المريض دون فحص.']]]
    ] },
  { id: 'entretien', titre: ['Passer un entretien', 'مقابلة عمل'], qui: ['Une entreprise internationale vous reçoit.', 'تستقبلك شركة دولية.'], c: '#ff5a36,#4d2528', cap: ['Me présenter à un employeur', 'أن أقدّم نفسي لصاحب عمل'],
    ico: '<rect x="3" y="8" width="18" height="12" rx="2.500"/><path d="M9 8V5h6v3M3 13h18"/>',
    e: [
      ['Good morning. Please have a seat.', 'Bonjour. Asseyez-vous, je vous prie.', 'صباح الخير. تفضل بالجلوس.', [
        [1, 'Good morning. Thank you.', 'Bonjour. Merci.', 'صباح الخير. شكرًا.', '*have a seat* = asseyez-vous.', '*have a seat* تعني اجلس.'],
        [0, 'I have a seat at home.', 'J’ai un siège chez moi.', 'لدي كرسي في البيت.', 'Elle vous invite à vous asseoir !', 'هي تدعوك إلى الجلوس!']]],
      ['Tell me about yourself.', 'Parlez-moi de vous.', 'حدثني عن نفسك.', [
        [1, 'I’m an accountant and I speak three languages.', 'Je suis comptable et je parle trois langues.', 'أنا محاسب وأتكلم ثلاث لغات.', 'Métier + atout : excellent.', 'المهنة ثم نقطة قوة: ممتاز.'],
        [1, 'I have five years of experience.', 'J’ai cinq ans d’expérience.', 'لدي خمس سنوات من الخبرة.', '*experience* au singulier.', '*experience* بالمفرد.'],
        [0, 'I like to sleep.', 'J’aime dormir.', 'أحب النوم.', 'Phrase correcte, mais pas pour ce jour-là !', 'جملة صحيحة لكنها ليست لهذا اليوم!']]],
      ['Why do you want this job?', 'Pourquoi voulez-vous ce poste ?', 'لماذا تريد هذه الوظيفة؟', [
        [1, 'Because I want to learn and grow.', 'Parce que je veux apprendre et progresser.', 'لأنني أريد أن أتعلم وأتطور.', '*Why* → *Because*.', '*Why* جوابها *Because*.'],
        [0, 'Because I must.', 'Parce que je suis obligé.', 'لأنني مضطر.', 'Correct, mais peu convaincant.', 'صحيح لكنه غير مقنع.']]],
      ['When can you start?', 'Quand pouvez-vous commencer ?', 'متى يمكنك البدء؟', [
        [1, 'I can start on Monday.', 'Je peux commencer lundi.', 'يمكنني البدء يوم الاثنين.', '*on* + jour.', '*on* مع اليوم.'],
        [1, 'I can start next month.', 'Je peux commencer le mois prochain.', 'يمكنني البدء الشهر القادم.', 'Pas de *in* devant *next*.', 'لا نضع *in* قبل *next*.'],
        [0, 'I can to start Monday.', '(phrase incorrecte)', '(جملة غير صحيحة)', 'Après *can*, jamais *to*.', 'بعد *can* لا نضع *to*.']]]
    ] }
  ,{ id: 'guichet', titre: ['Au guichet de transfert', 'في شباك التحويل'], qui: ['Un client anglophone veut envoyer de l’argent.', 'زبون يتكلم الإنجليزية يريد إرسال المال.'], c: '#ffb457,#4d2528', cap: ['Servir un client pour un transfert', 'أن أخدم زبونًا لتحويل المال'],
    ico: '<rect x="3" y="6" width="18" height="12" rx="2.500"/><circle cx="12" cy="12" r="3"/><path d="M6.500 9.500v5M17.500 9.500v5"/>',
    e: [
      ['Hello. I’d like to send money to my brother.', 'Bonjour. Je voudrais envoyer de l’argent à mon frère.', 'مرحبًا. أريد إرسال المال إلى أخي.', [
        [1, 'Of course. How much would you like to send?', 'Bien sûr. Combien voulez-vous envoyer ?', 'بالطبع. كم تريد أن ترسل؟', 'Accueil, puis montant.', 'ترحيب ثم المبلغ.'],
        [0, 'How many money?', '(phrase incorrecte)', '(جملة غير صحيحة)', 'L’argent ne se compte pas : *How much*.', 'المال لا يُعدّ: *How much*.'],
        [0, 'Your brother is money.', 'Votre frère est de l’argent.', 'أخوك مال.', 'Le client est perdu !', 'الزبون في حيرة!']]],
      ['Three hundred dollars. He lives in Lagos.', 'Trois cents dollars. Il habite à Lagos.', 'ثلاثمئة دولار. يسكن في لاغوس.', [
        [1, 'What is his full name, please?', 'Quel est son nom complet ?', 'ما اسمه الكامل من فضلك؟', '*his* : on parle d’un homme.', '*his* لأننا نتحدث عن رجل.'],
        [0, 'What is her full name?', 'Quel est son nom (à elle) ?', 'ما اسمها الكامل؟', 'C’est son frère : *his*, pas *her*.', 'هو أخوه: *his* وليس *her*.']]],
      ['Emeka Obi. E, M, E, K, A.', 'Emeka Obi. E, M, E, K, A.', 'إيميكا أوبي.', [
        [1, 'Thank you. Can I see your ID, please?', 'Merci. Votre pièce d’identité, s’il vous plaît ?', 'شكرًا. بطاقة هويتك من فضلك؟', 'Clair et poli.', 'واضح ومهذب.'],
        [1, 'Let me check. Three hundred to Emeka Obi. Is that correct?', 'Je vérifie. Trois cents à Emeka Obi. Est-ce exact ?', 'دعني أتحقق. ثلاثمئة إلى إيميكا أوبي. هل هذا صحيح؟', 'Relire évite l’erreur.', 'إعادة القراءة تمنع الخطأ.'],
        [0, 'Give me your card number and secret code.', 'Donnez-moi votre numéro de carte et votre code secret.', 'أعطني رقم بطاقتك ورمزك السري.', 'Ne demandez jamais un code secret.', 'لا تطلب أبدًا رمزًا سريًا.']]],
      ['Yes, here you are. What do I give my brother?', 'Oui, voici. Que dois-je donner à mon frère ?', 'نعم، تفضل. ماذا أعطي أخي؟', [
        [1, 'This code. Share it only with him.', 'Ce code. Ne le donnez qu’à lui.', 'هذا الرمز. لا تعطه إلا له.', '*only with him* = seulement avec lui.', '*only with him* تعني معه فقط.'],
        [0, 'This code. Put it on Facebook.', 'Ce code. Mettez-le sur Facebook.', 'هذا الرمز. ضعه على فيسبوك.', 'Surtout pas : n’importe qui pourrait retirer l’argent.', 'أبدًا: قد يسحب أي شخص المال.']]]
    ] }
];
// Phrase du jour : une par date.
window.PHRASES = [
  ['Can you say that again, please?', 'Pouvez-vous répéter, s’il vous plaît ?', 'هل يمكنك إعادة ذلك من فضلك؟'],
  ['How do you say this in English?', 'Comment dit-on ceci en anglais ?', 'كيف نقول هذا بالإنجليزية؟'],
  ['I’m on my way.', 'Je suis en route.', 'أنا في الطريق.'],
  ['Take your time.', 'Prenez votre temps.', 'خذ وقتك.'],
  ['It’s up to you.', 'C’est à vous de choisir.', 'القرار لك.'],
  ['No worries.', 'Pas de souci.', 'لا تقلق.'],
  ['Let me think.', 'Laissez-moi réfléchir.', 'دعني أفكر.'],
  ['I’m not sure.', 'Je ne suis pas sûr.', 'لست متأكدًا.'],
  ['What do you mean?', 'Que voulez-vous dire ?', 'ماذا تقصد؟'],
  ['That makes sense.', 'C’est logique.', 'هذا منطقي.'],
  ['Good luck!', 'Bonne chance !', 'حظًا سعيدًا!'],
  ['I agree with you.', 'Je suis d’accord avec vous.', 'أتفق معك.'],
  ['Never mind.', 'Ce n’est pas grave.', 'لا عليك.'],
  ['Better late than never.', 'Mieux vaut tard que jamais.', 'أن تصل متأخرًا خير من ألا تصل أبدًا.'],
  ['Keep going!', 'Continuez comme ça !', 'واصل!'],
  ['Could you help me, please?', 'Pourriez-vous m’aider ?', 'هل يمكنك مساعدتي من فضلك؟'],
  ['I’ll call you back.', 'Je vous rappelle.', 'سأعاود الاتصال بك.'],
  ['Have a nice day!', 'Bonne journée !', 'أتمنى لك يومًا سعيدًا!'],
  ['Long time no see!', 'Ça fait longtemps !', 'لم أرك منذ زمن!'],
  ['It depends.', 'Ça dépend.', 'حسب الظروف.'],
  ['Well done!', 'Bien joué !', 'أحسنت!']
];
