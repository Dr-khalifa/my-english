// Classe A1, module 1. Chaque texte est une paire [français, arabe].
// *mot* = mot anglais mis en valeur. Dans les questions, la bonne réponse est toujours la première option (l'application mélange).
window.COURS = window.COURS || [];
COURS.push({
  id: 'a1', niv: 'A1', titre: ['Classe A1 · Module 1', 'المستوى A1 · الوحدة 1'],
  sous: ['Les bases : se présenter et poser des questions simples', 'الأساسيات: التعريف بالنفس وطرح أسئلة بسيطة'],
  lecons: [
  {
    id: 'a1-1', titre: ['L’alphabet et les sons', 'الحروف والأصوات'],
    but: ['Épeler votre nom et reconnaître les sons difficiles.', 'أن تتهجّى اسمك وتتعرّف على الأصوات الصعبة.'],
    sec: [
      { h: ['Les 26 lettres', 'الحروف الـ 26'],
        p: ['L’anglais utilise les mêmes 26 lettres que le français, mais sans accents. Le nom des lettres change : c’est lui qui sert à épeler un nom ou une adresse. Attention à trois pièges : *E* se dit comme « i », *A* comme « èï » et *I* comme « aï ».',
            'تُكتب الإنجليزية من اليسار إلى اليمين، ولها 26 حرفًا. لكل حرف شكلان: كبير *A* وصغير *a*. نستعمل الحرف الكبير في أول الجملة وفي أول أسماء الأشخاص والبلدان. ولكل حرف اسم نستعمله عند التهجئة.'],
        t: [['A, B, C, D, E, F, G', ['lettres 1 à 7', 'الحروف من 1 إلى 7']], ['H, I, J, K, L, M, N', ['lettres 8 à 14', 'الحروف من 8 إلى 14']], ['O, P, Q, R, S, T, U', ['lettres 15 à 21', 'الحروف من 15 إلى 21']], ['V, W, X, Y, Z', ['lettres 22 à 26', 'الحروف من 22 إلى 26']]] },
      { h: ['Les voyelles', 'حروف العلة'],
        p: ['Les voyelles écrites sont *a, e, i, o, u*. Une même lettre peut avoir plusieurs sons : le *a* de *cat* n’est pas celui de *name*. Apprenez donc toujours un mot avec son écoute.',
            'حروف العلة هي *a, e, i, o, u*. وعلى عكس العربية، تُكتب هذه الحروف دائمًا داخل الكلمة. وقد يكون للحرف الواحد أكثر من صوت: حرف *a* في *cat* يختلف عنه في *name*. لذلك تعلّم كل كلمة مع سماعها.'],
        t: [['cat', ['chat', 'قط']], ['name', ['nom', 'اسم']], ['pen', ['stylo', 'قلم']], ['ship', ['bateau', 'سفينة']], ['sheep', ['mouton', 'خروف']]] },
      { h: ['Les sons à travailler', 'أصوات تحتاج إلى تدريب'],
        p: ['Pour un francophone, deux sons demandent un effort. Le *h* se souffle : *house*. Le *th* se fait avec la langue entre les dents : *thank you*, *this*. Ne dites pas « senk you » ni « zis ».',
            'هناك صوتان غير موجودين في العربية الفصحى: *p* و *v*. لنطق *p* أغلق شفتيك ثم أخرج الهواء بقوة ودون صوت، فلا تقل «باركينغ» بدل *parking*. ولنطق *v* ضع أسنانك العليا على شفتك السفلى مع إخراج صوت. أما *th* فسهل عليك: في *thank* مثل حرف الثاء، وفي *this* مثل حرف الذال.'],
        t: [['house', ['maison', 'منزل']], ['thank you', ['merci', 'شكرًا']], ['this', ['ceci', 'هذا']], ['park', ['parc', 'حديقة عامة']], ['very', ['très', 'جدًا']]] }
    ],
    dialogue: [['A', 'What is your name?', ['Comment vous appelez-vous ?', 'ما اسمك؟']], ['B', 'My name is Amina.', ['Je m’appelle Amina.', 'اسمي أمينة.']], ['A', 'Can you spell it, please?', ['Pouvez-vous l’épeler, s’il vous plaît ?', 'هل يمكنك تهجئته من فضلك؟']], ['B', 'Yes. A, M, I, N, A.', ['Oui. A, M, I, N, A.', 'نعم. A، M، I، N، A.']]],
    oral: ['Thank you very much.', 'This is my house.', 'Can you spell your name, please?'],
    exo: [
      { q: ['Combien de lettres a l’alphabet anglais ?', 'كم عدد حروف الأبجدية الإنجليزية؟'], o: ['26', '28', '24'], w: ['Il y a 26 lettres, sans accents.', 'عددها 26 حرفًا.'] },
      { ecoute: 'sheep', o: ['sheep', 'ship', 'shop'], w: ['Le son *ee* est long.', 'الصوت *ee* طويل.'] },
      { ecoute: 'park', o: ['park', 'bark', 'dark'], w: ['*park* commence par un souffle, lèvres fermées.', 'تبدأ *park* بصوت *p*: شفتان مغلقتان ثم هواء.'] },
      { q: ['Que veut dire *thank you* ?', 'ما معنى *thank you*؟'], o: [['merci', 'شكرًا'], ['bonjour', 'مرحبًا'], ['pardon', 'عفوًا']], w: ['*Thank you* sert à remercier.', 'نستعمل *thank you* للشكر.'] },
      { ordre: 'My name is Amina', q: ['Remettez dans l’ordre : « Je m’appelle Amina ».', 'رتّب الكلمات: «اسمي أمينة».'], w: ['L’ordre est : *My name is* + nom.', 'الترتيب: *My name is* ثم الاسم.'] }
    ]
  },
  {
    id: 'a1-2', titre: ['Saluer et se présenter', 'التحية والتعريف بالنفس'],
    but: ['Saluer, donner votre nom, votre pays et votre métier.', 'أن تحيّي الناس وتذكر اسمك وبلدك ومهنتك.'],
    sec: [
      { h: ['Dire bonjour et au revoir', 'التحية والوداع'],
        p: ['*Hello* convient partout. *Hi* est familier. Avec un patient, un client ou un supérieur, préférez *Good morning*, *Good afternoon* ou *Good evening*. *Good night* ne sert pas à arriver : on le dit en partant se coucher.',
            '*Hello* تصلح في كل المواقف، و*Hi* للأصدقاء. ومع مريض أو زبون أو مدير استعمل *Good morning* أو *Good afternoon* أو *Good evening*. أما *Good night* فتُقال عند الذهاب إلى النوم وليس عند الوصول.'],
        t: [['Good morning', ['bonjour (matin)', 'صباح الخير']], ['Good afternoon', ['bonjour (après-midi)', 'طاب مساؤك (بعد الظهر)']], ['Good evening', ['bonsoir', 'مساء الخير']], ['Goodbye', ['au revoir', 'مع السلامة']], ['See you tomorrow', ['à demain', 'أراك غدًا']]] },
      { h: ['Donner son nom et son pays', 'ذكر الاسم والبلد'],
        p: ['Deux formes pour le nom : *My name is…* ou *I’m…*. Pour le pays : *I’m from* + pays. Les pays prennent une majuscule, et la nationalité aussi, contrairement au français.',
            'للاسم صيغتان: *My name is…* أو *I’m…*. وللبلد نقول *I’m from* ثم اسم البلد. تبدأ أسماء البلدان والجنسيات دائمًا بحرف كبير.'],
        t: [['My name is Omar.', ['Je m’appelle Omar.', 'اسمي عمر.']], ['I’m from Niger.', ['Je viens du Niger.', 'أنا من النيجر.']], ['I speak French and Arabic.', ['Je parle français et arabe.', 'أتكلم الفرنسية والعربية.']]] },
      { h: ['Donner son métier', 'ذكر المهنة'],
        p: ['En anglais, le métier prend toujours un article : *I’m a doctor*, jamais « I’m doctor ». Devant un son voyelle, *a* devient *an* : *I’m an engineer*.',
            'في الإنجليزية نضع أداة قبل المهنة دائمًا: *I’m a doctor* وليس «I’m doctor». وقبل صوت علة تصبح *a* على شكل *an*: *I’m an engineer*. هذه الأداة غير موجودة في العربية، فانتبه إليها.'],
        t: [['a doctor', ['un médecin', 'طبيب']], ['a nurse', ['un infirmier, une infirmière', 'ممرض، ممرضة']], ['a teacher', ['un professeur', 'معلم']], ['a pharmacist', ['un pharmacien', 'صيدلي']], ['an engineer', ['un ingénieur', 'مهندس']]] }
    ],
    dialogue: [['A', 'Good morning. I’m Omar.', ['Bonjour. Je suis Omar.', 'صباح الخير. أنا عمر.']], ['B', 'Hello, Omar. My name is Sarah. Nice to meet you.', ['Bonjour Omar. Je m’appelle Sarah. Enchantée.', 'مرحبًا عمر. اسمي سارة. تشرفت بلقائك.']], ['A', 'Nice to meet you too. Where are you from?', ['Enchanté. D’où venez-vous ?', 'تشرفت بك أيضًا. من أين أنتِ؟']], ['B', 'I’m from Ghana. I’m a nurse.', ['Je viens du Ghana. Je suis infirmière.', 'أنا من غانا. أنا ممرضة.']]],
    oral: ['Good morning. How are you?', 'Nice to meet you.', 'I am from Niger.', 'I am a doctor.'],
    exo: [
      { q: ['Il est 9 h du matin. Vous recevez un patient :', 'الساعة التاسعة صباحًا وتستقبل مريضًا:'], o: ['Good morning', 'Good night', 'Good evening'], w: ['Le matin, on dit *Good morning*.', 'في الصباح نقول *Good morning*.'] },
      { q: 'I’m ___ teacher.', o: ['a', 'an', '—'], w: ['Un métier prend toujours un article, et *teacher* commence par une consonne.', 'المهنة تحتاج إلى أداة، و*teacher* تبدأ بصوت ساكن.'] },
      { q: 'I’m ___ engineer.', o: ['an', 'a', 'the'], w: ['*engineer* commence par un son voyelle : *an*.', 'تبدأ *engineer* بصوت علة، فنستعمل *an*.'] },
      { ordre: 'I am from Niger', q: ['Remettez dans l’ordre : « Je viens du Niger ».', 'رتّب الكلمات: «أنا من النيجر».'], w: ['*I am from* + pays.', '*I am from* ثم البلد.'] },
      { ecoute: 'Nice to meet you.', o: [['Enchanté', 'تشرفت بلقائك'], ['À demain', 'أراك غدًا'], ['Merci beaucoup', 'شكرًا جزيلًا']], w: ['On le dit à la première rencontre.', 'نقولها عند أول لقاء.'] },
      { ecrit: ['Goodbye', 'Good bye', 'Bye'], q: ['Écrivez « au revoir » en anglais.', 'اكتب «مع السلامة» بالإنجليزية.'], w: ['*Goodbye*, ou *Bye* entre amis.', '*Goodbye*، أو *Bye* بين الأصدقاء.'] }
    ]
  },
  {
    id: 'a1-3', titre: ['Le verbe to be', 'فعل الكينونة to be'],
    but: ['Dire qui vous êtes et comment vous allez, à la forme affirmative, négative et interrogative.', 'أن تقول من أنت وكيف حالك في الإثبات والنفي والسؤال.'],
    sec: [
      { h: ['Les formes au présent', 'التصريف في المضارع'],
        p: ['*To be* veut dire « être ». Il a trois formes au présent : *am*, *is* et *are*. *You* sert à la fois pour « tu » et « vous ». Le sujet est obligatoire. À l’oral, on utilise la forme courte.',
            'في العربية نقول «أنا طبيب» دون فعل. أما الإنجليزية فتحتاج إلى فعل دائمًا: *I am a doctor*. لهذا الفعل ثلاثة أشكال في المضارع: *am* و*is* و*are*. وكلمة *you* للمفرد والجمع وللمذكر والمؤنث.'],
        t: [['I am → I’m', ['je suis', 'أنا (أكون)']], ['you are → you’re', ['tu es, vous êtes', 'أنت، أنتم']], ['he is → he’s', ['il est', 'هو']], ['she is → she’s', ['elle est', 'هي']], ['it is → it’s', ['c’est (chose, animal)', 'هو أو هي لغير العاقل']], ['we are → we’re', ['nous sommes', 'نحن']], ['they are → they’re', ['ils sont, elles sont', 'هم، هن']]] },
      { h: ['Dire non', 'النفي'],
        p: ['Ajoutez *not* après le verbe : *I am not tired*. Formes courtes : *isn’t* et *aren’t*. Avec *I*, on dit *I’m not*.',
            'أضف *not* بعد الفعل: *I am not tired*. والصيغ القصيرة هي *isn’t* و*aren’t*. ومع *I* نقول *I’m not*.'],
        t: [['She isn’t ready.', ['Elle n’est pas prête.', 'هي ليست جاهزة.']], ['We aren’t late.', ['Nous ne sommes pas en retard.', 'لسنا متأخرين.']]] },
      { h: ['Poser une question', 'السؤال'],
        p: ['On inverse le sujet et le verbe : *You are ready* devient *Are you ready?* On répond avec le verbe : *Yes, I am* ou *No, I’m not*.',
            'لا توجد كلمة مثل «هل». نضع الفعل قبل الفاعل: *You are ready* تصبح *Are you ready?* ونجيب بالفعل: *Yes, I am* أو *No, I’m not*.'],
        t: [['Are you tired?', ['Êtes-vous fatigué ?', 'هل أنت متعب؟']], ['Is he a doctor?', ['Est-il médecin ?', 'هل هو طبيب؟']], ['Yes, he is.', ['Oui.', 'نعم.']]] },
      { h: ['Le piège à éviter', 'خطأ شائع'],
        p: ['Là où le français dit « avoir », l’anglais dit souvent *to be* : « j’ai faim » = *I’m hungry*, « j’ai froid » = *I’m cold*, « j’ai 30 ans » = *I’m 30*.',
            'لا تنسَ الفعل قبل الصفة: «أنا جائع» هي *I’m hungry* وليست «I hungry». وكذلك العمر: «عمري 30 سنة» هي *I’m 30*.'],
        t: [['I’m hungry.', ['J’ai faim.', 'أنا جائع.']], ['I’m thirsty.', ['J’ai soif.', 'أنا عطشان.']], ['I’m cold.', ['J’ai froid.', 'أشعر بالبرد.']]] }
    ],
    dialogue: [['A', 'Hi, Musa. Are you OK?', ['Salut Musa. Ça va ?', 'مرحبًا موسى. هل أنت بخير؟']], ['B', 'No, I’m not. I’m very tired.', ['Non. Je suis très fatigué.', 'لا. أنا متعب جدًا.']], ['A', 'Is your brother here?', ['Ton frère est là ?', 'هل أخوك هنا؟']], ['B', 'No, he isn’t. He’s at work.', ['Non. Il est au travail.', 'لا. هو في العمل.']]],
    oral: ['I am not tired.', 'Are you ready?', 'She is a teacher.', 'They are at work.'],
    exo: [
      { q: 'She ___ a nurse.', o: ['is', 'are', 'am'], w: ['*he, she, it* → *is*.', 'مع *he, she, it* نستعمل *is*.'] },
      { q: 'We ___ from Zinder.', o: ['are', 'is', 'am'], w: ['*we, you, they* → *are*.', 'مع *we, you, they* نستعمل *are*.'] },
      { q: ['Comment dit-on « J’ai faim » / « أنا جائع » ?', 'كيف نقول «أنا جائع»؟'], o: ['I’m hungry.', 'I have hungry.', 'I hungry.'], w: ['On utilise *to be*, et le verbe est obligatoire.', 'نستعمل *to be*، والفعل ضروري.'] },
      { ordre: 'Are you ready ?', q: ['Formez la question : « Êtes-vous prêt ? »', 'كوّن السؤال: «هل أنت جاهز؟»'], w: ['Le verbe passe devant le sujet.', 'الفعل يأتي قبل الفاعل.'] },
      { ecoute: 'He isn’t here.', o: ['He isn’t here.', 'He is here.', 'She isn’t here.'], w: ['*isn’t* = *is not*.', '*isn’t* تعني *is not*.'] },
      { ecrit: ['I am tired', 'I’m tired'], q: ['Écrivez : « Je suis fatigué ».', 'اكتب: «أنا متعب».'], w: ['*I am tired* ou *I’m tired*.', '*I am tired* أو *I’m tired*.'] }
    ]
  },
  {
    id: 'a1-4', titre: ['Les nombres, l’âge et l’heure', 'الأعداد والعمر والوقت'],
    but: ['Compter jusqu’à 100, donner votre âge et lire l’heure.', 'أن تعدّ حتى 100 وتذكر عمرك وتقرأ الساعة.'],
    sec: [
      { h: ['De 0 à 20', 'من 0 إلى 20'],
        p: ['Les nombres de 1 à 12 s’apprennent par cœur. De 13 à 19, ils finissent par *-teen*.', 'الأعداد من 1 إلى 12 تُحفظ. ومن 13 إلى 19 تنتهي بـ *-teen*.'],
        t: [['one, two, three, four, five', ['1, 2, 3, 4, 5', '1، 2، 3، 4، 5']], ['six, seven, eight, nine, ten', ['6, 7, 8, 9, 10', '6، 7، 8، 9، 10']], ['eleven, twelve, thirteen, fourteen, fifteen', ['11, 12, 13, 14, 15', '11، 12، 13، 14، 15']], ['sixteen, seventeen, eighteen, nineteen, twenty', ['16, 17, 18, 19, 20', '16، 17، 18، 19، 20']]] },
      { h: ['Les dizaines', 'العشرات'],
        p: ['Les dizaines finissent par *-ty*. On met un trait d’union : *twenty-five*. Pas de « soixante-dix » compliqué : 70 = *seventy*, 90 = *ninety*. Écoutez bien la différence entre *thirteen* (13) et *thirty* (30) : pour une dose ou un prix, elle compte.',
            'تنتهي العشرات بـ *-ty*. نقول العشرات أولًا ثم الآحاد، عكس العربية: 25 هي *twenty-five*. وانتبه إلى الفرق بين *thirteen* (13) و*thirty* (30): قد يكون مهمًا جدًا في جرعة أو سعر.'],
        t: [['twenty, thirty, forty, fifty', ['20, 30, 40, 50', '20، 30، 40، 50']], ['sixty, seventy, eighty, ninety', ['60, 70, 80, 90', '60، 70، 80، 90']], ['one hundred', ['100', '100']], ['thirteen, thirty', ['13, 30', '13، 30']]] },
      { h: ['L’âge', 'العمر'],
        p: ['On utilise *to be* : *How old are you? I’m thirty-two years old.* On peut s’arrêter au nombre : *I’m thirty-two.* Jamais « I have 32 years ».',
            'نستعمل فعل *to be*: *How old are you? I’m thirty-two years old.* ويمكن الاكتفاء بالعدد: *I’m thirty-two.*'],
        t: [['How old are you?', ['Quel âge avez-vous ?', 'كم عمرك؟']], ['She’s ten years old.', ['Elle a dix ans.', 'عمرها عشر سنوات.']]] },
      { h: ['L’heure', 'الوقت'],
        p: ['Pour l’heure pile : *o’clock*. *Half past* = et demie, *quarter past* = et quart, *quarter to* = moins le quart. On compte sur 12 heures : *a.m.* de minuit à midi, *p.m.* de midi à minuit.',
            'للساعة الكاملة نقول *o’clock*. و*half past* تعني «والنصف»، و*quarter past* تعني «والربع»، و*quarter to* تعني «إلا الربع». نستعمل *a.m.* من منتصف الليل إلى الظهر، و*p.m.* من الظهر إلى منتصف الليل.'],
        t: [['What time is it?', ['Quelle heure est-il ?', 'كم الساعة؟']], ['It’s seven o’clock.', ['Il est sept heures.', 'الساعة السابعة.']], ['It’s half past eight.', ['Il est huit heures et demie.', 'الساعة الثامنة والنصف.']], ['It’s quarter to ten.', ['Il est dix heures moins le quart.', 'الساعة العاشرة إلا الربع.']]] }
    ],
    dialogue: [['A', 'What time is the meeting?', ['À quelle heure est la réunion ?', 'متى الاجتماع؟']], ['B', 'It’s at half past nine.', ['À neuf heures et demie.', 'في التاسعة والنصف.']], ['A', 'And what time is it now?', ['Et quelle heure est-il maintenant ?', 'وكم الساعة الآن؟']], ['B', 'It’s quarter past nine. We’re not late.', ['Neuf heures et quart. Nous ne sommes pas en retard.', 'التاسعة والربع. لسنا متأخرين.']]],
    oral: ['How old are you?', 'What time is it?', 'My daughter is ten years old.'],
    exo: [
      { ecoute: 'thirty', o: ['30', '13', '33'], w: ['*thirty* = 30 ; *thirteen* = 13.', '*thirty* هي 30، و*thirteen* هي 13.'] },
      { ecoute: 'forty-seven', o: ['47', '74', '57'], w: ['Dizaine, puis unité : 40 et 7.', 'العشرات أولًا ثم الآحاد: 40 و7.'] },
      { q: ['Comment dit-on « J’ai 25 ans » ?', 'كيف نقول «عمري 25 سنة»؟'], o: ['I’m twenty-five.', 'I have twenty-five years.', 'I twenty-five.'], w: ['L’âge se dit avec *to be*.', 'العمر يُقال بفعل *to be*.'] },
      { q: ['Il est 8 h 30.', 'الساعة 8:30.'], o: ['It’s half past eight.', 'It’s half past nine.', 'It’s quarter to eight.'], w: ['*half past eight* = 8 h + une demi-heure.', '*half past eight* هي الثامنة والنصف.'] },
      { ordre: 'What time is it ?', q: ['Formez : « Quelle heure est-il ? »', 'كوّن السؤال: «كم الساعة؟»'], w: ['Le mot interrogatif vient en premier.', 'تأتي كلمة السؤال أولًا.'] },
      { ecrit: ['seventy'], q: ['Écrivez 70 en lettres.', 'اكتب العدد 70 بالحروف.'], w: ['70 = *seventy*.', '70 هي *seventy*.'] }
    ]
  },
  {
    id: 'a1-5', titre: ['A, an, the et le pluriel', 'الأدوات a وan وthe والجمع'],
    but: ['Nommer les objets avec le bon article et former le pluriel.', 'أن تسمّي الأشياء بالأداة الصحيحة وتصوغ الجمع.'],
    sec: [
      { h: ['A et an : un, une', 'الأداتان a وan للنكرة'],
        p: ['Les noms anglais n’ont pas de genre : *a* sert pour « un » et « une ». On met *an* devant un son voyelle. C’est le son qui compte, pas la lettre : *an hour* (h muet), mais *a university* (son « you »).',
            'في العربية لا توجد أداة للنكرة، أما في الإنجليزية فنضع *a* قبل الاسم المفرد: *a book* تعني «كتاب». ونضع *an* قبل صوت علة. المهم هو الصوت وليس الحرف: *an hour* لأن *h* لا تُنطق، لكن *a university*.'],
        t: [['a book', ['un livre', 'كتاب']], ['a table', ['une table', 'طاولة']], ['an apple', ['une pomme', 'تفاحة']], ['an hour', ['une heure', 'ساعة (مدة)']]] },
      { h: ['The : le, la, les', 'الأداة the للمعرفة'],
        p: ['*The* ne change jamais. On l’utilise quand on sait de quoi on parle : *the door*. On ne le met pas pour parler en général : « J’aime le café » = *I like coffee*.',
            '*The* مثل «الـ» ولا تتغير أبدًا. نستعملها عندما نعرف الشيء المقصود: *the door*. لكننا لا نستعملها عند الكلام بشكل عام: «أحب القهوة» هي *I like coffee* دون *the*.'],
        t: [['the door', ['la porte', 'الباب']], ['the keys', ['les clés', 'المفاتيح']], ['I like coffee.', ['J’aime le café.', 'أحب القهوة.']]] },
      { h: ['Le pluriel', 'الجمع'],
        p: ['On ajoute *-s*, et il se prononce. Après *s, x, ch, sh* : *-es*. Consonne + *y* devient *-ies*. L’adjectif, lui, ne prend jamais de *s* : *two big houses*.',
            'نضيف *-s*. وبعد *s, x, ch, sh* نضيف *-es*. والحرف الساكن مع *y* يصبح *-ies*. لا يوجد مثنى: من اثنين فأكثر نستعمل الجمع. والصفة لا تتغير وتأتي قبل الاسم: *two big houses*.'],
        t: [['one book, two books', ['un livre, deux livres', 'كتاب، كتابان']], ['one box, two boxes', ['une boîte, deux boîtes', 'صندوق، صندوقان']], ['one baby, two babies', ['un bébé, deux bébés', 'رضيع، رضيعان']]] },
      { h: ['Les pluriels irréguliers', 'جموع غير قياسية'],
        p: ['Quelques mots très courants changent de forme. Ils sont à apprendre par cœur.', 'بعض الكلمات الشائعة يتغير شكلها ويجب حفظها.'],
        t: [['man, men', ['homme, hommes', 'رجل، رجال']], ['woman, women', ['femme, femmes', 'امرأة، نساء']], ['child, children', ['enfant, enfants', 'طفل، أطفال']], ['foot, feet', ['pied, pieds', 'قدم، أقدام']], ['tooth, teeth', ['dent, dents', 'سن، أسنان']], ['person, people', ['personne, gens', 'شخص، ناس']]] }
    ],
    dialogue: [['A', 'Is this your bag?', ['C’est votre sac ?', 'هل هذه حقيبتك؟']], ['B', 'Yes, it is. There is a phone and an umbrella in it.', ['Oui. Il y a un téléphone et un parapluie dedans.', 'نعم. فيها هاتف ومظلة.']], ['A', 'And the keys?', ['Et les clés ?', 'والمفاتيح؟']], ['B', 'The keys are on the table.', ['Les clés sont sur la table.', 'المفاتيح على الطاولة.']]],
    oral: ['The keys are on the table.', 'There is a phone in my bag.', 'The children are at school.'],
    exo: [
      { q: '___ hour', o: ['an', 'a'], w: ['Le *h* est muet : on entend une voyelle.', 'حرف *h* لا يُنطق، فنسمع صوت علة.'] },
      { q: ['« J’aime le café » :', '«أحب القهوة»:'], o: ['I like coffee.', 'I like the coffee.', 'I like a coffee.'], w: ['En général, pas d’article.', 'عند الكلام بشكل عام لا نستعمل أداة.'] },
      { q: 'one child, two ___', o: ['children', 'childs', 'childrens'], w: ['Pluriel irrégulier.', 'جمع غير قياسي.'] },
      { q: 'two ___ houses', o: ['big', 'bigs'], w: ['L’adjectif est invariable.', 'الصفة لا تتغير.'] },
      { ecrit: ['women'], q: ['Écrivez le pluriel de *woman*.', 'اكتب جمع *woman*.'], w: ['*woman* → *women*.', '*woman* تصبح *women*.'] },
      { ordre: 'The keys are on the table', q: ['« Les clés sont sur la table. »', '«المفاتيح على الطاولة.»'], w: ['Sujet, verbe, lieu.', 'الفاعل ثم الفعل ثم المكان.'] }
    ]
  },
  {
    id: 'a1-6', titre: ['Poser des questions', 'طرح الأسئلة'],
    but: ['Demander qui, quoi, où, quand, pourquoi et comment.', 'أن تسأل: من، ماذا، أين، متى، لماذا، كيف.'],
    sec: [
      { h: ['Les mots interrogatifs', 'كلمات السؤال'],
        p: ['Presque tous commencent par *wh-*. Ils se placent toujours au début.', 'معظمها يبدأ بـ *wh-* وتأتي دائمًا في أول السؤال.'],
        t: [['What?', ['Quoi ? Quel ?', 'ماذا؟ ما؟']], ['Who?', ['Qui ?', 'من؟']], ['Where?', ['Où ?', 'أين؟']], ['When?', ['Quand ?', 'متى؟']], ['Why?', ['Pourquoi ?', 'لماذا؟']], ['How?', ['Comment ?', 'كيف؟']]] },
      { h: ['Questions avec to be', 'الأسئلة مع to be'],
        p: ['Ordre : mot interrogatif + *am / is / are* + sujet.', 'الترتيب: كلمة السؤال ثم *am / is / are* ثم الفاعل.'],
        t: [['Where is the hospital?', ['Où est l’hôpital ?', 'أين المستشفى؟']], ['Who are they?', ['Qui sont-ils ?', 'من هم؟']], ['When is your appointment?', ['Quand est votre rendez-vous ?', 'متى موعدك؟']]] },
      { h: ['Questions avec do et does', 'الأسئلة مع do وdoes'],
        p: ['Avec les autres verbes, on ajoute *do*, ou *does* avec *he, she, it*. Il ne se traduit pas. Ordre : mot interrogatif + *do / does* + sujet + verbe simple. Avec *does*, le verbe perd son *s* : *She works* → *Where does she work?*',
            'مع الأفعال الأخرى نضيف *do*، أو *does* مع *he, she, it*، وهي تشبه «هل». الترتيب: كلمة السؤال ثم *do / does* ثم الفاعل ثم الفعل في صيغته البسيطة. ومع *does* يفقد الفعل حرف *s*: *She works* تصبح *Where does she work?*'],
        t: [['Where do you live?', ['Où habitez-vous ?', 'أين تسكن؟']], ['What does he want?', ['Que veut-il ?', 'ماذا يريد؟']], ['Do you speak English?', ['Parlez-vous anglais ?', 'هل تتكلم الإنجليزية؟']]] },
      { h: ['How much et how many', 'كم: how much وhow many'],
        p: ['*How many* pour ce qui se compte : *How many children?* *How much* pour ce qui ne se compte pas, et pour un prix : *How much is it?*',
            'لدينا كلمتان لـ «كم»: *How many* لما يمكن عدّه: *How many children?* و*How much* لما لا يُعدّ وللسعر: *How much is it?*'],
        t: [['How much is it?', ['Combien ça coûte ?', 'كم السعر؟']], ['How many children do you have?', ['Combien d’enfants avez-vous ?', 'كم طفلًا لديك؟']], ['How much water?', ['Combien d’eau ?', 'كم من الماء؟']]] }
    ],
    dialogue: [['A', 'Excuse me, do you speak English?', ['Excusez-moi, parlez-vous anglais ?', 'عفوًا، هل تتكلم الإنجليزية؟']], ['B', 'Yes, a little.', ['Oui, un peu.', 'نعم، قليلًا.']], ['A', 'Where is the pharmacy, please?', ['Où est la pharmacie, s’il vous plaît ?', 'أين الصيدلية من فضلك؟']], ['B', 'It’s next to the school.', ['À côté de l’école.', 'بجانب المدرسة.']], ['A', 'Thank you very much.', ['Merci beaucoup.', 'شكرًا جزيلًا.']]],
    oral: ['Where do you live?', 'Do you speak English?', 'Where is the hospital, please?', 'How much is it?'],
    exo: [
      { q: '___ is the pharmacy? — Next to the school.', o: ['Where', 'When', 'Who'], w: ['La réponse est un lieu.', 'الجواب مكان.'] },
      { q: 'Where ___ she work?', o: ['does', 'do', 'is'], w: ['*she* → *does*.', 'مع *she* نستعمل *does*.'] },
      { q: 'What does he ___?', o: ['want', 'wants', 'wanting'], w: ['Après *does*, le verbe est simple.', 'بعد *does* يكون الفعل بسيطًا.'] },
      { q: '___ children do you have?', o: ['How many', 'How much', 'How'], w: ['Les enfants se comptent.', 'الأطفال يُعدّون.'] },
      { ordre: 'Where do you live ?', q: ['« Où habitez-vous ? »', '«أين تسكن؟»'], w: ['Mot interrogatif, *do*, sujet, verbe.', 'كلمة السؤال ثم *do* ثم الفاعل ثم الفعل.'] },
      { ecoute: 'How much is it?', o: [['On demande un prix', 'سؤال عن السعر'], ['On demande l’heure', 'سؤال عن الوقت'], ['On demande un lieu', 'سؤال عن المكان']], w: ['*How much* sert pour les prix.', '*How much* للسعر.'] }
    ]
  }],
  examen: [
    { q: 'They ___ my friends.', o: ['are', 'is', 'am'] },
    { q: 'He is ___ engineer.', o: ['an', 'a', '—'] },
    { q: ['Laquelle est correcte ?', 'أي جملة صحيحة؟'], o: ['I’m thirty years old.', 'I have thirty years.', 'I thirty years old.'] },
    { q: 'Where ___ you live?', o: ['do', 'does', 'are'] },
    { q: 'one tooth, two ___', o: ['teeth', 'tooths', 'toothes'] },
    { q: '___ is your name?', o: ['What', 'Who', 'Where'] },
    { q: ['Il est 9 h 45.', 'الساعة 9:45.'], o: ['It’s quarter to ten.', 'It’s quarter past nine.', 'It’s half past nine.'] },
    { q: ['Négation de *She is ready* :', 'نفي *She is ready*:'], o: ['She isn’t ready.', 'She not is ready.', 'She don’t ready.'] },
    { ecoute: 'It is quarter past seven.', o: ['7:15', '7:45', '6:45'] },
    { ecoute: 'fifteen', o: ['15', '50', '5'] },
    { ordre: 'What does he want ?', q: ['« Que veut-il ? »', '«ماذا يريد؟»'] },
    { ecrit: ['I am from Niger', 'I’m from Niger'], q: ['Écrivez : « Je viens du Niger ».', 'اكتب: «أنا من النيجر».'] }
  ],
  examenOral: ['Hello, nice to meet you.', 'I am not tired.', 'Where do you live?', 'The keys are on the table.', 'What time is it, please?']
});

;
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

;
// Classe A2, module 1 : raconter, prévoir, comparer. Même format que cours-a1.js.
window.COURS = window.COURS || [];
COURS.splice(COURS.filter(c => c.niv === 'A1').length, 0, {
  id: 'a2', niv: 'A2', titre: ['Classe A2 · Module 1', 'المستوى A2 · الوحدة 1'],
  sous: ['Raconter hier, prévoir demain, comparer et conseiller', 'أن تحكي عن الأمس وتخطط للغد وتقارن وتنصح'],
  lecons: [
  { id: 'a2-1', titre: ['Hier : was, were et les verbes en -ed', 'الأمس: was وwere وأفعال -ed'],
    but: ['Dire où vous étiez et ce que vous avez fait.', 'أن تقول أين كنت وماذا فعلت.'],
    sec: [
      { h: ['Was et were', 'was وwere'],
        p: ['C’est *to be* au passé. *I, he, she, it* prennent *was* ; *you, we, they* prennent *were*. La négation : *wasn’t*, *weren’t*. La question inverse, comme au présent : *Were you at home?* Une seule forme traduit « j’étais » et « j’ai été ».',
            'هذا ماضي فعل *to be*، ويشبه «كان». مع *I, he, she, it* نقول *was*، ومع *you, we, they* نقول *were*. النفي *wasn’t* و*weren’t*. وفي السؤال نقدّم الفعل: *Were you at home?*'],
        t: [['I was tired.', ['J’étais fatigué.', 'كنت متعبًا.']], ['They were at the market.', ['Ils étaient au marché.', 'كانوا في السوق.']], ['She wasn’t at work.', ['Elle n’était pas au travail.', 'لم تكن في العمل.']], ['Were you at home?', ['Étiez-vous à la maison ?', 'هل كنت في البيت؟']]] },
      { h: ['Les verbes réguliers', 'الأفعال القياسية'],
        p: ['On ajoute *-ed*, la même forme pour toutes les personnes : *I worked, she worked*. Pas de *s* au passé. Après un *e* : *-d* (*lived*). Consonne + *y* : *-ied* (*studied*). Ce temps traduit aussi bien « j’ai travaillé » que « je travaillai ».',
            'نضيف *-ed*، والصيغة واحدة مع كل الضمائر: *I worked, she worked*، ولا نضيف *s* في الماضي. بعد حرف *e* نضيف *-d* مثل *lived*. والحرف الساكن مع *y* يصبح *-ied* مثل *studied*.'],
        t: [['work → worked', ['travailler', 'يعمل، عمل']], ['live → lived', ['habiter', 'يسكن، سكن']], ['study → studied', ['étudier', 'يدرس، درس']], ['stop → stopped', ['arrêter', 'يتوقف، توقف']]] },
      { h: ['Bien prononcer -ed', 'نطق -ed'],
        p: ['Le plus souvent, on n’entend qu’un « t » ou un « d » : *worked* se dit « workt ». On prononce « id » seulement après *t* ou *d* : *wanted*, *needed*. C’est une erreur très fréquente.',
            'في الغالب نسمع صوت «ت» أو «د» فقط: *worked* تُنطق «وركت». ولا ننطق «إد» إلا بعد *t* أو *d*: *wanted* و*needed*. هذا خطأ شائع جدًا.'],
        t: [['worked', ['son « t »', 'صوت «ت»']], ['called', ['son « d »', 'صوت «د»']], ['wanted', ['son « id »', 'صوت «إد»']]] },
      { h: ['Situer dans le passé', 'تحديد الزمن الماضي'],
        p: ['*Ago* se place après la durée : *two days ago*, « il y a deux jours ». *Last* se met sans article : *last week*, pas « the last week ».',
            'تأتي *ago* بعد المدة: *two days ago* تعني «قبل يومين». ونستعمل *last* دون أداة: *last week*.'],
        t: [['yesterday', ['hier', 'أمس']], ['last week', ['la semaine dernière', 'الأسبوع الماضي']], ['two days ago', ['il y a deux jours', 'قبل يومين']], ['in 2020', ['en 2020', 'في عام 2020']]] }],
    dialogue: [['A', 'Where were you yesterday?', ['Où étais-tu hier ?', 'أين كنت أمس؟']], ['B', 'I was at home. I was tired.', ['J’étais à la maison. J’étais fatigué.', 'كنت في البيت. كنت متعبًا.']], ['A', 'Really? I called you two hours ago.', ['Vraiment ? Je t’ai appelé il y a deux heures.', 'حقًا؟ اتصلت بك قبل ساعتين.']], ['B', 'Sorry, I was in the shower.', ['Désolé, j’étais sous la douche.', 'آسف، كنت أستحم.']]],
    oral: ['Where were you yesterday?', 'I was at home.', 'She worked last week.', 'We visited our family.'],
    exo: [
      { q: 'They ___ late yesterday.', o: ['were', 'was', 'are'], w: ['*they* → *were*.', 'مع *they* نستعمل *were*.'] },
      { q: 'She ___ English last year.', o: ['studied', 'studyed', 'studies'], w: ['Consonne + *y* → *-ied*.', 'حرف ساكن مع *y* يصبح *-ied*.'] },
      { q: ['« Il y a trois jours » :', '«قبل ثلاثة أيام»:'], o: ['three days ago', 'ago three days', 'since three days'], w: ['*ago* vient après la durée.', '*ago* تأتي بعد المدة.'] },
      { ecoute: 'I wanted a coffee.', o: ['I wanted a coffee.', 'I want a coffee.', 'I wasn’t a coffee.'], w: ['*wanted* : on entend « id ».', 'في *wanted* نسمع «إد».'] },
      { ordre: 'Were you at home yesterday ?', q: ['« Étiez-vous à la maison hier ? »', '«هل كنت في البيت أمس؟»'], w: ['*Were* passe devant *you*.', '*Were* تأتي قبل *you*.'] },
      { ecrit: ['I was tired'], q: ['Écrivez : « J’étais fatigué ».', 'اكتب: «كنت متعبًا».'], w: ['*I* → *was*.', 'مع *I* نستعمل *was*.'] }] },
  { id: 'a2-2', titre: ['Raconter : les verbes irréguliers', 'السرد: الأفعال الشاذة'],
    but: ['Raconter une journée et poser des questions au passé.', 'أن تحكي يومًا وتسأل عن الماضي.'],
    sec: [
      { h: ['Les plus utiles', 'الأكثر استعمالًا'],
        p: ['Ces verbes ne prennent pas *-ed* : ils changent de forme. Il faut les apprendre, quelques-uns par jour. Bonne nouvelle : la forme est la même à toutes les personnes.',
            'هذه الأفعال لا تأخذ *-ed* بل يتغير شكلها. احفظ بعضها كل يوم. والخبر الجيد: الصيغة واحدة مع كل الضمائر.'],
        t: [['go → went', ['aller', 'يذهب، ذهب']], ['have → had', ['avoir', 'لديه، كان لديه']], ['see → saw', ['voir', 'يرى، رأى']], ['buy → bought', ['acheter', 'يشتري، اشترى']], ['take → took', ['prendre', 'يأخذ، أخذ']], ['come → came', ['venir', 'يأتي، أتى']], ['say → said', ['dire', 'يقول، قال']]] },
      { h: ['Dire non : didn’t', 'النفي: didn’t'],
        p: ['*Didn’t* porte déjà le passé, donc le verbe redevient simple : *I didn’t go*, jamais « I didn’t went ».',
            'كلمة *didn’t* تحمل معنى الماضي مثل «لم»، فيعود الفعل إلى صيغته البسيطة: *I didn’t go* وليس «I didn’t went».'],
        t: [['I didn’t go.', ['Je ne suis pas allé.', 'لم أذهب.']], ['He didn’t call.', ['Il n’a pas appelé.', 'لم يتصل.']], ['We didn’t have time.', ['Nous n’avions pas le temps.', 'لم يكن لدينا وقت.']]] },
      { h: ['Poser la question : did', 'السؤال: did'],
        p: ['Même règle : *Did* + sujet + verbe simple. Réponse courte : *Yes, I did. No, I didn’t.* Avec *to be*, en revanche, pas de *did* : *Were you…?*',
            'القاعدة نفسها: *Did* ثم الفاعل ثم الفعل البسيط. والجواب *Yes, I did. No, I didn’t.* لكن مع *to be* لا نستعمل *did*: *Were you…?*'],
        t: [['Did you see him?', ['L’avez-vous vu ?', 'هل رأيته؟']], ['What did you buy?', ['Qu’avez-vous acheté ?', 'ماذا اشتريت؟']], ['When did she come?', ['Quand est-elle venue ?', 'متى أتت؟']]] },
      { h: ['Enchaîner un récit', 'ربط أحداث القصة'],
        p: ['Quatre petits mots suffisent pour qu’une suite de phrases devienne une histoire.', 'أربع كلمات صغيرة تكفي لتحويل الجمل إلى قصة.'],
        t: [['first', ['d’abord', 'أولًا']], ['then', ['ensuite', 'ثم']], ['after that', ['après cela', 'بعد ذلك']], ['finally', ['enfin', 'أخيرًا']]] }],
    dialogue: [['A', 'What did you do at the weekend?', ['Qu’as-tu fait ce week-end ?', 'ماذا فعلت في نهاية الأسبوع؟']], ['B', 'First, I went to the market. Then I saw my cousin.', ['D’abord, je suis allé au marché. Ensuite, j’ai vu mon cousin.', 'أولًا ذهبت إلى السوق. ثم رأيت ابن عمي.']], ['A', 'Did you buy anything?', ['Tu as acheté quelque chose ?', 'هل اشتريت شيئًا؟']], ['B', 'Yes, I did. I bought a new phone.', ['Oui. J’ai acheté un nouveau téléphone.', 'نعم. اشتريت هاتفًا جديدًا.']]],
    oral: ['I went to the market.', 'What did you do yesterday?', 'I didn’t have time.', 'She bought a new phone.'],
    exo: [
      { q: 'I didn’t ___ to work.', o: ['go', 'went', 'going'], w: ['Après *didn’t*, verbe simple.', 'بعد *didn’t* فعل بسيط.'] },
      { q: 'We ___ a film last night.', o: ['saw', 'seed', 'seen'], w: ['*see* → *saw*.', '*see* ماضيه *saw*.'] },
      { q: 'What ___ you say?', o: ['did', 'do', 'were'], w: ['Question au passé : *did*.', 'السؤال في الماضي: *did*.'] },
      { ecrit: ['bought'], q: ['Quel est le passé de *buy* ?', 'ما ماضي *buy*؟'], w: ['*bought*. Le *gh* est muet.', '*bought*، والحرفان *gh* لا يُنطقان.'] },
      { ordre: 'When did she come ?', q: ['« Quand est-elle venue ? »', '«متى أتت؟»'], w: ['*did* + sujet + verbe simple.', '*did* ثم الفاعل ثم فعل بسيط.'] },
      { ecoute: 'He took a taxi, then he came home.', o: [['Taxi, puis maison', 'سيارة أجرة ثم البيت'], ['Bus, puis maison', 'حافلة ثم البيت'], ['Maison, puis taxi', 'البيت ثم سيارة أجرة']], w: ['*took* = a pris, *then* = ensuite.', '*took* أخذ، و*then* ثم.'] }] },
  { id: 'a2-3', titre: ['Demain : going to et will', 'الغد: going to وwill'],
    but: ['Parler d’un projet, promettre et proposer.', 'أن تتحدث عن خطة وتعِد وتعرض المساعدة.'],
    sec: [
      { h: ['Un projet déjà décidé', 'خطة مقررة'],
        p: ['*To be* + *going to* + verbe : *I’m going to travel*. C’est « je vais voyager », quand la décision est déjà prise.',
            'نستعمل *to be* ثم *going to* ثم الفعل: *I’m going to travel* بمعنى «سوف أسافر»، عندما يكون القرار قد اتُّخذ.'],
        t: [['I’m going to travel.', ['Je vais voyager.', 'سوف أسافر.']], ['She’s going to buy a house.', ['Elle va acheter une maison.', 'سوف تشتري منزلًا.']], ['Are you going to come?', ['Allez-vous venir ?', 'هل ستأتي؟']]] },
      { h: ['Une décision sur le moment', 'قرار في اللحظة نفسها'],
        p: ['*Will* + verbe simple, souvent *’ll* : décision immédiate, promesse, offre. Le téléphone sonne : *I’ll answer!* La négation est *won’t*.',
            'نستعمل *will* ثم فعل بسيط، وغالبًا *’ll*: لقرار فوري أو وعد أو عرض. يرن الهاتف: *I’ll answer!* والنفي هو *won’t*.'],
        t: [['I’ll help you.', ['Je vais vous aider.', 'سأساعدك.']], ['I’ll call you tomorrow.', ['Je vous appellerai demain.', 'سأتصل بك غدًا.']], ['It won’t be long.', ['Ce ne sera pas long.', 'لن يطول الأمر.']]] },
      { h: ['Choisir entre les deux', 'الاختيار بينهما'],
        p: ['Décidé avant de parler : *going to*. Décidé en parlant : *will*. Pour une prévision d’avis, *I think* + *will* : *I think it will rain*.',
            'إذا قررت قبل الكلام: *going to*. وإذا قررت أثناء الكلام: *will*. وللتوقع: *I think* مع *will*: *I think it will rain*.'],
        t: [['I’m going to see the doctor on Monday.', ['Je vais voir le médecin lundi (prévu).', 'سأرى الطبيب يوم الاثنين (مخطط).']], ['OK, I’ll see the doctor.', ['D’accord, je verrai le médecin (décidé là).', 'حسنًا، سأرى الطبيب (قرار الآن).']]] },
      { h: ['Les repères du futur', 'كلمات المستقبل'],
        p: ['*Next* s’emploie sans article : *next month*. « Dans deux heures » se dit *in two hours*.',
            'نستعمل *next* دون أداة: *next month*. و«بعد ساعتين» هي *in two hours*.'],
        t: [['tomorrow', ['demain', 'غدًا']], ['next month', ['le mois prochain', 'الشهر القادم']], ['in two hours', ['dans deux heures', 'بعد ساعتين']], ['soon', ['bientôt', 'قريبًا']]] }],
    dialogue: [['A', 'What are you going to do next month?', ['Que vas-tu faire le mois prochain ?', 'ماذا ستفعل الشهر القادم؟']], ['B', 'I’m going to visit my sister in Accra.', ['Je vais rendre visite à ma sœur à Accra.', 'سأزور أختي في أكرا.']], ['A', 'That’s great! Do you have a ticket?', ['Super ! Tu as un billet ?', 'رائع! هل لديك تذكرة؟']], ['B', 'Not yet. I’ll buy it today.', ['Pas encore. Je l’achèterai aujourd’hui.', 'ليس بعد. سأشتريها اليوم.']]],
    oral: ['I am going to travel next month.', 'I will help you.', 'What are you going to do?', 'I will call you tomorrow.'],
    exo: [
      { q: ['Le téléphone sonne. Vous dites :', 'يرن الهاتف. تقول:'], o: ['I’ll answer!', 'I’m going to answer last week!', 'I answer yesterday!'], w: ['Décision immédiate : *will*.', 'قرار فوري: *will*.'] },
      { q: 'She’s going to ___ a house.', o: ['buy', 'buys', 'buying'], w: ['*going to* + verbe simple.', '*going to* ثم فعل بسيط.'] },
      { q: ['La négation de *will* :', 'نفي *will*:'], o: ['won’t', 'willn’t', 'don’t will'], w: ['Forme irrégulière : *won’t*.', 'صيغة شاذة: *won’t*.'] },
      { ordre: 'Are you going to come ?', q: ['« Allez-vous venir ? »', '«هل ستأتي؟»'], w: ['*Are you* + *going to* + verbe.', '*Are you* ثم *going to* ثم الفعل.'] },
      { ecoute: 'I’ll be back in ten minutes.', o: [['Dans dix minutes', 'بعد عشر دقائق'], ['Il y a dix minutes', 'قبل عشر دقائق'], ['À dix heures', 'في العاشرة']], w: ['*in ten minutes* = dans dix minutes.', '*in ten minutes* تعني بعد عشر دقائق.'] },
      { ecrit: ['next month'], q: ['Écrivez « le mois prochain ».', 'اكتب «الشهر القادم».'], w: ['Sans article : *next month*.', 'دون أداة: *next month*.'] }] },
  { id: 'a2-4', titre: ['Comparer', 'المقارنة'],
    but: ['Comparer des prix, des lieux et des personnes.', 'أن تقارن بين الأسعار والأماكن والأشخاص.'],
    sec: [
      { h: ['Plus… que : adjectifs courts', 'أكثر… من: الصفات القصيرة'],
        p: ['Une syllabe : adjectif + *-er* + *than*. *Cheap* → *cheaper than*. Pas de *more* en même temps. Le *y* final devient *-ier* : *easy* → *easier*.',
            'الصفة القصيرة تأخذ *-er* ثم *than*، مثل وزن «أفعل من»: *cheap* تصبح *cheaper than*. ولا نضيف *more* معها. وحرف *y* الأخير يصبح *-ier*: *easy* تصبح *easier*.'],
        t: [['cheap → cheaper', ['moins cher', 'أرخص']], ['big → bigger', ['plus grand', 'أكبر']], ['easy → easier', ['plus facile', 'أسهل']], ['The bus is cheaper than the taxi.', ['Le bus est moins cher que le taxi.', 'الحافلة أرخص من سيارة الأجرة.']]] },
      { h: ['Plus… que : adjectifs longs', 'الصفات الطويلة'],
        p: ['Deux syllabes ou plus : *more* + adjectif + *than*. « Moins » se dit *less*.', 'الصفة الطويلة: *more* ثم الصفة ثم *than*. و«أقل» هي *less*.'],
        t: [['more expensive than', ['plus cher que', 'أغلى من']], ['more comfortable', ['plus confortable', 'أكثر راحة']], ['less difficult', ['moins difficile', 'أقل صعوبة']]] },
      { h: ['Le plus : le superlatif', 'الأفضل: صيغة التفضيل'],
        p: ['Court : *the* + *-est*. Long : *the most*. « De la ville » se dit *in the city*, pas « of ».', 'القصيرة: *the* مع *-est*. والطويلة: *the most*. ونقول *in the city* وليس «of».'],
        t: [['the cheapest', ['le moins cher', 'الأرخص']], ['the most beautiful', ['le plus beau', 'الأجمل']], ['the biggest market in the city', ['le plus grand marché de la ville', 'أكبر سوق في المدينة']]] },
      { h: ['Irréguliers et égalité', 'الشواذ والمساواة'],
        p: ['*Good* → *better* → *the best*. *Bad* → *worse* → *the worst*. Pour l’égalité : *as* + adjectif + *as*, « aussi… que ».', '*Good* ثم *better* ثم *the best*. و*bad* ثم *worse* ثم *the worst*. وللمساواة: *as* ثم الصفة ثم *as*.'],
        t: [['better than', ['meilleur que', 'أفضل من']], ['worse than', ['pire que', 'أسوأ من']], ['the best', ['le meilleur', 'الأفضل']], ['as tall as', ['aussi grand que', 'بطول']]] }],
    dialogue: [['A', 'Which phone is better?', ['Quel téléphone est le meilleur ?', 'أي هاتف أفضل؟']], ['B', 'This one is faster, but it’s more expensive.', ['Celui-ci est plus rapide, mais plus cher.', 'هذا أسرع لكنه أغلى.']], ['A', 'And the cheapest?', ['Et le moins cher ?', 'والأرخص؟']], ['B', 'The black one. It’s as good as the others.', ['Le noir. Il est aussi bon que les autres.', 'الأسود. إنه جيد مثل البقية.']]],
    oral: ['The bus is cheaper than the taxi.', 'Which phone is better?', 'This is the best market in the city.', 'It is more expensive.'],
    exo: [
      { q: 'My house is ___ than yours.', o: ['bigger', 'more big', 'biggest'], w: ['Adjectif court : *-er*.', 'صفة قصيرة: *-er*.'] },
      { q: 'Gold is ___ than silver.', o: ['more expensive', 'expensiver', 'most expensive'], w: ['Adjectif long : *more*.', 'صفة طويلة: *more*.'] },
      { q: 'Today is ___ than yesterday.', o: ['better', 'gooder', 'more good'], w: ['*good* → *better*.', '*good* تصبح *better*.'] },
      { ordre: 'He is as tall as his father', q: ['« Il est aussi grand que son père. »', '«هو بطول أبيه.»'], w: ['*as* + adjectif + *as*.', '*as* ثم الصفة ثم *as*.'] },
      { ecoute: 'It’s the cheapest hotel.', o: [['Le moins cher', 'الأرخص'], ['Le plus cher', 'الأغلى'], ['Le plus proche', 'الأقرب']], w: ['*the cheapest* = le moins cher.', '*the cheapest* الأرخص.'] },
      { ecrit: ['easier'], q: ['Mettez *easy* au comparatif.', 'حوّل *easy* إلى صيغة المقارنة.'], w: ['*y* → *-ier*.', '*y* تصبح *-ier*.'] }] },
  { id: 'a2-5', titre: ['Conseils et obligations', 'النصائح والواجبات'],
    but: ['Conseiller, dire ce qui est obligatoire ou interdit.', 'أن تنصح وتقول ما هو واجب أو ممنوع.'],
    sec: [
      { h: ['Conseiller : should', 'النصيحة: should'],
        p: ['*Should* + verbe simple, sans *to* : *You should rest*, « tu devrais te reposer ». Négation : *shouldn’t*.', '*Should* ثم فعل بسيط دون *to*: *You should rest* بمعنى «ينبغي أن ترتاح». والنفي *shouldn’t*.'],
        t: [['You should rest.', ['Vous devriez vous reposer.', 'ينبغي أن ترتاح.']], ['You shouldn’t smoke.', ['Vous ne devriez pas fumer.', 'لا ينبغي أن تدخن.']], ['What should I do?', ['Que devrais-je faire ?', 'ماذا ينبغي أن أفعل؟']]] },
      { h: ['L’obligation : have to et must', 'الواجب: have to وmust'],
        p: ['*Have to* vient d’une règle ou d’une situation, *must* est plus fort ou personnel. Avec *he, she* : *has to*. La question se fait avec *do* : *Do I have to pay?*', '*Have to* لواجب تفرضه قاعدة أو ظرف، و*must* أقوى أو شخصي. ومع *he, she* نقول *has to*. ونسأل بـ *do*: *Do I have to pay?*'],
        t: [['I have to work today.', ['Je dois travailler aujourd’hui.', 'يجب أن أعمل اليوم.']], ['She has to wait.', ['Elle doit attendre.', 'يجب أن تنتظر.']], ['You must wear a helmet.', ['Vous devez porter un casque.', 'يجب أن ترتدي خوذة.']]] },
      { h: ['Le grand piège', 'الفخ الكبير'],
        p: ['*Mustn’t* = interdit. *Don’t have to* = pas obligé. *You mustn’t come* : interdiction de venir. *You don’t have to come* : venez si vous voulez.', '*Mustn’t* تعني ممنوع، و*don’t have to* تعني ليس ضروريًا. *You mustn’t come*: ممنوع أن تأتي. *You don’t have to come*: تعال إذا أردت.'],
        t: [['You mustn’t enter.', ['Il est interdit d’entrer.', 'ممنوع الدخول.']], ['You don’t have to pay.', ['Vous n’êtes pas obligé de payer.', 'لست مضطرًا إلى الدفع.']]] },
      { h: ['Adoucir un conseil', 'تلطيف النصيحة'],
        p: ['*I think you should…* passe mieux qu’un ordre. *Why don’t you…?* est encore plus doux.', '*I think you should…* ألطف من الأمر. و*Why don’t you…?* ألطف أكثر.'],
        t: [['I think you should call him.', ['Je pense que vous devriez l’appeler.', 'أظن أنه ينبغي أن تتصل به.']], ['Why don’t you try?', ['Pourquoi n’essayez-vous pas ?', 'لماذا لا تحاول؟']]] }],
    dialogue: [['A', 'I’m always tired. What should I do?', ['Je suis toujours fatigué. Que devrais-je faire ?', 'أنا متعب دائمًا. ماذا ينبغي أن أفعل؟']], ['B', 'You should sleep more.', ['Tu devrais dormir plus.', 'ينبغي أن تنام أكثر.']], ['A', 'I can’t. I have to work at night.', ['Je ne peux pas. Je dois travailler la nuit.', 'لا أستطيع. يجب أن أعمل ليلًا.']], ['B', 'Then why don’t you talk to your boss?', ['Alors pourquoi ne pas en parler à ton chef ?', 'إذن لماذا لا تتحدث مع مديرك؟']]],
    oral: ['You should rest.', 'I have to work today.', 'What should I do?', 'You don’t have to pay.'],
    exo: [
      { q: ['*You don’t have to come* veut dire :', '*You don’t have to come* تعني:'], o: [['Ce n’est pas obligatoire', 'ليس ضروريًا'], ['C’est interdit', 'ممنوع'], ['C’est obligatoire', 'واجب']], w: ['Interdit : *You mustn’t come*.', 'الممنوع: *You mustn’t come*.'] },
      { q: 'You should ___ a doctor.', o: ['see', 'to see', 'seeing'], w: ['*should* + verbe simple.', '*should* ثم فعل بسيط.'] },
      { q: 'She ___ to work on Saturday.', o: ['has', 'have', 'must'], w: ['*she* → *has to*.', 'مع *she* نقول *has to*.'] },
      { ordre: 'Do I have to pay ?', q: ['« Est-ce que je dois payer ? »', '«هل يجب أن أدفع؟»'], w: ['Question avec *do*.', 'السؤال بـ *do*.'] },
      { ecoute: 'You mustn’t park here.', o: [['Interdit de se garer', 'ممنوع الوقوف'], ['Se garer est conseillé', 'يُنصح بالوقوف'], ['Se garer est gratuit', 'الوقوف مجاني']], w: ['*mustn’t* = interdiction.', '*mustn’t* للمنع.'] },
      { ecrit: ['You should rest'], q: ['Écrivez : « Vous devriez vous reposer ».', 'اكتب: «ينبغي أن ترتاح».'], w: ['*should* + *rest*.', '*should* ثم *rest*.'] }] },
  { id: 'a2-6', titre: ['Mes expériences : have you ever…?', 'تجاربي: Have you ever'],
    but: ['Parler de ce que vous avez déjà fait dans votre vie.', 'أن تتحدث عمّا سبق أن فعلته في حياتك.'],
    sec: [
      { h: ['Former le present perfect', 'صياغة المضارع التام'],
        p: ['*Have* ou *has* + participe passé : *I have visited Ghana*. Le participe des verbes réguliers est en *-ed* ; les irréguliers s’apprennent. On prend toujours *have*, jamais *to be* : *I have gone*.',
            '*Have* أو *has* ثم التصريف الثالث: *I have visited Ghana*. ينتهي التصريف الثالث للأفعال القياسية بـ *-ed*، أما الشاذة فتُحفظ. معناه قريب من «قد زرت» أو «سبق أن زرت».'],
        t: [['go, went, gone', ['aller', 'يذهب']], ['see, saw, seen', ['voir', 'يرى']], ['eat, ate, eaten', ['manger', 'يأكل']], ['do, did, done', ['faire', 'يفعل']], ['be, was, been', ['être', 'يكون']]] },
      { h: ['Ever et never', 'ever وnever'],
        p: ['*Have you ever…?* = « avez-vous déjà… dans votre vie ? ». *Never* = jamais, sans autre négation. « Je suis déjà allé à » se dit *I’ve been to*.',
            '*Have you ever…?* تعني «هل سبق لك أن…؟». و*never* تعني «لم يسبق» دون نفي آخر. و«سبق أن ذهبت إلى» هي *I’ve been to*.'],
        t: [['Have you ever been to London?', ['Êtes-vous déjà allé à Londres ?', 'هل سبق أن ذهبت إلى لندن؟']], ['I’ve never seen snow.', ['Je n’ai jamais vu la neige.', 'لم أرَ الثلج قط.']], ['She has been to Dakar.', ['Elle est déjà allée à Dakar.', 'سبق أن ذهبت إلى داكار.']]] },
      { h: ['Passé simple ou present perfect ?', 'الماضي البسيط أم المضارع التام؟'],
        p: ['Avec une date ou *yesterday*, *ago*, *last* : passé simple obligatoire. *I saw him yesterday*, jamais « I have seen him yesterday ». Le français « j’ai vu » trompe : cherchez s’il y a une date.',
            'مع تاريخ أو *yesterday* أو *ago* أو *last* نستعمل الماضي البسيط دائمًا: *I saw him yesterday*. وإذا لم نذكر متى حدث الأمر فالمضارع التام: *I have seen him*.'],
        t: [['I have been to Accra.', ['Je suis déjà allé à Accra (sans date).', 'سبق أن ذهبت إلى أكرا (دون تاريخ).']], ['I went to Accra in 2022.', ['Je suis allé à Accra en 2022.', 'ذهبت إلى أكرا في 2022.']]] },
      { h: ['Already et yet', 'already وyet'],
        p: ['*Already* = déjà, avant le participe. *Yet* se met à la fin : « pas encore » dans une négation, « déjà » dans une question.', '*Already* تعني «بالفعل» وتأتي قبل التصريف الثالث. و*yet* تأتي في آخر الجملة: «بعد» في النفي والسؤال.'],
        t: [['I’ve already eaten.', ['J’ai déjà mangé.', 'لقد أكلت بالفعل.']], ['I haven’t finished yet.', ['Je n’ai pas encore fini.', 'لم أنتهِ بعد.']], ['Have you paid yet?', ['Avez-vous déjà payé ?', 'هل دفعت بعد؟']]] }],
    dialogue: [['A', 'Have you ever been to Ghana?', ['Es-tu déjà allé au Ghana ?', 'هل سبق أن ذهبت إلى غانا؟']], ['B', 'Yes, I have. I went there in 2023.', ['Oui. J’y suis allé en 2023.', 'نعم. ذهبت إلى هناك في 2023.']], ['A', 'Did you like it?', ['Ça t’a plu ?', 'هل أعجبتك؟']], ['B', 'Yes! I’ve never eaten so well.', ['Oui ! Je n’ai jamais aussi bien mangé.', 'نعم! لم آكل بهذه الجودة من قبل.']]],
    oral: ['Have you ever been to London?', 'I have never seen snow.', 'I have already eaten.', 'I haven’t finished yet.'],
    exo: [
      { q: 'Have you ever ___ to Dakar?', o: ['been', 'was', 'go'], w: ['*Have* + participe : *been*.', '*Have* ثم التصريف الثالث: *been*.'] },
      { q: 'I ___ him yesterday.', o: ['saw', 'have seen', 'seen'], w: ['*yesterday* impose le passé simple.', '*yesterday* تفرض الماضي البسيط.'] },
      { q: 'I haven’t finished ___.', o: ['yet', 'already', 'ever'], w: ['Pas encore : *yet*, à la fin.', '«بعد» هي *yet* في آخر الجملة.'] },
      { ordre: 'I have never seen snow', q: ['« Je n’ai jamais vu la neige. »', '«لم أرَ الثلج قط.»'], w: ['*never* avant le participe.', '*never* قبل التصريف الثالث.'] },
      { ecoute: 'She has already paid.', o: [['Elle a déjà payé', 'لقد دفعت بالفعل'], ['Elle n’a pas payé', 'لم تدفع'], ['Elle va payer', 'سوف تدفع']], w: ['*already* = déjà.', '*already* تعني بالفعل.'] },
      { ecrit: ['eaten'], q: ['Quel est le participe passé de *eat* ?', 'ما التصريف الثالث للفعل *eat*؟'], w: ['*eat, ate, eaten*.', '*eat, ate, eaten*.'] }] }],
  examen: [
    { q: 'We ___ at the hospital yesterday.', o: ['were', 'was', 'are'] }, { q: 'She didn’t ___ me.', o: ['call', 'called', 'calls'] }, { q: 'I ___ a new bag last week.', o: ['bought', 'buyed', 'have bought'] },
    { q: ['Projet déjà décidé :', 'خطة مقررة مسبقًا:'], o: ['I’m going to start on Monday.', 'I starting Monday.', 'I will started Monday.'] }, { q: 'This road is ___ than the other one.', o: ['safer', 'more safe than', 'safest'] }, { q: 'It’s the ___ film of the year.', o: ['best', 'better', 'goodest'] },
    { q: 'You ___ smoke here. It’s forbidden.', o: ['mustn’t', 'don’t have to', 'should'] }, { q: 'Have you ever ___ fish and rice?', o: ['eaten', 'ate', 'eat'] },
    { ecoute: 'I’ll call you in an hour.', o: [['Dans une heure', 'بعد ساعة'], ['Il y a une heure', 'قبل ساعة'], ['À une heure', 'في الواحدة']] }, { ecoute: 'He went to Accra two years ago.', o: [['Il y a deux ans', 'قبل سنتين'], ['Dans deux ans', 'بعد سنتين'], ['Pendant deux ans', 'لمدة سنتين']] },
    { ordre: 'What did you do yesterday ?', q: ['« Qu’avez-vous fait hier ? »', '«ماذا فعلت أمس؟»'] }, { ecrit: ['I haven’t finished yet', 'I have not finished yet', 'I’ve not finished yet'], q: ['Écrivez : « Je n’ai pas encore fini ».', 'اكتب: «لم أنتهِ بعد».'] }],
  examenOral: ['Where were you yesterday?', 'I went to the market.', 'I am going to visit my family.', 'You should see a doctor.', 'Have you ever been to London?']
});

;
// Classe A2, module 2 : se débrouiller. Même format que cours-a1.js.
window.COURS = window.COURS || [];
COURS.push({
  id: 'a2m2', niv: 'A2', titre: ['Classe A2 · Module 2', 'المستوى A2 · الوحدة 2'],
  sous: ['Se débrouiller : santé, téléphone, opinions et quantités', 'تدبير الأمور: الصحة والهاتف والآراء والكميات'],
  lecons: [
  { id: 'a2m2-1', titre: ['Que faisiez-vous ? was + -ing', 'ماذا كنت تفعل؟ was + -ing'],
    but: ['Décrire une action en cours dans le passé.', 'أن تصف حدثًا كان يجري في الماضي.'],
    sec: [
      { h: ['La forme', 'الصيغة'],
        p: ['*Was* ou *were* + verbe en *-ing*. C’est l’imparfait de « être en train de » : *I was sleeping*, « je dormais ».', '*Was* أو *were* ثم الفعل مع *-ing*، ويشبه «كنتُ + المضارع»: *I was sleeping* تعني «كنت نائمًا».'],
        t: [['I was sleeping.', ['Je dormais.', 'كنت نائمًا.']], ['They were waiting.', ['Ils attendaient.', 'كانوا ينتظرون.']], ['What were you doing?', ['Que faisiez-vous ?', 'ماذا كنت تفعل؟']]] },
      { h: ['Une action coupée par une autre', 'حدث يقطع حدثًا آخر'],
        p: ['L’action longue prend *-ing*, l’action courte prend le passé simple : *I was cooking when he arrived.* On relie avec *when* ou *while*.', 'الحدث الطويل يأخذ *-ing*، والقصير يأخذ الماضي البسيط: *I was cooking when he arrived.* ونربط بـ *when* أو *while*.'],
        t: [['I was driving when it started to rain.', ['Je conduisais quand il a commencé à pleuvoir.', 'كنت أقود عندما بدأ المطر.']], ['While I was working, she called.', ['Pendant que je travaillais, elle a appelé.', 'بينما كنت أعمل، اتصلت.']]] },
      { h: ['Le piège', 'الفخ'],
        p: ['Les verbes d’état ne prennent pas *-ing* : *I knew*, *I wanted*, *I had a car*. Jamais « I was knowing ».', 'أفعال الحالة لا تأخذ *-ing*: *I knew* و*I wanted*. لا نقول «I was knowing».'],
        t: [['I knew the answer.', ['Je connaissais la réponse.', 'كنت أعرف الجواب.']], ['She wanted to leave.', ['Elle voulait partir.', 'كانت تريد المغادرة.']]] }],
    dialogue: [['A', 'I called you at nine. What were you doing?', ['Je t’ai appelé à neuf heures. Que faisais-tu ?', 'اتصلت بك في التاسعة. ماذا كنت تفعل؟']], ['B', 'I was having dinner with my family.', ['Je dînais avec ma famille.', 'كنت أتعشى مع عائلتي.']], ['A', 'I was walking home when I saw an accident.', ['Je rentrais à pied quand j’ai vu un accident.', 'كنت عائدًا مشيًا عندما رأيت حادثًا.']], ['B', 'Oh no! Is everyone OK?', ['Oh non ! Tout le monde va bien ?', 'أوه لا! هل الجميع بخير؟']]],
    oral: ['What were you doing?', 'I was sleeping when you called.', 'It was raining yesterday.'],
    exo: [
      { q: 'I was cooking when he ___.', o: ['arrived', 'was arriving', 'arrives'], w: ['Action courte : passé simple.', 'حدث قصير: الماضي البسيط.'] },
      { q: 'They ___ waiting for the bus.', o: ['were', 'was', 'did'], w: ['*they* → *were*.', 'مع *they* نستعمل *were*.'] },
      { q: ['Laquelle est correcte ?', 'أي جملة صحيحة؟'], o: ['I knew him.', 'I was knowing him.', 'I was know him.'], w: ['*know* est un verbe d’état.', '*know* فعل حالة.'] },
      { ordre: 'What were you doing ?', q: ['« Que faisiez-vous ? »', '«ماذا كنت تفعل؟»'], w: ['*What* + *were* + sujet + *-ing*.', '*What* ثم *were* ثم الفاعل ثم *-ing*.'] },
      { ecoute: 'She was reading when the phone rang.', o: [['Elle lisait, le téléphone a sonné', 'كانت تقرأ فرن الهاتف'], ['Elle téléphonait en lisant', 'كانت تتصل وهي تقرأ'], ['Elle dormait', 'كانت نائمة']], w: ['*rang* est le passé de *ring*.', '*rang* ماضي *ring*.'] }] },
  { id: 'a2m2-2', titre: ['Chez le médecin', 'عند الطبيب'],
    but: ['Expliquer ce que vous avez et comprendre une consigne.', 'أن تشرح ما بك وتفهم التعليمات.'],
    sec: [
      { h: ['Dire comment on se sent', 'التعبير عن حالتك'],
        p: ['*I feel* + adjectif : *I feel sick*. Pour un symptôme : *I have*. Pour une blessure : *I hurt my hand*, *I cut my finger*.', '*I feel* ثم صفة: *I feel sick*. وللأعراض: *I have*. وللإصابة: *I hurt my hand*.'],
        t: [['I feel sick.', ['Je me sens mal.', 'أشعر بتوعك.']], ['I feel dizzy.', ['J’ai la tête qui tourne.', 'أشعر بدوار.']], ['I hurt my hand.', ['Je me suis blessé à la main.', 'أصبت يدي.']]] },
      { h: ['Prendre rendez-vous', 'حجز موعد'],
        p: ['*Appointment* est le mot pour un rendez-vous médical ou professionnel. On dit *make an appointment*. Pour des amis, on dit seulement *We’re meeting at five*.', '*appointment* هو الموعد الطبي أو المهني، ونقول *make an appointment*. ومع الأصدقاء نقول *We’re meeting at five*.'],
        t: [['I’d like to make an appointment.', ['Je voudrais prendre rendez-vous.', 'أريد حجز موعد.']], ['Is it urgent?', ['Est-ce urgent ?', 'هل الأمر مستعجل؟']], ['The doctor is free at ten.', ['Le médecin est libre à dix heures.', 'الطبيب متاح في العاشرة.']]] },
      { h: ['Comprendre les consignes', 'فهم التعليمات'],
        p: ['Sur une ordonnance : *twice a day* = deux fois par jour, *before meals* = avant les repas. Si un point n’est pas clair, faites répéter : c’est votre santé.', 'في الوصفة: *twice a day* مرتان في اليوم، و*before meals* قبل الأكل. إذا لم تفهم فاطلب الإعادة: الأمر يتعلق بصحتك.'],
        t: [['once a day', ['une fois par jour', 'مرة في اليوم']], ['twice a day', ['deux fois par jour', 'مرتان في اليوم']], ['before meals', ['avant les repas', 'قبل الأكل']], ['Can you write it down, please?', ['Pouvez-vous l’écrire, s’il vous plaît ?', 'هل يمكنك كتابته من فضلك؟']]] }],
    dialogue: [['A', 'Good morning. I’d like to make an appointment.', ['Bonjour. Je voudrais prendre rendez-vous.', 'صباح الخير. أريد حجز موعد.']], ['B', 'Is it urgent?', ['Est-ce urgent ?', 'هل الأمر مستعجل؟']], ['A', 'Yes, my daughter feels very sick.', ['Oui, ma fille se sent très mal.', 'نعم، ابنتي تشعر بتوعك شديد.']], ['B', 'Then come now, please.', ['Alors venez maintenant, s’il vous plaît.', 'إذن تعالي الآن من فضلك.']]],
    oral: ['I feel sick.', 'I would like to make an appointment.', 'Can you write it down, please?'],
    exo: [
      { q: ['*twice a day* :', '*twice a day*:'], o: [['deux fois par jour', 'مرتان في اليوم'], ['tous les deux jours', 'كل يومين'], ['à deux heures', 'في الساعة الثانية']], w: ['*once* = une fois, *twice* = deux fois.', '*once* مرة، و*twice* مرتان.'] },
      { q: 'I’d like to ___ an appointment.', o: ['make', 'do', 'take me'], w: ['Bloc fixe : *make an appointment*.', 'عبارة ثابتة: *make an appointment*.'] },
      { q: 'I ___ dizzy.', o: ['feel', 'have', 'make'], w: ['*feel* + adjectif.', '*feel* ثم صفة.'] },
      { ecoute: 'Take it before meals.', o: [['Avant les repas', 'قبل الأكل'], ['Après les repas', 'بعد الأكل'], ['Pendant la nuit', 'في الليل']], w: ['*before* = avant.', '*before* تعني قبل.'] },
      { ecrit: ['I feel sick'], q: ['Écrivez : « Je me sens mal ».', 'اكتب: «أشعر بتوعك».'], w: ['*I feel sick*.', '*I feel sick*.'] }] },
  { id: 'a2m2-3', titre: ['Téléphone et messages', 'الهاتف والرسائل'],
    but: ['Laisser un message, écrire un SMS et utiliser me, him, her, them.', 'أن تترك رسالة وتكتب رسالة قصيرة وتستعمل me وhim وher وthem.'],
    sec: [
      { h: ['Les pronoms compléments', 'ضمائر المفعول به'],
        p: ['Ils se placent après le verbe, contrairement au français : « je l’appelle » = *I call him*. Tous les objets se remplacent par *it*.', 'تأتي بعد الفعل كلمة منفصلة: «أتصل به» هي *I call him*. وللأشياء نستعمل *it*.'],
        t: [['Call me.', ['Appelez-moi.', 'اتصل بي.']], ['I know him.', ['Je le connais.', 'أعرفه.']], ['Tell her.', ['Dites-lui (à elle).', 'أخبرها.']], ['I saw them.', ['Je les ai vus.', 'رأيتهم.']]] },
      { h: ['Laisser un message', 'ترك رسالة'],
        p: ['Pour se présenter au téléphone : *This is Omar*, pas « I am Omar ». Pour faire rappeler : *Could you ask her to call me back?*', 'للتعريف بنفسك على الهاتف: *This is Omar* وليس «I am Omar». ولطلب معاودة الاتصال: *Could you ask her to call me back?*'],
        t: [['This is Omar speaking.', ['C’est Omar à l’appareil.', 'معك عمر.']], ['Could you ask her to call me back?', ['Pouvez-vous lui demander de me rappeler ?', 'هل يمكنك أن تطلب منها معاودة الاتصال بي؟']], ['Hold on, please.', ['Ne quittez pas.', 'ابقَ على الخط من فضلك.']]] },
      { h: ['Écrire un message court', 'كتابة رسالة قصيرة'],
        p: ['Pour un ami : *Hi Musa, …* et *See you!* Pour un contact professionnel : *Dear Ms Brown, …* et *Kind regards*. N’écrivez pas « Dear Madam Brown ».', 'لصديق: *Hi Musa, …* ثم *See you!* وللعمل: *Dear Ms Brown, …* ثم *Kind regards*.'],
        t: [['Sorry, I’m running late.', ['Désolé, je suis en retard.', 'آسف، سأتأخر.']], ['Let me know.', ['Tenez-moi au courant.', 'أخبرني.']], ['Kind regards', ['Cordialement', 'مع أطيب التحيات']]] }],
    dialogue: [['A', 'Hello, this is Omar. Can I speak to Mrs Diallo?', ['Bonjour, c’est Omar. Puis-je parler à Mme Diallo ?', 'مرحبًا، معك عمر. هل يمكنني التحدث إلى السيدة ديالو؟']], ['B', 'She’s in a meeting. Can I take a message?', ['Elle est en réunion. Puis-je prendre un message ?', 'هي في اجتماع. هل آخذ رسالة؟']], ['A', 'Yes. Could you ask her to call me back?', ['Oui. Pouvez-vous lui demander de me rappeler ?', 'نعم. هل يمكنك أن تطلب منها معاودة الاتصال بي؟']], ['B', 'Of course. I’ll tell her.', ['Bien sûr. Je le lui dirai.', 'بالطبع. سأخبرها.']]],
    oral: ['Could you ask her to call me back?', 'Can I take a message?', 'Sorry, I am running late.'],
    exo: [
      { q: 'He is my friend. I know ___ well.', o: ['him', 'he', 'his'], w: ['Complément : *him*.', 'مفعول به: *him*.'] },
      { q: ['Au téléphone, vous vous présentez :', 'على الهاتف تعرّف بنفسك:'], o: ['This is Omar.', 'I am the Omar.', 'Here Omar.'], w: ['Formule fixe : *This is…*', 'عبارة ثابتة: *This is…*'] },
      { q: ['Fin d’un e-mail professionnel :', 'نهاية بريد مهني:'], o: ['Kind regards', 'Bye bye', 'Good night'], w: ['*Kind regards* = cordialement.', '*Kind regards* للرسائل المهنية.'] },
      { ordre: 'Can I take a message ?', q: ['« Puis-je prendre un message ? »', '«هل آخذ رسالة؟»'], w: ['Prendre : *take* ; laisser : *leave*.', 'أخذ: *take*، وترك: *leave*.'] },
      { ecoute: 'Hold on, please.', o: [['Ne quittez pas', 'ابقَ على الخط'], ['Raccrochez', 'أغلق الخط'], ['Rappelez demain', 'اتصل غدًا']], w: ['*hold on* = patientez en ligne.', '*hold on* تعني انتظر على الخط.'] }] },
  { id: 'a2m2-4', titre: ['Donner son avis', 'إبداء الرأي'],
    but: ['Dire ce que vous pensez, être d’accord ou non, et justifier.', 'أن تقول رأيك وتوافق أو تعارض وتبرر.'],
    sec: [
      { h: ['Introduire son avis', 'تقديم الرأي'],
        p: ['*I think*, *in my opinion* (jamais « to my opinion »). Pour la négation, on nie *think* : *I don’t think it’s true*, plutôt que « I think it’s not true ».', '*I think* و*in my opinion*. وفي النفي ننفي *think*: *I don’t think it’s true*.'],
        t: [['I think it’s a good idea.', ['Je pense que c’est une bonne idée.', 'أظن أنها فكرة جيدة.']], ['In my opinion, it’s too late.', ['À mon avis, il est trop tard.', 'في رأيي فات الأوان.']], ['I don’t think so.', ['Je ne pense pas.', 'لا أظن ذلك.']]] },
      { h: ['Être d’accord ou pas', 'الموافقة والمعارضة'],
        p: ['*Agree* est un verbe : *I agree*. L’erreur classique est « I am agree ». Pour contredire poliment : *I see your point, but…*', '*Agree* فعل: *I agree*. والخطأ الشائع هو «I am agree». وللمعارضة بأدب: *I see your point, but…*'],
        t: [['I agree with you.', ['Je suis d’accord avec vous.', 'أتفق معك.']], ['I disagree.', ['Je ne suis pas d’accord.', 'لا أوافق.']], ['I see your point, but it’s expensive.', ['Je comprends, mais c’est cher.', 'أفهم وجهة نظرك لكنه مكلف.']]] },
      { h: ['Justifier', 'التبرير'],
        p: ['*Because* + phrase ; *because of* + nom. *So* introduit la conséquence, *but* l’opposition.', '*because* ثم جملة، و*because of* ثم اسم. و*so* للنتيجة و*but* للتعارض.'],
        t: [['because it was late', ['parce qu’il était tard', 'لأن الوقت كان متأخرًا']], ['because of the rain', ['à cause de la pluie', 'بسبب المطر']], ['so I went home', ['alors je suis rentré', 'لذلك عدت إلى البيت']]] }],
    dialogue: [['A', 'What do you think of this plan?', ['Que penses-tu de ce projet ?', 'ما رأيك في هذه الخطة؟']], ['B', 'I think it’s good, but it’s expensive.', ['Je le trouve bon, mais cher.', 'أظن أنها جيدة لكنها مكلفة.']], ['A', 'I agree. So what can we do?', ['Je suis d’accord. Alors que faire ?', 'أتفق معك. إذن ماذا يمكننا أن نفعل؟']], ['B', 'In my opinion, we should start small.', ['À mon avis, il faut commencer petit.', 'في رأيي ينبغي أن نبدأ صغيرًا.']]],
    oral: ['What do you think?', 'I agree with you.', 'I don’t think so.'],
    exo: [
      { q: ['« Je suis d’accord » :', '«أنا موافق»:'], o: ['I agree.', 'I am agree.', 'I am agreed with.'], w: ['*agree* est un verbe.', '*agree* فعل.'] },
      { q: 'We stayed home ___ the rain.', o: ['because of', 'because', 'so'], w: ['Devant un nom : *because of*.', 'قبل الاسم: *because of*.'] },
      { q: '___ my opinion, it’s true.', o: ['In', 'To', 'At'], w: ['*in my opinion*.', '*in my opinion*.'] },
      { ordre: 'What do you think of it ?', q: ['« Qu’en pensez-vous ? »', '«ما رأيك في ذلك؟»'], w: ['On demande avec *what*, pas *how*.', 'نسأل بـ *what* وليس *how*.'] },
      { ecrit: ['I agree with you', 'I agree'], q: ['Écrivez : « Je suis d’accord avec vous ».', 'اكتب: «أتفق معك».'], w: ['*I agree with you*.', '*I agree with you*.'] }] },
  { id: 'a2m2-5', titre: ['Trop, assez, quelques', 'أكثر من اللازم، كافٍ، بعض'],
    but: ['Préciser une quantité avec nuance.', 'أن تحدد الكمية بدقة.'],
    sec: [
      { h: ['Much, many, a lot of', 'much وmany وa lot of'],
        p: ['*A lot of* marche partout dans une phrase affirmative. *Much* (non comptable) et *many* (comptable) servent surtout dans les négations et les questions.', '*A lot of* تصلح في كل جملة مثبتة. و*much* لما لا يُعدّ و*many* لما يُعدّ، خصوصًا في النفي والسؤال.'],
        t: [['a lot of people', ['beaucoup de gens', 'كثير من الناس']], ['not much time', ['pas beaucoup de temps', 'ليس كثيرًا من الوقت']], ['not many shops', ['pas beaucoup de magasins', 'ليس كثيرًا من المحلات']]] },
      { h: ['A few et a little', 'a few وa little'],
        p: ['*A few* + pluriel = quelques. *A little* + non comptable = un peu de. Sans *a*, le sens devient négatif : *few people* = peu de gens.', '*A few* مع الجمع: بضعة. و*a little* مع غير المعدود: قليل من. ودون *a* يصبح المعنى سلبيًا: *few people* أي قليل جدًا من الناس.'],
        t: [['a few days', ['quelques jours', 'بضعة أيام']], ['a little sugar', ['un peu de sucre', 'قليل من السكر']], ['few people', ['peu de gens', 'قلة من الناس']]] },
      { h: ['Too et enough', 'too وenough'],
        p: ['*Too* + adjectif = trop : c’est un problème. *Very* = très, sans problème. *Enough* se place après l’adjectif mais avant le nom : *big enough*, *enough money*.', '*Too* تعني أكثر من اللازم وهي مشكلة، أما *very* فتعني جدًا. و*enough* تأتي بعد الصفة وقبل الاسم: *big enough* و*enough money*.'],
        t: [['too hot', ['trop chaud', 'حار أكثر من اللازم']], ['big enough', ['assez grand', 'كبير بما يكفي']], ['enough money', ['assez d’argent', 'مال كافٍ']]] }],
    dialogue: [['A', 'Is this room big enough?', ['Cette salle est-elle assez grande ?', 'هل هذه القاعة كبيرة بما يكفي؟']], ['B', 'Yes, but there aren’t many chairs.', ['Oui, mais il n’y a pas beaucoup de chaises.', 'نعم، لكن ليس هناك كثير من الكراسي.']], ['A', 'We need a few more.', ['Il nous en faut quelques-unes de plus.', 'نحتاج إلى بضعة كراسٍ أخرى.']], ['B', 'And it’s too hot. Is there a fan?', ['Et il fait trop chaud. Y a-t-il un ventilateur ?', 'والجو حار جدًا. هل توجد مروحة؟']]],
    oral: ['It is too expensive.', 'We don’t have enough time.', 'I need a few minutes.'],
    exo: [
      { q: 'I have ___ questions.', o: ['a few', 'a little', 'much'], w: ['Pluriel comptable : *a few*.', 'جمع معدود: *a few*.'] },
      { q: ['« Assez grand » :', '«كبير بما يكفي»:'], o: ['big enough', 'enough big', 'too big'], w: ['*enough* après l’adjectif.', '*enough* بعد الصفة.'] },
      { q: 'There isn’t ___ water.', o: ['much', 'many', 'few'], w: ['Non comptable : *much*.', 'غير معدود: *much*.'] },
      { ecoute: 'The tea is too hot.', o: [['Trop chaud pour le boire', 'ساخن أكثر من اللازم'], ['Assez chaud', 'ساخن بما يكفي'], ['Pas chaud', 'غير ساخن']], w: ['*too* = trop, c’est un problème.', '*too* تدل على مشكلة.'] },
      { ordre: 'We have enough money', q: ['« Nous avons assez d’argent. »', '«لدينا مال كافٍ.»'], w: ['*enough* avant le nom.', '*enough* قبل الاسم.'] }] },
  { id: 'a2m2-6', titre: ['Les verbes à particule', 'الأفعال المركبة'],
    but: ['Comprendre get up, look for, turn off et les autres.', 'أن تفهم get up وlook for وturn off وغيرها.'],
    sec: [
      { h: ['Une petite particule qui change tout', 'كلمة صغيرة تغيّر المعنى'],
        p: ['Un verbe + *up, off, on, for…* prend un sens nouveau. *Look* = regarder, *look for* = chercher, *look after* = s’occuper de. Apprenez le bloc, pas les mots séparés.', 'الفعل مع *up, off, on, for…* يأخذ معنى جديدًا. *look* ينظر، و*look for* يبحث، و*look after* يعتني. احفظ العبارة كاملة.'],
        t: [['look for', ['chercher', 'يبحث عن']], ['look after', ['s’occuper de', 'يعتني بـ']], ['give up', ['abandonner', 'يستسلم']], ['find out', ['découvrir', 'يكتشف']]] },
      { h: ['Au quotidien', 'في الحياة اليومية'],
        p: ['Ceux-ci s’entendent tous les jours, surtout à l’oral.', 'تسمع هذه الأفعال كل يوم خصوصًا في الكلام.'],
        t: [['turn on, turn off', ['allumer, éteindre', 'يشغّل، يطفئ']], ['put on, take off', ['mettre, enlever un vêtement', 'يلبس، يخلع']], ['come back', ['revenir', 'يعود']], ['fill in a form', ['remplir un formulaire', 'يملأ استمارة']]] },
      { h: ['La place du pronom', 'موضع الضمير'],
        p: ['Avec un nom, deux ordres : *turn off the light* ou *turn the light off*. Avec un pronom, un seul : *turn it off*. Mais *look for* ne se sépare pas : *look for it*.', 'مع الاسم ترتيبان: *turn off the light* أو *turn the light off*. ومع الضمير واحد فقط: *turn it off*. لكن *look for* لا يُفصل: *look for it*.'],
        t: [['Turn it off.', ['Éteignez-le.', 'أطفئه.']], ['Fill it in.', ['Remplissez-le.', 'املأه.']], ['I’m looking for it.', ['Je le cherche.', 'أبحث عنه.']]] }],
    dialogue: [['A', 'What are you looking for?', ['Que cherches-tu ?', 'عمّ تبحث؟']], ['B', 'My glasses. Can you turn on the light?', ['Mes lunettes. Peux-tu allumer ?', 'عن نظارتي. هل يمكنك إشعال الضوء؟']], ['A', 'Of course. Don’t give up!', ['Bien sûr. N’abandonne pas !', 'بالطبع. لا تستسلم!']], ['B', 'Here they are! You can turn it off now.', ['Les voilà ! Tu peux éteindre maintenant.', 'ها هي! يمكنك إطفاؤه الآن.']]],
    oral: ['I am looking for my keys.', 'Can you turn on the light?', 'Don’t give up!'],
    exo: [
      { q: ['*look after a child* :', '*look after a child*:'], o: [['s’occuper d’un enfant', 'يعتني بطفل'], ['chercher un enfant', 'يبحث عن طفل'], ['regarder un enfant', 'ينظر إلى طفل']], w: ['Chercher : *look for*.', 'يبحث: *look for*.'] },
      { q: 'The TV is on. Turn ___.', o: ['it off', 'off it', 'it on off'], w: ['Pronom au milieu.', 'الضمير في الوسط.'] },
      { q: 'Please fill ___ this form.', o: ['in', 'up', 'off'], w: ['*fill in* = remplir un formulaire.', '*fill in* تعني يملأ استمارة.'] },
      { ecoute: 'Take off your shoes.', o: [['Enlevez vos chaussures', 'اخلع حذاءك'], ['Mettez vos chaussures', 'البس حذاءك'], ['Achetez des chaussures', 'اشترِ حذاءً']], w: ['Mettre : *put on*.', 'يلبس: *put on*.'] },
      { ecrit: ['come back'], q: ['Écrivez « revenir » (verbe à particule).', 'اكتب «يعود» (فعل مركب).'], w: ['*come back*.', '*come back*.'] }] }],
  examen: [
    { q: 'I was sleeping when you ___.', o: ['called', 'were calling', 'call'] }, { q: ['Laquelle est correcte ?', 'أي جملة صحيحة؟'], o: ['I agree with her.', 'I am agree with her.', 'I agree with she.'] }, { q: 'Can you help ___?', o: ['them', 'they', 'their'] },
    { q: 'It’s ___ far. Let’s take a taxi.', o: ['too', 'enough', 'many'] }, { q: 'She is looking ___ a new job.', o: ['for', 'after', 'up'] }, { q: 'Give me ___ minutes, please.', o: ['a few', 'a little', 'much'] },
    { q: ['*I’d like to make an appointment* :', '*I’d like to make an appointment*:'], o: [['prendre rendez-vous', 'حجز موعد'], ['louer un appartement', 'استئجار شقة'], ['prendre un médicament', 'تناول دواء']] },
    { ecoute: 'Take one twice a day, before meals.', o: [['Deux fois par jour, avant les repas', 'مرتان في اليوم قبل الأكل'], ['Une fois par jour, après les repas', 'مرة في اليوم بعد الأكل'], ['Tous les deux jours', 'كل يومين']] },
    { ordre: 'I don’t think it is true', q: ['« Je ne pense pas que ce soit vrai. »', '«لا أظن أن هذا صحيح.»'] }, { ecrit: ['Turn it off'], q: ['Écrivez : « Éteignez-le ».', 'اكتب: «أطفئه».'] }],
  examenOral: ['What were you doing?', 'I would like to make an appointment.', 'Could you ask her to call me back?', 'I agree with you.', 'We don’t have enough time.']
});

;
// Classes B1 et B2. Même format que cours-a1.js.
window.COURS = window.COURS || [];
COURS.push({
  id: 'b1', niv: 'B1', titre: ['Classe B1 · Module 1', 'المستوى B1 · الوحدة 1'],
  sous: ['Devenir autonome : durée, hypothèses, récits et précisions', 'الاستقلالية: المدة والافتراض والسرد والدقة'],
  lecons: [
  { id: 'b1-1', titre: ['Depuis : for, since et have been', 'منذ: for وsince وhave been'],
    but: ['Parler d’une situation qui dure encore.', 'أن تتحدث عن وضع ما زال مستمرًا.'],
    sec: [
      { h: ['Le present perfect de durée', 'المضارع التام للمدة'],
        p: ['« J’habite ici depuis dix ans » : le français emploie le présent, l’anglais non. *I have lived here for ten years*. Dire « I live here since » est l’erreur la plus tenace des francophones.', '«أسكن هنا منذ عشر سنوات»: العربية تستعمل المضارع، أما الإنجليزية فتستعمل المضارع التام: *I have lived here for ten years*.'],
        t: [['I have lived here for ten years.', ['J’habite ici depuis dix ans.', 'أسكن هنا منذ عشر سنوات.']], ['She has worked here since 2019.', ['Elle travaille ici depuis 2019.', 'تعمل هنا منذ 2019.']], ['How long have you known him?', ['Depuis quand le connaissez-vous ?', 'منذ متى تعرفه؟']]] },
      { h: ['La forme continue', 'الصيغة المستمرة'],
        p: ['*Have been* + *-ing* insiste sur l’activité elle-même : *I’ve been waiting for an hour!* Les verbes d’état restent à la forme simple : *I’ve known*, jamais « I’ve been knowing ».', '*Have been* مع *-ing* تركز على النشاط نفسه: *I’ve been waiting for an hour!* وأفعال الحالة تبقى بسيطة: *I’ve known*.'],
        t: [['I’ve been waiting for an hour.', ['J’attends depuis une heure.', 'أنتظر منذ ساعة.']], ['It’s been raining all day.', ['Il pleut depuis ce matin.', 'تمطر طوال اليوم.']]] },
      { h: ['For, since ou ago ?', 'for أم since أم ago؟'],
        p: ['*For* + durée, *since* + point de départ, avec le present perfect. *Ago* va avec le passé simple : l’action est finie.', '*for* مع المدة، و*since* مع نقطة البداية، والفعل في المضارع التام. أما *ago* فمع الماضي البسيط لأن الحدث انتهى.'],
        t: [['for two hours', ['depuis deux heures (durée)', 'منذ ساعتين (مدة)']], ['since this morning', ['depuis ce matin', 'منذ هذا الصباح']], ['I started two years ago.', ['J’ai commencé il y a deux ans.', 'بدأت قبل سنتين.']]] }],
    dialogue: [['A', 'How long have you been learning English?', ['Depuis quand apprends-tu l’anglais ?', 'منذ متى تتعلم الإنجليزية؟']], ['B', 'For about six months.', ['Depuis environ six mois.', 'منذ ستة أشهر تقريبًا.']], ['A', 'Really? You speak well.', ['Vraiment ? Tu parles bien.', 'حقًا؟ تتكلم جيدًا.']], ['B', 'Thanks! I’ve been practising every day since June.', ['Merci ! Je pratique tous les jours depuis juin.', 'شكرًا! أتدرب كل يوم منذ يونيو.']]],
    oral: ['I have lived here for ten years.', 'How long have you known him?', 'I have been waiting for an hour.'],
    exo: [
      { q: 'I ___ here since 2020.', o: ['have worked', 'work', 'am working'], w: ['*since* appelle le present perfect.', '*since* تتطلب المضارع التام.'] },
      { q: 'She has been ill ___ three days.', o: ['for', 'since', 'ago'], w: ['Durée : *for*.', 'مدة: *for*.'] },
      { q: ['Laquelle est correcte ?', 'أي جملة صحيحة؟'], o: ['I’ve known her for years.', 'I’ve been knowing her for years.', 'I know her since years.'], w: ['Verbe d’état : forme simple.', 'فعل حالة: صيغة بسيطة.'] },
      { ordre: 'How long have you been waiting ?', q: ['« Depuis combien de temps attendez-vous ? »', '«منذ متى تنتظر؟»'], w: ['*have you been* + *-ing*.', '*have you been* ثم *-ing*.'] },
      { ecoute: 'We moved here two years ago.', o: [['Emménagement il y a deux ans', 'انتقلوا قبل سنتين'], ['Départ dans deux ans', 'سيغادرون بعد سنتين'], ['Séjour de deux ans, terminé', 'إقامة سنتين انتهت']], w: ['*ago* + passé simple.', '*ago* مع الماضي البسيط.'] }] },
  { id: 'b1-2', titre: ['Si et quand : if, when, unless', 'إذا وعندما: if وwhen وunless'],
    but: ['Parler de conditions réelles et de leurs conséquences.', 'أن تتحدث عن شروط واقعية ونتائجها.'],
    sec: [
      { h: ['La condition réelle', 'الشرط الواقعي'],
        p: ['*If* + présent, *will* + verbe. Jamais *will* juste après *if* : *If it rains, we’ll stay home.*', '*if* ثم المضارع، ثم *will* والفعل. لا نضع *will* بعد *if* مباشرة: *If it rains, we’ll stay home.*'],
        t: [['If it rains, we’ll stay home.', ['S’il pleut, nous resterons à la maison.', 'إذا أمطرت فسنبقى في البيت.']], ['If you hurry, you’ll catch the bus.', ['Si vous vous dépêchez, vous aurez le bus.', 'إذا أسرعت فستلحق بالحافلة.']]] },
      { h: ['When, as soon as, until', 'when وas soon as وuntil'],
        p: ['Même règle après les mots de temps : présent, là où le français met le futur. « Quand j’arriverai » = *when I arrive*.', 'القاعدة نفسها بعد كلمات الزمن: نستعمل المضارع حتى لو كان المعنى مستقبلًا: *when I arrive*.'],
        t: [['I’ll call you when I arrive.', ['Je vous appellerai quand j’arriverai.', 'سأتصل بك عندما أصل.']], ['as soon as he comes', ['dès qu’il viendra', 'حالما يأتي']], ['Wait until I finish.', ['Attendez que j’aie fini.', 'انتظر حتى أنتهي.']]] },
      { h: ['Unless : sauf si', 'unless: إلا إذا'],
        p: ['*Unless* contient déjà la négation : *unless you call* = *if you don’t call*.', '*Unless* تحمل معنى النفي: *unless you call* تساوي *if you don’t call*.'],
        t: [['I won’t go unless you come.', ['Je n’irai pas sauf si vous venez.', 'لن أذهب إلا إذا أتيت.']], ['Take an umbrella in case it rains.', ['Prenez un parapluie au cas où il pleuvrait.', 'خذ مظلة تحسبًا للمطر.']]] }],
    dialogue: [['A', 'Will you come on Saturday?', ['Tu viendras samedi ?', 'هل ستأتي يوم السبت؟']], ['B', 'If I finish early, I’ll come.', ['Si je finis tôt, je viendrai.', 'إذا انتهيت مبكرًا فسآتي.']], ['A', 'Call me as soon as you know.', ['Appelle-moi dès que tu sais.', 'اتصل بي حالما تعرف.']], ['B', 'I will, unless my phone dies again!', ['Oui, sauf si mon téléphone s’éteint encore !', 'نعم، إلا إذا انطفأ هاتفي مجددًا!']]],
    oral: ['If it rains, we will stay home.', 'I will call you when I arrive.', 'I won’t go unless you come.'],
    exo: [
      { q: 'If you ___ hard, you will succeed.', o: ['work', 'will work', 'worked'], w: ['Présent après *if*.', 'المضارع بعد *if*.'] },
      { q: 'I’ll tell him when I ___ him.', o: ['see', 'will see', 'saw'], w: ['Présent après *when*.', 'المضارع بعد *when*.'] },
      { q: 'We’ll be late ___ we leave now.', o: ['unless', 'if', 'until'], w: ['Sauf si nous partons maintenant.', 'إلا إذا غادرنا الآن.'] },
      { ordre: 'Wait until I finish', q: ['« Attendez que j’aie fini. »', '«انتظر حتى أنتهي.»'], w: ['*until* + présent.', '*until* مع المضارع.'] },
      { ecrit: ['when I arrive'], q: ['Écrivez « quand j’arriverai ».', 'اكتب «عندما أصل» (في المستقبل).'], w: ['Pas de *will* après *when*.', 'لا *will* بعد *when*.'] }] },
  { id: 'b1-3', titre: ['Autrefois et avant : used to, had done', 'في الماضي وقبله: used to وhad done'],
    but: ['Raconter avec deux niveaux de passé.', 'أن تحكي بمستويين من الماضي.'],
    sec: [
      { h: ['Used to : une habitude disparue', 'used to: عادة انتهت'],
        p: ['*I used to smoke* = je fumais, mais plus maintenant. À la question et à la négation, le *d* tombe : *Did you use to…?*', '*I used to smoke* تعني كنت أدخن ولم أعد. وفي السؤال والنفي يسقط حرف *d*: *Did you use to…?*'],
        t: [['I used to live in Zinder.', ['J’habitais à Zinder (avant).', 'كنت أسكن في زندر.']], ['He didn’t use to drive.', ['Avant, il ne conduisait pas.', 'لم يكن يقود من قبل.']]] },
      { h: ['À ne pas confondre', 'لا تخلط بينهما'],
        p: ['*Be used to* + *-ing* = être habitué à : *I’m used to working at night*. Un seul petit mot change tout le sens.', '*be used to* مع *-ing* تعني معتاد على: *I’m used to working at night*. كلمة صغيرة تغيّر المعنى كله.'],
        t: [['I used to work at night.', ['Avant, je travaillais la nuit.', 'كنت أعمل ليلًا.']], ['I’m used to working at night.', ['J’ai l’habitude de travailler la nuit.', 'أنا معتاد على العمل ليلًا.']]] },
      { h: ['Le passé du passé', 'ما قبل الماضي'],
        p: ['*Had* + participe montre ce qui s’est passé avant : *When I arrived, the bus had left.* C’est notre plus-que-parfait.', '*Had* مع التصريف الثالث لما حدث قبل حدث آخر: *When I arrived, the bus had left.* أي «كانت الحافلة قد غادرت».'],
        t: [['The bus had left.', ['Le bus était parti.', 'كانت الحافلة قد غادرت.']], ['I had forgotten my keys.', ['J’avais oublié mes clés.', 'كنت قد نسيت مفاتيحي.']], ['She had never flown before.', ['Elle n’avait jamais pris l’avion.', 'لم تكن قد سافرت بالطائرة من قبل.']]] }],
    dialogue: [['A', 'Did you use to play football?', ['Tu jouais au football, avant ?', 'هل كنت تلعب كرة القدم؟']], ['B', 'Yes, I used to play every Sunday.', ['Oui, je jouais tous les dimanches.', 'نعم، كنت ألعب كل يوم أحد.']], ['A', 'Why did you stop?', ['Pourquoi as-tu arrêté ?', 'لماذا توقفت؟']], ['B', 'I had hurt my knee, and I had no time.', ['Je m’étais blessé au genou, et je n’avais pas le temps.', 'كنت قد أصبت ركبتي ولم يكن لدي وقت.']]],
    oral: ['I used to live in a village.', 'When I arrived, the bus had left.', 'I am used to working at night.'],
    exo: [
      { q: 'I used to ___ tea without sugar.', o: ['drink', 'drinking', 'drank'], w: ['*used to* + verbe simple.', '*used to* ثم فعل بسيط.'] },
      { q: 'She is used to ___ early.', o: ['getting up', 'get up', 'got up'], w: ['*be used to* + *-ing*.', '*be used to* مع *-ing*.'] },
      { q: 'When we arrived, the film ___.', o: ['had started', 'has started', 'starts'], w: ['Antérieur : *had* + participe.', 'حدث أسبق: *had* مع التصريف الثالث.'] },
      { ordre: 'I had forgotten my keys', q: ['« J’avais oublié mes clés. »', '«كنت قد نسيت مفاتيحي.»'], w: ['*forget, forgot, forgotten*.', '*forget, forgot, forgotten*.'] },
      { ecoute: 'He used to be a teacher.', o: [['Il ne l’est plus', 'لم يعد كذلك'], ['Il l’est encore', 'ما زال كذلك'], ['Il va le devenir', 'سيصبح كذلك']], w: ['*used to* : c’est fini.', '*used to* تعني أن الأمر انتهى.'] }] },
  { id: 'b1-4', titre: ['Sûr ou pas sûr ? must, might, can’t', 'متأكد أم لا؟ must وmight وcan’t'],
    but: ['Exprimer une probabilité.', 'أن تعبّر عن الاحتمال.'],
    sec: [
      { h: ['Trois degrés', 'ثلاث درجات'],
        p: ['Presque sûr que oui : *must*. Peut-être : *might, may, could*. Presque sûr que non : *can’t*. *Mustn’t* ne sert jamais ici.', 'شبه متأكد بنعم: *must*. ربما: *might, may, could*. شبه متأكد بلا: *can’t*. ولا نستعمل *mustn’t* هنا.'],
        t: [['He must be tired.', ['Il doit être fatigué.', 'لا بد أنه متعب.']], ['She might be at home.', ['Elle est peut-être chez elle.', 'ربما تكون في البيت.']], ['It can’t be true.', ['Ça ne peut pas être vrai.', 'لا يمكن أن يكون هذا صحيحًا.']]] },
      { h: ['À propos du passé', 'عن الماضي'],
        p: ['Modal + *have* + participe : *He must have forgotten*, « il a dû oublier ».', 'الفعل الناقص ثم *have* ثم التصريف الثالث: *He must have forgotten* أي «لا بد أنه نسي».'],
        t: [['He must have forgotten.', ['Il a dû oublier.', 'لا بد أنه نسي.']], ['She might have missed the bus.', ['Elle a peut-être raté le bus.', 'ربما فاتتها الحافلة.']]] },
      { h: ['Autres façons de le dire', 'طرق أخرى'],
        p: ['*Maybe* se met en tête de phrase, *probably* avant le verbe. *It’s likely to* est plus soutenu.', '*Maybe* في أول الجملة، و*probably* قبل الفعل. و*It’s likely to* أكثر رسمية.'],
        t: [['Maybe he’s busy.', ['Il est peut-être occupé.', 'ربما هو مشغول.']], ['It will probably rain.', ['Il pleuvra probablement.', 'ستمطر على الأرجح.']], ['Prices are likely to rise.', ['Les prix vont sans doute augmenter.', 'من المرجح أن ترتفع الأسعار.']]] }],
    dialogue: [['A', 'Where’s Ali? He’s never late.', ['Où est Ali ? Il n’est jamais en retard.', 'أين علي؟ لا يتأخر أبدًا.']], ['B', 'He might be stuck in traffic.', ['Il est peut-être coincé dans les embouteillages.', 'ربما علق في الزحام.']], ['A', 'His phone is off. The battery must be dead.', ['Son téléphone est éteint. La batterie doit être vide.', 'هاتفه مغلق. لا بد أن البطارية فارغة.']], ['B', 'Or he must have forgotten the meeting.', ['Ou il a dû oublier la réunion.', 'أو لا بد أنه نسي الاجتماع.']]],
    oral: ['He must be tired.', 'She might be at home.', 'It will probably rain.'],
    exo: [
      { q: 'The lights are off. They ___ be at home.', o: ['can’t', 'must', 'mustn’t'], w: ['Presque sûr que non : *can’t*.', 'شبه متأكد بلا: *can’t*.'] },
      { q: 'You worked all night. You ___ be tired.', o: ['must', 'can’t', 'might not'], w: ['Déduction forte : *must*.', 'استنتاج قوي: *must*.'] },
      { q: 'He must have ___ his keys.', o: ['lost', 'lose', 'losing'], w: ['*have* + participe.', '*have* مع التصريف الثالث.'] },
      { ordre: 'It will probably rain tomorrow', q: ['« Il pleuvra probablement demain. »', '«ستمطر غدًا على الأرجح.»'], w: ['*probably* après *will*.', '*probably* بعد *will*.'] },
      { ecoute: 'She might come later.', o: [['Peut-être', 'ربما'], ['Sûrement', 'بالتأكيد'], ['Impossible', 'مستحيل']], w: ['*might* = peut-être.', '*might* تعني ربما.'] }] },
  { id: 'b1-5', titre: ['Préciser : who, which, whose, where', 'التحديد: who وwhich وwhose وwhere'],
    but: ['Relier deux phrases et préciser de qui ou de quoi on parle.', 'أن تربط جملتين وتحدد من أو ما تقصد.'],
    sec: [
      { h: ['Who, which, that', 'who وwhich وthat'],
        p: ['*Who* pour une personne, *which* pour une chose, *that* pour les deux à l’oral. Attention : « que » et « qui » se traduisent souvent par le même mot.', '*who* للأشخاص، و*which* للأشياء، و*that* لكليهما في الكلام. وهي تقابل «الذي» و«التي».'],
        t: [['the man who called', ['l’homme qui a appelé', 'الرجل الذي اتصل']], ['the phone which broke', ['le téléphone qui s’est cassé', 'الهاتف الذي انكسر']], ['the book that I read', ['le livre que j’ai lu', 'الكتاب الذي قرأته']]] },
      { h: ['Quand on peut le supprimer', 'متى يمكن حذفه'],
        p: ['S’il est complément, on l’omet souvent : *the book I read*. S’il est sujet, il est obligatoire. Et ne reprenez pas l’objet : « the book that I read it » est faux.', 'إذا كان مفعولًا به فغالبًا نحذفه: *the book I read*. وإذا كان فاعلًا فهو ضروري. ولا تكرر الضمير كما في العربية: «the book that I read it» خطأ.'],
        t: [['the film we saw', ['le film que nous avons vu', 'الفيلم الذي شاهدناه']], ['the people I work with', ['les gens avec qui je travaille', 'الناس الذين أعمل معهم']]] },
      { h: ['Whose et where', 'whose وwhere'],
        p: ['*Whose* = dont, à qui : *a man whose car was stolen*. *Where* pour un lieu : *the town where I was born*.', '*whose* للملكية: *a man whose car was stolen*. و*where* للمكان: *the town where I was born*.'],
        t: [['a woman whose son is a doctor', ['une femme dont le fils est médecin', 'امرأة ابنها طبيب']], ['the town where I was born', ['la ville où je suis né', 'المدينة التي ولدت فيها']]] }],
    dialogue: [['A', 'Who is the woman you were talking to?', ['Qui est la femme à qui tu parlais ?', 'من المرأة التي كنت تتحدث إليها؟']], ['B', 'She’s the engineer who fixed our network.', ['C’est l’ingénieure qui a réparé notre réseau.', 'هي المهندسة التي أصلحت شبكتنا.']], ['A', 'The one whose brother works here?', ['Celle dont le frère travaille ici ?', 'التي يعمل أخوها هنا؟']], ['B', 'Yes. She comes from the town where I grew up.', ['Oui. Elle vient de la ville où j’ai grandi.', 'نعم. هي من المدينة التي كبرت فيها.']]],
    oral: ['This is the man who called me.', 'I like the book you gave me.', 'This is the town where I was born.'],
    exo: [
      { q: 'The woman ___ lives here is a nurse.', o: ['who', 'which', 'whose'], w: ['Personne, sujet : *who*.', 'شخص وفاعل: *who*.'] },
      { q: ['Laquelle est correcte ?', 'أي جملة صحيحة؟'], o: ['the film I saw', 'the film that I saw it', 'the film who I saw'], w: ['Pas de reprise avec *it*.', 'لا نكرر الضمير *it*.'] },
      { q: 'I met a man ___ house was sold.', o: ['whose', 'who', 'which'], w: ['Possession : *whose*.', 'ملكية: *whose*.'] },
      { ordre: 'This is the town where I was born', q: ['« C’est la ville où je suis né. »', '«هذه المدينة التي ولدت فيها.»'], w: ['Lieu : *where*.', 'مكان: *where*.'] },
      { ecoute: 'The bag which I bought is broken.', o: [['Le sac acheté est cassé', 'الحقيبة التي اشتريتها تلفت'], ['J’ai acheté un sac cassé pour rire', 'اشتريت حقيبة تالفة للمزاح'], ['Le sac est neuf', 'الحقيبة جديدة']], w: ['*which I bought* précise le sac.', '*which I bought* تحدد الحقيبة.'] }] },
  { id: 'b1-6', titre: ['To ou -ing ?', 'to أم -ing؟'],
    but: ['Choisir la bonne forme après un verbe.', 'أن تختار الصيغة الصحيحة بعد الفعل.'],
    sec: [
      { h: ['Verbes suivis de -ing', 'أفعال يتبعها -ing'],
        p: ['*Enjoy, finish, stop, avoid, mind* et toutes les prépositions : *good at cooking*, *thank you for coming*.', '*enjoy, finish, stop, avoid, mind* وكذلك كل حروف الجر: *good at cooking* و*thank you for coming*.'],
        t: [['I enjoy reading.', ['J’aime lire.', 'أستمتع بالقراءة.']], ['Thank you for coming.', ['Merci d’être venu.', 'شكرًا على حضورك.']], ['Would you mind waiting?', ['Cela vous dérangerait d’attendre ?', 'هل تمانع في الانتظار؟']]] },
      { h: ['Verbes suivis de to', 'أفعال يتبعها to'],
        p: ['*Want, need, decide, hope, plan, learn* + *to*. « Je veux que tu viennes » se dit *I want you to come*, jamais « I want that you come ».', '*want, need, decide, hope, plan, learn* ثم *to*. و«أريدك أن تأتي» هي *I want you to come* وليس «I want that you come».'],
        t: [['I decided to leave.', ['J’ai décidé de partir.', 'قررت المغادرة.']], ['I want you to come.', ['Je veux que tu viennes.', 'أريدك أن تأتي.']], ['She hopes to travel.', ['Elle espère voyager.', 'تأمل أن تسافر.']]] },
      { h: ['Quand le sens change', 'عندما يتغير المعنى'],
        p: ['*Stop smoking* = arrêter de fumer. *Stop to smoke* = s’arrêter pour fumer. *Remember to call* = penser à appeler ; *remember calling* = se souvenir d’avoir appelé.', '*Stop smoking* أن تترك التدخين، و*stop to smoke* أن تتوقف لتدخن. *Remember to call* ألا تنسى الاتصال، و*remember calling* أن تتذكر أنك اتصلت.'],
        t: [['He stopped smoking.', ['Il a arrêté de fumer.', 'ترك التدخين.']], ['Remember to lock the door.', ['Pensez à fermer la porte à clé.', 'لا تنسَ قفل الباب.']]] }],
    dialogue: [['A', 'Would you mind helping me?', ['Cela te dérangerait de m’aider ?', 'هل تمانع في مساعدتي؟']], ['B', 'Not at all. What do you need to do?', ['Pas du tout. Que dois-tu faire ?', 'أبدًا. ماذا تحتاج أن تفعل؟']], ['A', 'I want you to check this letter.', ['Je veux que tu vérifies cette lettre.', 'أريدك أن تراجع هذه الرسالة.']], ['B', 'OK. I enjoy finding mistakes!', ['D’accord. J’adore trouver des fautes !', 'حسنًا. أستمتع باكتشاف الأخطاء!']]],
    oral: ['Thank you for coming.', 'I want you to help me.', 'I decided to learn English.'],
    exo: [
      { q: 'I enjoy ___ music.', o: ['listening to', 'to listen', 'listen'], w: ['*enjoy* + *-ing*.', '*enjoy* مع *-ing*.'] },
      { q: ['« Je veux que tu restes » :', '«أريدك أن تبقى»:'], o: ['I want you to stay.', 'I want that you stay.', 'I want you stay.'], w: ['*want* + personne + *to*.', '*want* ثم الشخص ثم *to*.'] },
      { q: 'She’s good at ___ problems.', o: ['solving', 'solve', 'to solve'], w: ['Après une préposition : *-ing*.', 'بعد حرف الجر: *-ing*.'] },
      { ordre: 'Remember to lock the door', q: ['« Pensez à fermer la porte à clé. »', '«لا تنسَ قفل الباب.»'], w: ['Ne pas oublier : *remember to*.', 'ألا تنسى: *remember to*.'] },
      { ecrit: ['Thank you for coming', 'Thanks for coming'], q: ['Écrivez : « Merci d’être venu ».', 'اكتب: «شكرًا على حضورك».'], w: ['*for* + *-ing*.', '*for* مع *-ing*.'] }] }],
  examen: [
    { q: 'I ___ in Niamey since 2015.', o: ['have lived', 'live', 'lived'] }, { q: 'If you ___ late, we’ll start without you.', o: ['are', 'will be', 'were'] }, { q: 'I didn’t ___ to like coffee.', o: ['use', 'used', 'using'] },
    { q: 'She isn’t answering. She ___ be busy.', o: ['might', 'can’t to', 'mustn’t'] }, { q: 'That’s the man ___ car was stolen.', o: ['whose', 'who', 'which'] }, { q: 'He avoided ___ the question.', o: ['answering', 'to answer', 'answer'] },
    { q: 'By the time we got there, they ___.', o: ['had left', 'have left', 'leave'] }, { q: 'I want ___ me the truth.', o: ['you to tell', 'that you tell', 'you tell'] },
    { ecoute: 'I’ve been learning English for a year.', o: [['Depuis un an, et ça continue', 'منذ سنة وما زال مستمرًا'], ['Il y a un an, c’est fini', 'قبل سنة وانتهى'], ['Dans un an', 'بعد سنة']] }, { ordre: 'I will call you when I arrive', q: ['« Je vous appellerai quand j’arriverai. »', '«سأتصل بك عندما أصل.»'] }],
  examenOral: ['How long have you been waiting?', 'If I finish early, I will come.', 'I used to live in a village.', 'He must have forgotten.', 'Thank you for helping me.']
}, {
  id: 'b2', niv: 'B2', titre: ['Classe B2 · Module 1', 'المستوى B2 · الوحدة 1'],
  sous: ['Argumenter et travailler en anglais', 'المحاججة والعمل بالإنجليزية'],
  lecons: [
  { id: 'b2-1', titre: ['Imaginer : if I had, I wish', 'التخيّل: if I had وI wish'],
    but: ['Parler de l’irréel au présent.', 'أن تتحدث عن أمور غير واقعية في الحاضر.'],
    sec: [
      { h: ['L’hypothèse irréelle', 'الافتراض غير الواقعي'],
        p: ['*If* + prétérit, *would* + verbe. Le passé ne parle pas du passé ici : il marque la distance avec le réel. *If I had time, I would travel.*', '*if* ثم صيغة الماضي، ثم *would* والفعل. الماضي هنا لا يدل على الزمن بل على البعد عن الواقع، مثل «لو»: *If I had time, I would travel.*'],
        t: [['If I had time, I would travel.', ['Si j’avais le temps, je voyagerais.', 'لو كان لدي وقت لسافرت.']], ['What would you do?', ['Que feriez-vous ?', 'ماذا كنت ستفعل؟']]] },
      { h: ['If I were you', 'if I were you'],
        p: ['À l’écrit soigné, *were* sert à toutes les personnes. *If I were you* introduit un conseil diplomate.', 'في اللغة المنتقاة نستعمل *were* مع كل الضمائر. و*If I were you* لتقديم نصيحة بلطف.'],
        t: [['If I were you, I’d wait.', ['À votre place, j’attendrais.', 'لو كنت مكانك لانتظرت.']], ['If she were here, she’d help.', ['Si elle était là, elle aiderait.', 'لو كانت هنا لساعدت.']]] },
      { h: ['Les regrets : I wish', 'التمني: I wish'],
        p: ['*I wish* + prétérit pour un regret présent. *I wish* + *had* + participe pour un regret passé. *I wish you would…* exprime un agacement.', '*I wish* مع الماضي لتمني تغيير الحاضر، ومع *had* والتصريف الثالث للندم على الماضي. و*I wish you would…* تعبّر عن الانزعاج.'],
        t: [['I wish I spoke better English.', ['J’aimerais mieux parler anglais.', 'ليتني أتكلم الإنجليزية أفضل.']], ['I wish I had studied more.', ['Je regrette de ne pas avoir plus étudié.', 'ليتني درست أكثر.']], ['I wish you would listen.', ['J’aimerais que tu écoutes !', 'ليتك تستمع!']]] }],
    dialogue: [['A', 'If you won a million dollars, what would you do?', ['Si tu gagnais un million, que ferais-tu ?', 'لو ربحت مليون دولار، ماذا كنت ستفعل؟']], ['B', 'I’d open a school. And you?', ['J’ouvrirais une école. Et toi ?', 'لفتحت مدرسة. وأنت؟']], ['A', 'I wish I knew! I’d probably travel first.', ['Si seulement je savais ! Je voyagerais d’abord.', 'ليتني أعرف! ربما كنت سأسافر أولًا.']], ['B', 'If I were you, I’d save half of it.', ['À ta place, j’en garderais la moitié.', 'لو كنت مكانك لادخرت نصفه.']]],
    oral: ['If I had time, I would travel.', 'If I were you, I would wait.', 'I wish I had studied more.'],
    exo: [
      { q: 'If I ___ rich, I would build a hospital.', o: ['were', 'am', 'would be'], w: ['Irréel : *were*.', 'غير واقعي: *were*.'] },
      { q: 'I wish I ___ more time.', o: ['had', 'have', 'would have'], w: ['Regret présent : prétérit.', 'تمنٍّ في الحاضر: الماضي.'] },
      { q: 'What ___ you do in my place?', o: ['would', 'will', 'did'], w: ['Hypothèse : *would*.', 'افتراض: *would*.'] },
      { ordre: 'If I knew I would tell you', q: ['« Si je savais, je vous le dirais. »', '«لو كنت أعرف لأخبرتك.»'], w: ['*If* + prétérit, puis *would*.', '*if* مع الماضي ثم *would*.'] },
      { ecoute: 'I wish I had listened to you.', o: [['Un regret du passé', 'ندم على الماضي'], ['Un projet', 'خطة'], ['Un ordre', 'أمر']], w: ['*had listened* : c’est trop tard.', '*had listened* تعني فات الأوان.'] }] },
  { id: 'b2-2', titre: ['Le passif', 'المبني للمجهول'],
    but: ['Mettre l’accent sur l’action, pas sur l’auteur.', 'أن تركز على الفعل لا على الفاعل.'],
    sec: [
      { h: ['Former le passif', 'صياغة المبني للمجهول'],
        p: ['*Be* au bon temps + participe passé. L’auteur s’ajoute avec *by*, seulement s’il est utile.', '*be* في الزمن المناسب ثم التصريف الثالث. ونذكر الفاعل بـ *by* عند الحاجة فقط.'],
        t: [['The letter was sent.', ['La lettre a été envoyée.', 'أُرسلت الرسالة.']], ['The files are checked every day.', ['Les dossiers sont vérifiés chaque jour.', 'تُراجع الملفات كل يوم.']], ['It must be finished today.', ['Il faut que ce soit fini aujourd’hui.', 'يجب أن يُنجز اليوم.']]] },
      { h: ['Le « on » français', 'عندما لا نذكر الفاعل'],
        p: ['« On m’a dit », « on construit une route » : l’anglais préfère le passif. *I was told*, *A road is being built*.', 'الإنجليزية تفضّل هذه الصيغة عندما لا نعرف الفاعل: *I was told* أي «قيل لي»، و*A road is being built* أي «يُبنى طريق».'],
        t: [['I was told to wait.', ['On m’a dit d’attendre.', 'قيل لي أن أنتظر.']], ['A road is being built.', ['On construit une route.', 'يُبنى طريق.']], ['English is spoken here.', ['On parle anglais ici.', 'تُستعمل الإنجليزية هنا.']]] },
      { h: ['Faire faire : have something done', 'have something done'],
        p: ['*I had my car repaired* : quelqu’un l’a réparée pour moi. L’ordre des mots est essentiel : *I had repaired my car* veut dire que je l’avais réparée moi-même.', '*I had my car repaired* تعني أن شخصًا أصلحها لي. والترتيب مهم: *I had repaired my car* تعني أنني أصلحتها بنفسي.'],
        t: [['I had my hair cut.', ['Je me suis fait couper les cheveux.', 'قصصت شعري (عند الحلاق).']], ['We’re having the roof repaired.', ['Nous faisons réparer le toit.', 'نُصلح السقف (بواسطة عامل).']]] }],
    dialogue: [['A', 'Has the report been sent?', ['Le rapport a-t-il été envoyé ?', 'هل أُرسل التقرير؟']], ['B', 'Not yet. It’s being translated.', ['Pas encore. Il est en cours de traduction.', 'ليس بعد. تجري ترجمته.']], ['A', 'I was told it would be ready today.', ['On m’a dit qu’il serait prêt aujourd’hui.', 'قيل لي إنه سيكون جاهزًا اليوم.']], ['B', 'It will be finished by five.', ['Il sera terminé avant cinq heures.', 'سيُنجز قبل الخامسة.']]],
    oral: ['The report was sent yesterday.', 'I was told to wait.', 'It must be finished today.'],
    exo: [
      { q: 'The bridge ___ in 1970.', o: ['was built', 'built', 'is built'], w: ['Passé + passif.', 'ماضٍ مبني للمجهول.'] },
      { q: ['« On m’a dit que… » :', '«قيل لي إن…»:'], o: ['I was told that…', 'One told me that…', 'I told that…'], w: ['Le « on » devient un passif.', 'نستعمل المبني للمجهول.'] },
      { q: ['Un coiffeur a coupé mes cheveux :', 'قص الحلاق شعري:'], o: ['I had my hair cut.', 'I cut my hair by myself.', 'I had cut my hair.'], w: ['*have* + objet + participe.', '*have* ثم الشيء ثم التصريف الثالث.'] },
      { ordre: 'The files are checked every day', q: ['« Les dossiers sont vérifiés chaque jour. »', '«تُراجع الملفات كل يوم.»'], w: ['*are* + participe.', '*are* مع التصريف الثالث.'] },
      { ecoute: 'A new school is being built.', o: [['En construction', 'قيد البناء'], ['Déjà construite', 'بُنيت'], ['Seulement prévue', 'مخطط لها فقط']], w: ['*is being built* : en cours.', '*is being built* قيد التنفيذ.'] }] },
  { id: 'b2-3', titre: ['Rapporter des paroles', 'نقل الكلام'],
    but: ['Répéter ce que quelqu’un a dit, demandé ou ordonné.', 'أن تنقل ما قاله شخص أو سأله أو أمر به.'],
    sec: [
      { h: ['Reculer d’un temps', 'الرجوع زمنًا إلى الوراء'],
        p: ['Après *said*, le présent devient prétérit, *will* devient *would*, *can* devient *could*. *“I’m tired”* → *She said she was tired.*', 'بعد *said* يصبح المضارع ماضيًا، و*will* تصبح *would*، و*can* تصبح *could*. *“I’m tired”* تصبح *She said she was tired.*'],
        t: [['She said she was tired.', ['Elle a dit qu’elle était fatiguée.', 'قالت إنها متعبة.']], ['He said he would come.', ['Il a dit qu’il viendrait.', 'قال إنه سيأتي.']]] },
      { h: ['Say ou tell ?', 'say أم tell؟'],
        p: ['*Tell* exige une personne : *He told me*. *Say* n’en prend pas directement : *He said to me* ou *He said*. « He said me » est faux.', '*Tell* تحتاج إلى شخص: *He told me*. و*say* لا تأخذه مباشرة: *He said*. «He said me» خطأ.'],
        t: [['He told me the truth.', ['Il m’a dit la vérité.', 'قال لي الحقيقة.']], ['She said nothing.', ['Elle n’a rien dit.', 'لم تقل شيئًا.']]] },
      { h: ['Questions et ordres', 'الأسئلة والأوامر'],
        p: ['Dans une question rapportée, on revient à l’ordre normal : *He asked where I lived*. Oui ou non : *if*. Pour un ordre : *told me to*.', 'في السؤال المنقول نعود إلى الترتيب العادي: *He asked where I lived*. ولسؤال نعم أو لا: *if*. وللأمر: *told me to*.'],
        t: [['He asked where I lived.', ['Il a demandé où j’habitais.', 'سأل أين أسكن.']], ['She asked if I was ready.', ['Elle a demandé si j’étais prêt.', 'سألت إن كنت جاهزًا.']], ['They told us not to move.', ['Ils nous ont dit de ne pas bouger.', 'قالوا لنا ألا نتحرك.']]] }],
    dialogue: [['A', 'What did the manager say?', ['Qu’a dit le directeur ?', 'ماذا قال المدير؟']], ['B', 'He said the project was late.', ['Il a dit que le projet était en retard.', 'قال إن المشروع متأخر.']], ['A', 'Did he ask why?', ['A-t-il demandé pourquoi ?', 'هل سأل عن السبب؟']], ['B', 'Yes, and he told us to send a plan by Monday.', ['Oui, et il nous a dit d’envoyer un plan avant lundi.', 'نعم، وطلب منا إرسال خطة قبل الاثنين.']]],
    oral: ['She said she was tired.', 'He asked me where I lived.', 'They told us to wait.'],
    exo: [
      { q: 'He ___ me that he was busy.', o: ['told', 'said', 'spoke'], w: ['*tell* + personne.', '*tell* ثم الشخص.'] },
      { q: 'She asked me where I ___.', o: ['worked', 'did work', 'do I work'], w: ['Ordre normal, un temps en arrière.', 'ترتيب عادي وزمن سابق.'] },
      { q: ['*“I will help you.”* →', '*“I will help you.”* ←'], o: ['He said he would help me.', 'He said he will helped me.', 'He said me he would help.'], w: ['*will* → *would*.', '*will* تصبح *would*.'] },
      { ordre: 'They told us not to move', q: ['« Ils nous ont dit de ne pas bouger. »', '«قالوا لنا ألا نتحرك.»'], w: ['*not* avant *to*.', '*not* قبل *to*.'] },
      { ecoute: 'She asked if I was ready.', o: [['Elle voulait savoir si j’étais prêt', 'أرادت أن تعرف إن كنت جاهزًا'], ['Elle a dit qu’elle était prête', 'قالت إنها جاهزة'], ['Elle m’a dit de me préparer', 'طلبت مني أن أستعد']], w: ['*if* introduit une question rapportée.', '*if* للسؤال المنقول.'] }] },
  { id: 'b2-4', titre: ['Relier ses idées', 'ربط الأفكار'],
    but: ['Nuancer : although, despite, however, whereas.', 'أن تدقق المعنى: although وdespite وhowever وwhereas.'],
    sec: [
      { h: ['L’opposition', 'التعارض'],
        p: ['*Although* + phrase. *Despite* ou *in spite of* + nom ou *-ing*. Jamais « despite of ». N’ajoutez pas *but* après *although*.', '*although* ثم جملة. و*despite* أو *in spite of* ثم اسم أو *-ing*. لا نقول «despite of»، ولا نضيف *but* بعد *although*.'],
        t: [['Although it was late, he worked.', ['Bien qu’il fût tard, il travaillait.', 'رغم أن الوقت كان متأخرًا، كان يعمل.']], ['despite the rain', ['malgré la pluie', 'رغم المطر']], ['despite being tired', ['bien que fatigué', 'رغم التعب']]] },
      { h: ['However, whereas', 'however وwhereas'],
        p: ['*However* ouvre une nouvelle phrase, suivi d’une virgule. *Whereas* compare deux faits dans la même phrase.', '*However* تبدأ جملة جديدة وبعدها فاصلة. و*whereas* تقارن بين أمرين في الجملة نفسها.'],
        t: [['However, it is expensive.', ['Cependant, c’est cher.', 'غير أنه مكلف.']], ['She is calm, whereas he is nervous.', ['Elle est calme, alors que lui est nerveux.', 'هي هادئة بينما هو متوتر.']]] },
      { h: ['Cause, but, ajout', 'السبب والغرض والإضافة'],
        p: ['Cause : *due to* + nom. But : *so that* + phrase, *in order to* + verbe. Ajout : *moreover*. Faux ami : *actually* veut dire « en fait », pas « actuellement » (*currently*).', 'السبب: *due to* ثم اسم. الغرض: *so that* ثم جملة أو *in order to* ثم فعل. الإضافة: *moreover*. و*actually* تعني «في الواقع»، و«حاليًا» هي *currently*.'],
        t: [['due to a technical problem', ['en raison d’un problème technique', 'بسبب مشكلة تقنية']], ['so that everyone can hear', ['pour que tout le monde entende', 'لكي يسمع الجميع']], ['actually', ['en fait', 'في الواقع']], ['currently', ['actuellement', 'حاليًا']]] }],
    dialogue: [['A', 'Although the first test failed, I’m optimistic.', ['Bien que le premier essai ait échoué, je suis optimiste.', 'رغم فشل التجربة الأولى، أنا متفائل.']], ['B', 'Why? We’re late due to the network.', ['Pourquoi ? Nous sommes en retard à cause du réseau.', 'لماذا؟ نحن متأخرون بسبب الشبكة.']], ['A', 'True. However, the team knows what to fix.', ['C’est vrai. Cependant, l’équipe sait quoi corriger.', 'صحيح. لكن الفريق يعرف ما يجب إصلاحه.']], ['B', 'Actually, you’re right.', ['En fait, tu as raison.', 'في الواقع أنت على حق.']]],
    oral: ['Although it was late, he worked.', 'We arrived on time despite the traffic.', 'However, it is expensive.'],
    exo: [
      { q: '___ the heat, they kept working.', o: ['Despite', 'Although', 'Despite of'], w: ['Devant un nom : *despite*.', 'قبل الاسم: *despite*.'] },
      { q: ['*actually* veut dire :', '*actually* تعني:'], o: [['en fait', 'في الواقع'], ['actuellement', 'حاليًا'], ['activement', 'بنشاط']], w: ['Actuellement = *currently*.', 'حاليًا هي *currently*.'] },
      { q: 'I like tea, ___ my wife prefers coffee.', o: ['whereas', 'despite', 'due to'], w: ['Comparaison de deux faits.', 'مقارنة بين أمرين.'] },
      { ordre: 'Although he was tired he continued', q: ['« Bien que fatigué, il a continué. »', '«رغم تعبه واصل.»'], w: ['Pas de *but* ensuite.', 'لا نضيف *but* بعدها.'] },
      { ecrit: ['currently'], q: ['Traduisez « actuellement ».', 'ترجم «حاليًا».'], w: ['*currently*, pas *actually*.', '*currently* وليس *actually*.'] }] },
  { id: 'b2-5', titre: ['Écrire au travail', 'الكتابة في العمل'],
    but: ['Rédiger un e-mail clair et poli.', 'أن تكتب بريدًا مهنيًا واضحًا ومهذبًا.'],
    sec: [
      { h: ['Ouvrir et annoncer', 'الافتتاح وذكر الغرض'],
        p: ['Dites le but dès la première ligne : *I am writing to…* Sans nom connu : *Dear Sir or Madam*. Évitez la traduction de « Je me permets de ».', 'اذكر الغرض في السطر الأول: *I am writing to…* وإذا لم تعرف الاسم: *Dear Sir or Madam*.'],
        t: [['I am writing to ask about your prices.', ['Je vous écris au sujet de vos tarifs.', 'أكتب إليكم للاستفسار عن أسعاركم.']], ['Thank you for your email.', ['Merci de votre message.', 'شكرًا على رسالتك.']], ['Following our call, …', ['Suite à notre appel, …', 'إلحاقًا بمكالمتنا…']]] },
      { h: ['Demander et joindre', 'الطلب والإرفاق'],
        p: ['Politesse : *Could you please…?* ou *I would be grateful if you could…* Pour une pièce jointe : *Please find attached…*', 'بأدب: *Could you please…?* أو *I would be grateful if you could…* وللمرفقات: *Please find attached…*'],
        t: [['Could you please confirm the date?', ['Pourriez-vous confirmer la date ?', 'هل يمكنكم تأكيد التاريخ؟']], ['Please find attached the report.', ['Veuillez trouver le rapport ci-joint.', 'تجدون التقرير مرفقًا.']], ['I would be grateful if you could reply by Friday.', ['Je vous serais reconnaissant de répondre avant vendredi.', 'أكون ممتنًا لو رددتم قبل الجمعة.']]] },
      { h: ['Problème et conclusion', 'المشكلة والختام'],
        p: ['S’excuser : *We apologise for the delay*. Conclure : *I look forward to hearing from you*. Après *look forward to*, toujours *-ing*.', 'للاعتذار: *We apologise for the delay*. وللختام: *I look forward to hearing from you*. وبعد *look forward to* نستعمل دائمًا *-ing*.'],
        t: [['We apologise for the delay.', ['Nous vous prions d’excuser ce retard.', 'نعتذر عن التأخير.']], ['I look forward to hearing from you.', ['Dans l’attente de votre réponse.', 'في انتظار ردكم.']], ['Yours sincerely', ['Veuillez agréer mes salutations', 'وتفضلوا بقبول فائق الاحترام']]] }],
    dialogue: [['A', 'Did you reply to the client?', ['As-tu répondu au client ?', 'هل رددت على الزبون؟']], ['B', 'Yes. I apologised for the delay and attached the invoice.', ['Oui. Je me suis excusé du retard et j’ai joint la facture.', 'نعم. اعتذرت عن التأخير وأرفقت الفاتورة.']], ['A', 'Did you ask them to confirm?', ['Leur as-tu demandé de confirmer ?', 'هل طلبت منهم التأكيد؟']], ['B', 'I did. I look forward to hearing from them.', ['Oui. J’attends leur réponse.', 'نعم. أنتظر ردهم.']]],
    oral: ['Could you please confirm the date?', 'We apologise for the delay.', 'I look forward to hearing from you.'],
    exo: [
      { q: 'I look forward to ___ you.', o: ['meeting', 'meet', 'met'], w: ['*to* est ici une préposition : *-ing*.', '*to* هنا حرف جر: *-ing*.'] },
      { q: ['Annoncer une pièce jointe :', 'الإشارة إلى مرفق:'], o: ['Please find attached…', 'I joint you…', 'Here is joined…'], w: ['*attached* = ci-joint.', '*attached* تعني مرفق.'] },
      { q: ['La demande la plus polie :', 'الطلب الأكثر أدبًا:'], o: ['Could you please send it?', 'Send it now.', 'You must send it.'], w: ['*Could you please*.', '*Could you please*.'] },
      { ordre: 'Thank you for your email', q: ['« Merci de votre message. »', '«شكرًا على رسالتك.»'], w: ['*thank you for*.', '*thank you for*.'] },
      { ecrit: ['We apologise for the delay', 'We apologize for the delay'], q: ['Écrivez : « Nous nous excusons du retard ».', 'اكتب: «نعتذر عن التأخير».'], w: ['*apologise for* + nom.', '*apologise for* ثم اسم.'] }] }],
  examen: [
    { q: 'If I ___ his number, I would call him.', o: ['had', 'have', 'would have'] }, { q: 'The results ___ next week.', o: ['will be announced', 'will announce', 'are announce'] }, { q: 'She ___ us that she was leaving.', o: ['told', 'said', 'explained'] },
    { q: '___ he was ill, he came to work.', o: ['Although', 'Despite', 'However'] }, { q: 'I look forward to ___ from you.', o: ['hearing', 'hear', 'heard'] }, { q: 'I wish I ___ to that meeting last week.', o: ['had gone', 'went', 'would go'] },
    { q: 'He asked me what I ___.', o: ['wanted', 'did want', 'do want'] }, { q: 'We’re having the office ___.', o: ['painted', 'paint', 'painting'] },
    { ecoute: 'I was told the flight had been cancelled.', o: [['On m’a annoncé l’annulation', 'أُبلغت بالإلغاء'], ['J’ai annulé le vol', 'ألغيت الرحلة'], ['Le vol est à l’heure', 'الرحلة في موعدها']] }, { ordre: 'If I were you I would accept', q: ['« À votre place, j’accepterais. »', '«لو كنت مكانك لقبلت.»'] }],
  examenOral: ['If I had more time, I would learn Spanish.', 'I was told to wait here.', 'She asked me where I worked.', 'We arrived on time despite the traffic.', 'I look forward to hearing from you.']
});

;
// Modules 2 des classes B1 et B2.
// Écriture compacte des cours, transformée au même format que les autres.
// M id|niveau|titre|ar|sous-titre|ar  Y id (module déjà créé)  V avis|ar  L id|titre|ar  A id (leçon à compléter)  B but|ar  S titre|ar  P règle|ar
// t en|fr|ar  D voix|en|fr|ar  O phrase orale  T oral de l'examen
// Q question|juste|faux|faux|fr|ar   C (question traduite) fr|ar|juste|faux|faux|fr|ar   R phrase à ordonner|consigne|ar|fr|ar   E écoute|juste|faux|faux|fr|ar   W réponses;…|consigne|ar|fr|ar   X = exercice d'examen
window.COURS = window.COURS || [];
window.lisCours = texte => {
  let c = null, le = null; const opt = x => x.includes(';') ? x.split(';') : x;
  const exo = (k, p) => k === 'Q' ? { q: p[0], o: p.slice(1, 4), w: [p[4], p[5]] } : k === 'C' ? { q: [p[0], p[1]], o: p.slice(2, 5).map(opt), w: [p[5], p[6]] } : k === 'R' ? { ordre: p[0], q: [p[1], p[2]], w: [p[3], p[4]] } : k === 'E' ? { ecoute: p[0], o: p.slice(1, 4).map(opt), w: [p[4], p[5]] } : { ecrit: p[0].split(';'), q: [p[1], p[2]], w: [p[3], p[4]] };
  for (const l of texte.trim().split('\n')) {
    const k = l.slice(0, l.indexOf(' ')), p = l.slice(k.length + 1).split('|');
    if (k === 'M') COURS.push(c = { id: p[0], niv: p[1], titre: [p[2], p[3]], sous: [p[4], p[5]], lecons: [], examen: [], examenOral: [] });
    else if (k === 'Y') c = COURS.find(x => x.id === p[0]); else if (k === 'V') c.avis = p;
    else if (k === 'L') c.lecons.push(le = { id: p[0], titre: [p[1], p[2]], but: null, sec: [], dialogue: [], oral: [], exo: [] });
    else if (k === 'A') for (const x of COURS) le = x.lecons.find(y => y.id === p[0]) || le;
    else if (k === 'B') le.but = p; else if (k === 'S') le.sec.push({ h: p, p: null, t: [] }); else if (k === 'P') le.sec[le.sec.length - 1].p = p; else if (k === 't') le.sec[le.sec.length - 1].t.push([p[0], [p[1], p[2]]]);
    else if (k === 'D') le.dialogue.push([p[0], p[1], [p[2], p[3]]]); else if (k === 'O') le.oral.push(p[0]); else if (k === 'T') c.examenOral = p;
    else if (k[0] === 'X') c.examen.push(exo(k[1], p)); else le.exo.push(exo(k, p));
  }
};
lisCours(`M b1m2|B1|Classe B1 · Module 2|المستوى B1 · الوحدة 2|Raconter, proposer, réclamer et expliquer pourquoi|الحكاية والاقتراح والشكوى وشرح الأسباب
L b1m2-1|Raconter une histoire|رواية قصة
B Raconter ce qui vous est arrivé, dans l’ordre et avec du suspense.|أن تحكي ما حدث لك بالترتيب وبتشويق.
S Poser le décor|تهيئة المشهد
P Commencez par le moment et le lieu, avec *was* ou *were* + *-ing* : ce qui était en train de se passer.|ابدأ بالزمان والمكان مع *was* أو *were* والفعل مع *-ing*: ما كان يجري.
t It was late and it was raining.|Il était tard et il pleuvait.|كان الوقت متأخرًا وكانت تمطر.
t I was walking home.|Je rentrais à pied.|كنت أمشي إلى البيت.
t One day, last summer, …|Un jour, l’été dernier, …|ذات يوم في الصيف الماضي، …
S Faire avancer l’histoire|تسلسل الأحداث
P Les événements sont au passé simple. Reliez-les : *first, then, after that, finally*.|الأحداث في الماضي البسيط. اربط بينها: *first, then, after that, finally*.
t First, I heard a noise.|D’abord, j’ai entendu un bruit.|أولًا سمعت صوتًا.
t Then I saw a light.|Ensuite, j’ai vu une lumière.|ثم رأيت ضوءًا.
t Finally, I opened the door.|Finalement, j’ai ouvert la porte.|وأخيرًا فتحت الباب.
S Créer la surprise|خلق المفاجأة
P *Suddenly* annonce une surprise. *Luckily* et *unfortunately* disent si c’est une bonne ou une mauvaise nouvelle.|*suddenly* تعلن مفاجأة، و*luckily* لخبر سار، و*unfortunately* لخبر سيئ.
t Suddenly, the lights went out.|Soudain, la lumière s’est éteinte.|فجأة انقطع النور.
t Luckily, I had a torch.|Heureusement, j’avais une lampe.|لحسن الحظ كان معي مصباح.
t Unfortunately, it was broken.|Malheureusement, elle était cassée.|للأسف كان معطلًا.
S Réagir comme un ami|التفاعل مع القصة
P En anglais, celui qui écoute montre son intérêt avec de petites phrases.|في الإنجليزية يُظهر المستمع اهتمامه بعبارات قصيرة.
t Really? What happened next?|Vraiment ? Et ensuite ?|حقًا؟ وماذا حدث بعد ذلك؟
t That’s awful!|C’est affreux !|هذا فظيع!
t You’re joking!|Tu plaisantes !|أنت تمزح!
D A|You look tired. What happened?|Tu as l’air fatigué. Que s’est-il passé ?|تبدو متعبًا. ماذا حدث؟
D B|I was driving home when the car suddenly stopped.|Je rentrais en voiture quand elle s’est soudain arrêtée.|كنت أقود إلى البيت عندما توقفت السيارة فجأة.
D A|Really? What did you do?|Vraiment ? Qu’as-tu fait ?|حقًا؟ ماذا فعلت؟
D B|Luckily, a man stopped and helped me.|Heureusement, un homme s’est arrêté et m’a aidé.|لحسن الحظ توقف رجل وساعدني.
O I was walking home when I heard a noise.
O Suddenly, the lights went out.
O Luckily, a man helped me.
O What happened next?
Q I ___ home when it started to rain.|was walking|walked|am walking|Le décor est au passé continu.|المشهد في الماضي المستمر.
Q ___, the phone rang. We were all surprised.|Suddenly|Finally|First|Une surprise : *suddenly*.|مفاجأة: *suddenly*.
Q We missed the bus. ___, a friend drove us.|Luckily|Unfortunately|Suddenly not|Une bonne nouvelle : *luckily*.|خبر سار: *luckily*.
R After that we called the police .|Remettez dans l’ordre : « Après cela, nous avons appelé la police. »|رتّب: «بعد ذلك اتصلنا بالشرطة.»|Le lien vient en premier.|أداة الربط تأتي أولًا.
E Then I saw a light.|Then I saw a light.|Then I saw a lion.|When I saw a light.|Écoutez bien la fin : *light*.|انتبه للنهاية: *light*.
W What happened next?;What happened next|Écrivez : « Et ensuite, que s’est-il passé ? »|اكتب: «وماذا حدث بعد ذلك؟»|*What* est le sujet : pas de *did*.|*What* هي الفاعل فلا نستعمل *did*.
L b1m2-2|Proposer et organiser une sortie|اقتراح نزهة وتنظيمها
B Faire une proposition, accepter, refuser poliment et fixer un rendez-vous.|أن تقترح وتقبل وترفض بلطف وتحدد موعدًا.
S Proposer|الاقتراح
P Après *Let’s* et *Shall we*, le verbe est nu. Après *How about*, on met *-ing*.|بعد *Let’s* و*Shall we* يأتي الفعل مجردًا، وبعد *How about* نضيف *-ing*.
t Let’s go to the river.|Allons au fleuve.|هيا نذهب إلى النهر.
t Shall we meet at six?|On se retrouve à six heures ?|هل نلتقي في السادسة؟
t How about eating outside?|Et si on mangeait dehors ?|ما رأيك أن نأكل في الخارج؟
S Dire sa préférence|التعبير عن التفضيل
P *I’d rather* + verbe nu = « je préférerais ». *I’d prefer to* + verbe a le même sens.|*I’d rather* مع الفعل المجرد تعني «أفضّل»، و*I’d prefer to* لها المعنى نفسه.
t I’d rather stay at home.|Je préférerais rester à la maison.|أفضّل البقاء في البيت.
t I’d prefer to go on Sunday.|Je préférerais y aller dimanche.|أفضّل الذهاب يوم الأحد.
t Would you rather walk or drive?|Tu préfères marcher ou prendre la voiture ?|هل تفضل المشي أم السيارة؟
S Refuser sans blesser|الرفض بلطف
P Ne dites jamais seulement *No*. Remerciez, donnez une raison, puis proposez autre chose.|لا تقل *No* وحدها. اشكر ثم اذكر السبب ثم اقترح بديلًا.
t I’d love to, but I’m working.|J’aimerais beaucoup, mais je travaille.|أود ذلك لكنني أعمل.
t Can we do it another time?|On peut faire ça une autre fois ?|هل يمكننا فعل ذلك في وقت آخر؟
t Thanks for asking!|Merci d’avoir pensé à moi !|شكرًا على دعوتك!
S Confirmer|التأكيد
P Répétez toujours l’heure et le lieu pour éviter les erreurs.|كرّر دائمًا الوقت والمكان لتجنب الخطأ.
t So, Friday at six, in front of the station.|Donc vendredi à six heures, devant la gare.|إذن الجمعة في السادسة أمام المحطة.
t That works for me.|Ça me va.|هذا يناسبني.
t See you then!|À ce moment-là !|نلتقي حينها!
D A|How about going to the cinema on Friday?|Et si on allait au cinéma vendredi ?|ما رأيك أن نذهب إلى السينما يوم الجمعة؟
D B|I’d love to, but I’m busy on Friday.|J’aimerais beaucoup, mais je suis pris vendredi.|أود ذلك لكنني مشغول يوم الجمعة.
D A|Shall we go on Saturday, then?|On y va samedi, alors ?|هل نذهب السبت إذن؟
D B|That works for me. Let’s meet at seven.|Ça me va. Retrouvons-nous à sept heures.|هذا يناسبني. لنلتقِ في السابعة.
O How about eating outside?
O I’d rather stay at home.
O I’d love to, but I’m working.
O That works for me.
Q How about ___ a taxi?|taking|take|to take|*How about* + *-ing*.|*How about* مع *-ing*.
Q I’d rather ___ here.|wait|to wait|waiting|*I’d rather* + verbe nu.|*I’d rather* مع الفعل المجرد.
C Quelle réponse est la plus polie ?|ما الرد الأكثر لطفًا؟|I’d love to, but I can’t.|No.|I don’t want.|On remercie ou on montre son regret avant de refuser.|نُظهر الأسف قبل الرفض.
R Shall we meet at the station ?|Remettez dans l’ordre : « On se retrouve à la gare ? »|رتّب: «هل نلتقي في المحطة؟»|*Shall we* + verbe nu.|*Shall we* مع الفعل المجرد.
E Would you rather walk or drive?|Would you rather walk or drive?|Would you rather work or drive?|Would you rather walk or dive?|*walk* et *work* se ressemblent : écoutez la voyelle.|*walk* و*work* متشابهتان: انتبه للحركة.
W Let’s go to the river;Let us go to the river|Écrivez avec *Let’s* : « Allons au fleuve. »|اكتب مع *Let’s*: «هيا نذهب إلى النهر.»|*Let’s* + verbe nu.|*Let’s* مع الفعل المجرد.
L b1m2-3|Se plaindre et réclamer poliment|الشكوى والمطالبة بلطف
B Expliquer un problème et obtenir une solution sans se fâcher.|أن تشرح مشكلة وتحصل على حل دون غضب.
S Commencer en douceur|البداية بلطف
P *I’m afraid* ne veut pas dire « j’ai peur » ici, mais « je suis désolé de le dire ».|*I’m afraid* هنا لا تعني «أنا خائف» بل «يؤسفني أن أقول».
t I’m afraid there’s a problem.|Je suis désolé, il y a un problème.|يؤسفني أن هناك مشكلة.
t I’d like to make a complaint.|Je voudrais faire une réclamation.|أود تقديم شكوى.
t Could I speak to the manager?|Puis-je parler au responsable ?|هل يمكنني التحدث إلى المدير؟
S Décrire le problème|وصف المشكلة
P *It doesn’t work* = cela ne fonctionne pas. *It’s missing* = il manque.|*It doesn’t work* تعني لا يعمل، و*It’s missing* تعني ناقص.
t The screen doesn’t work.|L’écran ne marche pas.|الشاشة لا تعمل.
t One part is missing.|Il manque une pièce.|هناك قطعة ناقصة.
t This isn’t what I ordered.|Ce n’est pas ce que j’ai commandé.|هذا ليس ما طلبته.
S Demander une solution|طلب الحل
P Dites clairement ce que vous voulez : réparer, échanger ou rembourser.|قل بوضوح ما تريد: إصلاح أو استبدال أو استرداد.
t Could you repair it?|Pourriez-vous le réparer ?|هل يمكنك إصلاحه؟
t I’d like to exchange it.|Je voudrais l’échanger.|أود استبداله.
t Can I have a refund?|Puis-je être remboursé ?|هل يمكنني استرداد المال؟
S Rester ferme et poli|الحزم مع اللطف
P Répétez votre demande calmement. *I understand, but…* montre que vous écoutez.|كرّر طلبك بهدوء. *I understand, but…* تُظهر أنك تستمع.
t I understand, but I need it today.|Je comprends, mais j’en ai besoin aujourd’hui.|أفهم ذلك لكنني أحتاجه اليوم.
t How long will it take?|Combien de temps cela prendra-t-il ?|كم سيستغرق ذلك؟
t Thank you for your help.|Merci de votre aide.|شكرًا على مساعدتك.
D A|Good morning. How can I help you?|Bonjour. Comment puis-je vous aider ?|صباح الخير. كيف أساعدك؟
D B|I’m afraid this phone doesn’t work.|Je suis désolé, ce téléphone ne marche pas.|يؤسفني أن هذا الهاتف لا يعمل.
D A|I’m sorry. Do you have the receipt?|Je suis désolé. Avez-vous le reçu ?|أعتذر. هل لديك الإيصال؟
D B|Yes, here it is. Can I have a refund?|Oui, le voici. Puis-je être remboursé ?|نعم، تفضل. هل يمكنني استرداد المال؟
O I’m afraid there’s a problem.
O The screen doesn’t work.
O I’d like to exchange it.
O Can I have a refund?
C Que veut dire *I’m afraid it’s broken* ?|ما معنى *I’m afraid it’s broken*؟|Désolé, c’est cassé.;آسف، إنه مكسور.|J’ai peur de le casser.;أخاف أن أكسره.|Ce n’est pas cassé.;ليس مكسورًا.|Ici, *I’m afraid* adoucit une mauvaise nouvelle.|هنا تلطّف *I’m afraid* الخبر السيئ.
Q This isn’t what I ___.|ordered|order it|was order|« Ce que j’ai commandé » : passé simple.|«ما طلبته»: ماضٍ بسيط.
Q One button is ___.|missing|miss|missed it|*to be missing* = manquer.|*to be missing* تعني ناقص.
R How long will it take ?|Remettez dans l’ordre : « Combien de temps cela prendra-t-il ? »|رتّب: «كم سيستغرق ذلك؟»|*How long* + *will* + sujet + verbe.|*How long* ثم *will* ثم الفاعل ثم الفعل.
E Can I have a refund?|Can I have a refund?|Can I have a reply?|Can I have a friend?|*refund* = remboursement.|*refund* تعني استرداد المال.
W The screen doesn’t work;The screen does not work|Écrivez : « L’écran ne marche pas. »|اكتب: «الشاشة لا تعمل.»|*the screen* = *it* → *doesn’t*.|*the screen* تعني *it* فنستعمل *doesn’t*.
L b1m2-4|Décrire les gens|وصف الناس
B Parler de l’apparence et du caractère sans confondre *like* et *look like*.|أن تصف المظهر والطباع دون الخلط بين *like* و*look like*.
S Trois questions différentes|ثلاثة أسئلة مختلفة
P *What does he look like?* = son physique. *What is he like?* = son caractère. *What does he like?* = ses goûts.|*What does he look like?* عن المظهر، و*What is he like?* عن الطباع، و*What does he like?* عمّا يحب.
t What does she look like?|À quoi ressemble-t-elle ?|كيف يبدو شكلها؟
t What is she like?|Comment est-elle (de caractère) ?|كيف طباعها؟
t What does she like?|Qu’est-ce qu’elle aime ?|ماذا تحب؟
S L’apparence|المظهر
P *Be* pour la taille, *have* pour les cheveux et les yeux, *wear* pour les vêtements.|*be* للطول، و*have* للشعر والعينين، و*wear* للملابس.
t He is tall and slim.|Il est grand et mince.|هو طويل ونحيف.
t She has short hair and brown eyes.|Elle a les cheveux courts et les yeux marron.|لديها شعر قصير وعينان بنيتان.
t He wears glasses.|Il porte des lunettes.|يرتدي نظارات.
S Le caractère|الطباع
P Avec *a bit*, une critique devient plus douce.|مع *a bit* تصبح الملاحظة ألطف.
t She is kind and patient.|Elle est gentille et patiente.|هي لطيفة وصبورة.
t He can be a bit shy.|Il peut être un peu timide.|قد يكون خجولًا قليلًا.
t You can trust her.|On peut lui faire confiance.|يمكنك الوثوق بها.
S Donner une impression|إعطاء انطباع
P *Look* + adjectif, *look like* + nom. *Seem* = sembler.|*look* مع الصفة، و*look like* مع الاسم. و*seem* تعني يبدو.
t You look tired.|Tu as l’air fatigué.|تبدو متعبًا.
t He looks like his father.|Il ressemble à son père.|يشبه أباه.
t They seem happy.|Ils semblent heureux.|يبدون سعداء.
D A|I’m meeting your cousin at the airport. What does he look like?|Je vais chercher ton cousin à l’aéroport. À quoi ressemble-t-il ?|سأستقبل ابن عمك في المطار. كيف يبدو؟
D B|He’s tall, he has a beard and he wears glasses.|Il est grand, il a une barbe et porte des lunettes.|هو طويل وله لحية ويرتدي نظارات.
D A|And what is he like?|Et comment est-il ?|وكيف طباعه؟
D B|He’s a bit quiet, but very funny.|Il est un peu réservé, mais très drôle.|هادئ قليلًا لكنه مضحك جدًا.
O What does she look like?
O He has a beard and he wears glasses.
O She is kind and patient.
O You look tired.
C On vous demande *What is she like?* Que répondez-vous ?|سُئلت: *What is she like?* فبماذا تجيب؟|She’s very kind.|She likes tea.|She’s tall.|La question porte sur le caractère.|السؤال عن الطباع.
Q He looks ___ his brother.|like|as|same|*look like* + nom.|*look like* يليها اسم.
Q You ___ sad today.|look|look like|are look|*look* + adjectif, sans *like*.|*look* مع الصفة دون *like*.
Q She ___ long hair.|has|is|does|Les cheveux : *have*.|الشعر مع *have*.
E They seem happy.|They seem happy.|They seem angry.|They see a happy.|*seem* + adjectif.|*seem* مع الصفة.
W He wears glasses|Écrivez : « Il porte des lunettes. »|اكتب: «يرتدي نظارات.»|*he* → *wears*, et *glasses* est toujours au pluriel.|مع *he* نقول *wears*، و*glasses* جمع دائمًا.
L b1m2-5|Expliquer pourquoi : cause et but|شرح السبب والغرض
B Relier vos idées pour expliquer une cause, un but ou un contraste.|أن تربط أفكارك لشرح سبب أو غرض أو تناقض.
S La cause|السبب
P *Because* + phrase complète. *Because of* + nom.|*because* تليها جملة، و*because of* يليها اسم.
t I stayed because it was raining.|Je suis resté parce qu’il pleuvait.|بقيت لأنها كانت تمطر.
t I stayed because of the rain.|Je suis resté à cause de la pluie.|بقيت بسبب المطر.
t That’s why I’m late.|C’est pour cela que je suis en retard.|لهذا السبب تأخرت.
S La conséquence|النتيجة
P *So* + adjectif ou *such a* + nom, puis *that*.|*so* مع الصفة، أو *such a* مع الاسم، ثم *that*.
t It was so hot that we stopped.|Il faisait si chaud que nous nous sommes arrêtés.|كان الجو حارًا لدرجة أننا توقفنا.
t It was such a hot day!|C’était une journée si chaude !|كان يومًا حارًا جدًا!
t I was ill, so I went home.|J’étais malade, alors je suis rentré.|كنت مريضًا فعدت إلى البيت.
S Le but|الغرض
P *To* + verbe suffit souvent. *So that* + phrase quand il y a un autre sujet.|غالبًا يكفي *to* مع الفعل، و*so that* تليها جملة إذا تغير الفاعل.
t I called to say thank you.|J’ai appelé pour dire merci.|اتصلت لأقول شكرًا.
t Speak slowly so that I can understand.|Parlez lentement pour que je comprenne.|تكلم ببطء حتى أفهم.
t She works hard in order to succeed.|Elle travaille dur afin de réussir.|تعمل بجد كي تنجح.
S Le contraste|التناقض
P *Although* + phrase. *Despite* + nom. *However* commence une nouvelle phrase.|*although* تليها جملة، و*despite* يليها اسم، و*however* تبدأ جملة جديدة.
t Although he was tired, he helped us.|Bien qu’il soit fatigué, il nous a aidés.|رغم أنه كان متعبًا ساعدنا.
t We went out despite the wind.|Nous sommes sortis malgré le vent.|خرجنا رغم الريح.
t It’s expensive. However, it’s very good.|C’est cher. Cependant, c’est très bon.|إنه غالٍ. ومع ذلك فهو جيد جدًا.
D A|Why didn’t you come yesterday?|Pourquoi n’es-tu pas venu hier ?|لماذا لم تأتِ أمس؟
D B|Because of the traffic. It was so bad that I went back.|À cause de la circulation. C’était si terrible que j’ai fait demi-tour.|بسبب الازدحام. كان سيئًا لدرجة أنني رجعت.
D A|Although it was late, we waited for you.|Même s’il était tard, nous t’avons attendu.|رغم أن الوقت كان متأخرًا انتظرناك.
D B|I’m sorry. I called to tell you, but nobody answered.|Je suis désolé. J’ai appelé pour te prévenir, mais personne n’a répondu.|أعتذر. اتصلت لأخبرك لكن لم يجب أحد.
O I stayed at home because of the rain.
O It was so hot that we stopped.
O Speak slowly so that I can understand.
O Although he was tired, he helped us.
Q We were late ___ the traffic.|because of|because|so|Un nom suit : *because of*.|يليها اسم: *because of*.
Q It was ___ a good film!|such|so|very|*such a* + adjectif + nom.|*such a* مع الصفة والاسم.
Q ___ it was cold, they swam.|Although|Despite|However|Une phrase suit : *although*.|تليها جملة: *although*.
Q I came ___ you.|to help|for help|for helping|Le but : *to* + verbe.|الغرض: *to* مع الفعل.
R That is why I am late .|Remettez dans l’ordre : « C’est pour cela que je suis en retard. »|رتّب: «لهذا السبب أنا متأخر.»|*That is why* + phrase normale.|*That is why* تليها جملة عادية.
W I was ill, so I went home;I was ill so I went home;I was sick, so I went home;I was sick so I went home|Écrivez avec *so* : « J’étais malade, alors je suis rentré. »|اكتب مع *so*: «كنت مريضًا فعدت إلى البيت.»|*ill* ou *sick*, puis *so*.|*ill* أو *sick* ثم *so*.
T I was walking home when I heard a noise.|How about going to the river on Sunday?|I’m afraid the screen doesn’t work.|She has short hair and she is very kind.|Although it was late, we waited for you.
XQ While we ___, the lights went out.|were eating|ate|eat|Le décor est au passé continu.|المشهد في الماضي المستمر.
XQ How about ___ at seven?|meeting|meet|to meet|*How about* + *-ing*.|*How about* مع *-ing*.
XQ I’d rather ___ by train.|go|to go|going|*I’d rather* + verbe nu.|*I’d rather* مع الفعل المجرد.
XQ He looks ___ his uncle.|like|as|that|*look like* + nom.|*look like* يليها اسم.
XQ They stayed at home ___ the storm.|because of|because|although|Un nom suit.|يليها اسم.
XQ It was so expensive ___ I didn’t buy it.|that|than|as|*so… that*.|*so… that*.
XR This is not what I ordered .|Remettez dans l’ordre : « Ce n’est pas ce que j’ai commandé. »|رتّب: «هذا ليس ما طلبته.»|*what I ordered* : ordre normal.|*what I ordered*: ترتيب عادي.
XE What does she look like?|What does she look like?|What does she like?|What is she like?|*look like* = l’apparence.|*look like* تعني المظهر.
XW Can I have a refund?;Can I have a refund;Could I have a refund?;Could I have a refund|Écrivez : « Puis-je être remboursé ? »|اكتب: «هل يمكنني استرداد المال؟»|*refund* = remboursement.|*refund* تعني استرداد المال.
M b2m2|B2|Classe B2 · Module 2|المستوى B2 · الوحدة 2|Comprendre l’anglais naturel, convaincre et parler avec précision|فهم الإنجليزية الطبيعية والإقناع والتحدث بدقة
L b2m2-1|Comprendre l’anglais rapide|فهم الإنجليزية السريعة
B Reconnaître les mots que les anglophones avalent quand ils parlent vite.|أن تتعرف على الكلمات التي يختصرها الناطقون عند التحدث بسرعة.
S Les formes avalées|الصيغ المختصرة
P À l’oral, *going to* devient *gonna*, *want to* devient *wanna*, *got to* devient *gotta*. Comprenez-les, mais ne les écrivez pas dans un texte sérieux.|في الكلام تصبح *going to* ‏*gonna*، و*want to* ‏*wanna*، و*got to* ‏*gotta*. افهمها لكن لا تكتبها في نص رسمي.
t I’m gonna call you.|Je vais t’appeler.|سأتصل بك.
t Do you wanna come?|Tu veux venir ?|هل تريد أن تأتي؟
t I gotta go.|Il faut que j’y aille.|يجب أن أذهب.
S Les mots collés|الكلمات الملتصقة
P Une consonne finale se colle à la voyelle qui suit : *an apple* s’entend « a-napple ».|الحرف الساكن الأخير يلتصق بالحركة التالية: *an apple* تُسمع «a-napple».
t Turn it off.|Éteins-le.|أطفئه.
t Pick it up.|Ramasse-le.|التقطه.
t What are you up to?|Qu’est-ce que tu fais de beau ?|ماذا تفعل؟
S Les petits mots faibles|الكلمات الضعيفة
P *Of, to, and, for, can* se prononcent très vite. On entend surtout les mots importants.|*of, to, and, for, can* تُنطق بسرعة شديدة، ونسمع أساسًا الكلمات المهمة.
t a cup of tea|une tasse de thé|كوب من الشاي
t I can do it.|Je peux le faire.|أستطيع فعل ذلك.
t bread and butter|du pain et du beurre|خبز وزبدة
S Que faire si l’on perd le fil ?|ماذا تفعل إذا لم تفهم؟
P Ne dites pas *What?* tout seul, c’est brusque. Demandez poliment et précisément.|لا تقل *What?* وحدها فهي فظة. اسأل بلطف ودقة.
t Sorry, I didn’t catch that.|Pardon, je n’ai pas saisi.|عذرًا، لم ألتقط ذلك.
t Could you say that again, please?|Pourriez-vous répéter ?|هل يمكنك إعادة ذلك من فضلك؟
t Do you mean on Friday?|Vous voulez dire vendredi ?|هل تقصد يوم الجمعة؟
D A|Hey, what are you up to tonight?|Salut, tu fais quoi ce soir ?|مرحبًا، ماذا ستفعل الليلة؟
D B|Nothing much. Do you wanna watch the match?|Pas grand-chose. Tu veux regarder le match ?|لا شيء مهم. هل تريد مشاهدة المباراة؟
D A|Sorry, I didn’t catch that.|Pardon, je n’ai pas saisi.|عذرًا، لم أسمع جيدًا.
D B|The match! It’s gonna start at eight.|Le match ! Il commence à huit heures.|المباراة! ستبدأ في الثامنة.
O Sorry, I didn’t catch that.
O Could you say that again, please?
O What are you up to tonight?
O Turn it off, please.
C Que veut dire *I gotta go* ?|ما معنى *I gotta go*؟|Je dois partir.;يجب أن أذهب.|Je suis parti.;لقد ذهبت.|Je veux rester.;أريد البقاء.|*gotta* = *have got to* = devoir.|*gotta* تعني *have got to* أي يجب.
C Dans un courriel professionnel, on écrit…|في رسالة عمل نكتب…|I am going to send the report.|I’m gonna send the report.|I gonna send the report.|*gonna* reste à l’oral.|*gonna* للكلام فقط.
Q Sorry, I didn’t ___ that.|catch|take|keep|*catch* = saisir ce qui est dit.|*catch* تعني التقاط الكلام.
E Pick it up.|Pick it up.|Pick a cup.|Pack it up.|Les trois mots se collent.|تلتصق الكلمات الثلاث.
E I can do it.|I can do it.|I can’t do it.|I can use it.|*can* est faible, *can’t* est fort et long.|*can* ضعيفة أما *can’t* فقوية وطويلة.
W Could you say that again?;Could you say that again, please?;Could you say that again please|Écrivez : « Pourriez-vous répéter cela ? »|اكتب: «هل يمكنك إعادة ذلك؟»|*say that again* = répéter.|*say that again* تعني الإعادة.
L b2m2-2|Convaincre et négocier|الإقناع والتفاوض
B Défendre votre idée, trouver un compromis et conclure.|أن تدافع عن فكرتك وتصل إلى حل وسط وتختم الاتفاق.
S Avancer un argument|تقديم حجة
P Annoncez l’avantage pour l’autre, pas pour vous.|اذكر الفائدة للطرف الآخر لا لنفسك.
t The main advantage is the price.|Le principal avantage est le prix.|الميزة الرئيسية هي السعر.
t This would save you time.|Cela vous ferait gagner du temps.|هذا سيوفر وقتك.
t Let me give you an example.|Laissez-moi vous donner un exemple.|دعني أعطيك مثالًا.
S Répondre à une objection|الرد على اعتراض
P Reconnaissez d’abord, puis nuancez : *I see your point, but…*|اعترف أولًا ثم وضّح: *I see your point, but…*
t I see your point, but the quality is better.|Je comprends, mais la qualité est meilleure.|أفهم وجهة نظرك لكن الجودة أفضل.
t That’s true. On the other hand, …|C’est vrai. D’un autre côté, …|هذا صحيح. ومن ناحية أخرى، …
t What if we paid half now?|Et si nous payions la moitié maintenant ?|ماذا لو دفعنا النصف الآن؟
S Poser une condition|وضع شرط
P *As long as* et *provided that* = « à condition que ». Le verbe qui suit est au présent.|*as long as* و*provided that* تعنيان «بشرط أن»، والفعل بعدهما في المضارع.
t We accept, as long as you deliver on time.|Nous acceptons, à condition que vous livriez à temps.|نقبل بشرط أن تسلّموا في الموعد.
t I’ll sign, provided that the price stays the same.|Je signerai si le prix reste le même.|سأوقع بشرط أن يبقى السعر نفسه.
t That’s our best offer.|C’est notre meilleure offre.|هذا أفضل عرض لدينا.
S Conclure|الختام
P Résumez l’accord à voix haute avant de vous quitter.|لخّص الاتفاق بصوت عالٍ قبل المغادرة.
t So we agree on the price.|Nous sommes donc d’accord sur le prix.|إذن نحن متفقون على السعر.
t It’s a deal.|Marché conclu.|اتفقنا.
t I’ll put it in writing.|Je le mettrai par écrit.|سأكتب ذلك.
D A|Two hundred is too much for us.|Deux cents, c’est trop pour nous.|مئتان كثير علينا.
D B|I see your point, but this model lasts ten years.|Je comprends, mais ce modèle dure dix ans.|أفهم وجهة نظرك لكن هذا الطراز يدوم عشر سنوات.
D A|What if we bought three of them?|Et si nous en achetions trois ?|ماذا لو اشترينا ثلاثة؟
D B|Then I can offer ten percent off. Is it a deal?|Alors je peux offrir dix pour cent de remise. Marché conclu ?|إذن يمكنني تقديم خصم عشرة بالمئة. هل اتفقنا؟
O I see your point, but the quality is better.
O What if we paid half now?
O We accept, as long as you deliver on time.
O So we agree on the price.
Q What if we ___ more?|ordered|will order|ordering|Proposition imaginaire : passé après *what if*.|اقتراح خيالي: ماضٍ بعد *what if*.
Q We agree, as long as you ___ on time.|pay|will pay|paid will|Présent après *as long as*.|مضارع بعد *as long as*.
Q I see your ___, but it’s risky.|point|idea of|think|Expression figée : *I see your point*.|عبارة ثابتة: *I see your point*.
C Quelle phrase aide à négocier ?|أي جملة تساعد على التفاوض؟|That’s true. On the other hand, it lasts longer.|You are wrong.|No, never.|On reconnaît, puis on nuance.|نعترف ثم نوضح.
R Let me give you an example .|Remettez dans l’ordre : « Laissez-moi vous donner un exemple. »|رتّب: «دعني أعطيك مثالًا.»|*let me* + verbe nu.|*let me* مع الفعل المجرد.
W It’s a deal;It is a deal|Écrivez : « Marché conclu. »|اكتب: «اتفقنا.»|Expression figée.|عبارة ثابتة.
L b2m2-3|Faire faire, laisser faire|جعل شخص يفعل شيئًا
B Utiliser *make*, *let*, *have* et *get* sans vous tromper.|أن تستعمل *make* و*let* و*have* و*get* دون خطأ.
S Make : obliger|الإجبار: make
P *Make* + personne + verbe nu : on oblige, ou on provoque une réaction.|*make* ثم الشخص ثم الفعل المجرد: للإجبار أو إثارة رد فعل.
t He made me wait.|Il m’a fait attendre.|جعلني أنتظر.
t This film makes me cry.|Ce film me fait pleurer.|هذا الفيلم يجعلني أبكي.
t You can’t make me go.|Tu ne peux pas m’obliger à y aller.|لا يمكنك إجباري على الذهاب.
S Let : permettre|السماح: let
P *Let* + personne + verbe nu. Avec *allow*, il faut *to*.|*let* ثم الشخص ثم الفعل المجرد. أما *allow* فتحتاج إلى *to*.
t Let me explain.|Laissez-moi expliquer.|دعني أشرح.
t My parents let me drive.|Mes parents me laissent conduire.|يسمح لي والداي بالقيادة.
t They allowed us to enter.|Ils nous ont permis d’entrer.|سمحوا لنا بالدخول.
S Have something done|جعل غيرك يقوم بالعمل
P Quand quelqu’un d’autre fait le travail pour vous : *have* + chose + participe passé.|عندما يقوم شخص آخر بالعمل لك: *have* ثم الشيء ثم التصريف الثالث.
t I had my hair cut.|Je me suis fait couper les cheveux.|قصصت شعري (عند الحلاق).
t We’re having the roof repaired.|Nous faisons réparer le toit.|نقوم بإصلاح السقف (بواسطة عامل).
t She had her phone stolen.|Elle s’est fait voler son téléphone.|سُرق هاتفها.
S Get : convaincre|الإقناع: get
P *Get* + personne + *to* + verbe : on y arrive, souvent avec un effort.|*get* ثم الشخص ثم *to* مع الفعل: ننجح في إقناعه.
t I got him to apologise.|J’ai réussi à le faire s’excuser.|أقنعته بالاعتذار.
t Can you get her to call me?|Tu peux faire en sorte qu’elle m’appelle ?|هل يمكنك أن تجعلها تتصل بي؟
t I can’t get the car to start.|Je n’arrive pas à faire démarrer la voiture.|لا أستطيع تشغيل السيارة.
D A|Your car looks new! Did you wash it?|Ta voiture a l’air neuve ! Tu l’as lavée ?|تبدو سيارتك جديدة! هل غسلتها؟
D B|No, I had it washed this morning.|Non, je l’ai fait laver ce matin.|لا، غسلها لي أحدهم هذا الصباح.
D A|Will your brother let you drive it to Dosso?|Ton frère te laissera la conduire jusqu’à Dosso ?|هل سيسمح لك أخوك بقيادتها إلى دوسو؟
D B|I hope so. I’ll get him to say yes.|J’espère. Je vais réussir à le convaincre.|آمل ذلك. سأقنعه بالموافقة.
O He made me wait for an hour.
O Let me explain.
O I had my hair cut yesterday.
O I got him to say yes.
Q My boss made me ___ late.|stay|to stay|staying|*make* + personne + verbe nu.|*make* ثم الشخص ثم الفعل المجرد.
Q They allowed us ___ early.|to leave|leave|leaving|*allow* + personne + *to*.|*allow* ثم الشخص ثم *to*.
Q I had my watch ___.|repaired|repair|to repair|*have* + chose + participe passé.|*have* ثم الشيء ثم التصريف الثالث.
Q She got them ___ the price.|to lower|lower|lowering of|*get* + personne + *to*.|*get* ثم الشخص ثم *to*.
E Let me explain.|Let me explain.|Let me explore.|Let them explain.|*let me* s’entend « lemme ».|*let me* تُسمع «lemme».
W I had my hair cut|Écrivez : « Je me suis fait couper les cheveux. »|اكتب: «قصصت شعري عند الحلاق.»|*had* + *my hair* + *cut*.|*had* ثم *my hair* ثم *cut*.
L b2m2-4|Make, do, take, have : les bons couples|تلازم الكلمات: make وdo وtake وhave
B Choisir le verbe que les anglophones utilisent vraiment avec chaque nom.|أن تختار الفعل الذي يستعمله الناطقون فعلًا مع كل اسم.
S Make ou do ?|make أم do؟
P *Make* : on crée un résultat. *Do* : on accomplit une tâche.|*make* لصنع نتيجة، و*do* لأداء مهمة.
t make a mistake, make a decision|faire une erreur, prendre une décision|يخطئ، يتخذ قرارًا
t do the housework, do your best|faire le ménage, faire de son mieux|يقوم بأعمال المنزل، يبذل جهده
t make money, do business|gagner de l’argent, faire des affaires|يكسب المال، يمارس التجارة
S Take|take
P *Take* va avec le temps, les transports et beaucoup d’actions prises en main.|*take* مع الوقت والمواصلات وأفعال كثيرة.
t take a photo, take a break|prendre une photo, faire une pause|يلتقط صورة، يأخذ استراحة
t take care of someone|prendre soin de quelqu’un|يعتني بشخص
t take part in a meeting|participer à une réunion|يشارك في اجتماع
S Have|have
P *Have* remplace souvent « prendre » pour les repas et les moments.|*have* تحل محل «يتناول» مع الوجبات واللحظات.
t have breakfast, have a shower|prendre le petit-déjeuner, une douche|يتناول الفطور، يستحم
t have a good time|passer un bon moment|يقضي وقتًا ممتعًا
t have a look|jeter un coup d’œil|يلقي نظرة
S D’autres couples utiles|أزواج أخرى مفيدة
P Apprenez toujours le verbe et le nom ensemble, comme un seul mot.|احفظ الفعل والاسم معًا كأنهما كلمة واحدة.
t pay attention|faire attention|ينتبه
t keep a promise|tenir une promesse|يفي بوعد
t catch a cold|attraper un rhume|يصاب بالزكام
D A|I made a terrible mistake in the report.|J’ai fait une terrible erreur dans le rapport.|ارتكبت خطأ فادحًا في التقرير.
D B|Don’t worry. Let’s have a look.|Ne t’inquiète pas. Jetons un coup d’œil.|لا تقلق. لنلقِ نظرة.
D A|I did my best, but I was too tired.|J’ai fait de mon mieux, mais j’étais trop fatigué.|بذلت جهدي لكنني كنت متعبًا جدًا.
D B|Then take a break. We’ll do it together.|Alors fais une pause. Nous le ferons ensemble.|إذن خذ استراحة. سنفعله معًا.
O I made a mistake in the report.
O Let’s take a break.
O Did you have a good time?
O You should pay attention.
Q Everyone ___ mistakes.|makes|does|takes|*make a mistake*, toujours.|دائمًا *make a mistake*.
Q Can you ___ me a favour?|do|make|take|*do someone a favour*.|نقول *do someone a favour*.
Q Let’s ___ a break.|take|do|make|*take a break* = faire une pause.|*take a break* تعني أخذ استراحة.
Q We ___ breakfast at seven.|have|take up|make up|Repas : *have*.|الوجبات مع *have*.
R You have to keep your promise .|Remettez dans l’ordre : « Tu dois tenir ta promesse. »|رتّب: «يجب أن تفي بوعدك.»|*keep a promise* = tenir une promesse.|*keep a promise* تعني الوفاء بالوعد.
W I did my best|Écrivez : « J’ai fait de mon mieux. »|اكتب: «بذلت جهدي.»|*do your best* → *did my best*.|*do your best* تصبح *did my best*.
L b2m2-5|Parler de chiffres et de tendances|التحدث عن الأرقام والاتجاهات
B Présenter des résultats clairement, à l’oral ou dans un rapport.|أن تعرض النتائج بوضوح شفهيًا أو في تقرير.
S Dire que ça monte ou descend|الارتفاع والانخفاض
P *Rise* et *fall* n’ont pas de complément. *Increase* et *reduce* peuvent en avoir un.|*rise* و*fall* دون مفعول، أما *increase* و*reduce* فقد يأخذان مفعولًا.
t Sales rose last month.|Les ventes ont augmenté le mois dernier.|ارتفعت المبيعات الشهر الماضي.
t The number of visitors fell.|Le nombre de visiteurs a baissé.|انخفض عدد الزوار.
t We reduced our costs.|Nous avons réduit nos coûts.|خفّضنا تكاليفنا.
S Préciser la vitesse|تحديد السرعة
P L’adverbe suit le verbe : *slightly* (un peu), *steadily* (régulièrement), *sharply* (fortement).|يأتي الحال بعد الفعل: *slightly* قليلًا، *steadily* بانتظام، *sharply* بشدة.
t Prices increased slightly.|Les prix ont légèrement augmenté.|ارتفعت الأسعار قليلًا.
t Demand is growing steadily.|La demande croît régulièrement.|الطلب ينمو بانتظام.
t Profits dropped sharply.|Les bénéfices ont fortement chuté.|هبطت الأرباح بشدة.
S Lire les chiffres|قراءة الأرقام
P On dit un point pour la virgule : 2.5 = *two point five*. *Hundred* et *thousand* ne prennent pas de *-s* après un nombre.|نقول *point* للفاصلة: 2.5 هي *two point five*. ولا نضيف *-s* إلى *hundred* و*thousand* بعد عدد.
t two point five percent|deux virgule cinq pour cent|اثنان ونصف بالمئة
t three thousand people|trois mille personnes|ثلاثة آلاف شخص
t a third of the staff|un tiers du personnel|ثلث الموظفين
S Comparer deux périodes|مقارنة فترتين
P *By* = la différence. *To* = le résultat final. *From… to…* = du début à la fin.|*by* للفرق، و*to* للنتيجة، و*from… to…* من البداية إلى النهاية.
t It rose by ten percent.|Cela a augmenté de dix pour cent.|ارتفع بنسبة عشرة بالمئة.
t It rose to sixty percent.|Cela a atteint soixante pour cent.|ارتفع إلى ستين بالمئة.
t compared with last year|par rapport à l’année dernière|مقارنة بالسنة الماضية
D A|How are the results this year?|Comment sont les résultats cette année ?|كيف النتائج هذه السنة؟
D B|Sales rose by eight percent compared with last year.|Les ventes ont augmenté de huit pour cent par rapport à l’an dernier.|ارتفعت المبيعات ثمانية بالمئة مقارنة بالسنة الماضية.
D A|And our costs?|Et nos coûts ?|وتكاليفنا؟
D B|They fell slightly, so we are in a good position.|Ils ont légèrement baissé, nous sommes donc bien placés.|انخفضت قليلًا، لذلك نحن في وضع جيد.
O Sales rose by ten percent.
O Prices increased slightly last month.
O The number of visitors fell sharply.
O It is better compared with last year.
Q The price rose ___ 5 percent, from 100 to 105.|by|to|of|La différence : *by*.|الفرق: *by*.
Q Three ___ people came.|thousand|thousands|thousand of|Pas de *-s* après un nombre.|لا نضيف *-s* بعد عدد.
Q Sales ___ last year. It was bad news.|fell|rose|raised|*fall → fell* = baisser.|*fall → fell* تعني انخفض.
Q Costs dropped ___. It was a huge change.|sharply|slightly|slowly|Un grand changement : *sharply*.|تغير كبير: *sharply*.
E two point five percent|two point five percent|two point nine percent|twenty-five percent|*five* finit par « v », *nine* par « n ».|*five* تنتهي بـ «v» و*nine* بـ «n».
W Prices increased slightly;Prices rose slightly|Écrivez : « Les prix ont légèrement augmenté. »|اكتب: «ارتفعت الأسعار قليلًا.»|Verbe, puis adverbe.|الفعل ثم الحال.
T Could you say that again, please?|I see your point, but the quality is better.|I had my hair cut yesterday.|We made a decision and we did our best.|Sales rose by ten percent last year.
XQ Sorry, I didn’t ___ your name.|catch|take|hold|*catch* = saisir.|*catch* تعني التقاط الكلام.
XQ What if we ___ together?|worked|will work|working|Passé après *what if* pour une idée.|ماضٍ بعد *what if*.
XQ They made him ___ the truth.|tell|to tell|telling|*make* + verbe nu.|*make* مع الفعل المجرد.
XQ I need to have my car ___.|checked|check|to check|*have* + chose + participe.|*have* ثم الشيء ثم التصريف الثالث.
XQ We must ___ a decision today.|make|do|have|*make a decision*.|نقول *make a decision*.
XQ Sales rose ___ 50 to 60.|from|by|at|*from… to…*.|من… إلى…: *from… to…*.
XR Let me give you an example .|Remettez dans l’ordre : « Laissez-moi vous donner un exemple. »|رتّب: «دعني أعطيك مثالًا.»|*let me* + verbe nu.|*let me* مع الفعل المجرد.
XE I got him to say yes.|I got him to say yes.|I told him to say yes.|I got them to say yes.|*got him to* = j’ai réussi à le convaincre.|*got him to* تعني أقنعته.
XW Let me explain|Écrivez : « Laissez-moi expliquer. »|اكتب: «دعني أشرح.»|*let me* + verbe nu, sans *to*.|*let me* مع الفعل المجرد دون *to*.`);

;
// Classes C1 et C2. Même format que cours-a1.js.
window.COURS = window.COURS || [];
COURS.push({
  id: 'c1', niv: 'C1', titre: ['Classe C1 · Module 1', 'المستوى C1 · الوحدة 1'],
  sous: ['S’exprimer avec précision, nuance et force', 'التعبير بدقة وتلوين وقوة'],
  lecons: [
  { id: 'c1-1', titre: ['Refaire le passé', 'إعادة تخيّل الماضي'],
    but: ['Imaginer un autre passé et ses effets.', 'أن تتخيل ماضيًا مختلفًا ونتائجه.'],
    sec: [
      { h: ['Le troisième conditionnel', 'الشرط الثالث'],
        p: ['*If* + *had* + participe, *would have* + participe : *If I had known, I would have called.* Tout est passé, rien ne peut changer. Jamais *would* dans la partie en *if*.', '*if* ثم *had* والتصريف الثالث، ثم *would have* والتصريف الثالث: *If I had known, I would have called.* كل شيء انتهى ولا يمكن تغييره. ولا نضع *would* بعد *if*.'],
        t: [['If I had known, I would have called.', ['Si j’avais su, j’aurais appelé.', 'لو علمت لاتصلت.']], ['If they had left earlier, they wouldn’t have missed it.', ['S’ils étaient partis plus tôt, ils ne l’auraient pas raté.', 'لو غادروا أبكر لما فاتهم.']]] },
      { h: ['Les conditionnels mixtes', 'الشرط المختلط'],
        p: ['Cause passée, effet présent : *If I had studied medicine, I would be a doctor now.* On combine *had* + participe avec *would* + verbe.', 'سبب في الماضي ونتيجة في الحاضر: *If I had studied medicine, I would be a doctor now.*'],
        t: [['If I had saved money, I would be richer now.', ['Si j’avais épargné, je serais plus riche aujourd’hui.', 'لو ادخرت المال لكنت أغنى الآن.']], ['If she weren’t so shy, she would have spoken.', ['Si elle n’était pas si timide, elle aurait parlé.', 'لو لم تكن خجولة لتكلمت.']]] },
      { h: ['Sans if : l’inversion', 'دون if: القلب'],
        p: ['Dans un style soutenu, on supprime *if* et on inverse : *Had I known…*, *Were it not for…*, *Should you need help…*', 'في الأسلوب الرفيع نحذف *if* ونقلب الترتيب: *Had I known…* و*Were it not for…* و*Should you need help…*'],
        t: [['Had I known, I would have come.', ['L’aurais-je su, je serais venu.', 'لو علمت لأتيت.']], ['Should you need help, please call.', ['Si vous avez besoin d’aide, appelez.', 'إذا احتجت إلى مساعدة فاتصل.']], ['Were it not for her, we would have failed.', ['Sans elle, nous aurions échoué.', 'لولاها لفشلنا.']]] }],
    dialogue: [['A', 'Had we checked the figures, we would have seen the error.', ['Si nous avions vérifié les chiffres, nous aurions vu l’erreur.', 'لو راجعنا الأرقام لرأينا الخطأ.']], ['B', 'True, but we wouldn’t have learned anything.', ['Certes, mais nous n’aurions rien appris.', 'صحيح، لكننا ما كنا لنتعلم شيئًا.']], ['A', 'If I hadn’t been so tired, I’d have noticed.', ['Si je n’avais pas été si fatigué, je l’aurais remarqué.', 'لو لم أكن متعبًا هكذا للاحظت.']], ['B', 'Should it happen again, we’ll be ready.', ['Si cela se reproduit, nous serons prêts.', 'إذا تكرر الأمر فسنكون مستعدين.']]],
    oral: ['If I had known, I would have called.', 'Had I seen it, I would have told you.', 'Should you need help, please call me.'],
    exo: [
      { q: 'If she ___ earlier, she would have caught the train.', o: ['had left', 'would have left', 'left'], w: ['Pas de *would* après *if*.', 'لا *would* بعد *if*.'] },
      { q: '___ I known, I would have helped.', o: ['Had', 'If', 'Have'], w: ['Inversion : *Had I known*.', 'قلب: *Had I known*.'] },
      { q: 'If I had taken that job, I ___ in London now.', o: ['would be', 'would have been', 'had been'], w: ['Effet présent : *would be*.', 'نتيجة في الحاضر: *would be*.'] },
      { ordre: 'Should you need help please call', q: ['« Si vous avez besoin d’aide, appelez. »', '«إذا احتجت إلى مساعدة فاتصل.»'], w: ['*Should* remplace *if*.', '*Should* تحل محل *if*.'] },
      { ecoute: 'If he had listened, we wouldn’t be here.', o: [['Il n’a pas écouté', 'لم يستمع'], ['Il a écouté', 'استمع'], ['Il va écouter', 'سيستمع']], w: ['L’irréel dit le contraire des faits.', 'الافتراض عكس الواقع.'] }] },
  { id: 'c1-2', titre: ['Insister avec élégance', 'التأكيد بأناقة'],
    but: ['Mettre un mot en valeur par la structure.', 'أن تبرز كلمة عن طريق بناء الجملة.'],
    sec: [
      { h: ['L’inversion négative', 'القلب بعد النفي'],
        p: ['Quand *never, rarely, not only, no sooner* ouvrent la phrase, on inverse comme dans une question : *Never have I seen such a crowd.*', 'عندما تبدأ الجملة بـ *never, rarely, not only, no sooner* نقلب الترتيب كما في السؤال: *Never have I seen such a crowd.*'],
        t: [['Never have I seen such a crowd.', ['Jamais je n’ai vu une telle foule.', 'لم أرَ قط حشدًا كهذا.']], ['Not only did he come, but he also helped.', ['Non seulement il est venu, mais il a aidé.', 'لم يأتِ فحسب بل ساعد أيضًا.']], ['No sooner had I sat down than the phone rang.', ['À peine étais-je assis que le téléphone a sonné.', 'ما إن جلست حتى رن الهاتف.']]] },
      { h: ['Les phrases clivées', 'جمل التركيز'],
        p: ['*What* + sujet + verbe + *is…* : *What we need is time.* Ou *It is… that* : *It was Amina who found it.*', '*What* ثم الفاعل والفعل ثم *is*: *What we need is time.* أو *It is… that*: *It was Amina who found it.*'],
        t: [['What we need is time.', ['Ce qu’il nous faut, c’est du temps.', 'ما نحتاج إليه هو الوقت.']], ['It was Amina who found it.', ['C’est Amina qui l’a trouvé.', 'أمينة هي التي وجدته.']], ['All I want is the truth.', ['Tout ce que je veux, c’est la vérité.', 'كل ما أريده هو الحقيقة.']]] },
      { h: ['Le do d’insistance', 'do للتأكيد'],
        p: ['*Do, does, did* + verbe simple appuie une affirmation : *I do understand*. À l’oral, on accentue l’auxiliaire.', '*do, does, did* ثم فعل بسيط لتأكيد الإثبات: *I do understand* أي «أنا أفهم فعلًا».'],
        t: [['I do understand.', ['Je comprends vraiment.', 'أنا أفهم فعلًا.']], ['She did call you.', ['Elle vous a bel et bien appelé.', 'لقد اتصلت بك فعلًا.']]] }],
    dialogue: [['A', 'Rarely do we get a second chance.', ['Il est rare d’avoir une seconde chance.', 'نادرًا ما نحصل على فرصة ثانية.']], ['B', 'What worries me is the budget.', ['Ce qui m’inquiète, c’est le budget.', 'ما يقلقني هو الميزانية.']], ['A', 'I do see the problem. But it was you who proposed it.', ['Je vois bien le problème. Mais c’est toi qui l’as proposé.', 'أرى المشكلة فعلًا. لكنك أنت من اقترحه.']], ['B', 'Not only did I propose it, I still believe in it.', ['Je l’ai non seulement proposé, j’y crois encore.', 'لم أقترحه فحسب، بل ما زلت أؤمن به.']]],
    oral: ['What we need is more time.', 'Never have I seen such a crowd.', 'I do understand your concern.'],
    exo: [
      { q: 'Never ___ such a beautiful place.', o: ['have I seen', 'I have seen', 'I saw have'], w: ['Inversion après *never*.', 'قلب بعد *never*.'] },
      { q: '___ matters is your health.', o: ['What', 'That', 'It'], w: ['*What matters is…* = ce qui compte, c’est…', '*What matters is…* تعني ما يهم هو…'] },
      { q: 'Not only ___ late, but he also left early.', o: ['was he', 'he was', 'did he was'], w: ['Inversion avec *to be*.', 'قلب مع *to be*.'] },
      { ordre: 'It was Amina who found it', q: ['« C’est Amina qui l’a trouvé. »', '«أمينة هي التي وجدته.»'], w: ['*It was… who*.', '*It was… who*.'] },
      { ecoute: 'She did send the email.', o: [['On insiste : elle l’a envoyé', 'تأكيد: لقد أرسلته'], ['C’est une question', 'سؤال'], ['Elle ne l’a pas envoyé', 'لم ترسله']], w: ['*did* accentue l’affirmation.', '*did* تؤكد الإثبات.'] }] },
  { id: 'c1-3', titre: ['Nuancer et choisir le mot juste', 'التلوين واختيار الكلمة المناسبة'],
    but: ['Éviter les affirmations trop fortes et utiliser les bonnes associations.', 'أن تتجنب التعميم وتستعمل المتلازمات الصحيحة.'],
    sec: [
      { h: ['Atténuer une affirmation', 'تخفيف الحكم'],
        p: ['Dans un rapport, on prend ses distances : *It seems that*, *tends to*, *to some extent*. Cela montre de la rigueur, pas de la faiblesse.', 'في التقارير نتجنب الجزم: *It seems that* و*tends to* و*to some extent*. وهذا دليل دقة لا ضعف.'],
        t: [['It seems that costs are rising.', ['Il semble que les coûts augmentent.', 'يبدو أن التكاليف ترتفع.']], ['People tend to forget.', ['Les gens ont tendance à oublier.', 'يميل الناس إلى النسيان.']], ['to some extent', ['dans une certaine mesure', 'إلى حد ما']]] },
      { h: ['Les associations naturelles', 'المتلازمات اللفظية'],
        p: ['Les mots vont par paires : on dit *make a decision* mais *do research*, *heavy rain* mais *strong wind*. Traduire mot à mot trahit l’étranger.', 'الكلمات تأتي أزواجًا: *make a decision* لكن *do research*، و*heavy rain* لكن *strong wind*. والترجمة الحرفية تكشف غير الناطق.'],
        t: [['make a decision', ['prendre une décision', 'يتخذ قرارًا']], ['do research', ['faire des recherches', 'يجري بحثًا']], ['heavy rain', ['forte pluie', 'مطر غزير']], ['reach an agreement', ['parvenir à un accord', 'يتوصل إلى اتفاق']], ['meet a deadline', ['respecter un délai', 'يلتزم بالموعد النهائي']]] },
      { h: ['Les faux amis avancés', 'كلمات خادعة'],
        p: ['*Eventually* = finalement, pas « éventuellement ». *Sensible* = raisonnable. *To assist* = aider. *Consistent* = cohérent.', '*Eventually* تعني في النهاية، و*sensible* تعني عاقل أو معقول، أما «حساس» فهي *sensitive*. و*consistent* تعني متسق.'],
        t: [['eventually', ['finalement', 'في النهاية']], ['sensible', ['raisonnable', 'معقول، عاقل']], ['sensitive', ['sensible', 'حساس']], ['consistent', ['cohérent, constant', 'متسق']]] }],
    dialogue: [['A', 'The data suggest that sales are falling.', ['Les données suggèrent une baisse des ventes.', 'تشير البيانات إلى انخفاض المبيعات.']], ['B', 'To some extent. They tend to fall in August.', ['Dans une certaine mesure. Elles baissent souvent en août.', 'إلى حد ما. تميل إلى الانخفاض في أغسطس.']], ['A', 'Should we make a decision now?', ['Faut-il décider maintenant ?', 'هل ينبغي أن نتخذ قرارًا الآن؟']], ['B', 'It would be sensible to do more research first.', ['Il serait raisonnable d’approfondir d’abord.', 'من المعقول أن نجري مزيدًا من البحث أولًا.']]],
    oral: ['It seems that prices are rising.', 'We need to make a decision.', 'That sounds sensible.'],
    exo: [
      { q: ['*eventually* :', '*eventually*:'], o: [['finalement', 'في النهاية'], ['éventuellement', 'ربما'], ['récemment', 'مؤخرًا']], w: ['Éventuellement = *possibly*.', 'ربما هي *possibly*.'] },
      { q: 'We must ___ a decision today.', o: ['make', 'do', 'get'], w: ['*make a decision*.', '*make a decision*.'] },
      { q: ['« Une personne raisonnable » :', '«شخص عاقل»:'], o: ['a sensible person', 'a sensitive person', 'a reason person'], w: ['*sensitive* = sensible.', '*sensitive* تعني حساس.'] },
      { ordre: 'People tend to forget', q: ['« Les gens ont tendance à oublier. »', '«يميل الناس إلى النسيان.»'], w: ['*tend to* + verbe.', '*tend to* ثم الفعل.'] },
      { ecoute: 'They finally reached an agreement.', o: [['Ils sont tombés d’accord', 'توصلوا إلى اتفاق'], ['Ils se sont disputés', 'تشاجروا'], ['Ils sont arrivés en retard', 'وصلوا متأخرين']], w: ['*reach an agreement*.', '*reach an agreement*.'] }] },
  { id: 'c1-4', titre: ['Présenter et débattre', 'العرض والنقاش'],
    but: ['Structurer un exposé et répondre à une objection.', 'أن تنظم عرضًا وترد على اعتراض.'],
    sec: [
      { h: ['Ouvrir et guider', 'الافتتاح والتوجيه'],
        p: ['Annoncez le plan, puis signalez chaque passage : l’auditeur ne peut pas revenir en arrière.', 'اعرض الخطة ثم نبّه إلى كل انتقال، فالمستمع لا يستطيع العودة إلى الوراء.'],
        t: [['I’d like to start by explaining the problem.', ['Je voudrais commencer par expliquer le problème.', 'أود أن أبدأ بشرح المشكلة.']], ['This brings me to my next point.', ['Cela m’amène au point suivant.', 'هذا يقودني إلى النقطة التالية.']], ['To sum up, …', ['Pour résumer, …', 'خلاصة القول…']]] },
      { h: ['Répondre à une objection', 'الرد على اعتراض'],
        p: ['Reconnaissez, puis répondez : *That’s a fair point. That said, …* *That said* introduit une réserve sans agresser.', 'اعترف بالنقطة ثم أجب: *That’s a fair point. That said, …* وعبارة *That said* تقدم تحفظًا دون هجوم.'],
        t: [['That’s a fair point.', ['C’est une remarque juste.', 'ملاحظة وجيهة.']], ['That said, …', ['Cela dit, …', 'ومع ذلك…']], ['I take your point, but …', ['J’entends votre argument, mais …', 'أفهم حجتك لكن…']]] },
      { h: ['Gagner du temps', 'كسب الوقت'],
        p: ['Mieux vaut une phrase de transition qu’un silence gêné. Si vous ne savez pas, dites-le et proposez une suite.', 'جملة انتقالية أفضل من صمت محرج. وإذا لم تعرف فقل ذلك واقترح متابعة.'],
        t: [['That’s an interesting question.', ['C’est une question intéressante.', 'سؤال مثير للاهتمام.']], ['Let me get back to you on that.', ['Je reviendrai vers vous à ce sujet.', 'سأعود إليك بخصوص ذلك.']], ['Could you elaborate?', ['Pourriez-vous développer ?', 'هل يمكنك التوضيح أكثر؟']]] }],
    dialogue: [['A', 'To sum up, the new process saves two hours a day.', ['Pour résumer, la nouvelle procédure fait gagner deux heures par jour.', 'خلاصة القول، الإجراء الجديد يوفر ساعتين يوميًا.']], ['B', 'Isn’t it risky to change everything at once?', ['N’est-ce pas risqué de tout changer d’un coup ?', 'أليس من الخطر تغيير كل شيء دفعة واحدة؟']], ['A', 'That’s a fair point. That said, we would start with one team.', ['Remarque juste. Cela dit, nous commencerions par une équipe.', 'ملاحظة وجيهة. ومع ذلك سنبدأ بفريق واحد.']], ['B', 'And the cost?', ['Et le coût ?', 'والتكلفة؟']], ['A', 'Let me get back to you on that.', ['Je reviendrai vers vous à ce sujet.', 'سأعود إليك بخصوص ذلك.']]],
    oral: ['This brings me to my next point.', 'That is a fair point.', 'Let me get back to you on that.'],
    exo: [
      { q: ['Pour demander des précisions :', 'لطلب التوضيح:'], o: ['Could you elaborate?', 'Could you evaporate?', 'Could you eliminate?'], w: ['*elaborate* = développer.', '*elaborate* تعني التوسع في الشرح.'] },
      { q: 'I’d like to start by ___ our goals.', o: ['presenting', 'present', 'to present'], w: ['*by* + *-ing*.', '*by* مع *-ing*.'] },
      { q: ['*That said, …* introduit :', '*That said, …* تقدّم:'], o: [['une réserve', 'تحفظًا'], ['une conclusion définitive', 'خاتمة نهائية'], ['un exemple', 'مثالًا']], w: ['Cela dit, pourtant.', 'ومع ذلك.'] },
      { ordre: 'This brings me to my next point', q: ['« Cela m’amène au point suivant. »', '«هذا يقودني إلى النقطة التالية.»'], w: ['*brings me to*.', '*brings me to*.'] },
      { ecrit: ['To sum up'], q: ['Écrivez « Pour résumer » (en trois mots).', 'اكتب «خلاصة القول» (ثلاث كلمات).'], w: ['*To sum up*.', '*To sum up*.'] }] }],
  examen: [
    { q: 'If you had asked me, I ___ you.', o: ['would have helped', 'would help', 'had helped'] }, { q: 'Rarely ___ such honesty.', o: ['do we see', 'we see', 'we do see'] }, { q: 'It was not until midnight ___ they arrived.', o: ['that', 'when that', 'which'] },
    { q: '___ you have any questions, please write to us.', o: ['Should', 'Would', 'Had'] }, { q: 'They worked hard to ___ the deadline.', o: ['meet', 'do', 'make up'] }, { q: ['*a sensible choice* :', '*a sensible choice*:'], o: [['un choix raisonnable', 'خيار معقول'], ['un choix sensible', 'خيار حساس'], ['un choix émotif', 'خيار عاطفي']] },
    { q: 'What surprised me ___ his calm.', o: ['was', 'it was', 'that was'] }, { ecoute: 'Had it not rained, we would have finished.', o: [['Il a plu, ce n’est pas fini', 'أمطرت ولم ننتهِ'], ['Il n’a pas plu', 'لم تمطر'], ['C’est fini malgré la pluie', 'انتهينا رغم المطر']] },
    { ordre: 'What we need is more time', q: ['« Ce qu’il nous faut, c’est plus de temps. »', '«ما نحتاج إليه هو مزيد من الوقت.»'] }],
  examenOral: ['If I had known, I would have come.', 'What we need is a clear plan.', 'That is a fair point.', 'It seems that costs are rising.', 'Let me get back to you on that.']
}, {
  id: 'c2', niv: 'C2', titre: ['Classe C2 · Module 1', 'المستوى C2 · الوحدة 1'],
  sous: ['Maîtriser le sous-entendu, le registre et la synthèse', 'إتقان التلميح ومستويات اللغة والتلخيص'],
  lecons: [
  { id: 'c2-1', titre: ['Les expressions imagées', 'التعابير الاصطلاحية'],
    but: ['Comprendre et placer une expression au bon moment.', 'أن تفهم التعبير وتستعمله في مكانه.'],
    sec: [
      { h: ['Au travail', 'في العمل'],
        p: ['On les entend dans toutes les réunions. Le sens global n’a rien à voir avec les mots pris un par un.', 'تُسمع في كل الاجتماعات، ومعناها لا علاقة له بمعنى الكلمات منفردة.'],
        t: [['get the ball rolling', ['lancer les choses', 'يبدأ العمل']], ['cut corners', ['bâcler pour aller plus vite', 'يتهاون لتوفير الوقت أو المال']], ['be on the same page', ['être sur la même longueur d’onde', 'يكونون على الرأي نفسه']], ['go the extra mile', ['faire un effort de plus', 'يبذل جهدًا إضافيًا']]] },
      { h: ['Dans une conversation', 'في المحادثة'],
        p: ['Une seule expression bien placée suffit. Trois dans la même phrase sonnent faux, même chez un natif.', 'تعبير واحد في مكانه يكفي. وثلاثة في جملة واحدة تبدو متكلفة حتى من ناطق أصلي.'],
        t: [['It’s a piece of cake.', ['C’est très facile.', 'الأمر سهل جدًا.']], ['once in a blue moon', ['très rarement', 'نادرًا جدًا']], ['bite the bullet', ['serrer les dents et y aller', 'يتحمل أمرًا صعبًا لا مفر منه']], ['let the cat out of the bag', ['vendre la mèche', 'يفشي السر']]] },
      { h: ['Ne pas y toucher', 'لا تغيّر شكلها'],
        p: ['Une expression est figée : on ne change ni l’article ni le nombre. *Pieces of cake* perd son sens imagé. Seul le verbe se conjugue.', 'التعبير ثابت: لا نغيّر الأداة ولا العدد. نصرّف الفعل فقط.'],
        t: [['They cut corners again.', ['Ils ont encore bâclé.', 'تهاونوا مرة أخرى.']], ['She went the extra mile.', ['Elle a fait un effort de plus.', 'بذلت جهدًا إضافيًا.']]] }],
    dialogue: [['A', 'Let’s get the ball rolling. Are we all on the same page?', ['Lançons-nous. Sommes-nous tous d’accord ?', 'لنبدأ. هل نحن جميعًا على الرأي نفسه؟']], ['B', 'Almost. I’m afraid someone cut corners on the tests.', ['Presque. Je crains que quelqu’un n’ait bâclé les tests.', 'تقريبًا. أخشى أن أحدهم تهاون في الاختبارات.']], ['A', 'Then we’ll have to bite the bullet and redo them.', ['Alors il faudra serrer les dents et les refaire.', 'إذن علينا أن نتحمل ونعيدها.']], ['B', 'It won’t be a piece of cake.', ['Ce ne sera pas une partie de plaisir.', 'لن يكون الأمر سهلًا.']]],
    oral: ['Let’s get the ball rolling.', 'Are we on the same page?', 'She always goes the extra mile.'],
    exo: [
      { q: ['*He let the cat out of the bag.*', '*He let the cat out of the bag.*'], o: [['Il a révélé le secret', 'أفشى السر'], ['Il a perdu son chat', 'فقد قطه'], ['Il a ouvert un sac', 'فتح حقيبة']], w: ['Vendre la mèche.', 'إفشاء السر.'] },
      { q: 'We see him once in a blue ___.', o: ['moon', 'sun', 'sky'], w: ['Très rarement.', 'نادرًا جدًا.'] },
      { q: 'To save money, they cut ___.', o: ['corners', 'angles', 'the corner'], w: ['Forme figée, au pluriel.', 'صيغة ثابتة بالجمع.'] },
      { ordre: 'She went the extra mile', q: ['« Elle a fait un effort de plus. »', '«بذلت جهدًا إضافيًا.»'], w: ['Seul *go* se conjugue.', 'نصرّف *go* فقط.'] },
      { ecoute: 'The exam was a piece of cake.', o: [['Très facile', 'سهل جدًا'], ['Très long', 'طويل جدًا'], ['Annulé', 'ملغى']], w: ['*a piece of cake* = très facile.', '*a piece of cake* تعني سهل جدًا.'] }] },
  { id: 'c2-2', titre: ['Diplomatie et sous-entendu', 'الدبلوماسية والتلميح'],
    but: ['Décoder la politesse et dire non sans blesser.', 'أن تفهم ما وراء المجاملة وترفض دون أن تجرح.'],
    sec: [
      { h: ['Ce qui est dit, ce qui est compris', 'ما يقال وما يُفهم'],
        p: ['L’anglais britannique adoucit beaucoup. *That’s an interesting idea* peut signifier « je ne suis pas convaincu ». Le ton et le contexte décident : ce ne sont pas des équivalences automatiques.', 'الإنجليزية البريطانية تلطّف كثيرًا. *That’s an interesting idea* قد تعني «لست مقتنعًا». النبرة والسياق هما الحكم، فلا توجد مطابقة آلية.'],
        t: [['With all due respect, …', ['Sauf votre respect, … (désaccord net)', 'مع كل الاحترام… (اعتراض واضح)']], ['I’ll bear it in mind.', ['J’y penserai (souvent sans suite).', 'سأضعه في الحسبان (غالبًا دون متابعة).']], ['Not bad at all.', ['Vraiment bien.', 'جيد حقًا.']]] },
      { h: ['Mettre de la distance', 'خلق مسافة'],
        p: ['Le passé et la forme en *-ing* adoucissent une demande : *I was wondering if you could…* Le sens est présent, seule la politesse est au passé.', 'الماضي وصيغة *-ing* يلطّفان الطلب: *I was wondering if you could…* والمعنى في الحاضر.'],
        t: [['I was wondering if you could help.', ['Je me demandais si vous pourriez aider.', 'كنت أتساءل إن كان بإمكانك المساعدة.']], ['I was hoping to leave early.', ['J’espérais pouvoir partir tôt.', 'كنت آمل أن أغادر مبكرًا.']]] },
      { h: ['Refuser et critiquer', 'الرفض والنقد'],
        p: ['Niez un mot positif au lieu d’employer un mot négatif : *not entirely accurate* plutôt que *wrong*. Restez clair sur le fond : trop de douceur et le message se perd.', 'انفِ كلمة إيجابية بدل استعمال كلمة سلبية: *not entirely accurate* بدل *wrong*. لكن كن واضحًا في المضمون حتى لا تضيع الرسالة.'],
        t: [['That’s not entirely accurate.', ['Ce n’est pas tout à fait exact.', 'هذا ليس دقيقًا تمامًا.']], ['I’m afraid that won’t be possible.', ['Je crains que ce ne soit pas possible.', 'أخشى أن ذلك غير ممكن.']], ['It could do with some work.', ['Cela mériterait d’être retravaillé.', 'يحتاج إلى بعض العمل.']]] }],
    dialogue: [['A', 'I was wondering if you’d had a chance to read my proposal.', ['Je me demandais si vous aviez pu lire ma proposition.', 'كنت أتساءل إن أتيحت لك فرصة قراءة اقتراحي.']], ['B', 'I have. It’s an interesting approach.', ['Oui. C’est une approche intéressante.', 'نعم. إنه نهج مثير للاهتمام.']], ['A', 'So you have some doubts.', ['Donc vous avez des réserves.', 'إذن لديك بعض الشكوك.']], ['B', 'Let’s say the figures could do with some work.', ['Disons que les chiffres mériteraient d’être revus.', 'لنقل إن الأرقام تحتاج إلى بعض المراجعة.']]],
    oral: ['I was wondering if you could help me.', 'I am afraid that won’t be possible.', 'That is not entirely accurate.'],
    exo: [
      { q: ['La critique la plus diplomate :', 'النقد الأكثر دبلوماسية:'], o: ['It could do with some work.', 'It’s terrible.', 'You did it wrong.'], w: ['On suggère au lieu de condamner.', 'نقترح بدل أن ندين.'] },
      { q: 'I was ___ if you could spare a minute.', o: ['wondering', 'wonder', 'wandered'], w: ['*wonder* = se demander ; *wander* = errer.', '*wonder* يتساءل، و*wander* يتجول.'] },
      { q: ['*With all due respect* annonce souvent :', '*With all due respect* تسبق غالبًا:'], o: [['un désaccord', 'اعتراضًا'], ['un compliment', 'مجاملة'], ['un remerciement', 'شكرًا']], w: ['Sauf votre respect…', 'مع كل الاحترام…'] },
      { ordre: 'I’m afraid that won’t be possible', q: ['« Je crains que ce ne soit pas possible. »', '«أخشى أن ذلك غير ممكن.»'], w: ['Refus poli et clair.', 'رفض مهذب وواضح.'] },
      { ecoute: 'I’ll bear it in mind.', o: [['J’y penserai', 'سأضعه في الحسبان'], ['J’ai vu un ours', 'رأيت دبًا'], ['Je le ferai ce soir', 'سأفعله الليلة']], w: ['*bear in mind* = garder à l’esprit.', '*bear in mind* تعني يضع في الحسبان.'] }] },
  { id: 'c2-3', titre: ['Le subjonctif et les tours rares', 'صيغة الطلب والتراكيب النادرة'],
    but: ['Reconnaître et employer les structures soutenues.', 'أن تتعرف على التراكيب الرفيعة وتستعملها.'],
    sec: [
      { h: ['Demander que : le subjonctif', 'الطلب: صيغة خاصة'],
        p: ['Après *suggest, recommend, insist, it is essential that* : verbe nu, sans *s*, même au passé. *They insisted that he leave.* En anglais britannique, on entend aussi *should leave*.', 'بعد *suggest, recommend, insist, it is essential that* نستعمل الفعل مجردًا دون *s* حتى في الماضي: *They insisted that he leave.* وفي البريطانية نسمع أيضًا *should leave*.'],
        t: [['They insisted that he leave.', ['Ils ont insisté pour qu’il parte.', 'أصروا على أن يغادر.']], ['It is essential that she be informed.', ['Il est essentiel qu’elle soit informée.', 'من الضروري أن تُبلَّغ.']]] },
      { h: ['It’s time, would rather', 'it’s time وwould rather'],
        p: ['Avec un autre sujet, le verbe passe au prétérit : *It’s time we left*, *I’d rather you stayed*. Le sens reste présent.', 'مع فاعل آخر يأتي الفعل في الماضي: *It’s time we left* و*I’d rather you stayed*. والمعنى في الحاضر.'],
        t: [['It’s time we left.', ['Il est temps que nous partions.', 'حان الوقت لنغادر.']], ['I’d rather you stayed.', ['Je préférerais que vous restiez.', 'أفضّل أن تبقى.']]] },
      { h: ['Les ellipses', 'الحذف'],
        p: ['L’anglais évite de répéter : *so do I*, *neither did she*, *if so*, *if not*. L’auxiliaire porte tout le sens.', 'تتجنب الإنجليزية التكرار: *so do I* و*neither did she* و*if so* و*if not*. والفعل المساعد يحمل المعنى كله.'],
        t: [['So do I.', ['Moi aussi.', 'وأنا أيضًا.']], ['Neither did she.', ['Elle non plus.', 'ولا هي.']], ['If so, let me know.', ['Si oui, dites-le-moi.', 'إن كان الأمر كذلك فأخبرني.']]] }],
    dialogue: [['A', 'The board recommended that the plan be delayed.', ['Le conseil a recommandé de reporter le projet.', 'أوصى المجلس بتأجيل الخطة.']], ['B', 'I’d rather they decided once and for all.', ['Je préférerais qu’ils décident une bonne fois.', 'أفضّل أن يقرروا نهائيًا.']], ['A', 'So would I. It’s high time we moved on.', ['Moi aussi. Il est grand temps d’avancer.', 'وأنا أيضًا. حان الوقت لنمضي قدمًا.']], ['B', 'If not now, when?', ['Si ce n’est pas maintenant, quand ?', 'إن لم يكن الآن فمتى؟']]],
    oral: ['It is time we left.', 'I would rather you stayed.', 'It is essential that she be informed.'],
    exo: [
      { q: 'The doctor insisted that she ___ in bed.', o: ['stay', 'stays', 'to stay'], w: ['Verbe nu après *insisted that*.', 'فعل مجرد بعد *insisted that*.'] },
      { q: 'It’s time you ___ to bed.', o: ['went', 'go to', 'will go'], w: ['*It’s time* + sujet + prétérit.', '*It’s time* ثم الفاعل ثم الماضي.'] },
      { q: '“I didn’t see him.” “___.”', o: ['Neither did I', 'So did I', 'Neither I did'], w: ['Accord avec une négation.', 'موافقة على النفي.'] },
      { ordre: 'I’d rather you stayed', q: ['« Je préférerais que vous restiez. »', '«أفضّل أن تبقى.»'], w: ['Prétérit, sens présent.', 'صيغة الماضي ومعنى الحاضر.'] },
      { ecoute: 'If so, please call me.', o: [['Si c’est le cas', 'إن كان الأمر كذلك'], ['Si ce n’est pas le cas', 'إن لم يكن كذلك'], ['Quoi qu’il arrive', 'مهما حدث']], w: ['*if so* = si oui.', '*if so* تعني إن كان كذلك.'] }] },
  { id: 'c2-4', titre: ['Synthétiser et prendre position', 'التلخيص واتخاذ موقف'],
    but: ['Résumer des avis opposés et conclure avec autorité.', 'أن تلخص آراء متعارضة وتختم بثقة.'],
    sec: [
      { h: ['Rapporter sans prendre parti', 'النقل دون انحياز'],
        p: ['Le verbe choisi trahit votre avis : *claims* met en doute, *points out* donne raison, *argues* reste neutre.', 'اختيار الفعل يكشف رأيك: *claims* توحي بالشك، و*points out* توحي بالموافقة، و*argues* محايدة.'],
        t: [['The author argues that …', ['L’auteur soutient que … (neutre)', 'يرى الكاتب أن… (محايد)']], ['He claims that …', ['Il prétend que … (doute)', 'يزعم أن… (شك)']], ['She rightly points out that …', ['Elle souligne à juste titre que …', 'تشير بحق إلى أن…']]] },
      { h: ['Confronter', 'المقابلة بين الآراء'],
        p: ['*On the one hand… on the other hand* demande un vrai équilibre. *Conversely* renverse l’idée, *by contrast* oppose deux faits.', '*On the one hand… on the other hand* تتطلب توازنًا حقيقيًا. و*conversely* تعكس الفكرة، و*by contrast* تقابل بين أمرين.'],
        t: [['on the one hand', ['d’une part', 'من جهة']], ['conversely', ['à l’inverse', 'وعلى العكس']], ['by contrast', ['en revanche', 'في المقابل']]] },
      { h: ['Conclure', 'الخاتمة'],
        p: ['Pesez, puis tranchez : *On balance, …* Une conclusion ne répète pas : elle dit ce qui l’emporte et pourquoi.', 'وازن ثم احسم: *On balance, …* الخاتمة لا تكرر، بل تقول ما الأرجح ولماذا.'],
        t: [['On balance, the benefits outweigh the risks.', ['Tout bien pesé, les avantages l’emportent.', 'إجمالًا تفوق الفوائد المخاطر.']], ['The evidence is inconclusive.', ['Les preuves ne permettent pas de conclure.', 'الأدلة غير حاسمة.']], ['It remains to be seen whether it works.', ['Reste à savoir si cela marche.', 'يبقى أن نرى إن كان سينجح.']]] }],
    dialogue: [['A', 'The first report claims the method is unsafe.', ['Le premier rapport prétend que la méthode est dangereuse.', 'يزعم التقرير الأول أن الطريقة غير آمنة.']], ['B', 'By contrast, the second one points out its benefits.', ['En revanche, le second souligne ses avantages.', 'في المقابل يشير الثاني إلى فوائدها.']], ['A', 'So where do you stand?', ['Alors, quelle est votre position ?', 'إذن ما موقفك؟']], ['B', 'On balance, I’d support it, but the evidence is limited.', ['Tout bien pesé, je la soutiendrais, mais les preuves sont limitées.', 'إجمالًا أؤيدها، لكن الأدلة محدودة.']]],
    oral: ['On balance, I agree with the author.', 'The evidence is inconclusive.', 'It remains to be seen.'],
    exo: [
      { q: ['Quel verbe suggère un doute ?', 'أي فعل يوحي بالشك؟'], o: ['claims', 'points out', 'shows'], w: ['*claim* = affirmer sans preuve.', '*claim* تعني يزعم.'] },
      { q: 'The benefits ___ the risks.', o: ['outweigh', 'overweight', 'outweight'], w: ['*outweigh* = l’emporter sur.', '*outweigh* تعني يفوق.'] },
      { q: 'Some gained. Others, ___, lost everything.', o: ['by contrast', 'therefore', 'likewise'], w: ['Opposition de deux faits.', 'مقابلة بين أمرين.'] },
      { ordre: 'It remains to be seen', q: ['« Cela reste à voir. »', '«يبقى أن نرى.»'], w: ['Formule figée.', 'عبارة ثابتة.'] },
      { ecoute: 'The evidence is inconclusive.', o: [['On ne peut pas conclure', 'لا يمكن الجزم'], ['C’est prouvé', 'ثبت الأمر'], ['C’est faux', 'هذا خطأ']], w: ['*inconclusive* = qui ne tranche pas.', '*inconclusive* تعني غير حاسم.'] }] }],
  examen: [
    { q: ['*to cut corners* :', '*to cut corners*:'], o: [['bâcler', 'يتهاون'], ['découper', 'يقطع'], ['prendre un virage', 'ينعطف']] }, { q: 'It is vital that he ___ on time.', o: ['be', 'is', 'will be'] }, { q: 'I’d rather you ___ anyone.', o: ['didn’t tell', 'don’t tell', 'won’t tell'] },
    { q: ['Le plus diplomate :', 'الأكثر دبلوماسية:'], o: ['That’s not entirely accurate.', 'That’s wrong.', 'You’re lying.'] }, { q: '“I love it.” “___.”', o: ['So do I', 'So I do', 'Neither do I'] }, { q: 'On ___, I support the plan.', o: ['balance', 'the balance', 'weight'] },
    { q: 'He ___ that he paid, but there is no proof.', o: ['claims', 'proves', 'points out'] }, { ecoute: 'We’ll have to bite the bullet.', o: [['Il faudra y aller malgré tout', 'علينا أن نتحمل ونفعل'], ['Il faut acheter une arme', 'يجب شراء سلاح'], ['On va abandonner', 'سنستسلم']] },
    { ordre: 'It’s time we made a decision', q: ['« Il est temps que nous prenions une décision. »', '«حان الوقت لنتخذ قرارًا.»'] }],
  examenOral: ['I was wondering if you could help me.', 'It is time we made a decision.', 'On balance, the benefits outweigh the risks.', 'Are we on the same page?', 'I would rather you stayed.']
});

;
// Anglais médical · Module 3 : la consultation du début à la fin (à relire par un professionnel de santé anglophone).
lisCours(`M med3|med|Anglais médical · Module 3|الإنجليزية الطبية · الوحدة 3|Conduire une consultation entière, de l’accueil à la lettre|إجراء استشارة كاملة من الاستقبال إلى الرسالة
V Ce module enseigne la langue de la consultation. Il ne remplace ni une formation médicale ni les règles de votre établissement.|تعلّم هذه الوحدة لغة الاستشارة، ولا تغني عن التكوين الطبي ولا عن قواعد مؤسستك.
L med3-1|Accueillir et ouvrir la consultation|الاستقبال وبدء الاستشارة
B Mettre le patient à l’aise et le laisser raconter.|أن تريح المريض وتتركه يحكي.
S Se présenter et vérifier l’identité|التعريف بالنفس والتأكد من الهوية
P Dites votre nom et votre rôle, puis vérifiez le nom et la date de naissance.|قل اسمك ودورك، ثم تأكد من الاسم وتاريخ الميلاد.
t Good morning, I’m Dr Adamou.|Bonjour, je suis le docteur Adamou.|صباح الخير، أنا الدكتور آدمو.
t Can I check your full name and date of birth?|Puis-je vérifier votre nom complet et votre date de naissance ?|هل لي أن أتأكد من اسمك الكامل وتاريخ ميلادك؟
t What would you like me to call you?|Comment souhaitez-vous que je vous appelle ?|كيف تحب أن أناديك؟
S Poser la première question|السؤال الأول
P Une question ouverte laisse parler le patient. Ne l’interrompez pas trop tôt.|السؤال المفتوح يترك المريض يتكلم. لا تقاطعه مبكرًا.
t What brings you in today?|Qu’est-ce qui vous amène aujourd’hui ?|ما الذي جاء بك اليوم؟
t How can I help you?|Comment puis-je vous aider ?|كيف يمكنني مساعدتك؟
t Tell me more about that.|Dites-m’en plus.|حدثني أكثر عن ذلك.
S Montrer que l’on écoute|إظهار الإصغاء
P De petites phrases suffisent. Elles disent : « je vous suis, continuez ».|عبارات قصيرة تكفي لتقول: «أنا أتابعك، أكمل».
t I see. Please go on.|Je vois. Continuez, je vous en prie.|فهمت. تفضل أكمل.
t Take your time.|Prenez votre temps.|خذ وقتك.
t That must be difficult.|Cela doit être difficile.|لا بد أن ذلك صعب.
S Annoncer le déroulement|شرح سير الاستشارة
P Dire ce qui va se passer rassure : *First… then…*|إخبار المريض بما سيحدث يطمئنه: *First… then…*
t First, I’d like to ask you a few questions.|D’abord, j’aimerais vous poser quelques questions.|أولًا أود أن أطرح عليك بعض الأسئلة.
t Then I’ll examine you, if that’s all right.|Ensuite, je vous examinerai, si vous êtes d’accord.|ثم سأفحصك إن كنت موافقًا.
t Is there anything else you’d like to discuss?|Y a-t-il autre chose dont vous aimeriez parler ?|هل هناك شيء آخر تود التحدث عنه؟
D A|Good morning, I’m Dr Adamou. What brings you in today?|Bonjour, je suis le docteur Adamou. Qu’est-ce qui vous amène ?|صباح الخير، أنا الدكتور آدمو. ما الذي جاء بك اليوم؟
D B|I’ve had terrible headaches for two weeks.|J’ai de terribles maux de tête depuis deux semaines.|أعاني من صداع شديد منذ أسبوعين.
D A|That must be difficult. Tell me more about them.|Cela doit être difficile. Parlez-m’en davantage.|لا بد أن ذلك صعب. حدثني أكثر عنه.
D B|They start in the morning, and light makes them worse.|Ils commencent le matin, et la lumière les aggrave.|يبدأ في الصباح ويزيده الضوء سوءًا.
O What brings you in today?
O Tell me more about that.
O Take your time.
O Is there anything else you’d like to discuss?
Q What ___ you in today?|brings|takes|comes|Formule habituelle : *What brings you in?*|العبارة المعتادة: *What brings you in?*
Q I’d like ___ you a few questions.|to ask|asking|ask|*I’d like* + *to*.|*I’d like* مع *to*.
C Quelle question est ouverte ?|أي سؤال مفتوح؟|Can you tell me about the pain?|Is the pain strong?|Do you have pain today?|On ne peut pas y répondre par oui ou non seulement.|لا يُجاب عنه بنعم أو لا فقط.
C Le patient hésite. Que dites-vous ?|المريض متردد. ماذا تقول؟|Take your time.|Hurry up, please.|Be quick.|La phrase met à l’aise.|هذه العبارة تريح المريض.
E Is there anything else you’d like to discuss?|Is there anything else you’d like to discuss?|Is there anyone else you’d like to discuss?|Is there anything else you like to disclose?|*anything else* = autre chose.|*anything else* تعني شيئًا آخر.
W Tell me more about that|Écrivez : « Dites-m’en plus. » (à ce sujet)|اكتب: «حدثني أكثر عن ذلك.»|*tell me more about* + sujet.|*tell me more about* ثم الموضوع.
L med3-2|Interroger avec méthode|طرح الأسئلة بمنهجية
B Passer des questions ouvertes aux questions précises.|الانتقال من الأسئلة المفتوحة إلى الدقيقة.
S Explorer la douleur|استكشاف الألم
P Suivez un ordre : siège, début, type, irradiation, intensité.|اتبع ترتيبًا: المكان، البداية، النوع، الانتشار، الشدة.
t Where exactly is the pain?|Où se situe exactement la douleur ?|أين الألم بالضبط؟
t When did it start, and was it sudden?|Quand a-t-elle commencé, et était-ce soudain ?|متى بدأ، وهل كان مفاجئًا؟
t Is it sharp, dull or burning?|Est-elle vive, sourde ou brûlante ?|هل هو حاد أم مبهم أم حارق؟
t Does it spread anywhere?|Est-ce qu’elle irradie quelque part ?|هل ينتشر إلى مكان آخر؟
S Ce qui aggrave, ce qui soulage|ما يزيده وما يخففه
P *make … worse* = aggraver, *make … better* = soulager.|*make … worse* تعني يزيد سوءًا، و*make … better* تعني يخفف.
t Does anything make it worse?|Est-ce que quelque chose l’aggrave ?|هل هناك ما يزيده سوءًا؟
t Does anything make it better?|Est-ce que quelque chose la soulage ?|هل هناك ما يخففه؟
t Have you taken anything for it?|Avez-vous pris quelque chose ?|هل أخذت شيئًا له؟
S Les idées et les inquiétudes du patient|أفكار المريض ومخاوفه
P Demander ce qu’il pense et ce qu’il craint évite bien des malentendus.|سؤاله عما يظنه ويخشاه يجنّب كثيرًا من سوء الفهم.
t What do you think is causing it?|À votre avis, d’où cela vient-il ?|ما الذي يسببه في رأيك؟
t Is there anything you’re particularly worried about?|Y a-t-il quelque chose qui vous inquiète particulièrement ?|هل هناك ما يقلقك بشكل خاص؟
t What were you hoping we could do today?|Qu’espériez-vous que nous fassions aujourd’hui ?|ما الذي كنت تأمل أن نفعله اليوم؟
S Résumer pour vérifier|التلخيص للتأكد
P Reformulez en une phrase, puis laissez le patient corriger.|لخّص في جملة ثم اترك المريض يصحح.
t So, let me check I’ve understood.|Alors, je vérifie que j’ai bien compris.|دعني أتأكد أنني فهمت.
t You’ve had a cough for ten days. Is that right?|Vous toussez depuis dix jours. C’est bien cela ?|تعاني من سعال منذ عشرة أيام. هل هذا صحيح؟
t Have I missed anything?|Ai-je oublié quelque chose ?|هل فاتني شيء؟
D A|Does anything make the pain worse?|Est-ce que quelque chose aggrave la douleur ?|هل هناك ما يزيد الألم سوءًا؟
D B|Yes, eating. It burns after every meal.|Oui, manger. Ça brûle après chaque repas.|نعم، الأكل. يحرقني بعد كل وجبة.
D A|Is there anything you’re particularly worried about?|Quelque chose vous inquiète particulièrement ?|هل هناك ما يقلقك بشكل خاص؟
D B|My father had a stomach ulcer. I’m afraid I have one too.|Mon père a eu un ulcère à l’estomac. J’ai peur d’en avoir un aussi.|كان لأبي قرحة في المعدة. أخشى أن تكون لدي واحدة أيضًا.
O Does anything make it worse?
O Is it sharp, dull or burning?
O What do you think is causing it?
O Let me check I’ve understood.
Q Does anything make it ___?|better|good|well|*make it better* = soulager.|*make it better* تعني يخفف.
Q Does the pain ___ anywhere?|spread|spill|scatter|*spread* = irradier, s’étendre.|*spread* تعني ينتشر.
C Que veut dire *a dull pain* ?|ماذا تعني *a dull pain*؟|Une douleur sourde;ألم مبهم|Une douleur vive;ألم حاد|Une douleur nouvelle;ألم جديد|*dull* est le contraire de *sharp*.|*dull* عكس *sharp*.
Q Let me check I’ve ___.|understood|understand|understanding|*I’ve* + participe passé.|*I’ve* مع التصريف الثالث.
R What do you think is causing it ?|Remettez dans l’ordre : « À votre avis, d’où cela vient-il ? »|رتّب: «ما الذي يسببه في رأيك؟»|*What do you think* + *is causing it*.|*What do you think* ثم *is causing it*.
W Have I missed anything|Écrivez : « Ai-je oublié quelque chose ? »|اكتب: «هل فاتني شيء؟»|*Have I* + *missed*.|*Have I* ثم *missed*.
L med3-3|Expliquer un diagnostic simplement|شرح التشخيص ببساطة
B Informer pas à pas, sans jargon.|الشرح خطوة بخطوة دون مصطلحات معقدة.
S Partir de ce que le patient sait|الانطلاق مما يعرفه المريض
P Demandez d’abord ce qu’il sait déjà. Vous adapterez vos mots.|اسأل أولًا عما يعرفه لتكيّف كلماتك.
t What do you already know about diabetes?|Que savez-vous déjà du diabète ?|ماذا تعرف عن السكري؟
t Would you like me to explain the results?|Voulez-vous que je vous explique les résultats ?|هل تريد أن أشرح لك النتائج؟
t Stop me if anything is unclear.|Arrêtez-moi si quelque chose n’est pas clair.|أوقفني إن كان شيء غير واضح.
S Donner l’information en petites parts|إعطاء المعلومة على دفعات
P Une idée par phrase, puis une pause.|فكرة واحدة في كل جملة ثم توقف.
t Your blood pressure is higher than it should be.|Votre tension est plus élevée qu’elle ne devrait.|ضغط دمك أعلى مما ينبغي.
t This is common, and it can be treated.|C’est fréquent, et cela se soigne.|هذا شائع ويمكن علاجه.
t It means your heart is working too hard.|Cela veut dire que votre cœur travaille trop.|هذا يعني أن قلبك يعمل بجهد زائد.
S Dire la même chose sans jargon|الكلام نفسه دون مصطلحات
P *Hypertension* → *high blood pressure*, *fracture* → *broken bone*, *benign* → *not cancer*.|*hypertension* تصبح *high blood pressure*، و*fracture* تصبح *broken bone*، و*benign* تصبح *not cancer*.
t high blood pressure|hypertension|ارتفاع ضغط الدم
t a broken bone|une fracture|كسر في العظم
t a blood clot|un caillot de sang|جلطة دموية
S Vérifier que c’est compris|التأكد من الفهم
P Demandez au patient de redire avec ses mots. Présentez-le comme une vérification de vos explications, pas de lui.|اطلب من المريض أن يعيد بكلماته، وقدّم ذلك كتأكد من شرحك لا كاختبار له.
t I want to be sure I explained it well.|Je veux être sûr d’avoir bien expliqué.|أريد أن أتأكد أنني شرحت جيدًا.
t Could you tell me in your own words what we’ll do?|Pourriez-vous me dire avec vos mots ce que nous allons faire ?|هل يمكنك أن تخبرني بكلماتك بما سنفعله؟
t What questions do you have?|Quelles questions avez-vous ?|ما الأسئلة التي لديك؟
D A|What do you already know about high blood pressure?|Que savez-vous déjà de l’hypertension ?|ماذا تعرف عن ارتفاع ضغط الدم؟
D B|Not much. Is it dangerous?|Pas grand-chose. Est-ce dangereux ?|ليس الكثير. هل هو خطير؟
D A|It can be if we don’t treat it. The good news is that we can.|Cela peut l’être si on ne le soigne pas. La bonne nouvelle, c’est qu’on peut.|قد يكون كذلك إن لم نعالجه. والخبر الجيد أننا نستطيع.
D B|All right. What do I need to do?|D’accord. Que dois-je faire ?|حسنًا. ماذا عليّ أن أفعل؟
O Stop me if anything is unclear.
O This is common, and it can be treated.
O I want to be sure I explained it well.
O What questions do you have?
C Comment dire *hypertension* à un patient ?|كيف تقول *hypertension* لمريض؟|high blood pressure|strong blood force|heavy blood|Le mot courant est compris de tous.|الكلمة الشائعة يفهمها الجميع.
Q Stop me if anything is ___.|unclear|no clear|clearless|*unclear* = pas clair.|*unclear* تعني غير واضح.
Q Could you tell me in your ___ words?|own|proper|self|*in your own words* = avec vos mots.|*in your own words* تعني بكلماتك.
C Quelle phrase vérifie la compréhension sans gêner ?|أي جملة تتأكد من الفهم دون إحراج؟|I want to be sure I explained it well.|You didn’t understand, did you?|Repeat this now.|Vous vérifiez votre explication, pas le patient.|تتأكد من شرحك لا من المريض.
E It means your heart is working too hard.|It means your heart is working too hard.|It means your heart is walking too hard.|It means your heart is working too hot.|*working too hard* = travaille trop.|*working too hard* تعني يعمل بجهد زائد.
W What questions do you have|Écrivez : « Quelles questions avez-vous ? »|اكتب: «ما الأسئلة التي لديك؟»|*What questions* + *do you have*.|*What questions* ثم *do you have*.
L med3-4|Décider ensemble du traitement|اتخاذ قرار العلاج معًا
B Présenter les choix, conseiller et prévoir la suite.|عرض الخيارات والنصح والتخطيط لما بعد.
S Présenter les options|عرض الخيارات
P *There are two options.* Puis : *The first is… The second is…*|*There are two options.* ثم *The first is… The second is…*
t There are two options.|Il y a deux possibilités.|هناك خياران.
t We could start with tablets.|Nous pourrions commencer par des comprimés.|يمكننا أن نبدأ بالأقراص.
t The other option is to wait and see.|L’autre possibilité est d’attendre et de surveiller.|الخيار الآخر هو الانتظار والمراقبة.
S Parler des bénéfices et des risques|الحديث عن الفوائد والمخاطر
P Restez concret : *most people*, *some people*, *rarely*.|كن ملموسًا: *most people* و*some people* و*rarely*.
t Most people feel better within a week.|La plupart des gens vont mieux en une semaine.|يتحسن معظم الناس خلال أسبوع.
t Some people get a dry mouth.|Certaines personnes ont la bouche sèche.|يشعر بعض الناس بجفاف في الفم.
t Rarely, it can cause a rash.|Rarement, il peut provoquer une éruption.|نادرًا ما يسبب طفحًا جلديًا.
S Demander son avis|طلب رأيه
P Le patient choisit avec vous.|يختار المريض معك.
t How do you feel about that?|Qu’en pensez-vous ?|ما رأيك في ذلك؟
t Which would you prefer?|Que préféreriez-vous ?|أيهما تفضل؟
t Is there anything that would make this difficult?|Y a-t-il quelque chose qui rendrait cela difficile ?|هل هناك ما قد يجعل ذلك صعبًا؟
S Prévoir la suite et les signes d’alerte|الخطوة التالية وعلامات الخطر
P Dites toujours quand revenir et ce qui doit alerter.|قل دائمًا متى يعود وما الذي يستدعي القلق.
t Come back in two weeks.|Revenez dans deux semaines.|عد بعد أسبوعين.
t If you have trouble breathing, get help straight away.|Si vous avez du mal à respirer, demandez de l’aide immédiatement.|إذا صعب عليك التنفس فاطلب المساعدة فورًا.
t If it gets worse, don’t wait.|Si cela s’aggrave, n’attendez pas.|إذا ساءت حالتك فلا تنتظر.
D A|There are two options. We could start with tablets or change your diet first.|Il y a deux possibilités. Commencer par des comprimés ou d’abord changer votre alimentation.|هناك خياران: أن نبدأ بالأقراص أو نغيّر نظامك الغذائي أولًا.
D B|I’d rather try the diet first.|Je préférerais essayer l’alimentation d’abord.|أفضل أن أجرب النظام الغذائي أولًا.
D A|That’s fine. Come back in a month and we’ll check again.|Très bien. Revenez dans un mois et nous vérifierons.|حسنًا. عد بعد شهر وسنتحقق مجددًا.
D B|And if I feel worse?|Et si je me sens plus mal ?|وإذا ساءت حالتي؟
O There are two options.
O How do you feel about that?
O If it gets worse, don’t wait.
O Come back in two weeks.
Q ___ do you feel about that?|How|What|Which|*How do you feel about…?* demande un avis.|*How do you feel about…?* لطلب الرأي.
Q If it gets ___, don’t wait.|worse|worst|more bad|Comparatif de *bad*.|مقارنة *bad*.
C *Rarely, it can cause a rash.* Que comprend-on ?|*Rarely, it can cause a rash.* ماذا نفهم؟|L’éruption est peu fréquente;الطفح غير شائع|L’éruption est fréquente;الطفح شائع|Le produit soigne l’éruption;الدواء يعالج الطفح|*rarely* = rarement.|*rarely* تعني نادرًا.
Q We could ___ with tablets.|start|to start|starting|*could* + verbe sans *to*.|*could* مع الفعل دون *to*.
R Which option would you prefer ?|Remettez dans l’ordre : « Quelle possibilité préféreriez-vous ? »|رتّب: «أي خيار تفضل؟»|*Which option* + *would you prefer*.|*Which option* ثم *would you prefer*.
W Come back in two weeks|Écrivez : « Revenez dans deux semaines. »|اكتب: «عد بعد أسبوعين.»|*in two weeks* = dans deux semaines.|*in two weeks* تعني بعد أسبوعين.
L med3-5|Annoncer une nouvelle difficile|نقل خبر صعب
B Prévenir, dire clairement, puis accueillir l’émotion.|التمهيد والوضوح ثم احتواء المشاعر.
S Préparer|التمهيد
P Choisissez un lieu calme et prévenez avec douceur.|اختر مكانًا هادئًا ومهّد بلطف.
t Would you like someone to be with you?|Souhaitez-vous que quelqu’un soit avec vous ?|هل تريد أن يكون معك أحد؟
t I have the results of your tests.|J’ai les résultats de vos examens.|لدي نتائج فحوصك.
t I’m afraid I have some difficult news.|Je crains d’avoir une nouvelle difficile.|يؤسفني أن لدي خبرًا صعبًا.
S Dire clairement|الوضوح
P Une phrase simple, sans mot flou. Puis un silence.|جملة بسيطة دون كلمات غامضة، ثم صمت.
t The test shows a serious problem.|L’examen montre un problème sérieux.|يُظهر الفحص مشكلة خطيرة.
t I’m so sorry to have to tell you this.|Je suis vraiment désolé de devoir vous l’annoncer.|يؤسفني جدًا أن أخبرك بهذا.
t We don’t have all the answers yet.|Nous n’avons pas encore toutes les réponses.|ليست لدينا كل الإجابات بعد.
S Accueillir l’émotion|احتواء المشاعر
P Nommez l’émotion et laissez du temps. Évitez *Don’t worry*.|سمِّ الشعور وامنح الوقت، وتجنب *Don’t worry*.
t I can see this is a shock.|Je vois que c’est un choc.|أرى أن هذا صادم.
t It’s all right to be upset.|Vous avez le droit d’être bouleversé.|من الطبيعي أن تكون منزعجًا.
t We can stop here for a moment.|Nous pouvons nous arrêter un instant.|يمكننا التوقف قليلًا.
S Ne pas laisser seul|عدم تركه وحيدًا
P Terminez par la prochaine étape et un contact.|اختم بالخطوة التالية ووسيلة اتصال.
t You are not alone in this.|Vous n’êtes pas seul face à cela.|لست وحدك في هذا.
t Let’s talk about what happens next.|Parlons de la suite.|لنتحدث عما سيأتي.
t You can call us at any time.|Vous pouvez nous appeler à tout moment.|يمكنك الاتصال بنا في أي وقت.
D A|I’m afraid I have some difficult news.|Je crains d’avoir une nouvelle difficile.|يؤسفني أن لدي خبرًا صعبًا.
D B|What is it? Please tell me.|Qu’y a-t-il ? Dites-le-moi, s’il vous plaît.|ما هو؟ أخبرني من فضلك.
D A|The test shows a serious problem with your kidneys. I’m so sorry.|L’examen montre un problème sérieux aux reins. Je suis vraiment désolé.|يُظهر الفحص مشكلة خطيرة في كليتيك. أنا آسف جدًا.
D B|I don’t know what to say.|Je ne sais pas quoi dire.|لا أعرف ماذا أقول.
O I’m afraid I have some difficult news.
O I’m so sorry to have to tell you this.
O We can stop here for a moment.
O Let’s talk about what happens next.
C Dans *I’m afraid I have some difficult news*, que veut dire *I’m afraid* ?|في *I’m afraid I have some difficult news* ماذا تعني *I’m afraid*؟|Je regrette de vous dire;يؤسفني أن أقول|J’ai peur;أنا خائف|Je suis fâché;أنا غاضب|Formule polie avant une mauvaise nouvelle.|عبارة مهذبة قبل خبر سيئ.
Q Would you like someone ___ with you?|to be|be|being|*would like* quelqu’un *to* + verbe.|*would like someone to* مع الفعل.
C Quelle phrase accueille l’émotion ?|أي جملة تحتوي المشاعر؟|I can see this is a shock.|Don’t cry, please.|It’s nothing.|Elle reconnaît ce que vit la personne.|تعترف بما يعيشه الشخص.
Q We don’t have all the answers ___.|yet|already|still|*not … yet* = pas encore.|*not … yet* تعني ليس بعد.
E We can stop here for a moment.|We can stop here for a moment.|We can’t stop here for a moment.|We can stop here for a month.|*for a moment* = un instant.|*for a moment* تعني لحظة.
W You are not alone|Écrivez : « Vous n’êtes pas seul. »|اكتب: «لست وحدك.»|*alone* = seul.|*alone* تعني وحيد.
L med3-6|Écrire une lettre d’orientation|كتابة رسالة إحالة
B Transmettre un dossier clair à un confrère.|نقل ملف واضح إلى زميل.
S Ouvrir|البداية
P Le motif vient dès la première phrase.|يأتي السبب في الجملة الأولى.
t Dear Dr Smith,|Cher confrère, (Dr Smith)|عزيزي الدكتور سميث،
t Thank you for seeing this patient.|Merci de recevoir ce patient.|شكرًا لاستقبالك هذا المريض.
t I am writing to refer Mr Issa, a 52-year-old farmer.|Je vous adresse M. Issa, agriculteur de 52 ans.|أكتب إليك لأحيل السيد عيسى، مزارع عمره 52 عامًا.
S Résumer l’histoire|تلخيص التاريخ المرضي
P *He presented with* + symptômes. *He has a history of* + antécédents.|*He presented with* ثم الأعراض، و*He has a history of* ثم السوابق.
t He presented with chest pain on exertion.|Il a consulté pour une douleur thoracique à l’effort.|جاء يشكو ألمًا في الصدر عند الجهد.
t He has a history of high blood pressure.|Il a des antécédents d’hypertension.|لديه تاريخ من ارتفاع ضغط الدم.
t He has no known allergies.|Il n’a pas d’allergie connue.|ليست لديه حساسية معروفة.
S Dire ce qui a été fait|ذكر ما تم
P Examens, résultats et traitements : au passé simple ou au *present perfect*.|الفحوص والنتائج والعلاجات بالماضي البسيط أو *present perfect*.
t On examination, his blood pressure was high.|À l’examen, sa tension était élevée.|عند الفحص كان ضغطه مرتفعًا.
t The blood tests were normal.|Les analyses de sang étaient normales.|كانت تحاليل الدم طبيعية.
t He has been started on treatment.|Un traitement a été commencé.|بدأ العلاج.
S Demander et conclure|الطلب والختام
P Dites précisément ce que vous attendez.|قل بدقة ما تنتظره.
t I would be grateful for your opinion.|Je vous serais reconnaissant de votre avis.|سأكون ممتنًا لرأيك.
t Please do not hesitate to contact me.|N’hésitez pas à me contacter.|لا تتردد في الاتصال بي.
t Yours sincerely,|Cordialement,|مع خالص التقدير،
D A|Have you written the referral letter for Mr Issa?|As-tu écrit la lettre d’orientation de M. Issa ?|هل كتبت رسالة إحالة السيد عيسى؟
D B|Almost. I’ve added his history and the test results.|Presque. J’ai ajouté ses antécédents et les résultats.|تقريبًا. أضفت سوابقه ونتائج الفحوص.
D A|Don’t forget to say what you’re asking for.|N’oublie pas de dire ce que tu demandes.|لا تنسَ أن تقول ما تطلبه.
D B|Right. “I would be grateful for your opinion on further tests.”|Exact. « Je vous serais reconnaissant de votre avis sur d’autres examens. »|صحيح. «سأكون ممتنًا لرأيك حول فحوص إضافية.»
O I am writing to refer Mr Issa.
O He has a history of high blood pressure.
O He has no known allergies.
O I would be grateful for your opinion.
Q He has a ___ of asthma.|history|past|story|*a history of* = des antécédents de.|*a history of* تعني سوابق من.
Q I am writing to ___ this patient to you.|refer|send away|transfer me|*refer* = adresser à un confrère.|*refer* تعني يحيل إلى زميل.
C Que veut dire *He presented with fever* ?|ماذا تعني *He presented with fever*؟|Il a consulté pour de la fièvre;جاء يشكو الحمى|Il a offert un cadeau;قدّم هدية|Il n’a plus de fièvre;لم تعد لديه حمى|*present with* + symptôme.|*present with* ثم العرض.
Q I would be ___ for your opinion.|grateful|thankfully|pleased of|Formule écrite de politesse.|صيغة كتابية مهذبة.
R He has no known allergies .|Remettez dans l’ordre : « Il n’a pas d’allergie connue. »|رتّب: «ليست لديه حساسية معروفة.»|*no known* + nom.|*no known* ثم الاسم.
W The blood tests were normal|Écrivez : « Les analyses de sang étaient normales. »|اكتب: «كانت تحاليل الدم طبيعية.»|*were* au pluriel.|*were* مع الجمع.
XQ What ___ you in today?|brings|makes|puts|Question ouverte d’accueil.|سؤال افتتاحي مفتوح.
XC Quelle phrase demande ce qui inquiète le patient ?|أي جملة تسأل عما يقلق المريض؟|Is there anything you’re worried about?|Is there anything you eat?|Do you worry me?|*worried about* = inquiet de.|*worried about* تعني قلق من.
XQ Does anything make it ___?|worse|worst|bad|*make it worse* = aggraver.|*make it worse* تعني يزيد سوءًا.
XC Comment dire *fracture* simplement ?|كيف تقول *fracture* ببساطة؟|a broken bone|a hard bone|a bone cut off|Mot courant, compris de tous.|كلمة شائعة يفهمها الجميع.
XQ I’m ___ I have some difficult news.|afraid|fear|scary|Formule avant une mauvaise nouvelle.|عبارة قبل خبر سيئ.
XE If you have trouble breathing, get help straight away.|If you have trouble breathing, get help straight away.|If you have trouble breathing, go straight home.|If you have trouble bringing it, get help straight away.|*straight away* = immédiatement.|*straight away* تعني فورًا.
XR I would be grateful for your opinion .|Remettez dans l’ordre : « Je vous serais reconnaissant de votre avis. »|رتّب: «سأكون ممتنًا لرأيك.»|*grateful for* + nom.|*grateful for* ثم الاسم.
XW Tell me more about the pain|Écrivez : « Parlez-moi davantage de la douleur. »|اكتب: «حدثني أكثر عن الألم.»|*tell me more about*.|*tell me more about*.
XW He has no known allergies|Écrivez : « Il n’a pas d’allergie connue. »|اكتب: «ليست لديه حساسية معروفة.»|*no known allergies*.|*no known allergies*.
T What brings you in today?|Is there anything you’re worried about?|There are two options.|I’m so sorry to have to tell you this.|He has no known allergies.`);

;
// Modules 3 des classes A1 et A2 : les points du programme européen (CECRL) qui manquaient.
lisCours(`M a1m3|A1|Classe A1 · Module 3|المستوى A1 · الوحدة 3|Décrire, dire ses goûts, parler d’hier et de demain|الوصف والأذواق والحديث عن الأمس والغد
L a1m3-1|This, that, these, those|أسماء الإشارة: this وthat وthese وthose
B Montrer un objet, dire sa couleur et choisir dans une boutique.|أن تشير إلى شيء وتذكر لونه وتختار في متجر.
S Près ou loin ?|قريب أم بعيد؟
P *This* pour une chose près de vous, *that* pour une chose loin. Le geste de la main aide à retenir.|*this* لشيء قريب منك، و*that* لشيء بعيد. حركة اليد تساعد على الحفظ.
t This is my phone.|C’est mon téléphone. (ici)|هذا هاتفي. (هنا)
t That is my car.|C’est ma voiture. (là-bas)|تلك سيارتي. (هناك)
t What’s this?|Qu’est-ce que c’est ?|ما هذا؟
S Au pluriel|في الجمع
P Pour plusieurs choses : *these* (près) et *those* (loin). Le verbe devient *are*.|لعدة أشياء: *these* للقريب و*those* للبعيد، ويصبح الفعل *are*.
t These are my keys.|Ce sont mes clés. (ici)|هذه مفاتيحي. (هنا)
t Those shoes are beautiful.|Ces chaussures sont belles. (là-bas)|تلك الأحذية جميلة. (هناك)
t How much are these?|Combien coûtent ceux-ci ?|بكم هذه؟
S Les couleurs|الألوان
P La couleur se place avant le nom et ne change jamais, même au pluriel.|يأتي اللون قبل الاسم ولا يتغير أبدًا حتى في الجمع.
t a red bag, two red bags|un sac rouge, deux sacs rouges|حقيبة حمراء، حقيبتان حمراوان
t black, white, blue, green|noir, blanc, bleu, vert|أسود، أبيض، أزرق، أخضر
t yellow, brown, grey, orange|jaune, marron, gris, orange|أصفر، بني، رمادي، برتقالي
S One et ones|one وones
P Pour ne pas répéter le nom, dites *one* au singulier et *ones* au pluriel.|لتجنب تكرار الاسم نقول *one* للمفرد و*ones* للجمع.
t I like the blue one.|J’aime le bleu.|يعجبني الأزرق.
t The black ones, please.|Les noirs, s’il vous plaît.|السوداء من فضلك.
t Which one do you want?|Lequel voulez-vous ?|أيّها تريد؟
D A|Hello. How much is this shirt?|Bonjour. Combien coûte cette chemise ?|مرحبًا. بكم هذا القميص؟
D B|This one? It’s ten dollars.|Celle-ci ? Dix dollars.|هذا؟ عشرة دولارات.
D A|And those shoes?|Et ces chaussures, là-bas ?|وتلك الأحذية؟
D B|The brown ones? They’re thirty dollars.|Les marron ? Trente dollars.|البنية؟ ثلاثون دولارًا.
O What’s this?
O These are my keys.
O How much are those shoes?
O I like the blue one.
Q ___ is my sister. She is next to me.|This|These|Those|Une personne, près : *this*.|شخص قريب: *this*.
Q ___ are my books, here on the table.|These|This|That|Plusieurs, près : *these*.|أشياء قريبة: *these*.
Q Look at ___ birds in the sky!|those|that|this|Plusieurs, loin : *those*.|أشياء بعيدة: *those*.
Q I have two ___ bags.|green|greens|greenes|La couleur ne prend jamais de *-s*.|اللون لا يأخذ *-s* أبدًا.
C « Les noirs, s’il vous plaît » se dit…|«السوداء من فضلك» تُقال…|The black ones, please.|The blacks one, please.|The black, please ones.|*ones* remplace un nom au pluriel.|*ones* تحل محل اسم جمع.
R How much is that red bag ?|Remettez dans l’ordre : « Combien coûte ce sac rouge, là-bas ? »|رتّب: «بكم تلك الحقيبة الحمراء؟»|Couleur, puis nom.|اللون ثم الاسم.
E These are my keys.|These are my keys.|This is my key.|Those are my keys.|*these* a un son long : « ii ».|*these* لها صوت طويل.
W What is this?;What’s this?;What is this;What’s this|Écrivez : « Qu’est-ce que c’est ? » (près de vous)|اكتب: «ما هذا؟» (قريب منك)|*What* + *is* + *this*.|*What* ثم *is* ثم *this*.
L a1m3-2|Les jours, les mois et les dates|الأيام والأشهر والتواريخ
B Dire une date, un anniversaire et fixer un rendez-vous.|أن تذكر تاريخًا وعيد ميلاد وتحدد موعدًا.
S Les jours|الأيام
P Toujours une majuscule, et *on* devant le jour.|حرف كبير دائمًا، و*on* قبل اليوم.
t Monday, Tuesday, Wednesday, Thursday|lundi, mardi, mercredi, jeudi|الاثنين، الثلاثاء، الأربعاء، الخميس
t Friday, Saturday, Sunday|vendredi, samedi, dimanche|الجمعة، السبت، الأحد
t I work on Monday.|Je travaille lundi.|أعمل يوم الاثنين.
S Les mois et les saisons|الأشهر والفصول
P Majuscule aux mois, et *in* devant : *in May*. Les saisons s’écrivent en minuscules.|حرف كبير للأشهر و*in* قبلها: *in May*. أما الفصول فبحرف صغير.
t January, February, March, April|janvier, février, mars, avril|يناير، فبراير، مارس، أبريل
t May, June, July, August|mai, juin, juillet, août|مايو، يونيو، يوليو، أغسطس
t September, October, November, December|septembre, octobre, novembre, décembre|سبتمبر، أكتوبر، نوفمبر، ديسمبر
t in the rainy season|pendant la saison des pluies|في موسم الأمطار
S Les nombres de rang|الأعداد الترتيبية
P Pour une date, on dit *first, second, third*, puis on ajoute *-th*.|للتاريخ نقول *first, second, third* ثم نضيف *-th*.
t first, second, third|premier, deuxième, troisième|الأول، الثاني، الثالث
t fourth, fifth, twentieth|quatrième, cinquième, vingtième|الرابع، الخامس، العشرون
t My birthday is on the fifth of May.|Mon anniversaire est le cinq mai.|عيد ميلادي في الخامس من مايو.
S In, on, at|in وon وat
P *At* + heure, *on* + jour ou date, *in* + mois, année ou moment du jour.|*at* مع الساعة، و*on* مع اليوم أو التاريخ، و*in* مع الشهر أو السنة أو فترة من اليوم.
t at nine o’clock|à neuf heures|في الساعة التاسعة
t on Friday morning|vendredi matin|صباح الجمعة
t in the evening|le soir|في المساء
t I was born in 1998.|Je suis né en 1998.|ولدت عام 1998.
D A|When is your birthday?|C’est quand, ton anniversaire ?|متى عيد ميلادك؟
D B|It’s on the second of July. And yours?|Le deux juillet. Et le tien ?|في الثاني من يوليو. وأنت؟
D A|In December. Are you free on Saturday?|En décembre. Tu es libre samedi ?|في ديسمبر. هل أنت متفرغ يوم السبت؟
D B|Yes, at four o’clock.|Oui, à quatre heures.|نعم، في الرابعة.
O Today is Wednesday.
O My birthday is in July.
O Are you free on Saturday?
O I was born in 1998.
Q The meeting is ___ Tuesday.|on|in|at|Un jour : *on*.|يوم: *on*.
Q My son was born ___ August.|in|on|at|Un mois : *in*.|شهر: *in*.
Q The bus leaves ___ seven o’clock.|at|on|in|Une heure : *at*.|ساعة: *at*.
Q Today is the ___ of March. (3)|third|three|threeth|3e = *third*.|الثالث: *third*.
C Quel jour vient après *Tuesday* ?|أي يوم يأتي بعد *Tuesday*؟|Wednesday|Thursday|Monday|Mardi, puis mercredi.|الثلاثاء ثم الأربعاء.
E My birthday is on the thirteenth.|My birthday is on the thirteenth.|My birthday is on the thirtieth.|My birthday is on the third.|*thirteenth* = 13e, *thirtieth* = 30e.|*thirteenth* الثالث عشر، و*thirtieth* الثلاثون.
R Are you free on Friday morning ?|Remettez dans l’ordre : « Es-tu libre vendredi matin ? »|رتّب: «هل أنت متفرغ صباح الجمعة؟»|*Are you* + adjectif.|*Are you* ثم الصفة.
W in the evening|Écrivez : « le soir ».|اكتب: «في المساء».|*in the morning, in the afternoon, in the evening*.|نقول *in the morning* و*in the afternoon* و*in the evening*.
L a1m3-3|Dire ce que j’aime|التعبير عمّا أحب
B Parler de vos goûts et demander poliment ce que vous voulez.|أن تتحدث عن أذواقك وتطلب ما تريد بلطف.
S Du plus fort au plus faible|من الأقوى إلى الأضعف
P *Love* (adorer), *like* (aimer bien), *don’t mind* (ça ne me dérange pas), *don’t like*, *hate* (détester).|*love* أعشق، *like* أحب، *don’t mind* لا يزعجني، *don’t like* لا أحب، *hate* أكره.
t I love music.|J’adore la musique.|أعشق الموسيقى.
t I don’t like coffee.|Je n’aime pas le café.|لا أحب القهوة.
t She hates mosquitoes.|Elle déteste les moustiques.|هي تكره البعوض.
S Aimer faire : + -ing|أحب أن أفعل: + -ing
P Après *like, love, hate*, le verbe prend souvent *-ing*.|بعد *like, love, hate* يأخذ الفعل غالبًا *-ing*.
t I like cooking.|J’aime cuisiner.|أحب الطبخ.
t He loves playing football.|Il adore jouer au football.|هو يعشق لعب كرة القدم.
t Do you like reading?|Aimez-vous lire ?|هل تحب القراءة؟
S I like ou I’d like ?|I like أم I’d like؟
P *I like tea* : j’aime le thé, en général. *I’d like a tea* : je voudrais un thé, maintenant. Après *I’d like*, on met *to* + verbe.|*I like tea*: أحب الشاي عمومًا. *I’d like a tea*: أريد شايًا الآن. وبعد *I’d like* نضع *to* ثم الفعل.
t I’d like a glass of water.|Je voudrais un verre d’eau.|أريد كأس ماء.
t I’d like to learn English.|Je voudrais apprendre l’anglais.|أريد أن أتعلم الإنجليزية.
t Would you like some tea?|Voulez-vous du thé ?|هل تريد بعض الشاي؟
S Moi aussi, moi non plus|أنا أيضًا
P *Me too* répond à une phrase positive, *me neither* à une phrase négative.|*Me too* ردًا على جملة مثبتة، و*me neither* ردًا على جملة منفية.
t I love rice. Me too!|J’adore le riz. Moi aussi !|أعشق الأرز. أنا أيضًا!
t I don’t like fish. Me neither.|Je n’aime pas le poisson. Moi non plus.|لا أحب السمك. ولا أنا.
t What’s your favourite food?|Quel est ton plat préféré ?|ما طعامك المفضل؟
D A|Do you like football?|Tu aimes le football ?|هل تحب كرة القدم؟
D B|I love it! And I like swimming too.|J’adore ! Et j’aime aussi nager.|أعشقها! وأحب السباحة أيضًا.
D A|Me too. Would you like to play on Sunday?|Moi aussi. Tu voudrais jouer dimanche ?|أنا أيضًا. هل تريد أن تلعب يوم الأحد؟
D B|Yes, I’d love to!|Oui, avec grand plaisir !|نعم، بكل سرور!
O I love music.
O I don’t like coffee.
O Would you like some tea?
O I’d like to learn English.
Q He loves ___ football.|playing|plays|played|*love* + *-ing*.|*love* مع *-ing*.
Q I’m thirsty. ___ a glass of water, please.|I’d like|I like|I liking|Une demande maintenant : *I’d like*.|طلب الآن: *I’d like*.
Q “I don’t like snakes.” “Me ___.”|neither|too|also|Après une phrase négative : *me neither*.|بعد جملة منفية: *me neither*.
Q Would you like ___ with us?|to eat|eating|eat|*would like* + *to* + verbe.|*would like* ثم *to* مع الفعل.
C Quelle phrase est la plus forte ?|أي جملة هي الأقوى؟|I love it.|I like it.|I don’t mind it.|*love* est plus fort que *like*.|*love* أقوى من *like*.
E I’d like some tea.|Je voudrais du thé.;أريد بعض الشاي.|J’aime le thé.;أحب الشاي.|Je n’aime pas le thé.;لا أحب الشاي.|On entend le petit *d* de *I’d*.|نسمع حرف *d* الصغير في *I’d*.
R What is your favourite food ?|Remettez dans l’ordre : « Quel est votre plat préféré ? »|رتّب: «ما طعامك المفضل؟»|*What is your favourite* + nom.|*What is your favourite* ثم الاسم.
W I like cooking;I like to cook|Écrivez : « J’aime cuisiner. »|اكتب: «أحب الطبخ.»|*like* + *cooking*.|*like* ثم *cooking*.
L a1m3-4|Décrire et parler du temps qu’il fait|الوصف والحديث عن الطقس
B Décrire une personne, un objet et la météo.|أن تصف شخصًا وشيئًا والطقس.
S Les adjectifs et leurs contraires|الصفات وأضدادها
P Apprenez-les par deux : la mémoire retient mieux les paires.|احفظها أزواجًا، فالذاكرة تحتفظ بالأزواج بشكل أفضل.
t big, small|grand, petit|كبير، صغير
t new, old|neuf, vieux|جديد، قديم
t cheap, expensive|bon marché, cher|رخيص، غالٍ
t easy, difficult|facile, difficile|سهل، صعب
S La place de l’adjectif|مكان الصفة
P Avant le nom, ou après *be*. Jamais de *-s*.|قبل الاسم أو بعد *be*. ولا تأخذ *-s* أبدًا.
t a difficult question|une question difficile|سؤال صعب
t The question is difficult.|La question est difficile.|السؤال صعب.
t They are tall.|Ils sont grands.|هم طوال.
S Very, really, quite|very وreally وquite
P Ces mots se placent juste avant l’adjectif : *quite* (assez), *very* ou *really* (très).|توضع هذه الكلمات قبل الصفة مباشرة: *quite* نوعًا ما، و*very* أو *really* جدًا.
t It’s very hot.|Il fait très chaud.|الجو حار جدًا.
t The film is quite long.|Le film est assez long.|الفيلم طويل نوعًا ما.
t This is really good!|C’est vraiment bon !|هذا جيد حقًا!
S Le temps qu’il fait|حالة الطقس
P On utilise toujours *it* : *it’s hot, it’s raining*.|نستعمل دائمًا *it*: ‏*it’s hot, it’s raining*.
t What’s the weather like?|Quel temps fait-il ?|كيف الطقس؟
t It’s sunny and windy.|Il y a du soleil et du vent.|الجو مشمس وعاصف.
t It’s raining.|Il pleut.|إنها تمطر.
t It’s cold at night.|Il fait froid la nuit.|الجو بارد ليلًا.
D A|What’s the weather like in Agadez?|Quel temps fait-il à Agadez ?|كيف الطقس في أغاديز؟
D B|It’s very hot and windy today.|Il fait très chaud et il y a du vent aujourd’hui.|الجو حار جدًا وعاصف اليوم.
D A|Is the city big?|La ville est-elle grande ?|هل المدينة كبيرة؟
D B|It’s quite big, and it’s beautiful.|Elle est assez grande, et elle est belle.|كبيرة نوعًا ما وجميلة.
O What’s the weather like?
O It’s very hot today.
O This phone is expensive.
O They are really tall.
Q ___ raining today.|It’s|Is|He’s|Pour la météo : *it*.|للطقس نستعمل *it*.
Q My phone isn’t new. It’s ___.|old|big|cheap|Le contraire de *new* est *old*.|ضد *new* هو *old*.
Q They have ___.|a beautiful house|a house beautiful|beautiful a house|L’adjectif avant le nom.|الصفة قبل الاسم.
Q This exercise is ___ easy.|very|much|many|*very* + adjectif.|*very* مع الصفة.
C Quel est le contraire de *cheap* ?|ما ضد *cheap*؟|expensive|easy|small|Bon marché et cher.|رخيص وغالٍ.
E It’s windy.|Il y a du vent.;الجو عاصف.|Il fait chaud.;الجو حار.|Il pleut.;إنها تمطر.|*wind* = le vent.|*wind* تعني الريح.
R What is the weather like today ?|Remettez dans l’ordre : « Quel temps fait-il aujourd’hui ? »|رتّب: «كيف الطقس اليوم؟»|*What is … like?* = comment est.|*What is … like?* تعني كيف هو.
W It’s very hot;It is very hot|Écrivez : « Il fait très chaud. »|اكتب: «الجو حار جدًا.»|*It’s* + *very* + *hot*.|*It’s* ثم *very* ثم *hot*.
L a1m3-5|Hier : mes premiers mots au passé|الأمس: أولى كلماتي في الماضي
B Dire où vous étiez hier et raconter trois choses simples.|أن تقول أين كنت أمس وتحكي ثلاثة أشياء بسيطة.
S Être au passé|الكون في الماضي
P *I, he, she, it* → *was*. *You, we, they* → *were*.|مع *I, he, she, it* نقول *was*، ومع *you, we, they* نقول *were*.
t I was at home.|J’étais à la maison.|كنت في البيت.
t They were tired.|Ils étaient fatigués.|كانوا متعبين.
t Where were you?|Où étiez-vous ?|أين كنت؟
S Ajouter -ed|إضافة -ed
P La plupart des verbes prennent *-ed*, et c’est la même forme pour tout le monde.|معظم الأفعال تأخذ *-ed* بالصيغة نفسها للجميع.
t I worked yesterday.|J’ai travaillé hier.|عملت أمس.
t She cooked dinner.|Elle a préparé le dîner.|طبخت العشاء.
t We watched a film.|Nous avons regardé un film.|شاهدنا فيلمًا.
S Cinq verbes très utiles|خمسة أفعال مفيدة جدًا
P Ceux-là changent de forme. Retenez-les par cœur, ils reviennent tout le temps.|هذه تتغير صيغتها. احفظها لأنها تتكرر دائمًا.
t go → went|aller → je suis allé|يذهب → ذهب
t have → had|avoir → j’ai eu|يملك → كان لديه
t see → saw|voir → j’ai vu|يرى → رأى
t eat → ate|manger → j’ai mangé|يأكل → أكل
t buy → bought|acheter → j’ai acheté|يشتري → اشترى
S Dire quand|تحديد الوقت
P Le moment se place à la fin, ou tout au début.|يأتي الزمن في النهاية أو في البداية.
t I went to the market yesterday.|Je suis allé au marché hier.|ذهبت إلى السوق أمس.
t Last night, I ate fish.|Hier soir, j’ai mangé du poisson.|الليلة الماضية أكلت السمك.
t I saw her two days ago.|Je l’ai vue il y a deux jours.|رأيتها قبل يومين.
D A|Where were you yesterday?|Où étais-tu hier ?|أين كنت أمس؟
D B|I was at the market. I bought a bag.|J’étais au marché. J’ai acheté un sac.|كنت في السوق. اشتريت حقيبة.
D A|And in the evening?|Et le soir ?|وفي المساء؟
D B|I cooked dinner and watched a film.|J’ai préparé le dîner et regardé un film.|طبخت العشاء وشاهدت فيلمًا.
O I was at home yesterday.
O Where were you?
O I went to the market.
O We watched a film last night.
Q They ___ at school yesterday.|were|was|are|*they* → *were*.|مع *they* نقول *were*.
Q Yesterday I ___ to the bank.|went|go|goed|*go* devient *went*.|*go* تصبح *went*.
Q She ___ dinner last night.|cooked|cook|cooks|Verbe régulier : *-ed*.|فعل منتظم: *-ed*.
Q We ate fish two days ___.|ago|last|before now of|*two days ago* = il y a deux jours.|*two days ago* تعني قبل يومين.
C Quel est le passé de *buy* ?|ما ماضي *buy*؟|bought|buyed|buied|*buy* est irrégulier.|*buy* فعل شاذ.
E I saw your brother.|I saw your brother.|I see your brother.|I sold your brother.|*saw* est le passé de *see*.|*saw* ماضي *see*.
R I was very tired last night .|Remettez dans l’ordre : « J’étais très fatigué hier soir. »|رتّب: «كنت متعبًا جدًا الليلة الماضية.»|Le moment à la fin.|الزمن في النهاية.
W Where were you?;Where were you|Écrivez : « Où étiez-vous ? »|اكتب: «أين كنت؟»|*you* → *were*.|مع *you* نقول *were*.
L a1m3-6|Demain : going to et les invitations|الغد: going to والدعوات
B Annoncer un projet simple, inviter quelqu’un et répondre.|أن تعلن عن خطة بسيطة وتدعو شخصًا وترد على الدعوة.
S Aller faire|سأفعل
P *Be* + *going to* + verbe. C’est comme « je vais manger » en français.|*be* ثم *going to* ثم الفعل، وتعني «سوف أفعل».
t I’m going to cook.|Je vais cuisiner.|سأطبخ.
t She’s going to travel.|Elle va voyager.|ستسافر.
t We’re going to visit my uncle.|Nous allons rendre visite à mon oncle.|سنزور عمي.
S Dire non, poser une question|النفي والسؤال
P Tout se fait avec *be* : *I’m not going to…*, *Are you going to…?*|كل شيء بواسطة *be*: ‏*I’m not going to…* و*Are you going to…?*
t I’m not going to work tomorrow.|Je ne vais pas travailler demain.|لن أعمل غدًا.
t Are you going to come?|Vas-tu venir ?|هل ستأتي؟
t What are you going to do?|Qu’est-ce que tu vas faire ?|ماذا ستفعل؟
S Les mots du futur|كلمات المستقبل
P Pas de *the* devant *next* : *next week*.|لا نضع *the* قبل *next*: ‏*next week*.
t tomorrow|demain|غدًا
t next week, next month|la semaine prochaine, le mois prochain|الأسبوع القادم، الشهر القادم
t this weekend|ce week-end|نهاية هذا الأسبوع
S Inviter et répondre|الدعوة والرد
P *Let’s* propose, *Can you come?* invite. Pour refuser, dites *sorry* et une raison.|*Let’s* للاقتراح، و*Can you come?* للدعوة. وللرفض قل *sorry* مع السبب.
t Let’s go to the park!|Allons au parc !|هيا نذهب إلى الحديقة!
t Can you come on Friday?|Peux-tu venir vendredi ?|هل يمكنك المجيء يوم الجمعة؟
t Sorry, I can’t. I’m busy.|Désolé, je ne peux pas. Je suis occupé.|عذرًا، لا أستطيع. أنا مشغول.
t Great idea!|Très bonne idée !|فكرة رائعة!
D A|What are you going to do this weekend?|Qu’est-ce que tu vas faire ce week-end ?|ماذا ستفعل في نهاية هذا الأسبوع؟
D B|I’m going to visit my grandmother.|Je vais rendre visite à ma grand-mère.|سأزور جدتي.
D A|Can you come to my house on Sunday?|Peux-tu venir chez moi dimanche ?|هل يمكنك المجيء إلى بيتي يوم الأحد؟
D B|Great idea! What time?|Très bonne idée ! À quelle heure ?|فكرة رائعة! في أي ساعة؟
O I’m going to cook tonight.
O What are you going to do?
O Can you come on Friday?
O Sorry, I can’t. I’m busy.
Q She ___ going to travel.|is|are|do|*she* → *is going to*.|مع *she* نقول *is going to*.
Q We’re going to ___ a house.|buy|buying|bought|Après *going to*, verbe nu.|بعد *going to* الفعل المجرد.
Q I’ll see you ___ week.|next|the next|after|Pas de *the* : *next week*.|دون *the*: ‏*next week*.
Q ___ you going to call him?|Are|Do|Is|Question avec *be*.|سؤال بـ *be*.
C On vous invite, mais vous êtes occupé. Vous dites…|دعاك أحد وأنت مشغول. تقول…|Sorry, I can’t. I’m busy.|No, I don’t can.|I’m not idea.|Excuse, refus, raison.|اعتذار ثم رفض ثم سبب.
E I’m not going to work tomorrow.|Je ne vais pas travailler demain.;لن أعمل غدًا.|Je vais travailler demain.;سأعمل غدًا.|Je ne travaille pas le matin.;لا أعمل في الصباح.|Écoutez bien *not*.|انتبه إلى *not*.
R What are you going to do tomorrow ?|Remettez dans l’ordre : « Qu’est-ce que tu vas faire demain ? »|رتّب: «ماذا ستفعل غدًا؟»|*What* + *are you* + *going to do*.|*What* ثم *are you* ثم *going to do*.
W Let’s go;Let’s go!;Let us go|Écrivez : « Allons-y ! »|اكتب: «هيا بنا!»|*Let’s* + verbe nu.|*Let’s* مع الفعل المجرد.
T How much are those shoes?|My birthday is in July.|I’d like some water, please.|I went to the market yesterday.|What are you going to do tomorrow?
XQ ___ are my friends, over there.|Those|This|That|Plusieurs, loin.|جمع بعيد.
XQ We have English ___ Mondays.|on|in|at|Un jour : *on*.|يوم: *on*.
XQ I love ___ to music.|listening|listen|listened|*love* + *-ing*.|*love* مع *-ing*.
XQ I’d like ___ a coffee.|to have|having|have|*I’d like to* + verbe.|*I’d like to* مع الفعل.
XQ It’s a ___ car.|new red|red news|reds new|Adjectifs avant le nom, sans *-s*.|الصفات قبل الاسم دون *-s*.
XQ Last week we ___ a good film.|saw|see|seed|*see* devient *saw*.|*see* تصبح *saw*.
XQ They ___ going to come.|aren’t|don’t|isn’t|*they* + *aren’t going to*.|*they* مع *aren’t going to*.
XR What is the weather like today ?|Remettez dans l’ordre : « Quel temps fait-il aujourd’hui ? »|رتّب: «كيف الطقس اليوم؟»|*What is the weather like?*|السؤال هو *What is the weather like?*
XE Would you like some tea?|Would you like some tea?|Do you like some tea?|Would you like some tree?|*Would you like* = voulez-vous.|*Would you like* تعني هل تريد.
XW I was at home yesterday;Yesterday I was at home;Yesterday, I was at home|Écrivez : « J’étais à la maison hier. »|اكتب: «كنت في البيت أمس.»|*I was* + *at home*.|*I was* ثم *at home*.
M a2m3|A2|Classe A2 · Module 3|المستوى A2 · الوحدة 3|Organiser, se déplacer et faire de vraies phrases|التنظيم والتنقل وبناء جمل حقيقية
L a2m3-1|Mes rendez-vous : le présent pour le futur|مواعيدي: المضارع للمستقبل
B Parler d’un programme déjà fixé et trouver une date ensemble.|أن تتحدث عن برنامج محدد وتتفق على موعد.
S Un rendez-vous est déjà un fait|الموعد أمر محدد
P Quand la date et le lieu sont fixés, on emploie *be* + *-ing*, avec un mot de temps.|عندما يكون التاريخ والمكان محددين نستعمل *be* مع *-ing* وكلمة زمنية.
t I’m meeting Ali at five.|Je vois Ali à cinq heures.|سألتقي بعلي في الخامسة.
t We’re leaving on Monday.|Nous partons lundi.|سنغادر يوم الاثنين.
t She isn’t working tomorrow.|Elle ne travaille pas demain.|لن تعمل غدًا.
S Going to ou -ing ?|going to أم -ing؟
P *Going to* : une intention, dans ma tête. *-ing* : c’est organisé, dans mon agenda.|*going to* لنيّة في ذهني، و*-ing* لأمر منظَّم في جدولي.
t I’m going to learn Spanish one day.|Un jour, j’apprendrai l’espagnol. (idée)|سأتعلم الإسبانية يومًا ما. (نيّة)
t I’m starting Spanish on Monday.|Je commence l’espagnol lundi. (inscrit)|سأبدأ الإسبانية يوم الاثنين. (مسجَّل)
t What are you doing tonight?|Que fais-tu ce soir ?|ماذا ستفعل الليلة؟
S Les horaires officiels|المواعيد الرسمية
P Pour un train, un film ou un cours, l’horaire se dit au présent simple.|لمواعيد القطار أو الفيلم أو الدرس نستعمل المضارع البسيط.
t The train leaves at six.|Le train part à six heures.|يغادر القطار في السادسة.
t The lesson starts tomorrow.|Le cours commence demain.|يبدأ الدرس غدًا.
t What time does the film start?|À quelle heure commence le film ?|متى يبدأ الفيلم؟
S Trouver un moment|إيجاد وقت مناسب
P *How about…?* et *Does … suit you?* servent à proposer une date.|*How about…?* و*Does … suit you?* لاقتراح موعد.
t How about Thursday?|Que dis-tu de jeudi ?|ما رأيك بالخميس؟
t Does ten o’clock suit you?|Dix heures vous convient ?|هل تناسبك العاشرة؟
t I’m busy then, but I’m free after four.|Je suis pris à ce moment, mais libre après quatre heures.|أنا مشغول حينها لكنني متفرغ بعد الرابعة.
D A|What are you doing on Thursday?|Que fais-tu jeudi ?|ماذا ستفعل يوم الخميس؟
D B|I’m seeing the dentist at ten.|Je vois le dentiste à dix heures.|سأرى طبيب الأسنان في العاشرة.
D A|How about lunch at one?|Que dis-tu d’un déjeuner à une heure ?|ما رأيك بالغداء في الواحدة؟
D B|Perfect. I’m not working in the afternoon.|Parfait. Je ne travaille pas l’après-midi.|ممتاز. لا أعمل بعد الظهر.
O What are you doing tonight?
O I’m meeting Ali at five.
O Does ten o’clock suit you?
O We’re leaving on Monday.
Q We ___ to Zinder tomorrow. The tickets are here.|are flying|fly|flew|C’est organisé : *be* + *-ing*.|الأمر منظَّم: *be* مع *-ing*.
Q The bus ___ at eight every day.|leaves|is leave|leaving|Horaire officiel : présent simple.|موعد رسمي: مضارع بسيط.
Q ___ about Friday?|How|What’s|Who|*How about…?* propose.|*How about…?* للاقتراح.
Q ___ you doing anything tonight?|Are|Do|Is|*Are you doing…?*|السؤال: *Are you doing…?*
C Quelle phrase est dans l’agenda ?|أي جملة موجودة في الجدول؟|I’m seeing the doctor at nine.|I’m going to travel one day.|I like doctors.|Heure fixée : *be* + *-ing*.|ساعة محددة: *be* مع *-ing*.
E She isn’t working tomorrow.|She isn’t working tomorrow.|She is working tomorrow.|She isn’t walking tomorrow.|Écoutez *isn’t* et *working*.|انتبه إلى *isn’t* و*working*.
R What time does the film start ?|Remettez dans l’ordre : « À quelle heure commence le film ? »|رتّب: «متى يبدأ الفيلم؟»|*does* + sujet + verbe nu.|*does* ثم الفاعل ثم الفعل المجرد.
W What are you doing tonight?;What are you doing tonight;What are you doing this evening?|Écrivez : « Que fais-tu ce soir ? »|اكتب: «ماذا ستفعل الليلة؟»|*tonight* = ce soir.|*tonight* تعني الليلة.
L a2m3-2|Si… : les vérités et les conséquences|إذا…: الحقائق والنتائج
B Relier une condition à son résultat, sans mettre will au mauvais endroit.|أن تربط الشرط بنتيجته دون وضع will في المكان الخطأ.
S Toujours vrai|صحيح دائمًا
P Deux présents : *if* + présent, présent. On peut dire *when* à la place.|مضارعان: *if* مع المضارع ثم مضارع، ويمكن استعمال *when*.
t If you heat ice, it melts.|Si l’on chauffe la glace, elle fond.|إذا سخّنت الثلج يذوب.
t If I drink coffee, I don’t sleep.|Si je bois du café, je ne dors pas.|إذا شربت القهوة لا أنام.
t Plants die if they have no water.|Les plantes meurent si elles n’ont pas d’eau.|تموت النباتات إذا لم يكن لها ماء.
S Possible demain|ممكن غدًا
P *If* + présent, puis *will*. Jamais *will* juste après *if*.|*if* مع المضارع ثم *will*. ولا نضع *will* بعد *if* مباشرة.
t If it rains, we’ll stay home.|S’il pleut, nous resterons à la maison.|إذا أمطرت سنبقى في البيت.
t If you run, you’ll catch the bus.|Si tu cours, tu auras le bus.|إذا ركضت ستلحق بالحافلة.
t I’ll be angry if you’re late.|Je serai fâché si tu es en retard.|سأغضب إذا تأخرت.
S La virgule et l’ordre|الفاصلة والترتيب
P Les deux parties changent de place. On met une virgule seulement si *if* commence.|يمكن تبديل الجزأين. نضع فاصلة فقط إذا بدأت الجملة بـ *if*.
t If you need help, call me.|Si tu as besoin d’aide, appelle-moi.|إذا احتجت إلى مساعدة فاتصل بي.
t Call me if you need help.|Appelle-moi si tu as besoin d’aide.|اتصل بي إذا احتجت إلى مساعدة.
t What will you do if you fail?|Que feras-tu si tu échoues ?|ماذا ستفعل إذا فشلت؟
S Prévenir et promettre|التحذير والوعد
P La même forme sert à avertir, à promettre et à négocier.|تُستعمل الصيغة نفسها للتحذير والوعد والتفاوض.
t If you touch it, you’ll burn yourself.|Si tu le touches, tu te brûleras.|إذا لمسته ستحترق.
t If you help me, I’ll help you.|Si tu m’aides, je t’aiderai.|إذا ساعدتني سأساعدك.
t If you buy two, I’ll lower the price.|Si vous en achetez deux, je baisserai le prix.|إذا اشتريت اثنين سأخفض السعر.
D A|Will you come to the match on Sunday?|Tu viendras au match dimanche ?|هل ستأتي إلى المباراة يوم الأحد؟
D B|If I finish my work, I’ll come.|Si je finis mon travail, je viendrai.|إذا أنهيت عملي سآتي.
D A|And if it rains?|Et s’il pleut ?|وإذا أمطرت؟
D B|If it rains, we’ll watch it on TV.|S’il pleut, nous le regarderons à la télé.|إذا أمطرت سنشاهدها على التلفاز.
O If it rains, we’ll stay home.
O Call me if you need help.
O If you help me, I’ll help you.
O What will you do if you fail?
Q If she ___, I’ll tell her.|calls|will call|called will|Après *if*, le présent.|بعد *if* المضارع.
Q If you mix blue and yellow, you ___ green.|get|will got|getting|Toujours vrai : deux présents.|حقيقة: مضارعان.
Q I’ll wait ___ you’re late.|if|will|that|*if* = si.|*if* تعني إذا.
Q If we leave now, we ___ on time.|’ll be|are been|be|Conséquence future : *will*.|نتيجة مستقبلية: *will*.
C Où est l’erreur dans *If it will rain, I’ll stay* ?|أين الخطأ في *If it will rain, I’ll stay*؟|will rain|I’ll|stay|Pas de *will* après *if* : *if it rains*.|لا *will* بعد *if*: ‏*if it rains*.
E If you’re tired, go to bed.|If you’re tired, go to bed.|If you’re tired, go to the bed shop.|If you’re trying, go to bed.|*tired* = fatigué.|*tired* تعني متعب.
R If you run you will catch the bus .|Remettez dans l’ordre : « Si tu cours, tu auras le bus. »|رتّب: «إذا ركضت ستلحق بالحافلة.»|*if* + présent, puis *will*.|*if* مع المضارع ثم *will*.
W Call me if you need help;If you need help, call me;If you need help call me|Écrivez : « Appelle-moi si tu as besoin d’aide. »|اكتب: «اتصل بي إذا احتجت إلى مساعدة.»|Un ordre va très bien avec *if*.|الأمر يناسب *if* تمامًا.
L a2m3-3|Comment ? Les adverbes|كيف؟ الأحوال
B Dire de quelle façon on fait quelque chose.|أن تصف كيفية القيام بشيء.
S Fabriquer un adverbe|صياغة الحال
P Adjectif + *-ly*. Si l’adjectif finit par *-y*, il devient *-ily*.|الصفة مع *-ly*. وإذا انتهت الصفة بـ *-y* تصبح *-ily*.
t slow → slowly|lent → lentement|بطيء ← ببطء
t careful → carefully|prudent → prudemment|حذر ← بحذر
t easy → easily|facile → facilement|سهل ← بسهولة
S Ceux qui trichent|الشاذة
P *Good* devient *well*. *Fast, hard, late, early* ne changent pas.|*good* تصبح *well*. أما *fast, hard, late, early* فلا تتغير.
t She sings well.|Elle chante bien.|تغني جيدًا.
t He works hard.|Il travaille dur.|يعمل بجد.
t They arrived late.|Ils sont arrivés en retard.|وصلوا متأخرين.
S Où le placer|أين نضعه
P Après le verbe, ou après le complément. Jamais entre les deux.|بعد الفعل أو بعد المفعول، وليس بينهما أبدًا.
t He speaks English well.|Il parle bien anglais.|يتكلم الإنجليزية جيدًا.
t Please drive carefully.|Conduisez prudemment, s’il vous plaît.|قد السيارة بحذر من فضلك.
t She closed the door quietly.|Elle a fermé la porte doucement.|أغلقت الباب بهدوء.
S Comparer des actions|المقارنة بين الأفعال
P *More* + adverbe en *-ly*. *Fast* → *faster*, *well* → *better*, *badly* → *worse*.|*more* مع الحال المنتهي بـ *-ly*. و*fast* تصبح *faster* و*well* تصبح *better* و*badly* تصبح *worse*.
t Speak more slowly, please.|Parlez plus lentement, s’il vous plaît.|تكلم ببطء أكثر من فضلك.
t She runs faster than me.|Elle court plus vite que moi.|تركض أسرع مني.
t I feel better today.|Je me sens mieux aujourd’hui.|أشعر بتحسن اليوم.
D A|How does your son work at school?|Comment travaille votre fils à l’école ?|كيف يعمل ابنك في المدرسة؟
D B|He works hard, and he reads well.|Il travaille dur et il lit bien.|يعمل بجد ويقرأ جيدًا.
D A|And his writing?|Et son écriture ?|وكتابته؟
D B|He writes too quickly. He needs to work more carefully.|Il écrit trop vite. Il doit travailler avec plus de soin.|يكتب بسرعة زائدة. يحتاج إلى العمل بعناية أكبر.
O Speak more slowly, please.
O She sings very well.
O He works hard.
O Please drive carefully.
Q He drives very ___.|carefully|careful|care|On décrit l’action.|نصف الفعل.
Q She is a ___ singer.|good|well|goodly|On décrit la personne : adjectif.|نصف الشخص: صفة.
Q You speak English ___.|well|good|goodly|Comment parle-t-on ? *well*.|كيف يتكلم؟ *well*.
Q They worked ___ all day.|hard|hardly|harder than of|*hardly* veut dire « à peine ».|*hardly* تعني بالكاد.
Q Can you walk ___, please?|faster|more fast|fastly|*fast* → *faster*.|*fast* تصبح *faster*.
C Quel est l’adverbe de *easy* ?|ما الحال من *easy*؟|easily|easyly|easy like|*-y* devient *-ily*.|*-y* تصبح *-ily*.
R She closed the door very quietly .|Remettez dans l’ordre : « Elle a fermé la porte très doucement. »|رتّب: «أغلقت الباب بهدوء شديد.»|Verbe, complément, adverbe.|الفعل ثم المفعول ثم الحال.
W Speak more slowly, please;Speak more slowly please;Please speak more slowly;Speak slower, please|Écrivez : « Parlez plus lentement, s’il vous plaît. »|اكتب: «تكلم ببطء أكثر من فضلك.»|La phrase la plus utile du voyageur !|أهم جملة للمسافر!
L a2m3-4|Se déplacer : prépositions et transports|التنقل: حروف الجر والمواصلات
B Expliquer un trajet du départ à l’arrivée.|أن تشرح طريقًا من البداية إلى النهاية.
S Le mouvement|الحركة
P Chaque mot dessine un chemin : *into* (entrer dans), *out of* (sortir de), *across* (d’un côté à l’autre), *through* (à travers), *along* (le long de).|كل كلمة ترسم مسارًا: *into* إلى داخل، *out of* خارج، *across* عبر من جهة إلى أخرى، *through* خلال، *along* على طول.
t Go across the bridge.|Traversez le pont.|اعبر الجسر.
t Walk along the river.|Longez le fleuve.|امشِ على طول النهر.
t She came out of the shop.|Elle est sortie de la boutique.|خرجت من المتجر.
t We drove through the desert.|Nous avons traversé le désert en voiture.|عبرنا الصحراء بالسيارة.
S To, at, home|to وat وhome
P *Go to* pour le mouvement, *be at* pour la position. *Home* se passe de *to*.|*go to* للحركة، و*be at* للموقع. و*home* لا تحتاج إلى *to*.
t I’m going to school.|Je vais à l’école.|أنا ذاهب إلى المدرسة.
t I’m at school.|Je suis à l’école.|أنا في المدرسة.
t Let’s go home.|Rentrons à la maison.|هيا نعود إلى البيت.
S Les transports|وسائل النقل
P *By* + transport, mais *on foot*. On monte *on* a bus, mais *in* a car.|*by* مع وسيلة النقل، لكن *on foot* سيرًا. ونركب *on* a bus لكن *in* a car.
t I go to work by bus.|Je vais au travail en bus.|أذهب إلى العمل بالحافلة.
t We went on foot.|Nous y sommes allés à pied.|ذهبنا سيرًا على الأقدام.
t Get on the bus, get off here.|Montez dans le bus, descendez ici.|اركب الحافلة وانزل هنا.
t Get in the car.|Monte dans la voiture.|اركب السيارة.
S Temps et distance|الوقت والمسافة
P *It takes* + durée. *How far* demande la distance.|*It takes* مع المدة، و*How far* للسؤال عن المسافة.
t How long does it take?|Combien de temps faut-il ?|كم يستغرق ذلك؟
t It takes twenty minutes.|Il faut vingt minutes.|يستغرق عشرين دقيقة.
t How far is it?|C’est à quelle distance ?|كم تبعد؟
D A|Excuse me, how do I get to the museum?|Pardon, comment va-t-on au musée ?|عذرًا، كيف أصل إلى المتحف؟
D B|Go along this street, then across the bridge.|Suivez cette rue, puis traversez le pont.|امشِ على طول هذا الشارع ثم اعبر الجسر.
D A|How long does it take on foot?|Combien de temps à pied ?|كم يستغرق سيرًا؟
D B|About fifteen minutes. Or you can go by taxi.|Environ quinze minutes. Ou vous pouvez y aller en taxi.|حوالي خمس عشرة دقيقة. أو يمكنك الذهاب بالتاكسي.
O How do I get to the museum?
O How long does it take?
O Go across the bridge.
O I go to work by bus.
Q They walked ___ the road.|across|into of|at|D’un côté à l’autre : *across*.|من جهة إلى أخرى: *across*.
Q I go to work ___ foot.|on|by|with|Exception : *on foot*.|استثناء: *on foot*.
Q We got ___ the bus at the station.|on|in to|at|*get on a bus*.|نقول *get on a bus*.
Q He went ___ at six.|home|to home|at the home of|*go home*, sans *to*.|*go home* دون *to*.
C *It takes an hour* veut dire…|*It takes an hour* تعني…|Il faut une heure.;يستغرق ساعة.|Il est une heure.;الساعة الواحدة.|Il prend une montre.;يأخذ ساعة يد.|*take* = durer, pour un trajet.|*take* تعني يستغرق.
E Walk along the river.|Walk along the river.|Walk across the river.|Work along the river.|*along* = le long de.|*along* على طول.
R How far is it from here ?|Remettez dans l’ordre : « C’est à quelle distance d’ici ? »|رتّب: «كم تبعد من هنا؟»|*How far* + *is it*.|*How far* ثم *is it*.
W How long does it take?;How long does it take|Écrivez : « Combien de temps faut-il ? »|اكتب: «كم يستغرق ذلك؟»|*How long* + *does it take*.|*How long* ثم *does it take*.
L a2m3-5|À qui est-ce ? Mine, yours, myself|لمن هذا؟ mine وyours وmyself
B Dire à qui appartient une chose et ce que l’on fait soi-même.|أن تقول لمن الشيء وما تفعله بنفسك.
S Mine, yours, hers|mine وyours وhers
P Ces mots remplacent le nom : *my book* → *mine*. On ne met jamais de nom après.|هذه الكلمات تحل محل الاسم: *my book* تصبح *mine*. ولا نضع اسمًا بعدها.
t This bag is mine.|Ce sac est à moi.|هذه الحقيبة لي.
t Is this yours?|C’est à vous ?|هل هذا لك؟
t The red one is hers.|Le rouge est à elle.|الأحمر لها.
t That house is ours.|Cette maison est à nous.|ذلك البيت لنا.
S Whose : à qui|whose: لمن
P *Whose* + nom + *is this?* On répond avec *’s* ou un pronom.|*whose* ثم الاسم ثم *is this?* ونجيب بـ *’s* أو بضمير.
t Whose phone is this?|À qui est ce téléphone ?|لمن هذا الهاتف؟
t It’s Fatima’s.|C’est celui de Fatima.|إنه لفاطمة.
t It belongs to my brother.|Il appartient à mon frère.|إنه ملك أخي.
S Soi-même|بالنفس
P *Myself, yourself, himself, herself, ourselves, themselves* : quand le sujet agit sur lui-même.|*myself, yourself, himself, herself, ourselves, themselves* عندما يعود الفعل على الفاعل.
t I cut myself.|Je me suis coupé.|جرحت نفسي.
t Help yourself!|Servez-vous !|تفضل، اخدم نفسك!
t She made it herself.|Elle l’a fait elle-même.|صنعته بنفسها.
S Le piège du français|انتبه
P « Se laver, se lever, se marier » n’ont pas de *myself* en anglais : *wash, get up, get married*.|أفعال مثل «يغتسل ويستيقظ ويتزوج» لا تأخذ *myself* بالإنجليزية: *wash, get up, get married*.
t I get up at six.|Je me lève à six heures.|أستيقظ في السادسة.
t They got married in May.|Ils se sont mariés en mai.|تزوجا في مايو.
t We met in Dakar.|Nous nous sommes rencontrés à Dakar.|التقينا في داكار.
t They love each other.|Ils s’aiment l’un l’autre.|يحبان بعضهما.
D A|Whose keys are these?|À qui sont ces clés ?|لمن هذه المفاتيح؟
D B|They’re not mine. Maybe they’re Omar’s.|Elles ne sont pas à moi. Peut-être à Omar.|ليست لي. ربما هي لعمر.
D A|And this cake? Did you buy it?|Et ce gâteau ? Tu l’as acheté ?|وهذه الكعكة؟ هل اشتريتها؟
D B|No, I made it myself. Help yourself!|Non, je l’ai fait moi-même. Sers-toi !|لا، صنعتها بنفسي. تفضل!
O Whose phone is this?
O This bag is mine.
O Help yourself!
O I made it myself.
Q This isn’t my pen. Is it ___?|yours|your|you|Sans nom après : *yours*.|دون اسم بعدها: *yours*.
Q ___ car is that?|Whose|Who’s|Who|*Whose* = à qui.|*whose* تعني لمن.
Q She taught ___ to swim.|herself|sheself|hers|*she* → *herself*.|*she* تصبح *herself*.
Q They ___ married last year.|got|got themselves|were themselves|Pas de *themselves* : *get married*.|دون *themselves*: ‏*get married*.
Q The blue house is ___.|ours|our|us|*ours* remplace *our house*.|*ours* تحل محل *our house*.
E It’s hers.|C’est à elle.;هو لها.|C’est ici.;هو هنا.|C’est à lui.;هو له.|*hers* = à elle.|*hers* تعني لها.
R Whose shoes are these ?|Remettez dans l’ordre : « À qui sont ces chaussures ? »|رتّب: «لمن هذه الأحذية؟»|*Whose* + nom + *are these*.|*Whose* ثم الاسم ثم *are these*.
W Help yourself;Help yourself!|Écrivez : « Servez-vous ! » (à une personne)|اكتب: «تفضل، اخدم نفسك!»|Formule d’accueil très courante.|عبارة ترحيب شائعة.
L a2m3-6|Vouloir, espérer, essayer : to + verbe|الإرادة والأمل والمحاولة: to + الفعل
B Enchaîner deux verbes et expliquer pourquoi vous faites quelque chose.|أن تربط بين فعلين وتشرح لماذا تفعل شيئًا.
S Les verbes avec to|الأفعال مع to
P *Want, need, hope, decide, try, learn, forget* sont suivis de *to* + verbe.|*want, need, hope, decide, try, learn, forget* يليها *to* ثم الفعل.
t I want to change my job.|Je veux changer de travail.|أريد تغيير عملي.
t We decided to stay.|Nous avons décidé de rester.|قررنا البقاء.
t Don’t forget to call him.|N’oublie pas de l’appeler.|لا تنسَ أن تتصل به.
S Les verbes avec -ing|الأفعال مع -ing
P *Enjoy, finish, stop, keep* sont suivis de *-ing*.|*enjoy, finish, stop, keep* يليها *-ing*.
t I enjoy cooking.|J’aime cuisiner.|أستمتع بالطبخ.
t Have you finished eating?|As-tu fini de manger ?|هل انتهيت من الأكل؟
t Keep trying!|Continue d’essayer !|استمر في المحاولة!
S Pourquoi ? To|لماذا؟ to
P Pour dire le but, *to* suffit. Ne dites jamais *for* + verbe.|للتعبير عن الغرض تكفي *to*. ولا نقول أبدًا *for* مع الفعل.
t I went to the shop to buy bread.|Je suis allé à la boutique pour acheter du pain.|ذهبت إلى المتجر لأشتري الخبز.
t She’s studying to become a nurse.|Elle étudie pour devenir infirmière.|تدرس لتصبح ممرضة.
t I’m calling to say thank you.|J’appelle pour dire merci.|أتصل لأقول شكرًا.
S Vouloir que quelqu’un fasse|أريد أن يفعل شخص آخر
P Pas de *that* : *want* + personne + *to* + verbe.|لا نستعمل *that*: ‏*want* ثم الشخص ثم *to* مع الفعل.
t I want you to listen.|Je veux que tu écoutes.|أريدك أن تستمع.
t She asked me to wait.|Elle m’a demandé d’attendre.|طلبت مني أن أنتظر.
t He told us not to worry.|Il nous a dit de ne pas nous inquiéter.|قال لنا ألا نقلق.
D A|Why are you learning English?|Pourquoi apprends-tu l’anglais ?|لماذا تتعلم الإنجليزية؟
D B|I want to work in a hospital in Ghana.|Je veux travailler dans un hôpital au Ghana.|أريد العمل في مستشفى في غانا.
D A|That’s great. Do you enjoy studying?|C’est super. Tu aimes étudier ?|هذا رائع. هل تستمتع بالدراسة؟
D B|Yes, but I need to practise more.|Oui, mais j’ai besoin de pratiquer davantage.|نعم، لكنني أحتاج إلى التدرب أكثر.
O I want to change my job.
O Don’t forget to call him.
O I enjoy cooking.
O I want you to listen.
Q I hope ___ you soon.|to see|seeing|see|*hope to do*.|نقول *hope to do*.
Q She enjoys ___.|dancing|to dance|dance|*enjoy doing*.|نقول *enjoy doing*.
Q He went to town ___ a phone.|to buy|for buy|buying to|Le but : *to* + verbe.|الغرض: *to* مع الفعل.
Q I want ___ here.|you to stay|that you stay|you stay|*want* + personne + *to*.|*want* ثم الشخص ثم *to*.
Q Stop ___! The baby is sleeping.|talking|to talking|talk|*stop doing* = arrêter de.|*stop doing* تعني التوقف عن.
E We decided to leave.|We decided to leave.|We decided to live.|We decided to leaf.|*leave* a un son long, *live* un son court.|*leave* بصوت طويل و*live* بصوت قصير.
R She asked me to help her .|Remettez dans l’ordre : « Elle m’a demandé de l’aider. »|رتّب: «طلبت مني أن أساعدها.»|*ask* + personne + *to*.|*ask* ثم الشخص ثم *to*.
W Don’t forget to call me;Do not forget to call me|Écrivez : « N’oublie pas de m’appeler. »|اكتب: «لا تنسَ أن تتصل بي.»|*forget to* + verbe.|*forget to* مع الفعل.
T What are you doing on Thursday?|If it rains, we’ll stay home.|Speak more slowly, please.|How long does it take?|I want to learn English to find a job.
XQ I ___ my cousin at the airport at six tonight.|am meeting|meet usually|met|Rendez-vous fixé.|موعد محدد.
XQ If you ___ hungry, there is some rice.|are|will be|were be|Après *if*, le présent.|بعد *if* المضارع.
XQ She speaks French ___.|perfectly|perfect|perfection|On décrit l’action.|نصف الفعل.
XQ We drove ___ the forest.|through|on foot|along of|À travers : *through*.|خلال: *through*.
XQ “Is this your coat?” “Yes, it’s ___.”|mine|my|me|*mine* = à moi.|*mine* تعني لي.
XQ They want ___ with them.|me to come|that I come|me come|*want someone to do*.|نقول *want someone to do*.
XQ I finished ___ at noon.|working|to work|work|*finish doing*.|نقول *finish doing*.
XR What time does the train leave ?|Remettez dans l’ordre : « À quelle heure part le train ? »|رتّب: «متى يغادر القطار؟»|*does* + sujet + verbe nu.|*does* ثم الفاعل ثم الفعل المجرد.
XE Whose bag is this?|À qui est ce sac ?;لمن هذه الحقيبة؟|Qui est là ?;من هناك؟|Où est le sac ?;أين الحقيبة؟|*whose* = à qui.|*whose* تعني لمن.
XW Let’s go home;Let’s go home!;Let us go home|Écrivez : « Rentrons à la maison. »|اكتب: «هيا نعود إلى البيت.»|*go home*, sans *to*.|*go home* دون *to*.`);

;
// Modules 3 des classes B1 et B2.
lisCours(`M b1m3|B1|Classe B1 · Module 3|المستوى B1 · الوحدة 3|Imaginer, rapporter, prédire et réagir naturellement|التخيل ونقل الكلام والتوقع والتفاعل الطبيعي
L b1m3-1|Et si… ? L’imaginaire|ماذا لو…؟ الخيال
B Parler d’une situation irréelle et donner un conseil à la place de quelqu’un.|أن تتحدث عن موقف خيالي وتنصح شخصًا كأنك مكانه.
S La forme|الصيغة
P *If* + passé, puis *would* + verbe. Le passé ne parle pas d’hier : il dit que ce n’est pas réel.|*if* مع الماضي ثم *would* مع الفعل. الماضي هنا لا يعني الأمس بل يعني أنه غير واقعي.
t If I had a car, I would drive to Agadez.|Si j’avais une voiture, j’irais à Agadez.|لو كانت لدي سيارة لسافرت إلى أغاديز.
t If she spoke English, she’d get the job.|Si elle parlait anglais, elle aurait le poste.|لو كانت تتكلم الإنجليزية لحصلت على الوظيفة.
t What would you do?|Que feriez-vous ?|ماذا كنت ستفعل؟
S Réel ou irréel ?|واقعي أم خيالي؟
P *If I have time, I’ll come* : c’est possible. *If I had time, I’d come* : je n’ai pas le temps.|*If I have time, I’ll come*: ممكن. *If I had time, I’d come*: ليس لدي وقت.
t If I win, I’ll buy a house.|Si je gagne, j’achèterai une maison. (possible)|إذا فزت سأشتري منزلًا. (ممكن)
t If I won, I’d buy a house.|Si je gagnais, j’achèterais une maison. (rêve)|لو فزت لاشتريت منزلًا. (حلم)
t I wouldn’t do that.|Je ne ferais pas ça.|ما كنت لأفعل ذلك.
S À votre place|لو كنت مكانك
P *If I were you* est la formule du conseil. On dit *were* pour tout le monde.|*If I were you* هي عبارة النصيحة. ونقول *were* مع الجميع.
t If I were you, I’d wait.|À votre place, j’attendrais.|لو كنت مكانك لانتظرت.
t If he were here, he’d help us.|S’il était là, il nous aiderait.|لو كان هنا لساعدنا.
t I’d talk to her if I were you.|Je lui parlerais, à ta place.|لو كنت مكانك لتحدثت إليها.
S Could et might|could وmight
P À la place de *would* : *could* (pourrait), *might* (pourrait peut-être).|بدل *would*: ‏*could* للقدرة، و*might* للاحتمال.
t If we had a boat, we could cross.|Si nous avions une pirogue, nous pourrions traverser.|لو كان لدينا قارب لاستطعنا العبور.
t If you asked him, he might agree.|Si tu lui demandais, il accepterait peut-être.|لو سألته فربما وافق.
t It would be nice.|Ce serait bien.|سيكون ذلك جميلًا.
D A|My boss never listens to me.|Mon patron ne m’écoute jamais.|مديري لا يستمع إليّ أبدًا.
D B|If I were you, I’d write to him.|À ta place, je lui écrirais.|لو كنت مكانك لكتبت إليه.
D A|What would you say?|Que dirais-tu ?|ماذا كنت ستقول؟
D B|I’d explain the problem and suggest a solution.|J’expliquerais le problème et je proposerais une solution.|كنت سأشرح المشكلة وأقترح حلًا.
O If I were you, I’d wait.
O What would you do?
O If I had a car, I would drive to Agadez.
O It would be nice.
Q If I ___ rich, I’d travel.|were|would be|am being|Après *if*, le passé, jamais *would*.|بعد *if* الماضي وليس *would*.
Q If they had more time, they ___ stay.|would|will|did|Situation irréelle : *would*.|موقف خيالي: *would*.
Q I ___ do that if I were you.|wouldn’t|don’t|won’t to|Conseil : *I wouldn’t*.|نصيحة: *I wouldn’t*.
Q If he studied, he ___ pass.|could|can to|is able|*could* = pourrait.|*could* تعني يستطيع.
C *If I won the lottery…* La personne pense que…|*If I won the lottery…* المتحدث يعتقد أن ذلك…|c’est un rêve;حلم|c’est arrivé hier;حدث أمس|c’est certain;مؤكد|Le passé montre l’irréel.|الماضي يدل على الخيال.
E What would you do?|What would you do?|What did you do?|What will you do?|*would you* s’entend « woud-ya ».|*would you* تُسمع «وود يا».
R If I were you I would accept .|Remettez dans l’ordre : « À votre place, j’accepterais. »|رتّب: «لو كنت مكانك لقبلت.»|*If I were you* + *I would*.|*If I were you* ثم *I would*.
W What would you do?;What would you do|Écrivez : « Que feriez-vous ? »|اكتب: «ماذا كنت ستفعل؟»|*What* + *would* + sujet + verbe.|*What* ثم *would* ثم الفاعل ثم الفعل.
L b1m3-2|Le passif simple|المبني للمجهول البسيط
B Dire ce qui est fait ou a été fait, sans nommer qui.|أن تقول ما يُفعل أو ما فُعل دون ذكر الفاعل.
S Pourquoi l’utiliser|لماذا نستعمله
P Quand l’auteur est inconnu, évident ou sans importance. Le français dit souvent « on ».|عندما يكون الفاعل مجهولًا أو معروفًا أو غير مهم.
t My bike was stolen.|On m’a volé mon vélo.|سُرقت دراجتي.
t English is spoken here.|On parle anglais ici.|يُتحدث بالإنجليزية هنا.
t The road is closed.|La route est fermée.|الطريق مغلق.
S Au présent|في المضارع
P *Am, is, are* + participe passé.|*am, is, are* مع التصريف الثالث.
t Rice is grown near the river.|On cultive le riz près du fleuve.|يُزرع الأرز قرب النهر.
t These bags are made in Niger.|Ces sacs sont fabriqués au Niger.|تُصنع هذه الحقائب في النيجر.
t Lunch is served at noon.|Le déjeuner est servi à midi.|يُقدَّم الغداء عند الظهر.
S Au passé|في الماضي
P *Was, were* + participe passé.|*was, were* مع التصريف الثالث.
t The school was built in 1985.|L’école a été construite en 1985.|بُنيت المدرسة عام 1985.
t We were invited to a wedding.|Nous avons été invités à un mariage.|دُعينا إلى زفاف.
t When was it made?|Quand a-t-il été fabriqué ?|متى صُنع؟
S Dire par qui|ذكر الفاعل
P On ajoute *by*, seulement si l’information est utile.|نضيف *by* فقط إذا كانت المعلومة مفيدة.
t It was written by a doctor.|Il a été écrit par un médecin.|كتبه طبيب.
t The goal was scored by Moussa.|Le but a été marqué par Moussa.|سجّل موسى الهدف.
t I was born in Zinder.|Je suis né à Zinder.|ولدت في زندر.
D A|This bag is beautiful. Where was it made?|Ce sac est beau. Où a-t-il été fabriqué ?|هذه الحقيبة جميلة. أين صُنعت؟
D B|It was made in Agadez, by hand.|Il a été fait à Agadez, à la main.|صُنعت في أغاديز يدويًا.
D A|Are they sold in other shops?|Sont-ils vendus dans d’autres boutiques ?|هل تُباع في متاجر أخرى؟
D B|No, they’re only sold here.|Non, ils sont vendus seulement ici.|لا، تُباع هنا فقط.
O My bike was stolen.
O Where was it made?
O Lunch is served at noon.
O English is spoken here.
Q The windows ___ cleaned every week.|are|is|have|Pluriel, habitude : *are cleaned*.|جمع وعادة: *are cleaned*.
Q This bridge was ___ in 1970.|built|build|building|Participe de *build* : *built*.|التصريف الثالث لـ *build* هو *built*.
Q The letter was signed ___ the director.|by|from|of|L’auteur : *by*.|الفاعل: *by*.
Q We ___ told to wait.|were|was|have|*we* → *were*.|مع *we* نقول *were*.
C « On m’a volé mon téléphone » se dit…|«سُرق هاتفي» تُقال…|My phone was stolen.|My phone stole.|One stole my phone was.|Le passif remplace « on ».|المبني للمجهول هو الحل.
E It is made in China.|It is made in China.|It was made in China.|It is mad in China.|*is* ou *was* ? Écoutez le début.|*is* أم *was*؟ انتبه للبداية.
R The school was built in 1985 .|Remettez dans l’ordre : « L’école a été construite en 1985. »|رتّب: «بُنيت المدرسة عام 1985.»|*was* + participe.|*was* مع التصريف الثالث.
W My bike was stolen;My bicycle was stolen|Écrivez : « On m’a volé mon vélo. »|اكتب: «سُرقت دراجتي.»|*was stolen* : *steal, stole, stolen*.|*was stolen*: ‏*steal, stole, stolen*.
L b1m3-3|Il m’a dit que…|قال لي إن…
B Raconter une conversation à quelqu’un d’autre.|أن تنقل محادثة إلى شخص آخر.
S Say et tell|say وtell
P *Say* + les paroles. *Tell* + la personne, puis les paroles.|*say* ثم الكلام. و*tell* ثم الشخص ثم الكلام.
t She said it was late.|Elle a dit qu’il était tard.|قالت إن الوقت متأخر.
t She told me it was late.|Elle m’a dit qu’il était tard.|قالت لي إن الوقت متأخر.
t He told us a story.|Il nous a raconté une histoire.|حكى لنا قصة.
S Le verbe recule|الفعل يرجع
P Présent → passé. *Will* → *would*. *Can* → *could*.|المضارع يصبح ماضيًا، و*will* تصبح *would*، و*can* تصبح *could*.
t “I’m tired.” He said he was tired.|« Je suis fatigué. » Il a dit qu’il était fatigué.|«أنا متعب.» قال إنه متعب.
t “I’ll call.” She said she would call.|« J’appellerai. » Elle a dit qu’elle appellerait.|«سأتصل.» قالت إنها ستتصل.
t “I can help.” He said he could help.|« Je peux aider. » Il a dit qu’il pouvait aider.|«يمكنني المساعدة.» قال إنه يستطيع المساعدة.
S Rapporter une question|نقل السؤال
P *Ask* + *if* pour oui ou non, ou le mot interrogatif. L’ordre redevient celui d’une phrase.|*ask* مع *if* لأسئلة نعم أو لا، أو مع أداة السؤال. ويعود الترتيب عاديًا.
t He asked if I was ready.|Il a demandé si j’étais prêt.|سأل إن كنت جاهزًا.
t She asked where I lived.|Elle a demandé où j’habitais.|سألت أين أسكن.
t They asked what I wanted.|Ils ont demandé ce que je voulais.|سألوا ماذا أريد.
S Rapporter un ordre|نقل الأمر
P *Tell* ou *ask* + personne + *to* ou *not to*.|*tell* أو *ask* ثم الشخص ثم *to* أو *not to*.
t He told me to sit down.|Il m’a dit de m’asseoir.|طلب مني الجلوس.
t The doctor told her not to smoke.|Le médecin lui a dit de ne pas fumer.|طلب منها الطبيب ألا تدخن.
t I asked him to repeat.|Je lui ai demandé de répéter.|طلبت منه أن يعيد.
D A|Did you talk to the manager?|As-tu parlé au responsable ?|هل تحدثت مع المدير؟
D B|Yes. He said he was busy, but he would call me.|Oui. Il a dit qu’il était occupé, mais qu’il m’appellerait.|نعم. قال إنه مشغول لكنه سيتصل بي.
D A|Did he ask about the price?|A-t-il demandé le prix ?|هل سأل عن السعر؟
D B|He asked if we could lower it.|Il a demandé si nous pouvions le baisser.|سأل إن كان بإمكاننا خفضه.
O She told me it was late.
O He asked if I was ready.
O She said she would call.
O He told me to sit down.
Q She ___ me the truth.|told|said|asked to|*tell* + personne.|*tell* يليها الشخص.
Q He said he ___ come tomorrow.|would|will be|can to|*will* devient *would*.|*will* تصبح *would*.
Q They asked where ___.|I worked|did I work|do I work|Ordre normal dans la question rapportée.|ترتيب عادي في السؤال المنقول.
Q She told us ___ late.|not to be|don’t be|to not being|Ordre négatif : *not to*.|أمر منفي: *not to*.
C « Je suis malade », dit-il. On rapporte…|قال: «أنا مريض». ننقلها…|He said he was ill.|He said I am ill he.|He told he is ill me.|Le verbe recule d’un temps.|يرجع الفعل خطوة.
R He asked me if I was married .|Remettez dans l’ordre : « Il m’a demandé si j’étais marié. »|رتّب: «سألني إن كنت متزوجًا.»|*ask* + personne + *if*.|*ask* ثم الشخص ثم *if*.
W She said she was tired;She said that she was tired|Écrivez : « Elle a dit qu’elle était fatiguée. »|اكتب: «قالت إنها متعبة.»|*said* + *was*.|*said* ثم *was*.
L b1m3-4|N’est-ce pas ? Moi aussi !|أليس كذلك؟ وأنا أيضًا!
B Demander confirmation et partager une réaction comme un anglophone.|أن تطلب التأكيد وتشارك رد فعلك مثل الناطقين بالإنجليزية.
S La petite question finale|السؤال الصغير في النهاية
P On reprend l’auxiliaire. Phrase positive → fin négative. Phrase négative → fin positive.|نعيد الفعل المساعد. جملة مثبتة ← نهاية منفية، وجملة منفية ← نهاية مثبتة.
t It’s hot, isn’t it?|Il fait chaud, n’est-ce pas ?|الجو حار، أليس كذلك؟
t You aren’t angry, are you?|Tu n’es pas fâché, si ?|لست غاضبًا، أليس كذلك؟
t She can swim, can’t she?|Elle sait nager, non ?|تستطيع السباحة، أليس كذلك؟
S Sans auxiliaire visible|دون فعل مساعد ظاهر
P Au présent, on prend *do* ou *does*. Au passé, *did*.|في المضارع نستعمل *do* أو *does*، وفي الماضي *did*.
t You live here, don’t you?|Vous habitez ici, n’est-ce pas ?|تسكن هنا، أليس كذلك؟
t He works late, doesn’t he?|Il travaille tard, non ?|يعمل حتى وقت متأخر، أليس كذلك؟
t They won, didn’t they?|Ils ont gagné, non ?|لقد فازوا، أليس كذلك؟
S So do I, neither do I|So do I وNeither do I
P *So* + auxiliaire + *I* : moi aussi. *Neither* + auxiliaire + *I* : moi non plus.|*So* ثم المساعد ثم *I*: وأنا أيضًا. و*Neither* ثم المساعد ثم *I*: ولا أنا.
t I love tea. So do I.|J’adore le thé. Moi aussi.|أعشق الشاي. وأنا أيضًا.
t I’m tired. So am I.|Je suis fatigué. Moi aussi.|أنا متعب. وأنا أيضًا.
t I didn’t sleep. Neither did I.|Je n’ai pas dormi. Moi non plus.|لم أنم. ولا أنا.
S Both, either, neither|both وeither وneither
P Pour deux choses : *both* (les deux), *either* (l’un ou l’autre), *neither* (ni l’un ni l’autre).|لشيئين: *both* كلاهما، و*either* أحدهما، و*neither* لا هذا ولا ذاك.
t Both answers are correct.|Les deux réponses sont justes.|كلتا الإجابتين صحيحتان.
t You can take either road.|Vous pouvez prendre l’une ou l’autre route.|يمكنك أخذ أي من الطريقين.
t Neither of them came.|Aucun des deux n’est venu.|لم يأتِ أي منهما.
D A|You’re from Maradi, aren’t you?|Vous êtes de Maradi, n’est-ce pas ?|أنت من مرادي، أليس كذلك؟
D B|Yes, I am. And you work at the hospital, don’t you?|Oui. Et vous travaillez à l’hôpital, non ?|نعم. وأنت تعمل في المستشفى، أليس كذلك؟
D A|That’s right. I love this city.|C’est ça. J’adore cette ville.|صحيح. أعشق هذه المدينة.
D B|So do I!|Moi aussi !|وأنا أيضًا!
O It’s hot, isn’t it?
O You live here, don’t you?
O So do I.
O Both answers are correct.
Q She’s your sister, ___ she?|isn’t|doesn’t|is|Positif → fin négative avec *be*.|مثبتة ← نهاية منفية مع *be*.
Q They play well, ___ they?|don’t|aren’t|do|Présent simple : *don’t*.|مضارع بسيط: *don’t*.
Q “I can’t swim.” “Neither ___ I.”|can|can’t|do|*Neither* + auxiliaire positif.|*Neither* مع المساعد المثبت.
Q “I went to bed early.” “So ___ I.”|did|do|went|Passé : *did*.|ماضٍ: *did*.
Q ___ of my parents are teachers.|Both|Either|Neither one|Les deux : *both*.|كلاهما: *both*.
E You’re not angry, are you?|Tu n’es pas fâché, si ?;لست غاضبًا، أليس كذلك؟|Tu es fâché, non ?;أنت غاضب، أليس كذلك؟|Pourquoi es-tu fâché ?;لماذا أنت غاضب؟|Négatif, puis fin positive.|منفية ثم نهاية مثبتة.
R You live here don’t you ?|Remettez dans l’ordre : « Vous habitez ici, n’est-ce pas ? »|رتّب: «تسكن هنا، أليس كذلك؟»|*don’t you* à la fin.|*don’t you* في النهاية.
W So do I|Répondez « Moi aussi » à : *I love tea.*|أجب «وأنا أيضًا» على: *I love tea.*|*So* + *do* + *I*.|*So* ثم *do* ثم *I*.
L b1m3-5|Prédire et prévoir|التوقع والتنبؤ
B Dire ce qui arrivera, avec plus ou moins de certitude.|أن تقول ما سيحدث بدرجات مختلفة من اليقين.
S Je le vois venir|أراه قادمًا
P *Going to* quand un signe est visible maintenant. *Will* pour une opinion.|*going to* عندما نرى علامة الآن، و*will* لرأي.
t Look at the sky. It’s going to rain.|Regarde le ciel. Il va pleuvoir.|انظر إلى السماء. ستمطر.
t I think they’ll win.|Je pense qu’ils gagneront.|أظن أنهم سيفوزون.
t You’ll love this film.|Tu vas adorer ce film.|ستعشق هذا الفيلم.
S Du certain au possible|من المؤكد إلى الممكن
P *Will definitely* (certain), *will probably* (probable), *may* ou *might* (peut-être).|*will definitely* مؤكد، *will probably* محتمل، *may* أو *might* ربما.
t She’ll probably be late.|Elle sera probablement en retard.|ستتأخر على الأرجح.
t I might go to Lomé.|J’irai peut-être à Lomé.|قد أذهب إلى لومي.
t It definitely won’t work.|Ça ne marchera certainement pas.|لن ينجح ذلك بالتأكيد.
S Will be doing|will be doing
P *Will be* + *-ing* : l’action sera en cours à un moment du futur.|*will be* مع *-ing*: سيكون الحدث جاريًا في لحظة مستقبلية.
t At noon, I’ll be driving.|À midi, je serai en train de conduire.|عند الظهر سأكون أقود.
t This time tomorrow, we’ll be flying.|Demain à cette heure, nous serons en vol.|في مثل هذا الوقت غدًا سنكون في الجو.
t Will you be using the car?|Tu auras besoin de la voiture ?|هل ستستعمل السيارة؟
S When, before, after + présent|when وbefore وafter مع المضارع
P Après ces mots, pas de *will*, même si l’on parle du futur.|بعد هذه الكلمات لا نستعمل *will* حتى عند الحديث عن المستقبل.
t I’ll call you when I arrive.|Je t’appellerai quand j’arriverai.|سأتصل بك عندما أصل.
t Eat before you go.|Mange avant de partir.|كُل قبل أن تذهب.
t We’ll decide after he speaks.|Nous déciderons après qu’il aura parlé.|سنقرر بعد أن يتكلم.
D A|Do you think it’s going to rain?|Tu crois qu’il va pleuvoir ?|هل تظن أنها ستمطر؟
D B|Probably. Look at those clouds.|Probablement. Regarde ces nuages.|على الأرجح. انظر إلى تلك الغيوم.
D A|What will you be doing at four?|Que feras-tu à quatre heures ?|ماذا ستكون تفعل في الرابعة؟
D B|I’ll be working, but I might finish early.|Je serai au travail, mais je finirai peut-être tôt.|سأكون في العمل، لكن قد أنتهي مبكرًا.
O It’s going to rain.
O I might go to Lomé.
O She’ll probably be late.
O I’ll call you when I arrive.
Q Be careful! You’re ___ fall!|going to|will|go to|Un signe visible : *going to*.|علامة ظاهرة: *going to*.
Q I’m not sure. I ___ come.|might|will definitely|must to|Incertain : *might*.|غير مؤكد: *might*.
Q At ten tonight, she ___ sleeping.|will be|will|is be|*will be* + *-ing*.|*will be* مع *-ing*.
Q I’ll tell him when he ___.|arrives|will arrive|arrived will|Après *when*, présent.|بعد *when* المضارع.
C Laquelle est la plus certaine ?|أيها الأكثر يقينًا؟|It’ll definitely work.|It might work.|It’ll probably work.|*definitely* = sans aucun doute.|*definitely* تعني بلا شك.
E We’ll be waiting for you.|We’ll be waiting for you.|We were waiting for you.|We’ll be writing for you.|*waiting* = attendre.|*waiting* تعني ننتظر.
R This time tomorrow we will be flying .|Remettez dans l’ordre : « Demain à cette heure, nous serons en vol. »|رتّب: «في مثل هذا الوقت غدًا سنكون في الجو.»|*will be* + *-ing*.|*will be* مع *-ing*.
W I’ll call you when I arrive;I will call you when I arrive;When I arrive, I’ll call you|Écrivez : « Je t’appellerai quand j’arriverai. »|اكتب: «سأتصل بك عندما أصل.»|*when* + présent.|*when* مع المضارع.
L b1m3-6|Comparer avec finesse|المقارنة بدقة
B Dire « beaucoup plus », « de plus en plus » et « plus… plus… ».|أن تقول «أكثر بكثير» و«أكثر فأكثر» و«كلما… كلما…».
S Un peu ou beaucoup plus|أكثر قليلًا أو بكثير
P *Much* ou *far* + comparatif = beaucoup plus. *A bit* ou *slightly* = un peu plus. Jamais *very*.|*much* أو *far* مع المقارنة تعني أكثر بكثير، و*a bit* أو *slightly* قليلًا. ولا نستعمل *very*.
t This road is much longer.|Cette route est beaucoup plus longue.|هذا الطريق أطول بكثير.
t It’s a bit cheaper here.|C’est un peu moins cher ici.|أرخص قليلًا هنا.
t It’s far more interesting.|C’est bien plus intéressant.|أكثر إثارة بكثير.
S Pas aussi… que|ليس بقدر
P *Not as … as* est la façon la plus naturelle de dire « moins ».|*not as … as* هي الطريقة الطبيعية للتعبير عن «أقل».
t It’s not as hot as yesterday.|Il fait moins chaud qu’hier.|ليس الجو حارًا كالأمس.
t He’s twice as old as me.|Il est deux fois plus âgé que moi.|عمره ضعف عمري.
t The same size as mine|la même taille que le mien|بنفس مقاس ما عندي
S De plus en plus|أكثر فأكثر
P On répète le comparatif : *better and better, more and more expensive*.|نكرر صيغة المقارنة: *better and better, more and more expensive*.
t It’s getting hotter and hotter.|Il fait de plus en plus chaud.|الجو يزداد حرارة.
t Life is more and more expensive.|La vie est de plus en plus chère.|الحياة تزداد غلاءً.
t Your English is getting better.|Ton anglais s’améliore.|إنجليزيتك تتحسن.
S Plus…, plus…|كلما… كلما…
P *The* + comparatif, *the* + comparatif.|*the* مع المقارنة ثم *the* مع المقارنة.
t The more you practise, the better you speak.|Plus tu pratiques, mieux tu parles.|كلما تدربت أكثر تكلمت أفضل.
t The sooner, the better.|Le plus tôt sera le mieux.|كلما كان أبكر كان أفضل.
t the best meal I’ve ever had|le meilleur repas que j’aie jamais mangé|أفضل وجبة تناولتها في حياتي
D A|How’s your new flat?|Comment est ton nouvel appartement ?|كيف شقتك الجديدة؟
D B|It’s much bigger, but not as quiet as the old one.|Il est bien plus grand, mais moins calme que l’ancien.|أكبر بكثير لكنها ليست هادئة كالقديمة.
D A|And the rent?|Et le loyer ?|والإيجار؟
D B|A bit higher. Everything is getting more and more expensive.|Un peu plus élevé. Tout devient de plus en plus cher.|أعلى قليلًا. كل شيء يزداد غلاءً.
O It’s much bigger than mine.
O It’s not as hot as yesterday.
O The sooner, the better.
O Your English is getting better.
Q This phone is ___ better than mine.|much|very|too|*much* + comparatif.|*much* مع المقارنة.
Q She isn’t ___ tall as her brother.|as|so than|more|*not as … as*.|نقول *not as … as*.
Q It’s getting ___ and colder.|colder|more cold|cold|On répète le comparatif.|نكرر صيغة المقارنة.
Q ___ more you read, the more you learn.|The|So|As|*The more…, the more…*|*The more…, the more…*
Q It’s the best film I’ve ___ seen.|ever|never|already been|*the best … ever*.|نقول *the best … ever*.
C *He’s twice as old as me.* J’ai 20 ans. Il a…|*He’s twice as old as me.* عمري 20. عمره…|40|22|10|*twice as* = deux fois plus.|*twice as* تعني الضعف.
R It is not as easy as you think .|Remettez dans l’ordre : « Ce n’est pas aussi facile que tu le penses. »|رتّب: «ليس سهلًا كما تظن.»|*not as* + adjectif + *as*.|*not as* ثم الصفة ثم *as*.
W The sooner, the better;The sooner the better|Écrivez : « Le plus tôt sera le mieux. »|اكتب: «كلما كان أبكر كان أفضل.»|Deux fois *the*.|*the* مرتين.
T If I were you, I’d talk to him.|My phone was stolen yesterday.|She asked me where I lived.|You work here, don’t you?|It’s getting more and more expensive.
XQ If I ___ his number, I’d call him.|knew|would know|know|Irréel : passé après *if*.|خيالي: ماضٍ بعد *if*.
XQ These phones ___ in Korea.|are made|make|are making|Passif présent.|مبني للمجهول في المضارع.
XQ He ___ he would help.|said|told|asked me|*say* sans personne.|*say* دون شخص.
XQ You don’t eat meat, ___ you?|do|don’t|are|Négatif → fin positive.|منفية ← نهاية مثبتة.
XQ “I’ve never been to Paris.” “Neither ___ I.”|have|did|am|On reprend *have*.|نعيد *have*.
XQ This time next week, I ___ on the beach.|’ll be lying|lie|’m lie|*will be* + *-ing*.|*will be* مع *-ing*.
XQ It’s ___ more difficult than I thought.|far|very|so than|*far* + comparatif.|*far* مع المقارنة.
XR The more you practise the better you speak .|Remettez dans l’ordre : « Plus tu pratiques, mieux tu parles. »|رتّب: «كلما تدربت أكثر تكلمت أفضل.»|*The more…, the better…*|*The more…, the better…*
XE It was built by my grandfather.|It was built by my grandfather.|It was bought by my grandfather.|It was built for my grandfather.|*built* = construit, *bought* = acheté.|*built* بُني و*bought* اشتُري.
XW He told me to wait;He asked me to wait|Écrivez : « Il m’a dit d’attendre. »|اكتب: «طلب مني أن أنتظر.»|*told me* + *to* + verbe.|*told me* ثم *to* مع الفعل.
M b2m3|B2|Classe B2 · Module 3|المستوى B2 · الوحدة 3|Maîtriser tous les temps et parler avec nuance|إتقان كل الأزمنة والتحدث بدقة
L b2m3-1|Ce qui aurait pu arriver|ما كان يمكن أن يحدث
B Revenir sur le passé et imaginer une autre fin.|أن تعود إلى الماضي وتتخيل نهاية أخرى.
S Le troisième conditionnel|الشرط الثالث
P *If* + *had* + participe, puis *would have* + participe. C’est trop tard : on imagine seulement.|*if* مع *had* والتصريف الثالث، ثم *would have* والتصريف الثالث. فات الأوان: نتخيل فقط.
t If I had studied, I would have passed.|Si j’avais étudié, j’aurais réussi.|لو درست لنجحت.
t If you had called, I’d have come.|Si tu avais appelé, je serais venu.|لو اتصلت لأتيت.
t We wouldn’t have got lost if we’d had a map.|Nous ne nous serions pas perdus si nous avions eu une carte.|لما ضعنا لو كانت معنا خريطة.
S Entendre les formes courtes|سماع الصيغ المختصرة
P *I’d* veut dire *I had* devant un participe après *if*, et *I would* devant *have*.|*I’d* تعني *I had* بعد *if* وقبل التصريف الثالث، وتعني *I would* قبل *have*.
t If I’d known, …|Si j’avais su, …|لو كنت أعلم، …
t I’d have told you.|Je te l’aurais dit.|لأخبرتك.
t She’d have loved it.|Elle aurait adoré.|كانت ستعشقه.
S Mélanger passé et présent|مزج الماضي والحاضر
P Une cause passée, un résultat présent : *if* + *had* + participe, *would* + verbe.|سبب ماضٍ ونتيجة حاضرة: *if* مع *had* والتصريف الثالث، ثم *would* مع الفعل.
t If I had taken that job, I’d be in Accra now.|Si j’avais pris ce travail, je serais à Accra maintenant.|لو قبلت تلك الوظيفة لكنت في أكرا الآن.
t If you’d slept, you wouldn’t be tired.|Si tu avais dormi, tu ne serais pas fatigué.|لو نمت لما كنت متعبًا.
t Where would we be without them?|Où serions-nous sans eux ?|أين كنا سنكون من دونهم؟
S Might have, could have|might have وcould have
P Moins sûr que *would have* : une simple possibilité.|أقل يقينًا من *would have*: مجرد احتمال.
t We might have won with more time.|Nous aurions peut-être gagné avec plus de temps.|ربما فزنا لو كان لدينا وقت أكثر.
t It could have been worse.|Cela aurait pu être pire.|كان يمكن أن يكون أسوأ.
t Someone could have been hurt.|Quelqu’un aurait pu être blessé.|كان يمكن أن يصاب أحد.
D A|I missed the interview. The bus broke down.|J’ai raté l’entretien. Le bus est tombé en panne.|فاتتني المقابلة. تعطلت الحافلة.
D B|If you’d called me, I would have driven you.|Si tu m’avais appelé, je t’aurais conduit.|لو اتصلت بي لأوصلتك.
D A|I know. If I’d left earlier, I’d have a job now.|Je sais. Si j’étais parti plus tôt, j’aurais un travail maintenant.|أعرف. لو خرجت مبكرًا لكان لدي عمل الآن.
D B|It could have been worse. Ask for another date.|Ça aurait pu être pire. Demande une autre date.|كان يمكن أن يكون أسوأ. اطلب موعدًا آخر.
O If I had studied, I would have passed.
O If I’d known, I’d have told you.
O It could have been worse.
O If you’d slept, you wouldn’t be tired.
Q If they ___ earlier, they would have seen her.|had arrived|arrived|would arrive|Passé irréel : *had* + participe.|ماضٍ خيالي: *had* مع التصريف الثالث.
Q If I had known, I ___ something.|would have said|would said|had said|*would have* + participe.|*would have* مع التصريف الثالث.
Q If he had taken the medicine, he ___ better now.|would be|would have be|will be|Résultat présent : *would* + verbe.|نتيجة حاضرة: *would* مع الفعل.
C *If I’d known* : que veut dire *’d* ?|*If I’d known*: ماذا تعني *’d*؟|had|would|did|Après *if*, devant un participe : *had*.|بعد *if* وقبل التصريف الثالث: *had*.
E I’d have told you.|I’d have told you.|I have told you.|I’ve told you.|*I’d have* s’entend « aïdav ».|*I’d have* تُسمع «أيداف».
R We would have come if you had called .|Remettez dans l’ordre : « Nous serions venus si tu avais appelé. »|رتّب: «كنا سنأتي لو اتصلت.»|*would have* … *if* … *had*.|*would have* ثم *if* ثم *had*.
W It could have been worse|Écrivez : « Cela aurait pu être pire. »|اكتب: «كان يمكن أن يكون أسوأ.»|*could have been* + *worse*.|*could have been* ثم *worse*.
L b2m3-2|Raconter avec tous les temps du passé|الحكاية بكل أزمنة الماضي
B Tisser un récit clair avec quatre temps du passé.|أن تنسج قصة واضحة بأربعة أزمنة ماضية.
S Quatre temps, quatre rôles|أربعة أزمنة وأربعة أدوار
P Passé simple : les événements. Passé continu : le décor. *Had done* : ce qui était avant. *Had been doing* : depuis longtemps.|الماضي البسيط للأحداث، والمستمر للمشهد، و*had done* لما سبق، و*had been doing* لما كان مستمرًا منذ مدة.
t The phone rang.|Le téléphone a sonné.|رنّ الهاتف.
t I was cooking.|J’étais en train de cuisiner.|كنت أطبخ.
t The guests had left.|Les invités étaient partis.|كان الضيوف قد غادروا.
t I had been waiting for an hour.|J’attendais depuis une heure.|كنت أنتظر منذ ساعة.
S Had been + -ing|had been مع -ing
P Il explique un état du passé par une action longue juste avant.|تشرح حالة ماضية بفعل طويل سبقها مباشرة.
t He was tired because he had been driving.|Il était fatigué parce qu’il avait conduit longtemps.|كان متعبًا لأنه كان يقود طويلًا.
t The ground was wet. It had been raining.|Le sol était mouillé. Il avait plu.|كانت الأرض مبللة. كانت تمطر.
t How long had you been living there?|Depuis combien de temps habitiez-vous là-bas ?|منذ متى كنت تسكن هناك؟
S Enchaîner|الربط
P *By the time* (au moment où), *no sooner … than* et *as* donnent du rythme.|*by the time* و*no sooner … than* و*as* تعطي إيقاعًا للقصة.
t By the time we arrived, it had started.|Quand nous sommes arrivés, ça avait commencé.|عندما وصلنا كان قد بدأ.
t As I was leaving, I heard my name.|Alors que je partais, j’ai entendu mon nom.|بينما كنت أغادر سمعت اسمي.
t Eventually, they found him.|Finalement, ils l’ont retrouvé.|في النهاية وجدوه.
S Donner son sentiment|التعبير عن الشعور
P Un adverbe en tête suffit : *Luckily, Sadly, To my surprise*.|يكفي ظرف في البداية: *Luckily, Sadly, To my surprise*.
t To my surprise, he was smiling.|À ma surprise, il souriait.|لدهشتي كان يبتسم.
t Sadly, the shop had closed.|Malheureusement, la boutique avait fermé.|للأسف كان المتجر قد أُغلق.
t It turned out that he was my cousin.|Il s’est avéré que c’était mon cousin.|تبيّن أنه ابن عمي.
D A|Why were you so tired at the wedding?|Pourquoi étais-tu si fatigué au mariage ?|لماذا كنت متعبًا هكذا في الزفاف؟
D B|I’d been travelling all night.|J’avais voyagé toute la nuit.|كنت مسافرًا طوال الليل.
D A|Did you miss the ceremony?|Tu as raté la cérémonie ?|هل فاتك الحفل؟
D B|Almost! By the time I arrived, everyone had sat down.|Presque ! Quand je suis arrivé, tout le monde s’était assis.|تقريبًا! عندما وصلت كان الجميع قد جلس.
O I had been waiting for an hour.
O By the time we arrived, it had started.
O To my surprise, he was smiling.
O It turned out that he was my cousin.
Q She was out of breath because she ___.|had been running|has run|runs|Action longue juste avant.|فعل طويل سبق مباشرة.
Q By the time I got there, the bus ___.|had left|has left|leaves|Avant un moment du passé : *had*.|قبل لحظة ماضية: *had*.
Q While we ___, somebody knocked.|were eating|had eaten been|eat|Le décor : passé continu.|المشهد: ماضٍ مستمر.
C Quel temps dit ce qui s’est passé en premier ?|أي زمن يبيّن ما حدث أولًا؟|had done|was doing|did|*had* + participe : avant le passé.|*had* مع التصريف الثالث: قبل الماضي.
E It had been raining all day.|It had been raining all day.|It has been raining all day.|It had been running all day.|*had* ou *has* ? Le récit est au passé.|*had* أم *has*؟ القصة في الماضي.
R I had been working there for ten years .|Remettez dans l’ordre : « J’y travaillais depuis dix ans. »|رتّب: «كنت أعمل هناك منذ عشر سنوات.»|*had been* + *-ing* + *for*.|*had been* مع *-ing* ثم *for*.
W To my surprise, he was smiling;To my surprise he was smiling|Écrivez : « À ma surprise, il souriait. »|اكتب: «لدهشتي كان يبتسم.»|*To my surprise* ouvre la phrase.|*To my surprise* تفتح الجملة.
L b2m3-3|Le futur en détail|المستقبل بالتفصيل
B Situer une action pendant ou avant un moment du futur.|أن تحدد حدثًا خلال لحظة مستقبلية أو قبلها.
S En cours : will be doing|جارٍ: will be doing
P L’action sera en train de se passer. Sert aussi à demander poliment les projets de quelqu’un.|سيكون الحدث جاريًا. وتُستعمل أيضًا للسؤال بلطف عن خطط شخص.
t Don’t call at one. I’ll be sleeping.|N’appelle pas à une heure. Je dormirai.|لا تتصل في الواحدة. سأكون نائمًا.
t Will you be joining us?|Vous joindrez-vous à nous ?|هل ستنضم إلينا؟
t We’ll be living in Dakar by then.|Nous habiterons à Dakar à ce moment-là.|سنكون نسكن في داكار حينها.
S Terminé : will have done|منتهٍ: will have done
P L’action sera finie avant une date. Mot ami : *by*.|سيكون الحدث قد انتهى قبل تاريخ معين. الكلمة المرافقة: *by*.
t I’ll have finished by Friday.|J’aurai fini d’ici vendredi.|سأكون قد انتهيت قبل الجمعة.
t By 2030, the city will have changed.|D’ici 2030, la ville aura changé.|بحلول 2030 ستكون المدينة قد تغيرت.
t Will they have left by six?|Seront-ils partis à six heures ?|هل سيكونون قد غادروا قبل السادسة؟
S Depuis combien de temps, dans le futur|المدة في المستقبل
P *Will have been* + *-ing* mesure une durée jusqu’à une date future.|*will have been* مع *-ing* تقيس مدة حتى تاريخ مستقبلي.
t In May, I’ll have been working here for ten years.|En mai, cela fera dix ans que je travaille ici.|في مايو سأكون قد عملت هنا عشر سنوات.
t She’ll have been studying for six hours.|Elle aura étudié pendant six heures.|ستكون قد درست ست ساعات.
t by the end of the year|d’ici la fin de l’année|بحلول نهاية السنة
S Sur le point de|على وشك
P *Be about to* : dans un instant. *Be due to* : prévu à une heure précise.|*be about to* على وشك، و*be due to* مقرر في وقت محدد.
t I was about to call you.|J’allais justement t’appeler.|كنت على وشك الاتصال بك.
t The plane is due to land at nine.|L’avion doit atterrir à neuf heures.|من المقرر أن تهبط الطائرة في التاسعة.
t The film is about to start.|Le film va commencer.|الفيلم على وشك البدء.
D A|Can we meet on Thursday at three?|Pouvons-nous nous voir jeudi à trois heures ?|هل يمكننا اللقاء الخميس في الثالثة؟
D B|I’ll be travelling then. What about Friday?|Je serai en voyage à ce moment. Vendredi ?|سأكون مسافرًا حينها. ماذا عن الجمعة؟
D A|Will you have read the report by then?|Aurez-vous lu le rapport d’ici là ?|هل ستكون قد قرأت التقرير حينها؟
D B|Yes, I’ll have finished it on the train.|Oui, je l’aurai fini dans le train.|نعم، سأكون قد أنهيته في القطار.
O I’ll have finished by Friday.
O Will you be joining us?
O I was about to call you.
O We’ll be living in Dakar by then.
Q By next June, she ___ her degree.|will have finished|will finishing|finishes been|Terminé avant une date : *will have* + participe.|منتهٍ قبل تاريخ: *will have* مع التصريف الثالث.
Q At this time tomorrow, I ___ an exam.|’ll be taking|’ll have take|take been|En cours à un moment futur.|جارٍ في لحظة مستقبلية.
Q The meeting is ___ to start at ten.|due|about of|going|*due to* = prévu.|*due to* تعني مقرر.
C *I was about to leave* veut dire…|*I was about to leave* تعني…|J’allais partir.;كنت على وشك المغادرة.|Je suis parti.;غادرت.|Je ne voulais pas partir.;لم أرد المغادرة.|Une action tout près d’arriver.|حدث كان على وشك الوقوع.
E She’ll have left by then.|She’ll have left by then.|She’ll have lived by then.|She has left by then.|*’ll have* s’entend « lav ».|*’ll have* تُسمع «لاف».
R They will have arrived by midnight .|Remettez dans l’ordre : « Ils seront arrivés d’ici minuit. »|رتّب: «سيكونون قد وصلوا قبل منتصف الليل.»|*will have* + participe + *by*.|*will have* مع التصريف الثالث ثم *by*.
W I’ll have finished by Friday;I will have finished by Friday|Écrivez : « J’aurai fini d’ici vendredi. »|اكتب: «سأكون قد انتهيت قبل الجمعة.»|*will have finished* + *by*.|*will have finished* ثم *by*.
L b2m3-4|Demander sans brusquer|السؤال بلطف
B Poser des questions indirectes, naturelles et polies.|أن تطرح أسئلة غير مباشرة وطبيعية ومهذبة.
S L’ordre change|يتغير الترتيب
P Après *Do you know…* ou *Could you tell me…*, l’ordre redevient sujet + verbe, sans *do*.|بعد *Do you know…* أو *Could you tell me…* يعود الترتيب: فاعل ثم فعل دون *do*.
t Do you know where the bank is?|Savez-vous où est la banque ?|هل تعرف أين البنك؟
t Could you tell me what time it is?|Pourriez-vous me dire l’heure ?|هل يمكنك أن تخبرني كم الساعة؟
t I wonder why he left.|Je me demande pourquoi il est parti.|أتساءل لماذا غادر.
S If ou whether|if أو whether
P Pour une question oui ou non, on ajoute *if* ou *whether*.|لأسئلة نعم أو لا نضيف *if* أو *whether*.
t Do you know if it’s open?|Savez-vous si c’est ouvert ?|هل تعرف إن كان مفتوحًا؟
t I’m not sure whether she’s coming.|Je ne sais pas si elle vient.|لست متأكدًا إن كانت ستأتي.
t Can you find out if he agreed?|Peux-tu savoir s’il a accepté ?|هل يمكنك معرفة إن كان قد وافق؟
S Demander un service|طلب خدمة
P *Would you mind* + *-ing* : « cela vous dérangerait de… ? » On répond *Not at all* pour accepter.|*Would you mind* مع *-ing*: «هل تمانع…؟» ونجيب *Not at all* للموافقة.
t Would you mind waiting?|Cela vous dérangerait d’attendre ?|هل تمانع الانتظار؟
t Would you mind if I sat here?|Cela vous dérange si je m’assois ici ?|هل تمانع أن أجلس هنا؟
t Not at all.|Pas du tout. (oui, d’accord)|لا أمانع. (نعم)
S Entrer en matière|التمهيد
P Une petite phrase avant la demande la rend plus douce.|جملة قصيرة قبل الطلب تجعله ألطف.
t I was wondering if you could help me.|Je me demandais si vous pouviez m’aider.|كنت أتساءل إن كان بإمكانك مساعدتي.
t Would it be possible to change the date?|Serait-il possible de changer la date ?|هل من الممكن تغيير الموعد؟
t I’d appreciate it if you could reply today.|Je vous serais reconnaissant de répondre aujourd’hui.|سأكون ممتنًا لو أجبت اليوم.
D A|Excuse me, do you know if this train goes to Oxford?|Pardon, savez-vous si ce train va à Oxford ?|عذرًا، هل تعرف إن كان هذا القطار يذهب إلى أكسفورد؟
D B|It does. Would you mind moving your bag?|Oui. Cela vous dérangerait de déplacer votre sac ?|نعم. هل تمانع تحريك حقيبتك؟
D A|Not at all. Could you tell me what time we arrive?|Pas du tout. Pourriez-vous me dire à quelle heure nous arrivons ?|لا أمانع. هل يمكنك أن تخبرني متى نصل؟
D B|I’m not sure whether we’re on time, but probably at six.|Je ne sais pas si nous sommes à l’heure, mais sans doute à six heures.|لست متأكدًا إن كنا في الموعد، لكن على الأرجح في السادسة.
O Do you know where the bank is?
O Would you mind waiting?
O I was wondering if you could help me.
O Could you tell me what time it is?
Q Could you tell me where ___?|the station is|is the station|does the station|Ordre normal après *where*.|ترتيب عادي بعد *where*.
Q Do you know ___ he speaks French?|whether|that if|does|Oui ou non : *whether*.|نعم أو لا: *whether*.
Q Would you mind ___ the door?|closing|to close|close|*Would you mind* + *-ing*.|*Would you mind* مع *-ing*.
C On vous dit *Would you mind waiting?* Vous acceptez…|قيل لك *Would you mind waiting?* وأنت موافق…|Not at all.|Yes, I mind.|No, thanks.|« Pas du tout » : cela ne me dérange pas.|«أبدًا»: لا يزعجني ذلك.
E I wonder what she wants.|I wonder what she wants.|I wonder what she wanted.|I want what she wants.|*wonder* = se demander.|*wonder* تعني أتساءل.
R Do you know what time it opens ?|Remettez dans l’ordre : « Savez-vous à quelle heure ça ouvre ? »|رتّب: «هل تعرف متى يفتح؟»|Pas de *does* après *Do you know*.|لا *does* بعد *Do you know*.
W Do you know where he lives?;Do you know where he lives|Écrivez : « Savez-vous où il habite ? »|اكتب: «هل تعرف أين يسكن؟»|*where he lives*, sans *does*.|*where he lives* دون *does*.
L b2m3-5|Phrases plus riches|جمل أغنى
B Relier plusieurs informations sans répéter *who* et *which*.|أن تربط عدة معلومات دون تكرار *who* و*which*.
S Raccourcir avec -ing|الاختصار بـ -ing
P *The man who is waiting* → *the man waiting*. L’idée est active.|*the man who is waiting* تصبح *the man waiting*. المعنى مبني للمعلوم.
t the woman talking to Ali|la femme qui parle à Ali|المرأة التي تتحدث إلى علي
t people living in cities|les gens qui vivent en ville|الناس الذين يعيشون في المدن
t Anyone arriving late must wait.|Toute personne qui arrive en retard doit attendre.|كل من يصل متأخرًا يجب أن ينتظر.
S Raccourcir avec le participe passé|الاختصار بالتصريف الثالث
P *The car which was stolen* → *the car stolen*. L’idée est passive.|*the car which was stolen* تصبح *the car stolen*. المعنى مبني للمجهول.
t the money sent yesterday|l’argent envoyé hier|المال المرسل أمس
t a book written in Arabic|un livre écrit en arabe|كتاب مكتوب بالعربية
t the problems caused by the rain|les problèmes causés par la pluie|المشاكل التي سببها المطر
S Avec une préposition|مع حرف جر
P À l’oral, la préposition va à la fin. À l’écrit formel : *in which, to whom*.|في الكلام يأتي حرف الجر في النهاية، وفي الكتابة الرسمية: *in which, to whom*.
t the house I grew up in|la maison où j’ai grandi|البيت الذي نشأت فيه
t the person I spoke to|la personne à qui j’ai parlé|الشخص الذي تحدثت إليه
t the way in which it works|la façon dont cela fonctionne|الطريقة التي يعمل بها
S What : ce que|what: ما
P *What* contient déjà « la chose que ». Ne dites pas *the thing what*.|*what* تتضمن معنى «الشيء الذي». لا تقل *the thing what*.
t What I need is time.|Ce qu’il me faut, c’est du temps.|ما أحتاجه هو الوقت.
t That’s what she said.|C’est ce qu’elle a dit.|هذا ما قالته.
t Whatever you decide, tell me.|Quoi que vous décidiez, dites-le-moi.|مهما قررت فأخبرني.
D A|Who’s the man standing near the door?|Qui est l’homme debout près de la porte ?|من الرجل الواقف قرب الباب؟
D B|That’s the engineer I told you about.|C’est l’ingénieur dont je t’ai parlé.|هذا هو المهندس الذي حدثتك عنه.
D A|The one invited by the minister?|Celui qui est invité par le ministre ?|المدعو من قِبل الوزير؟
D B|Exactly. What he says is always interesting.|Exactement. Ce qu’il dit est toujours intéressant.|بالضبط. ما يقوله مثير للاهتمام دائمًا.
O Who’s the man standing near the door?
O What I need is time.
O That’s the person I spoke to.
O Whatever you decide, tell me.
Q The girl ___ the red dress is my niece.|wearing|worn|wears|Idée active : *-ing*.|معنى مبني للمعلوم: *-ing*.
Q The bridge ___ last year is already broken.|built|building|build|Idée passive : participe passé.|مبني للمجهول: التصريف الثالث.
Q This is the company I work ___.|for|at it|of|La préposition reste à la fin.|يبقى حرف الجر في النهاية.
Q ___ he said was wrong.|What|That what|Which|« Ce que » : *What*.|«ما»: *What*.
C *the money sent yesterday* veut dire…|*the money sent yesterday* تعني…|l’argent envoyé hier;المال المرسل أمس|l’argent envoie hier;المال يرسل أمس|envoyez l’argent;أرسل المال|Participe passé = passif.|التصريف الثالث يعني المبني للمجهول.
R That is exactly what I need .|Remettez dans l’ordre : « C’est exactement ce qu’il me faut. »|رتّب: «هذا بالضبط ما أحتاجه.»|*what I need* : ordre normal.|*what I need*: ترتيب عادي.
W What I need is time|Écrivez : « Ce qu’il me faut, c’est du temps. »|اكتب: «ما أحتاجه هو الوقت.»|*What I need* est le sujet.|*What I need* هي الفاعل.
L b2m3-6|Articles et quantifieurs : le niveau supérieur|الأدوات والكميات: مستوى أعلى
B Éviter les fautes qui trahissent encore les bons élèves.|أن تتجنب الأخطاء التي ما زال يقع فيها الطلاب الجيدون.
S Les noms de lieux|أسماء الأماكن
P Pas d’article pour la plupart des pays et des villes. *The* pour les fleuves, les mers et les pays au pluriel.|لا أداة لمعظم البلدان والمدن. و*the* للأنهار والبحار والبلدان بصيغة الجمع.
t Niger, France, Lake Chad|le Niger, la France, le lac Tchad|النيجر، فرنسا، بحيرة تشاد
t the Niger River, the Sahara|le fleuve Niger, le Sahara|نهر النيجر، الصحراء الكبرى
t the United States, the Netherlands|les États-Unis, les Pays-Bas|الولايات المتحدة، هولندا
S Les lieux de tous les jours|الأماكن اليومية
P *At school, in hospital, in prison* : on y est pour son rôle. Avec *the*, on parle du bâtiment.|*at school, in hospital, in prison*: نحن هناك لغرض المكان. ومع *the* نقصد المبنى.
t He’s in hospital.|Il est hospitalisé.|هو راقد في المستشفى.
t I work at the hospital.|Je travaille à l’hôpital. (le lieu)|أعمل في المستشفى. (المبنى)
t The children are at school.|Les enfants sont à l’école.|الأطفال في المدرسة.
S Les groupes de gens|فئات الناس
P *The* + adjectif = tout le groupe, avec un verbe au pluriel.|*the* مع الصفة تعني المجموعة كلها مع فعل جمع.
t The rich pay more.|Les riches paient plus.|الأغنياء يدفعون أكثر.
t The young are leaving.|Les jeunes partent.|الشباب يغادرون.
t the elderly|les personnes âgées|كبار السن
S Each, every, whole, all|each وevery وwhole وall
P *Each* et *every* + singulier. *The whole* + singulier. *All the* + pluriel.|*each* و*every* مع المفرد، و*the whole* مع المفرد، و*all the* مع الجمع.
t Every student has a book.|Chaque élève a un livre.|لكل طالب كتاب.
t Each of them paid.|Chacun d’eux a payé.|دفع كل واحد منهم.
t the whole day, all the days|toute la journée, tous les jours concernés|اليوم كله، كل الأيام
t Plenty of people agree.|Beaucoup de gens sont d’accord.|كثير من الناس موافقون.
D A|Have you ever been to the United States?|Es-tu déjà allé aux États-Unis ?|هل زرت الولايات المتحدة؟
D B|Yes, I spent the whole summer there.|Oui, j’y ai passé tout l’été.|نعم، قضيت الصيف كله هناك.
D A|Is every city like New York?|Est-ce que chaque ville ressemble à New York ?|هل كل مدينة تشبه نيويورك؟
D B|No, each one is different.|Non, chacune est différente.|لا، كل واحدة مختلفة.
O Every student has a book.
O I spent the whole day at home.
O He’s in hospital.
O Each one is different.
Q They live near ___ Niger River.|the|a|of|Un fleuve : *the*.|نهر: *the*.
Q Every child ___ to play.|needs|need|are needing|*every* + singulier.|*every* مع المفرد.
Q ___ poor need our help.|The|A|Some of|Le groupe : *the* + adjectif.|المجموعة: *the* مع الصفة.
Q I read the ___ book in one night.|whole|all|every|*the whole* + singulier.|*the whole* مع المفرد.
C Il est malade et hospitalisé. On dit…|هو مريض وراقد في المستشفى. نقول…|He’s in hospital.|He’s in an hospital.|He’s to hospital.|Le rôle du lieu : pas d’article.|غرض المكان: دون أداة.
E She visited every village.|She visited every village.|She visited a very old village.|She visited seven villages.|*every* = chaque.|*every* تعني كل.
R We waited the whole afternoon .|Remettez dans l’ordre : « Nous avons attendu tout l’après-midi. »|رتّب: «انتظرنا طوال فترة بعد الظهر.»|*the whole* + nom.|*the whole* ثم الاسم.
W Each of them paid;Each one paid;Each of them has paid|Écrivez : « Chacun d’eux a payé. »|اكتب: «دفع كل واحد منهم.»|*each of them* + verbe.|*each of them* ثم الفعل.
T If you’d called me, I would have come.|I had been waiting for an hour.|I’ll have finished by Friday.|Could you tell me where the station is?|What I need is more time.
XQ If we had left earlier, we ___ the train.|wouldn’t have missed|wouldn’t miss been|didn’t miss|Troisième conditionnel.|الشرط الثالث.
XQ His eyes were red because he ___.|had been crying|has cry|was cried|Action longue juste avant.|فعل طويل سبق مباشرة.
XQ By the end of the month, we ___ the house.|will have sold|will selling|sell have|Terminé avant une date.|منتهٍ قبل تاريخ.
XQ Do you know how much ___?|it costs|does it cost|costs it|Question indirecte : ordre normal.|سؤال غير مباشر: ترتيب عادي.
XQ The people ___ next door are doctors.|living|lived|live who|Idée active : *-ing*.|معنى مبني للمعلوم: *-ing*.
XQ She has climbed ___ Kilimanjaro and crossed the Sahara.|Mount|the Mount|a Mount|Pas d’article devant *Mount*.|لا أداة قبل *Mount*.
XQ ___ of the two brothers is married.|Neither|None|Any|Deux personnes : *neither*.|شخصان: *neither*.
XR I was wondering if you could help me .|Remettez dans l’ordre : « Je me demandais si vous pouviez m’aider. »|رتّب: «كنت أتساءل إن كان بإمكانك مساعدتي.»|Demande très polie.|طلب مهذب جدًا.
XE He’d already eaten.|He’d already eaten.|He’s already eating.|He already ate it.|*He’d* = *he had*.|*He’d* تعني *he had*.
XW Would you mind waiting?;Would you mind waiting|Écrivez avec *mind* : « Cela vous dérangerait d’attendre ? »|اكتب مع *mind*: «هل تمانع الانتظار؟»|*mind* + *-ing*.|*mind* مع *-ing*.`);

;
// Modules 3 des classes C1 et C2.
lisCours(`M c1m3|C1|Classe C1 · Module 3|المستوى C1 · الوحدة 3|Densifier, nuancer et suivre tous les accents|التكثيف والدقة ومتابعة كل اللهجات
L c1m3-1|Le futur vu du passé|المستقبل من منظور الماضي
B Raconter des projets qui ont changé et des intentions non tenues.|أن تحكي عن خطط تغيرت ونوايا لم تتحقق.
S Was going to|was going to
P L’intention existait, mais souvent elle ne s’est pas réalisée.|كانت النية موجودة لكنها غالبًا لم تتحقق.
t I was going to call you.|J’allais t’appeler. (mais non)|كنت سأتصل بك. (لكن لم أفعل)
t We were going to move, but we stayed.|Nous devions déménager, mais nous sommes restés.|كنا سننتقل لكننا بقينا.
t They weren’t going to tell us.|Ils n’allaient pas nous le dire.|لم يكونوا ينوون إخبارنا.
S Would, le destin du récit|would: مصير القصة
P Dans un récit, *would* annonce ce qui viendra plus tard.|في القصة تعلن *would* ما سيأتي لاحقًا.
t He would later become president.|Il deviendrait plus tard président.|سيصبح لاحقًا رئيسًا.
t Little did we know it would change our lives.|Nous étions loin de savoir que cela changerait nos vies.|لم نكن نعلم أن ذلك سيغير حياتنا.
t It was a decision she would regret.|C’était une décision qu’elle regretterait.|كان قرارًا ستندم عليه.
S Was to, was to have|was to وwas to have
P *Was to* + verbe : c’était prévu ou écrit. *Was to have* + participe : prévu, mais annulé.|*was to* مع الفعل: كان مقررًا أو مقدرًا. و*was to have* مع التصريف الثالث: كان مقررًا وأُلغي.
t They were to meet again in Rome.|Ils devaient se revoir à Rome. (et ce fut le cas)|كان مقدرًا أن يلتقيا مجددًا في روما.
t The talks were to have begun in May.|Les négociations auraient dû commencer en mai.|كان من المقرر أن تبدأ المحادثات في مايو.
t nobody was to know|personne ne devait le savoir|لم يكن مسموحًا لأحد أن يعرف
S Manquer de peu|على وشك دون حدوث
P *Be about to*, *be on the point of*, *nearly* disent que cela a failli arriver.|*be about to* و*be on the point of* و*nearly* تعني أن الأمر كاد يحدث.
t She was on the point of giving up.|Elle était sur le point d’abandonner.|كانت على وشك الاستسلام.
t He was about to speak when the bell rang.|Il allait parler quand la cloche a sonné.|كان على وشك الكلام عندما رنّ الجرس.
t I very nearly missed it.|J’ai bien failli le rater.|كدت أفوّته.
D A|Weren’t you going to study in London?|Tu ne devais pas étudier à Londres ?|ألم تكن ستدرس في لندن؟
D B|I was, but my father fell ill. I was to have left in September.|Si, mais mon père est tombé malade. Je devais partir en septembre.|بلى، لكن أبي مرض. كان من المقرر أن أغادر في سبتمبر.
D A|Do you regret it?|Tu le regrettes ?|هل تندم على ذلك؟
D B|Not at all. It was here that I would meet my wife.|Pas du tout. C’est ici que j’allais rencontrer ma femme.|أبدًا. فهنا كنت سألتقي بزوجتي.
O I was going to call you.
O He would later become president.
O She was on the point of giving up.
O We were going to move, but we stayed.
Q We ___ going to buy it, but it was too expensive.|were|would|had|Intention abandonnée : *were going to*.|نية لم تتحقق: *were going to*.
Q In 1990 he met Aïcha, who ___ become his wife.|would|will|was|Futur vu du passé : *would*.|مستقبل من منظور الماضي: *would*.
C *The ceremony was to have taken place in June.* Que comprend-on ?|*The ceremony was to have taken place in June.* ماذا نفهم؟|Elle n’a pas eu lieu en juin.;لم تُقم في يونيو.|Elle a eu lieu en juin.;أُقيمت في يونيو.|Elle aura lieu en juin.;ستُقام في يونيو.|*was to have* + participe : prévu, mais annulé.|*was to have* مع التصريف الثالث: كان مقررًا ولم يحدث.
Q She was on the ___ of leaving when he called.|point|edge out|moment to|*on the point of* + *-ing*.|*on the point of* مع *-ing*.
R I was about to say the same thing .|Remettez dans l’ordre : « J’allais dire la même chose. »|رتّب: «كنت على وشك قول الشيء نفسه.»|*about to* + verbe.|*about to* مع الفعل.
W I was going to call you|Écrivez : « J’allais t’appeler. » (intention)|اكتب: «كنت سأتصل بك.» (نيّة)|*was going to* + verbe.|*was going to* مع الفعل.
L c1m3-2|Phrases denses : participes et noms|جمل مكثفة: التصريفات والأسماء
B Dire en une phrase ce qui en demandait deux.|أن تقول في جملة واحدة ما كان يحتاج إلى جملتين.
S Ouvrir par -ing|البداية بـ -ing
P Même sujet dans les deux parties. *Having* + participe : l’action est déjà terminée.|الفاعل نفسه في الجزأين. و*having* مع التصريف الثالث تعني أن الفعل انتهى.
t Walking home, I met Sara.|En rentrant, j’ai rencontré Sara.|وأنا عائد إلى البيت التقيت بسارة.
t Having finished, he left.|Ayant fini, il est parti.|بعد أن انتهى غادر.
t Not knowing what to do, she waited.|Ne sachant que faire, elle a attendu.|لم تعرف ماذا تفعل فانتظرت.
S Ouvrir par un participe passé|البداية بالتصريف الثالث
P L’idée est passive : « vu de loin », « écrit en 1960 ».|المعنى مبني للمجهول: «إذا رُئي من بعيد»، «كُتب عام 1960».
t Seen from above, the city looks tiny.|Vue d’en haut, la ville paraît minuscule.|تبدو المدينة صغيرة جدًا من الأعلى.
t Written in 1960, the book is still read.|Écrit en 1960, le livre est encore lu.|كُتب الكتاب عام 1960 وما زال يُقرأ.
t Given the choice, I’d stay.|Si j’avais le choix, je resterais.|لو كان لي الخيار لبقيت.
S L’erreur célèbre|الخطأ الشهير
P Le sujet doit être le même. *Walking home, the rain started* voudrait dire que la pluie marchait !|يجب أن يكون الفاعل نفسه. *Walking home, the rain started* تعني أن المطر كان يمشي!
t Walking home, I got wet.|En rentrant, je me suis mouillé.|ابتللت وأنا عائد إلى البيت.
t As I was walking home, the rain started.|Alors que je rentrais, la pluie a commencé.|بينما كنت عائدًا بدأ المطر.
t with the door open|la porte étant ouverte|والباب مفتوح
S Le verbe devient un nom|تحويل الفعل إلى اسم
P Le style écrit préfère le nom : *They decided* → *The decision*. À doser : trop de noms alourdit.|يفضل الأسلوب المكتوب الاسم: *They decided* تصبح *The decision*. باعتدال، فالإكثار يثقل النص.
t the arrival of the delegation|l’arrivée de la délégation|وصول الوفد
t The decision surprised everyone.|La décision a surpris tout le monde.|فاجأ القرار الجميع.
t a sharp rise in prices|une forte hausse des prix|ارتفاع حاد في الأسعار
D A|Your report is long. Can you make it tighter?|Ton rapport est long. Peux-tu le resserrer ?|تقريرك طويل. هل يمكنك اختصاره؟
D B|How? Give me an example.|Comment ? Donne-moi un exemple.|كيف؟ أعطني مثالًا.
D A|“Having visited the site, we recommend a new road.” One sentence, not three.|« Ayant visité le site, nous recommandons une nouvelle route. » Une phrase, pas trois.|«بعد زيارة الموقع نوصي بطريق جديد.» جملة واحدة لا ثلاث.
D B|Seen that way, it’s much clearer.|Vu comme ça, c’est bien plus clair.|من هذه الزاوية يبدو أوضح بكثير.
O Having finished, he left.
O Seen from above, the city looks tiny.
O Not knowing what to do, she waited.
O Given the choice, I’d stay.
Q ___ lost his keys, he had to wait outside.|Having|Had|He having been|*Having* + participe : action terminée avant.|*Having* مع التصريف الثالث: فعل انتهى قبلها.
Q ___ in simple English, the guide is easy to follow.|Written|Writing|Wrote|Idée passive.|معنى مبني للمجهول.
C Quelle phrase est correcte ?|أي جملة صحيحة؟|Opening the box, I found a letter.|Opening the box, a letter was there.|Opening the box, the letter fell me.|C’est moi qui ouvre : même sujet.|أنا من يفتح: الفاعل نفسه.
Q There has been a sharp ___ in demand.|rise|raise|arise|*a rise in* = une hausse de.|*a rise in* تعني ارتفاعًا في.
R Not knowing the way we asked a policeman .|Remettez dans l’ordre : « Ne connaissant pas le chemin, nous avons demandé à un policier. »|رتّب: «لم نكن نعرف الطريق فسألنا شرطيًا.»|*Not* + *-ing* au début.|*Not* مع *-ing* في البداية.
W Having finished, he left;Having finished he left|Écrivez : « Ayant fini, il est parti. »|اكتب: «بعد أن انتهى غادر.»|*Having* + participe.|*Having* مع التصريف الثالث.
L c1m3-3|Le passif avancé et la rumeur|المبني للمجهول المتقدم والشائعات
B Rapporter ce que l’on dit sans s’engager, comme un journaliste.|أن تنقل ما يُقال دون التزام مثل الصحفي.
S It is said that|It is said that
P *It is said that…* devient plus élégant : *He is said to…*|*It is said that…* تصبح أكثر أناقة: *He is said to…*
t It is said that he owns three hotels.|On dit qu’il possède trois hôtels.|يُقال إنه يملك ثلاثة فنادق.
t He is said to own three hotels.|Il posséderait trois hôtels.|يُقال إنه يملك ثلاثة فنادق.
t She is thought to be in Paris.|Elle serait à Paris.|يُعتقد أنها في باريس.
S À propos du passé|عن الماضي
P *To have* + participe place la rumeur dans le passé.|*to have* مع التصريف الثالث تضع الخبر في الماضي.
t He is believed to have left the country.|Il aurait quitté le pays.|يُعتقد أنه غادر البلاد.
t The fire is reported to have started at night.|Le feu se serait déclaré la nuit.|أفادت التقارير أن الحريق بدأ ليلًا.
t They are known to have met twice.|On sait qu’ils se sont rencontrés deux fois.|من المعروف أنهما التقيا مرتين.
S Passif avec -ing et to|المبني للمجهول مع -ing وto
P *Being done* après une préposition ou *enjoy, hate*. *To be done* après *want, need, deserve*.|*being done* بعد حرف جر أو بعد *enjoy, hate*، و*to be done* بعد *want, need, deserve*.
t I hate being interrupted.|Je déteste être interrompu.|أكره أن يقاطعني أحد.
t She deserves to be promoted.|Elle mérite d’être promue.|تستحق الترقية.
t The walls need painting.|Les murs ont besoin d’être peints.|الجدران بحاجة إلى طلاء.
S Get au passif|get في المبني للمجهول
P *Get* + participe est oral, et souvent pour un ennui ou un changement.|*get* مع التصريف الثالث للكلام، وغالبًا لمشكلة أو تغيير.
t He got fired.|Il s’est fait renvoyer.|طُرد من العمل.
t We got stuck in traffic.|Nous sommes restés bloqués dans les embouteillages.|علقنا في الزحام.
t They’re getting married.|Ils se marient.|سيتزوجان.
D A|Have you heard about the minister?|Tu as entendu parler du ministre ?|هل سمعت عن الوزير؟
D B|He is said to have resigned last night.|Il aurait démissionné hier soir.|يُقال إنه استقال الليلة الماضية.
D A|Is it official?|C’est officiel ?|هل الأمر رسمي؟
D B|Not yet. It’s expected to be confirmed today.|Pas encore. Cela devrait être confirmé aujourd’hui.|ليس بعد. من المتوقع تأكيده اليوم.
O He is said to own three hotels.
O He is believed to have left the country.
O I hate being interrupted.
O We got stuck in traffic.
Q She is thought ___ the best candidate.|to be|being|that she is|*is thought to* + verbe.|*is thought to* مع الفعل.
Q They are believed to ___ the border yesterday.|have crossed|crossed|be crossing had|Passé : *to have* + participe.|الماضي: *to have* مع التصريف الثالث.
Q Nobody likes ___ lied to.|being|to being|be|*like being* + participe.|*like being* مع التصريف الثالث.
C *He is alleged to have stolen the car.* Le journaliste…|*He is alleged to have stolen the car.* الصحفي…|rapporte sans confirmer;ينقل دون تأكيد|affirme que c’est vrai;يؤكد صحته|dit que c’est faux;يقول إنه كاذب|*alleged* = accusé, sans preuve encore.|*alleged* تعني متهم دون إثبات بعد.
R He is known to have helped them .|Remettez dans l’ordre : « On sait qu’il les a aidés. »|رتّب: «من المعروف أنه ساعدهم.»|*is known to have* + participe.|*is known to have* مع التصريف الثالث.
W I hate being interrupted|Écrivez : « Je déteste être interrompu. »|اكتب: «أكره أن يقاطعني أحد.»|*hate* + *being* + participe.|*hate* ثم *being* ثم التصريف الثالث.
L c1m3-4|La cohésion : tenir un texte ensemble|تماسك النص
B Guider votre lecteur avec des reprises et des liens discrets.|أن ترشد القارئ بإحالات وروابط خفيفة.
S Reprendre sans répéter|الاستعادة دون تكرار
P *This* + un nom résume l’idée précédente : *this decision, this trend, this approach*.|*this* مع اسم تلخص الفكرة السابقة: *this decision, this trend, this approach*.
t Prices doubled. This increase hurt families.|Les prix ont doublé. Cette hausse a frappé les familles.|تضاعفت الأسعار. أضر هذا الارتفاع بالأسر.
t the former, the latter|le premier, le second (des deux)|الأول، الأخير (من اثنين)
t in doing so|ce faisant|وبذلك
S Des liens soutenus|روابط رسمية
P *Hence* et *thus* : la conséquence. *Whereby* : par lequel. *Albeit* : bien que.|*hence* و*thus* للنتيجة، و*whereby* بموجبه، و*albeit* وإن كان.
t It was urgent, hence the late call.|C’était urgent, d’où l’appel tardif.|كان الأمر عاجلًا، ومن هنا الاتصال المتأخر.
t a system whereby everyone pays a little|un système dans lequel chacun paie un peu|نظام يدفع بموجبه الجميع القليل
t progress, albeit slow|un progrès, quoique lent|تقدم وإن كان بطيئًا
S Du connu vers le nouveau|من المعلوم إلى الجديد
P Commencez la phrase par ce que le lecteur connaît déjà, finissez par la nouveauté.|ابدأ الجملة بما يعرفه القارئ واختمها بالجديد.
t The town has one well. This well was dug in 1950.|La ville a un puits. Ce puits a été creusé en 1950.|في البلدة بئر واحدة. حُفرت هذه البئر عام 1950.
t As mentioned above, …|Comme indiqué plus haut, …|كما ذُكر أعلاه، …
t with regard to costs|en ce qui concerne les coûts|فيما يتعلق بالتكاليف
S Éviter la surcharge|تجنب الإفراط
P Un lien par phrase au plus. Si l’ordre est logique, le lien devient inutile.|رابط واحد في الجملة على الأكثر. وإذا كان الترتيب منطقيًا فلا حاجة إليه.
t He was ill. He stayed home.|Il était malade. Il est resté chez lui.|كان مريضًا. بقي في البيت.
t on the whole|dans l’ensemble|عمومًا
t to put it simply|pour le dire simplement|ببساطة
D A|My paragraphs feel disconnected.|Mes paragraphes semblent décousus.|فقراتي تبدو غير مترابطة.
D B|Pick up the last idea: “This change…”, “Such a system…”|Reprends la dernière idée : « This change… », « Such a system… »|استعد الفكرة الأخيرة: «This change…»، «Such a system…»
D A|Should I add “moreover” everywhere?|Dois-je mettre « moreover » partout ?|هل أضيف «moreover» في كل مكان؟
D B|Please don’t. If the order is logical, the reader will follow.|Surtout pas. Si l’ordre est logique, le lecteur suivra.|لا، من فضلك. إذا كان الترتيب منطقيًا فسيتابع القارئ.
O This increase hurt many families.
O It was urgent, hence the late call.
O The former is cheaper than the latter.
O To put it simply, we need more time.
Q We can rent or buy. The ___ is safer, the former is cheaper.|latter|later|last of|*the latter* = le second des deux.|*the latter* تعني الثاني من اثنين.
Q It is an improvement, ___ a small one.|albeit|despite of|hence|*albeit* = quoique.|*albeit* تعني وإن كان.
Q The roads were flooded, ___ the delay.|hence|albeit|whereby|*hence* + nom : d’où.|*hence* مع اسم: ومن هنا.
C Quelle reprise est la meilleure après *Sales fell by half* ?|ما أفضل استعادة بعد *Sales fell by half*؟|This drop worried investors.|This rise worried investors.|It it worried them.|*This* + un nom juste.|*this* مع اسم دقيق.
R To put it simply we need more time .|Remettez dans l’ordre : « Pour le dire simplement, il nous faut plus de temps. »|رتّب: «ببساطة نحتاج إلى وقت أكثر.»|*To put it simply* ouvre la phrase.|*To put it simply* تفتح الجملة.
W with regard to|Écrivez : « en ce qui concerne ».|اكتب: «فيما يتعلق بـ».|*with regard to*, sans *-s*.|*with regard to* دون *-s*.
L c1m3-5|Suivre une conférence et tous les accents|متابعة محاضرة وكل اللهجات
B Prendre des notes en anglais et ne plus être surpris par un accent.|أن تدوّن ملاحظات بالإنجليزية ولا تفاجئك لهجة.
S Les signaux du conférencier|إشارات المحاضر
P Ces phrases annoncent le plan. Notez surtout ce qui les suit.|هذه الجمل تعلن الخطة. دوّن خاصة ما يأتي بعدها.
t I’d like to start by looking at…|J’aimerais commencer par examiner…|أود أن أبدأ بالنظر في…
t Moving on to my second point, …|Passons à mon deuxième point…|انتقالًا إلى نقطتي الثانية، …
t The key takeaway is this.|L’essentiel à retenir est ceci.|أهم ما يجب تذكره هو هذا.
S Noter vite|التدوين السريع
P Abréviations courantes : *w/* (with), *b/c* (because), *e.g.* (par exemple), *i.e.* (c’est-à-dire).|اختصارات شائعة: *w/* مع، *b/c* لأن، *e.g.* مثلًا، *i.e.* أي.
t Could you go over that again?|Pourriez-vous revenir là-dessus ?|هل يمكنك مراجعة ذلك؟
t to jot something down|noter rapidement quelque chose|يدوّن شيئًا بسرعة
t the gist of the talk|l’idée générale de l’exposé|جوهر الحديث
S Britannique et américain|البريطانية والأمريكية
P Les Américains prononcent le *r* final et adoucissent le *t* : *water* s’entend « wader ».|ينطق الأمريكيون حرف *r* الأخير ويلينون *t*: كلمة *water* تُسمع «wader».
t lift, elevator|ascenseur (GB, US)|مصعد (بريطاني، أمريكي)
t flat, apartment|appartement (GB, US)|شقة (بريطاني، أمريكي)
t queue, line|file d’attente (GB, US)|طابور (بريطاني، أمريكي)
S Les anglais du monde|إنجليزيات العالم
P Au Ghana et au Nigeria, le rythme est plus régulier et chaque syllabe s’entend. Ce sont des accents pleinement légitimes.|في غانا ونيجيريا يكون الإيقاع أكثر انتظامًا وتُسمع كل المقاطع. وهي لهجات مشروعة تمامًا.
t I’m coming.|J’arrive. (au Ghana et au Nigeria : je reviens tout de suite)|أنا قادم. (في غانا ونيجيريا: سأعود حالًا)
t Well done!|Bravo ! (au Nigeria, aussi pour saluer qui travaille)|أحسنت! (وفي نيجيريا تحية لمن يعمل)
t You get used to it.|On s’y habitue.|ستعتاد على ذلك.
D A|How was the lecture?|Comment était la conférence ?|كيف كانت المحاضرة؟
D B|Fascinating, but I had trouble with the speaker’s accent at first.|Passionnante, mais j’ai eu du mal avec l’accent au début.|رائعة، لكنني واجهت صعوبة مع لهجة المتحدث في البداية.
D A|Did you get the gist?|As-tu saisi l’essentiel ?|هل فهمت الجوهر؟
D B|Yes. After ten minutes, I got used to it.|Oui. Après dix minutes, je m’y suis habitué.|نعم. بعد عشر دقائق اعتدت عليها.
O The key takeaway is this.
O Could you go over that again?
O Moving on to my second point.
O I got the gist of the talk.
C Que veut dire *the gist* ?|ما معنى *the gist*؟|l’essentiel;الجوهر|le cadeau;الهدية|la fin;النهاية|*get the gist* = saisir l’idée générale.|*get the gist* تعني فهم الفكرة العامة.
C Un Américain dit *apartment*. Un Britannique dit plutôt…|يقول الأمريكي *apartment*. ويقول البريطاني غالبًا…|flat|lift|queue|Même sens, mot différent.|المعنى نفسه بكلمة مختلفة.
Q Moving ___ to the next point, …|on|over|out|*move on to* = passer à.|*move on to* تعني الانتقال إلى.
Q Can you go ___ the figures again?|over|out|down|*go over* = revoir, reprendre.|*go over* تعني المراجعة.
E Let me jot that down.|Je vais noter ça.;دعني أدوّن ذلك.|Je vais arrêter ça.;سأوقف ذلك.|Laissez-moi descendre.;دعني أنزل.|*jot down* = noter vite.|*jot down* تعني التدوين السريع.
W I got the gist|Écrivez : « J’ai saisi l’essentiel. »|اكتب: «فهمت الجوهر.»|*get* → *got*.|*get* تصبح *got*.
T I was going to call you.|Having finished, he left.|He is said to have resigned.|It was urgent, hence the late call.|The key takeaway is this.
XQ She wrote a song that ___ make her famous.|would|will|was|Futur vu du passé.|مستقبل من منظور الماضي.
XQ ___ from the hill, the river looks like silver.|Seen|Seeing|Saw|Idée passive.|معنى مبني للمجهول.
XQ The suspect is believed ___ abroad.|to have fled|fleeing had|that he flee|Rumeur sur le passé.|خبر عن الماضي.
XQ I don’t mind ___ questions.|being asked|to be asked|asked|*mind* + *being* + participe.|*mind* ثم *being* ثم التصريف الثالث.
XQ We compared two plans; the ___ was rejected.|latter|later|after|Le second des deux.|الثاني من اثنين.
XC *e.g.* veut dire…|*e.g.* تعني…|par exemple;مثلًا|c’est-à-dire;أي|et ainsi de suite;وهكذا|*i.e.* = c’est-à-dire.|أما *i.e.* فتعني أي.
XR He was about to leave when I arrived .|Remettez dans l’ordre : « Il allait partir quand je suis arrivé. »|رتّب: «كان على وشك المغادرة عندما وصلت.»|*was about to* … *when*.|*was about to* ثم *when*.
XE Given the choice, I’d stay.|Given the choice, I’d stay.|Giving the choice, I stay.|Given the voice, I’d stay.|*Given* = si on me donnait.|*Given* تعني لو أُعطيت.
XW He got fired|Écrivez avec *get* : « Il s’est fait renvoyer. »|اكتب مع *get*: «طُرد من العمل.»|*got* + participe.|*got* مع التصريف الثالث.
M c2m3|C2|Classe C2 · Module 3|المستوى C2 · الوحدة 3|La finesse : mots, style et voix|الرهافة: الكلمات والأسلوب والصوت
L c2m3-1|Presque synonymes|شبه مترادفات
B Choisir entre des mots voisins selon leur force et leur couleur.|أن تختار بين كلمات متقاربة حسب قوتها وظلالها.
S La même chose, vue en bien ou en mal|الشيء نفسه بنظرة إيجابية أو سلبية
P *Slim* flatte, *skinny* critique. Le fait est le même, le jugement change.|*slim* مدح و*skinny* انتقاد. الحقيقة واحدة لكن الحكم يختلف.
t slim, thin, skinny|mince, maigre, maigrichon|رشيق، نحيف، هزيل
t determined, stubborn|déterminé, têtu|مصمم، عنيد
t thrifty, stingy|économe, avare|مقتصد، بخيل
S L’échelle de force|سلّم القوة
P Rangez les mots du plus faible au plus fort, comme les barreaux d’une échelle.|رتّب الكلمات من الأضعف إلى الأقوى مثل درجات السلّم.
t annoyed, angry, furious|agacé, en colère, furieux|منزعج، غاضب، ساخط
t surprised, amazed, stunned|surpris, stupéfait, sidéré|متفاجئ، مندهش، مذهول
t glance, look, stare|jeter un œil, regarder, fixer|يلمح، ينظر، يحدّق
S Avec quels mots ?|مع أي كلمات؟
P Deux synonymes n’ont pas les mêmes compagnons : *heavy rain*, mais *strong wind*.|المترادفان لا يصاحبان الكلمات نفسها: *heavy rain* لكن *strong wind*.
t heavy rain, strong wind|une forte pluie, un vent fort|مطر غزير، ريح قوية
t a close friend, a near miss|un ami proche, un accident évité de peu|صديق مقرب، حادث كاد يقع
t utterly ridiculous, deeply sorry|totalement ridicule, profondément désolé|سخيف تمامًا، آسف بشدة
S Les verbes qui peignent|أفعال ترسم الصورة
P Un verbe précis remplace un verbe et un adverbe : *walk slowly* → *stroll*.|فعل دقيق يحل محل فعل وحال: *walk slowly* تصبح *stroll*.
t stroll, march, limp|flâner, marcher au pas, boiter|يتمشى، يمشي بخطى عسكرية، يعرج
t whisper, mutter, yell|chuchoter, marmonner, hurler|يهمس، يتمتم، يصرخ
t sip, gulp|siroter, avaler d’un trait|يرتشف، يبتلع دفعة واحدة
D A|I wrote that your uncle is stingy.|J’ai écrit que ton oncle est avare.|كتبت أن عمك بخيل.
D B|Ouch! Say “thrifty”. He’ll be proud of it.|Aïe ! Dis « économe ». Il en sera fier.|آه! قل «مقتصد». سيفخر بذلك.
D A|One word, and everything changes.|Un mot, et tout change.|كلمة واحدة ويتغير كل شيء.
D B|That’s what makes a language fun.|C’est ce qui rend une langue amusante.|هذا ما يجعل اللغة ممتعة.
O She is determined, not stubborn.
O We strolled along the river.
O He muttered something and left.
O I am deeply sorry.
C Quel mot est un compliment ?|أي كلمة مدح؟|thrifty|stingy|mean|*thrifty* = économe avec sagesse.|*thrifty* تعني مقتصد بحكمة.
C Rangez : lequel est le plus fort ?|أيها الأقوى؟|furious|annoyed|angry|*annoyed < angry < furious*.|الترتيب: *annoyed* ثم *angry* ثم *furious*.
Q We had very ___ rain last night.|heavy|strong|big|*heavy rain*, toujours.|دائمًا *heavy rain*.
Q He ___ his coffee slowly, enjoying every drop.|sipped|gulped|chewed|Petites gorgées : *sip*.|رشفات صغيرة: *sip*.
E She whispered my name.|Elle a chuchoté mon nom.;همست باسمي.|Elle a crié mon nom.;صرخت باسمي.|Elle a oublié mon nom.;نسيت اسمي.|*whisper* = chuchoter.|*whisper* تعني يهمس.
W I am deeply sorry;I’m deeply sorry|Écrivez avec *deeply* : « Je suis profondément désolé. »|اكتب مع *deeply*: «أنا آسف بشدة.»|*deeply* accompagne les sentiments.|*deeply* ترافق المشاعر.
L c2m3-2|Le style : image, rythme, silence|الأسلوب: الصورة والإيقاع والصمت
B Reconnaître et employer les procédés d’un bon écrivain.|أن تتعرف على أساليب الكاتب الجيد وتستعملها.
S L’image|الصورة
P *Like* ou *as* : comparaison. Sans mot de comparaison : métaphore. Évitez les images usées.|*like* أو *as* للتشبيه، ودون أداة فهي استعارة. تجنب الصور المستهلكة.
t The market was a river of voices.|Le marché était un fleuve de voix.|كان السوق نهرًا من الأصوات.
t His words fell like stones.|Ses mots tombaient comme des pierres.|كانت كلماته تسقط كالحجارة.
t as quiet as dust|silencieux comme la poussière|هادئ كالغبار
S Le rythme|الإيقاع
P Une phrase longue installe, une phrase courte frappe.|الجملة الطويلة تمهّد والقصيرة تصدم.
t We searched the house, the garden and the road. Nothing.|Nous avons cherché dans la maison, le jardin, sur la route. Rien.|بحثنا في البيت والحديقة والطريق. لا شيء.
t She waited. And waited.|Elle attendit. Encore et encore.|انتظرت. وانتظرت.
t Slowly, silently, the door opened.|Lentement, sans bruit, la porte s’ouvrit.|ببطء وصمت انفتح الباب.
S Montrer plutôt que dire|الإظهار بدل الإخبار
P *He was nervous* dit. *He kept folding the letter* montre : le lecteur comprend seul.|*He was nervous* تخبر، و*He kept folding the letter* تُظهر: يفهم القارئ وحده.
t He kept folding and unfolding the letter.|Il pliait et dépliait la lettre sans cesse.|ظل يطوي الرسالة ويفتحها.
t Her tea had gone cold.|Son thé avait refroidi.|كان شايها قد برد.
t Nobody met his eyes.|Personne ne croisait son regard.|لم ينظر أحد في عينيه.
S La voix|الصوت
P Le choix de *I*, *he* ou *you* change la distance. L’ironie naît de l’écart entre ce qui est dit et ce qui est vrai.|اختيار *I* أو *he* أو *you* يغير المسافة. والسخرية تنشأ من الفرق بين المقول والحقيقي.
t You think you know a town.|On croit connaître une ville.|تظن أنك تعرف مدينة ما.
t It was, he assured us, a small delay. Of nine hours.|C’était, nous assura-t-il, un petit retard. De neuf heures.|أكد لنا أنه تأخير بسيط. تسع ساعات.
t to read between the lines|lire entre les lignes|يقرأ ما بين السطور
D A|“He was sad.” It’s correct, but flat.|« Il était triste. » C’est juste, mais plat.|«كان حزينًا.» صحيحة لكنها باهتة.
D B|What would you write?|Qu’écrirais-tu ?|ماذا كنت ستكتب؟
D A|“He set the table for two, then took one plate away.”|« Il mit la table pour deux, puis retira une assiette. »|«أعدّ المائدة لشخصين ثم رفع طبقًا.»
D B|Oh. That hurts. And you never said “sad”.|Oh. Ça fait mal. Et tu n’as jamais dit « triste ».|آه. هذا مؤلم. ولم تقل «حزين» أبدًا.
O The market was a river of voices.
O She waited. And waited.
O He kept folding the letter.
O Her tea had gone cold.
C Laquelle est une métaphore ?|أيها استعارة؟|The city is a sleeping lion.|The city is like a lion.|The city has a lion.|Pas de *like* : on dit que c’est un lion.|دون *like*: نقول إنها أسد.
C Quelle phrase montre la peur sans la nommer ?|أي جملة تُظهر الخوف دون تسميته؟|Her hands would not stop shaking.|She was afraid.|Fear is bad.|Le corps parle à la place du mot.|الجسد يتكلم بدل الكلمة.
Q His words fell ___ stones.|like|as like|than|Comparaison : *like* + nom.|تشبيه: *like* مع اسم.
Q He kept ___ at his watch.|looking|to look|look|*keep* + *-ing* : sans cesse.|*keep* مع *-ing*: باستمرار.
R Nobody met his eyes .|Remettez dans l’ordre : « Personne ne croisait son regard. »|رتّب: «لم ينظر أحد في عينيه.»|*meet someone’s eyes*.|نقول *meet someone’s eyes*.
W Her tea had gone cold|Écrivez : « Son thé avait refroidi. » (à elle)|اكتب: «كان شايها قد برد.»|*had gone* + *cold*.|*had gone* ثم *cold*.
L c2m3-3|Reformuler sans perdre une nuance|إعادة الصياغة دون فقدان المعنى
B Dire la même idée autrement, avec le même poids.|أن تقول الفكرة نفسها بشكل آخر وبالوزن نفسه.
S Changer la structure|تغيير البنية
P Verbe → nom, actif → passif, cause → conséquence. Vérifiez que le sens n’a pas bougé.|الفعل إلى اسم، والمعلوم إلى مجهول، والسبب إلى نتيجة. تأكد أن المعنى لم يتغير.
t He refused, which surprised us.|Il a refusé, ce qui nous a surpris.|رفض، وهذا فاجأنا.
t His refusal came as a surprise.|Son refus a été une surprise.|جاء رفضه مفاجئًا.
t We were taken aback by his refusal.|Son refus nous a pris de court.|باغتنا رفضه.
S Garder la force|الحفاظ على القوة
P *May* n’est pas *will*, *some* n’est pas *most*. Une petite différence change une promesse.|*may* ليست *will*، و*some* ليست *most*. فرق صغير يغيّر وعدًا.
t It may help.|Cela peut aider.|قد يساعد.
t There is some chance it will help.|Il y a une certaine chance que cela aide.|هناك بعض الاحتمال أن يساعد.
t It is bound to help.|Cela aidera à coup sûr.|سيساعد حتمًا.
S Des tours équivalents|تراكيب متكافئة
P Ces paires reviennent dans les examens de haut niveau.|تتكرر هذه الأزواج في امتحانات المستوى العالي.
t I regret not going. I wish I had gone.|Je regrette de ne pas y être allé.|أندم لأنني لم أذهب.
t It’s pointless arguing. There’s no point in arguing.|Il ne sert à rien de discuter.|لا فائدة من الجدال.
t Only Sara knew. Nobody but Sara knew.|Seule Sara savait. Personne d’autre que Sara ne savait.|سارة وحدها كانت تعرف.
S Résumer à un tiers|التلخيص إلى الثلث
P Gardez la thèse et la nuance. Supprimez exemples, répétitions et chiffres secondaires.|احتفظ بالفكرة الأساسية والتحفظ، واحذف الأمثلة والتكرار والأرقام الثانوية.
t in a nutshell|en un mot|باختصار شديد
t The author’s case rests on one study.|La thèse de l’auteur repose sur une seule étude.|تستند حجة الكاتب إلى دراسة واحدة.
t It boils down to trust.|Cela se résume à la confiance.|يتلخص الأمر في الثقة.
D A|Can I write “it will help” instead of “it may help”?|Puis-je écrire « it will help » au lieu de « it may help » ?|هل يمكنني كتابة «it will help» بدل «it may help»؟
D B|No. You’d be promising something the author never promised.|Non. Tu promettrais ce que l’auteur n’a jamais promis.|لا. ستَعِد بشيء لم يَعِد به الكاتب.
D A|So “there is some chance” would be fair?|Donc « there is some chance » serait juste ?|إذن «there is some chance» ستكون منصفة؟
D B|Exactly. Same weight, different words.|Exactement. Même poids, autres mots.|بالضبط. الوزن نفسه بكلمات أخرى.
O His refusal came as a surprise.
O There’s no point in arguing.
O It is bound to help.
O It boils down to trust.
Q There’s no ___ in waiting.|point|use of|reason why|*There’s no point in* + *-ing*.|*There’s no point in* مع *-ing*.
C Quelle phrase garde le sens de *I wish I had listened* ?|أي جملة تحافظ على معنى *I wish I had listened*؟|I regret not listening.|I regret listening.|I will listen.|Je n’ai pas écouté, et je le regrette.|لم أستمع وأندم على ذلك.
C *It is bound to rain* veut dire…|*It is bound to rain* تعني…|il pleuvra à coup sûr;ستمطر حتمًا|il pleuvra peut-être;ربما تمطر|il a plu;لقد أمطرت|*bound to* = certain de.|*bound to* تعني مؤكد.
Q Nobody ___ Ali could open it.|but|than|only|*nobody but* = seul.|*nobody but* تعني لا أحد سوى.
R It all boils down to money .|Remettez dans l’ordre : « Tout se résume à l’argent. »|رتّب: «يتلخص كل شيء في المال.»|*boil down to* = se résumer à.|*boil down to* تعني يتلخص في.
W There’s no point in arguing;There is no point in arguing|Écrivez avec *point* : « Il ne sert à rien de discuter. »|اكتب مع *point*: «لا فائدة من الجدال.»|*no point in* + *-ing*.|*no point in* مع *-ing*.
L c2m3-4|La voix : accent de phrase et sous-texte|الصوت: نبر الجملة والمعنى الخفي
B Faire entendre ce que les mots ne disent pas.|أن تُسمع ما لا تقوله الكلمات.
S Un mot, un accent, un sens|كلمة ونبر ومعنى
P *I never said he took it.* Accentuez tour à tour *I*, *said*, *he*, *it* : quatre sens différents.|*I never said he took it.* انبر بالتناوب *I* و*said* و*he* و*it* فتحصل على أربعة معانٍ.
t I never said he took it.|Je n’ai jamais dit qu’il l’avait pris.|لم أقل قط إنه أخذه.
t I thought you’d like it.|Je pensais que tu aimerais. (et j’avais raison, ou tort)|ظننت أنه سيعجبك. (أصبت أو أخطأت)
t He is coming. (after a doubt)|Si, il vient bien. (après un doute)|بل هو قادم. (بعد شك)
S La musique qui monte ou descend|النغمة الصاعدة والهابطة
P Elle descend pour affirmer, monte pour vérifier, descend puis remonte pour réserver son avis.|تهبط للتأكيد، وتصعد للتحقق، وتهبط ثم تصعد للتحفظ.
t It’s good.|C’est bien. (voix qui descend)|إنه جيد. (نغمة هابطة)
t It’s good…|C’est bien… (voix qui remonte : mais…)|إنه جيد… (نغمة صاعدة: لكن…)
t Really?|Vraiment ? (surprise ou ennui, selon la voix)|حقًا؟ (دهشة أو ملل حسب الصوت)
S La pause|الوقفة
P Une pause avant le mot important le grossit. Après une question, elle oblige à penser.|الوقفة قبل الكلمة المهمة تكبّرها، وبعد السؤال تدفع إلى التفكير.
t There is only one question. Why?|Il n’y a qu’une question. Pourquoi ?|هناك سؤال واحد فقط. لماذا؟
t And the winner is… Mariama!|Et la gagnante est… Mariama !|والفائزة هي… مريم!
t Let that sink in.|Prenez le temps d’y penser.|تمعّنوا في ذلك.
S Ce qui n’est pas dit|ما لا يُقال
P Répondre à côté est une réponse. *How is his cooking?* « He has a lovely kitchen. »|الإجابة بشيء آخر هي إجابة. *How is his cooking?* ‏«He has a lovely kitchen.»
t He has a lovely kitchen.|Il a une très belle cuisine. (il cuisine mal)|لديه مطبخ جميل. (طبخه سيئ)
t I’m sure he did his best.|Je suis sûr qu’il a fait de son mieux. (c’est raté)|أنا متأكد أنه بذل جهده. (لم ينجح)
t Don’t get me started.|Ne me lancez pas là-dessus.|لا تجعلني أبدأ الحديث عن ذلك.
D A|How was the concert?|Comment était le concert ?|كيف كان الحفل؟
D B|Well… the chairs were comfortable.|Eh bien… les sièges étaient confortables.|حسنًا… كانت المقاعد مريحة.
D A|That bad?|À ce point-là ?|إلى هذه الدرجة سيئ؟
D B|Don’t get me started.|Ne me lance pas là-dessus.|لا تجعلني أبدأ.
O I never said he took it.
O There is only one question. Why?
O Let that sink in.
O Don’t get me started.
C *How was the food?* « The view was nice. » Que comprend-on ?|*How was the food?* ‏«The view was nice.» ماذا نفهم؟|Le repas était mauvais.;كان الطعام سيئًا.|Le repas était excellent.;كان الطعام ممتازًا.|Il n’a pas mangé.;لم يأكل.|Répondre à côté est une réponse polie.|الإجابة بشيء آخر رد مهذب.
C « *I* never said that », accent sur *I*. Cela veut dire…|«*I* never said that» مع نبر *I*. هذا يعني…|Quelqu’un d’autre l’a dit.;قالها شخص آخر.|Je l’ai écrit.;كتبتها.|Je le dirai demain.;سأقولها غدًا.|L’accent sur *I* oppose moi et les autres.|النبر على *I* يقابل بيني وبين الآخرين.
Q Let that ___ in for a moment.|sink|think|swim|*sink in* = être vraiment compris.|*sink in* تعني أن يُفهم بعمق.
Q Don’t get me ___!|started|starting|to start|*Don’t get me started* : j’en aurais trop à dire.|*Don’t get me started*: لدي الكثير لأقوله.
E He is coming.|He is coming.|He isn’t coming.|He was coming.|*is* bien accentué : il vient vraiment.|*is* منبورة: هو قادم فعلًا.
W Let that sink in|Écrivez : « Prenez le temps d’y penser. »|اكتب: «تمعّنوا في ذلك.»|*sink in*, comme l’eau dans le sable.|*sink in* كالماء في الرمل.
T I am deeply sorry.|The market was a river of voices.|His refusal came as a surprise.|I never said he took it.
XC Lequel critique la personne ?|أيها ينتقد الشخص؟|stubborn|determined|thrifty|*stubborn* = têtu.|*stubborn* تعني عنيد.
XQ There was a ___ wind at sea.|strong|heavy|big rain|*strong wind*.|نقول *strong wind*.
XQ She kept ___ the same question.|asking|to ask|ask|*keep* + *-ing*.|*keep* مع *-ing*.
XQ With this team, we are bound ___ win.|to|for|of|*bound to* + verbe.|*bound to* مع الفعل.
XQ It’s pointless ___.|complaining|to complaining|complain|*It’s pointless* + *-ing*.|*It’s pointless* مع *-ing*.
XC « He has a lovely kitchen », en réponse à *Can he cook?*, veut dire…|«He has a lovely kitchen» ردًا على *Can he cook?* تعني…|Il cuisine mal.;يطبخ بشكل سيئ.|Il cuisine bien.;يطبخ جيدًا.|Il vend des cuisines.;يبيع المطابخ.|Répondre à côté est une réponse.|الإجابة بشيء آخر هي إجابة.
XR His refusal came as a surprise .|Remettez dans l’ordre : « Son refus a été une surprise. »|رتّب: «جاء رفضه مفاجئًا.»|*come as a surprise*.|نقول *come as a surprise*.
XE He muttered something.|Il a marmonné quelque chose.;تمتم بشيء.|Il a crié quelque chose.;صرخ بشيء.|Il a mangé quelque chose.;أكل شيئًا.|*mutter* = marmonner.|*mutter* تعني يتمتم.
XW It boils down to trust;It all boils down to trust|Écrivez avec *boil* : « Cela se résume à la confiance. »|اكتب مع *boil*: «يتلخص الأمر في الثقة.»|*boil down to* + nom.|*boil down to* مع اسم.`);

;
// Petits livres originaux, un par classe, en chapitres courts. Écriture compacte.
// L id|niveau|titre anglais|titre fr|ar|résumé fr|ar|couleurs   I dessin   C titre anglais|fr|ar   N, A ou B texte|fr|ar   ? question|ar   o juste;ar|faux;ar|faux;ar   w pourquoi|ar
window.LIVRES = [];
(texte => {
  let l, s, q;
  for (const x of texte.trim().split('\n')) {
    const k = x[0], p = x.slice(2).split('|');
    if (k === 'L') LIVRES.push(l = { id: p[0], niv: p[1], en: p[2], titre: [p[3], p[4]], res: [p[5], p[6]], c: p[7], ico: '', ch: [] });
    else if (k === 'I') l.ico = x.slice(2);
    else if (k === 'C') l.ch.push(s = { id: l.id + '-' + (l.ch.length + 1), livre: l.id, en: p[0], titre: [p[1], p[2]], sous: l.titre, c: l.c, ico: l.ico, l: [], qs: [] });
    else if ('NAB'.includes(k)) s.l.push([k, ...p]); else if (k === '?') s.qs.push(q = { q: p }); else if (k === 'o') q.o = p.map(z => z.split(';')); else q.w = p;
  }
})(`L velo|A1|The Blue Bicycle|Le vélo bleu|الدراجة الزرقاء|Sani a besoin d’un vélo. Un inconnu a besoin d’aide.|يحتاج ساني إلى دراجة، ويحتاج رجل غريب إلى مساعدة.|#5cc7d6,#155e6b
I <circle cx="6" cy="16" r="3.500"/><circle cx="18" cy="16" r="3.500"/><path d="M6 16l4-8h5l3 8M10 8l3 8H6M14 5h3"/>
C Sani walks|Sani marche|ساني يمشي
N This is Sani. He is twenty years old.|Voici Sani. Il a vingt ans.|هذا ساني. عمره عشرون سنة.
N He works in a small restaurant.|Il travaille dans un petit restaurant.|يعمل في مطعم صغير.
N The restaurant is far from his house.|Le restaurant est loin de sa maison.|المطعم بعيد عن بيته.
N Every day, he walks for one hour.|Chaque jour, il marche une heure.|كل يوم يمشي ساعة.
A I am always tired. I need a bicycle.|Je suis toujours fatigué. J’ai besoin d’un vélo.|أنا متعب دائمًا. أحتاج إلى دراجة.
N But bicycles are expensive, and Sani has only ten dollars.|Mais les vélos sont chers, et Sani a seulement dix dollars.|لكن الدراجات غالية وساني لديه عشرة دولارات فقط.
? Pourquoi Sani est-il fatigué ?|لماذا ساني متعب؟
o Il marche une heure chaque jour.;يمشي ساعة كل يوم.|Il travaille la nuit.;يعمل ليلًا.|Il est malade.;هو مريض.
w *Every day, he walks for one hour.*|الجملة: *Every day, he walks for one hour.*
? Où travaille-t-il ?|أين يعمل؟
o Dans un restaurant;في مطعم|Dans une école;في مدرسة|Dans un magasin de vélos;في متجر دراجات
w *a small restaurant* = un petit restaurant.|*a small restaurant* تعني مطعمًا صغيرًا.
C The shop window|La vitrine|واجهة المتجر
N On Friday, Sani sees a blue bicycle in a shop window.|Vendredi, Sani voit un vélo bleu dans une vitrine.|يوم الجمعة يرى ساني دراجة زرقاء في واجهة متجر.
A It’s beautiful! How much is it?|Il est beau ! Combien coûte-t-il ?|إنها جميلة! بكم هي؟
B It’s fifty dollars.|Cinquante dollars.|خمسون دولارًا.
A Oh. I have only ten dollars.|Oh. J’ai seulement dix dollars.|أوه. لدي عشرة دولارات فقط.
B I’m sorry, young man.|Je suis désolé, jeune homme.|آسف أيها الشاب.
N Sani looks at the blue bicycle again. Then he walks to work.|Sani regarde encore le vélo bleu. Puis il va au travail à pied.|ينظر ساني إلى الدراجة الزرقاء مرة أخرى ثم يمشي إلى عمله.
? Combien coûte le vélo ?|بكم الدراجة؟
o Cinquante dollars;خمسون دولارًا|Quinze dollars;خمسة عشر دولارًا|Dix dollars;عشرة دولارات
w *fifty* = 50, *fifteen* = 15.|*fifty* خمسون و*fifteen* خمسة عشر.
? De quelle couleur est-il ?|ما لونها؟
o Bleu;أزرق|Rouge;أحمر|Noir;أسود
w *a blue bicycle*|الدراجة زرقاء: *a blue bicycle*.
C The old man|Le vieil homme|الرجل العجوز
N It is very hot. An old man is sitting in the street.|Il fait très chaud. Un vieil homme est assis dans la rue.|الجو حار جدًا. رجل عجوز جالس في الشارع.
A Are you OK, sir?|Ça va, monsieur ?|هل أنت بخير يا سيدي؟
B No. I’m very thirsty, and I can’t walk.|Non. J’ai très soif et je ne peux pas marcher.|لا. أنا عطشان جدًا ولا أستطيع المشي.
N Sani gives him his water. Then he buys him some bread.|Sani lui donne son eau. Puis il lui achète du pain.|يعطيه ساني ماءه ثم يشتري له خبزًا.
A Where do you live?|Où habitez-vous ?|أين تسكن؟
B Near the big mosque. It’s far.|Près de la grande mosquée. C’est loin.|قرب المسجد الكبير. المكان بعيد.
N Sani helps the old man and walks home with him.|Sani aide le vieil homme et marche avec lui jusqu’à sa maison.|يساعد ساني الرجل العجوز ويمشي معه إلى بيته.
? Que donne Sani au vieil homme ?|ماذا يعطي ساني للرجل العجوز؟
o De l’eau et du pain;ماء وخبزًا|Dix dollars;عشرة دولارات|Un vélo;دراجة
w Il lui donne son eau et lui achète du pain.|يعطيه ماءه ويشتري له خبزًا.
? Où habite le vieil homme ?|أين يسكن الرجل العجوز؟
o Près de la grande mosquée;قرب المسجد الكبير|Près du restaurant;قرب المطعم|Dans la boutique;في المتجر
w *near* = près de.|*near* تعني قرب.
C A surprise|Une surprise|مفاجأة
N The next day, a girl comes to the restaurant.|Le lendemain, une fille vient au restaurant.|في اليوم التالي تأتي فتاة إلى المطعم.
B Are you Sani? My grandfather wants to see you.|Tu es Sani ? Mon grand-père veut te voir.|هل أنت ساني؟ جدي يريد رؤيتك.
N The old man is in the street. He is smiling.|Le vieil homme est dans la rue. Il sourit.|الرجل العجوز في الشارع يبتسم.
N Next to him, there is a blue bicycle.|À côté de lui, il y a un vélo bleu.|بجانبه دراجة زرقاء.
B My son has a bicycle shop. This is for you.|Mon fils a un magasin de vélos. C’est pour toi.|ابني لديه متجر دراجات. هذه لك.
A For me? Thank you! I am so happy!|Pour moi ? Merci ! Je suis si heureux !|لي؟ شكرًا! أنا سعيد جدًا!
N Now Sani goes to work in ten minutes, and he visits the old man every Friday.|Maintenant, Sani va au travail en dix minutes, et il rend visite au vieil homme chaque vendredi.|الآن يذهب ساني إلى عمله في عشر دقائق، ويزور الرجل العجوز كل جمعة.
? Qui a un magasin de vélos ?|من لديه متجر دراجات؟
o Le fils du vieil homme;ابن الرجل العجوز|Le père de Sani;والد ساني|La fille;الفتاة
w *My son has a bicycle shop.*|قال: *My son has a bicycle shop.*
? Que fait Sani chaque vendredi ?|ماذا يفعل ساني كل جمعة؟
o Il rend visite au vieil homme.;يزور الرجل العجوز.|Il vend des vélos.;يبيع الدراجات.|Il reste chez lui.;يبقى في بيته.
w *he visits the old man every Friday*|الجملة: *he visits the old man every Friday*.
L taxi|A2|The Phone in the Taxi|Le téléphone dans le taxi|الهاتف في التاكسي|Nadia trouve un téléphone. Il n’arrête pas de sonner.|تجد نادية هاتفًا لا يتوقف عن الرنين.|#ffb457,#b5611c
I <path d="M4 16v-4l2-5h12l2 5v4zM4 12h16M9 7V4h6v3"/><circle cx="7.500" cy="16.500" r="1.500"/><circle cx="16.500" cy="16.500" r="1.500"/>
C It’s ringing|Il sonne|إنه يرن
N Nadia was late, so she took a taxi.|Nadia était en retard, alors elle a pris un taxi.|كانت نادية متأخرة فأخذت تاكسي.
N She sat down, and she felt something hard under her.|Elle s’est assise et a senti quelque chose de dur sous elle.|جلست فأحست بشيء صلب تحتها.
N It was a phone. It wasn’t hers.|C’était un téléphone. Ce n’était pas le sien.|كان هاتفًا. لم يكن لها.
A Excuse me, is this yours?|Pardon, c’est à vous ?|عذرًا، هل هذا لك؟
B No, madam. Maybe the last customer forgot it.|Non, madame. Le dernier client l’a peut-être oublié.|لا يا سيدتي. ربما نسيه الزبون الأخير.
N Suddenly, the phone started to ring.|Soudain, le téléphone s’est mis à sonner.|فجأة بدأ الهاتف يرن.
N On the screen, there was one word: “Mum”.|Sur l’écran, il y avait un seul mot : « Maman ».|على الشاشة كلمة واحدة: «أمي».
? Où Nadia a-t-elle trouvé le téléphone ?|أين وجدت نادية الهاتف؟
o Sur le siège du taxi;على مقعد التاكسي|Dans la rue;في الشارع|Au bureau;في المكتب
w *under her* : elle s’était assise dessus.|*under her* تعني تحتها على المقعد.
? Qui appelait ?|من كان يتصل؟
o Une mère;أم|Un ami de Nadia;صديق نادية|La police;الشرطة
w Sur l’écran : « Mum », maman.|على الشاشة «Mum» أي أمي.
C Should I answer?|Dois-je répondre ?|هل أرد؟
N Nadia didn’t know what to do. Then she answered.|Nadia ne savait pas quoi faire. Puis elle a répondu.|لم تعرف نادية ماذا تفعل ثم ردت.
A Hello? I’m not your child. I found this phone in a taxi.|Allô ? Je ne suis pas votre enfant. J’ai trouvé ce téléphone dans un taxi.|ألو؟ لست ابنك. وجدت هذا الهاتف في تاكسي.
B Oh, thank you! It’s my son’s phone. He’s going to the airport!|Oh, merci ! C’est le téléphone de mon fils. Il va à l’aéroport !|أوه شكرًا! إنه هاتف ابني. هو ذاهب إلى المطار!
A When is he leaving?|Quand part-il ?|متى يغادر؟
B His plane leaves at eleven. His ticket is in that phone!|Son avion part à onze heures. Son billet est dans ce téléphone !|طائرته تغادر في الحادية عشرة. وتذكرته في ذلك الهاتف!
N Nadia looked at her watch. It was half past nine.|Nadia a regardé sa montre. Il était neuf heures et demie.|نظرت نادية إلى ساعتها. كانت التاسعة والنصف.
? Pourquoi ce téléphone est-il si important ?|لماذا هذا الهاتف مهم جدًا؟
o Le billet d’avion est dedans.;تذكرة الطائرة فيه.|Il est très cher.;هو غالٍ جدًا.|Il y a des photos de famille.;فيه صور عائلية.
w *His ticket is in that phone!*|قالت: *His ticket is in that phone!*
? Quelle heure est-il quand Nadia regarde sa montre ?|كم كانت الساعة؟
o 9 h 30;التاسعة والنصف|11 h 00;الحادية عشرة|10 h 30;العاشرة والنصف
w *half past nine* = neuf heures et demie.|*half past nine* تعني التاسعة والنصف.
C To the airport|À l’aéroport|إلى المطار
A Driver, please turn around. We’re going to the airport!|Chauffeur, faites demi-tour. Nous allons à l’aéroport !|أيها السائق، استدر من فضلك. سنذهب إلى المطار!
B But what about your work?|Mais votre travail ?|وماذا عن عملك؟
A If I explain, my boss will understand.|Si j’explique, mon patron comprendra.|إذا شرحت فسيتفهم مديري.
N There was a lot of traffic, and the taxi moved slowly.|Il y avait beaucoup de circulation et le taxi avançait lentement.|كان الزحام شديدًا والتاكسي يتحرك ببطء.
N Nadia sent a message to her boss: “I’ll be late. I’m helping someone.”|Nadia a envoyé un message à son patron : « Je serai en retard. J’aide quelqu’un. »|أرسلت نادية رسالة إلى مديرها: «سأتأخر. أساعد شخصًا.»
N They arrived at twenty past ten.|Ils sont arrivés à dix heures vingt.|وصلوا في العاشرة وعشرين دقيقة.
N Hundreds of people were waiting with their bags.|Des centaines de personnes attendaient avec leurs bagages.|كان مئات الناس ينتظرون مع حقائبهم.
? Pourquoi le taxi avançait-il lentement ?|لماذا كان التاكسي يتحرك ببطء؟
o À cause de la circulation;بسبب الزحام|À cause de la pluie;بسبب المطر|Le chauffeur était perdu;كان السائق تائهًا
w *a lot of traffic* = beaucoup de circulation.|*a lot of traffic* تعني زحامًا شديدًا.
? Que fait Nadia pour son travail ?|ماذا تفعل نادية بشأن عملها؟
o Elle prévient son patron.;تخبر مديرها.|Elle démissionne.;تستقيل.|Elle ne dit rien.;لا تقول شيئًا.
w Elle envoie un message.|ترسل رسالة.
C The man in the green shirt|L’homme à la chemise verte|الرجل ذو القميص الأخضر
N Nadia called the mother again.|Nadia a rappelé la mère.|اتصلت نادية بالأم مرة أخرى.
A What does your son look like?|À quoi ressemble votre fils ?|كيف يبدو ابنك؟
B He’s tall, and he’s wearing a green shirt.|Il est grand et porte une chemise verte.|هو طويل ويرتدي قميصًا أخضر.
N Near the door, a tall man was looking through his bag. He was crying.|Près de la porte, un homme grand fouillait son sac. Il pleurait.|قرب الباب كان رجل طويل يفتش حقيبته ويبكي.
A Excuse me. I think this is yours.|Pardon. Je crois que c’est à vous.|عذرًا. أظن أن هذا لك.
N The man couldn’t believe it. He was going to start his studies in Canada.|L’homme n’en croyait pas ses yeux. Il allait commencer ses études au Canada.|لم يصدق الرجل. كان ذاهبًا لبدء دراسته في كندا.
N Four years later, Nadia received a letter: “I’m a doctor now. Thank you for stopping that taxi.”|Quatre ans plus tard, Nadia a reçu une lettre : « Je suis médecin maintenant. Merci d’avoir détourné ce taxi. »|بعد أربع سنوات تلقت نادية رسالة: «أنا طبيب الآن. شكرًا لأنك غيرت طريق ذلك التاكسي.»
? Comment Nadia reconnaît-elle l’homme ?|كيف تعرف نادية الرجل؟
o À sa taille et à sa chemise verte;من طوله وقميصه الأخضر|À sa voix;من صوته|À sa photo;من صورته
w *He’s tall, and he’s wearing a green shirt.*|قالت الأم: *He’s tall, and he’s wearing a green shirt.*
? Que devient-il quatre ans plus tard ?|ماذا أصبح بعد أربع سنوات؟
o Médecin;طبيبًا|Chauffeur;سائقًا|Pilote;طيارًا
w *I’m a doctor now.*|كتب: *I’m a doctor now.*
L lettre|B1|The Letter from 1987|La lettre de 1987|رسالة عام 1987|Une archiviste trouve une lettre jamais envoyée.|تجد أمينة أرشيف رسالة لم تُرسل قط.|#8fe9dc,#1f7f80
I <rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 8l9 6 9-6"/>
C Box 214|La boîte 214|الصندوق 214
N Rahina had worked in the archives for six years, and she loved the silence.|Rahina travaillait aux archives depuis six ans et elle aimait le silence.|كانت رحينة تعمل في الأرشيف منذ ست سنوات وتحب الهدوء.
N One morning, while she was cleaning a shelf, an old box fell.|Un matin, alors qu’elle nettoyait une étagère, une vieille boîte est tombée.|ذات صباح بينما كانت تنظف رفًا سقط صندوق قديم.
N Among the receipts, there was an envelope that had never been opened.|Parmi les reçus, il y avait une enveloppe qui n’avait jamais été ouverte.|بين الإيصالات كان هناك ظرف لم يُفتح قط.
N The stamp was from 1987. The address could still be read.|Le timbre datait de 1987. L’adresse se lisait encore.|كان الطابع من عام 1987 والعنوان ما زال مقروءًا.
A This was never sent. Somebody has been waiting for thirty-nine years!|Elle n’a jamais été envoyée. Quelqu’un attend depuis trente-neuf ans !|لم تُرسل قط. شخص ما ينتظر منذ تسع وثلاثين سنة!
B If I were you, I’d put it back. It’s only paper.|À ta place, je la remettrais. Ce n’est que du papier.|لو كنت مكانك لأعدتها. إنها مجرد ورقة.
N But Rahina knew that nothing in an archive is only paper.|Mais Rahina savait que rien, dans des archives, n’est que du papier.|لكن رحينة كانت تعرف أن لا شيء في الأرشيف مجرد ورقة.
? Comment Rahina trouve-t-elle la lettre ?|كيف وجدت رحينة الرسالة؟
o Une boîte tombe pendant qu’elle nettoie.;يسقط صندوق أثناء التنظيف.|Un collègue la lui donne.;يعطيها إياها زميل.|Elle la cherchait.;كانت تبحث عنها.
w *while she was cleaning a shelf, an old box fell*|سقط الصندوق: *an old box fell*.
? Que conseille son collègue ?|بماذا ينصح زميلها؟
o De la remettre à sa place;بإعادتها إلى مكانها|De l’ouvrir;بفتحها|De l’envoyer;بإرسالها
w *If I were you, I’d put it back.*|قال: *If I were you, I’d put it back.*
C A name in the phone book|Un nom dans l’annuaire|اسم في دليل الهاتف
N The letter was addressed to a woman called Salamatou Issoufou.|La lettre était adressée à une femme nommée Salamatou Issoufou.|كانت الرسالة موجهة إلى امرأة اسمها سلاماتو إيسوفو.
N Rahina asked everyone she knew, but the street had been destroyed.|Rahina a interrogé tous ceux qu’elle connaissait, mais la rue avait été détruite.|سألت رحينة كل من تعرفهم لكن الشارع كان قد هُدم.
N After three weeks, a retired postman told her something useful.|Après trois semaines, un facteur retraité lui a dit une chose utile.|بعد ثلاثة أسابيع أخبرها ساعي بريد متقاعد بشيء مفيد.
B Salamatou? She used to sell cloth near the bridge. She moved to Dosso.|Salamatou ? Elle vendait autrefois des tissus près du pont. Elle a déménagé à Dosso.|سلاماتو؟ كانت تبيع الأقمشة قرب الجسر. انتقلت إلى دوسو.
A Do you think she’s still alive?|Vous croyez qu’elle est encore en vie ?|هل تظن أنها ما زالت حية؟
B She might be. She’d be about seventy.|Peut-être. Elle aurait environ soixante-dix ans.|ربما. سيكون عمرها حوالي سبعين سنة.
N Rahina bought a bus ticket that evening.|Rahina a acheté un billet de bus le soir même.|اشترت رحينة تذكرة حافلة في ذلك المساء.
? Qui aide Rahina ?|من ساعد رحينة؟
o Un ancien facteur;ساعي بريد متقاعد|Un policier;شرطي|Le directeur;المدير
w *a retired postman* = un facteur à la retraite.|*a retired postman* تعني ساعي بريد متقاعد.
? Que faisait Salamatou autrefois ?|ماذا كانت سلاماتو تعمل؟
o Elle vendait des tissus.;كانت تبيع الأقمشة.|Elle écrivait des lettres.;كانت تكتب الرسائل.|Elle conduisait un bus.;كانت تقود حافلة.
w *She used to sell cloth.*|قال: *She used to sell cloth.*
C The woman in Dosso|La femme de Dosso|المرأة في دوسو
N The door was opened by a woman whose eyes were very bright.|La porte a été ouverte par une femme aux yeux très vifs.|فتحت الباب امرأة عيناها لامعتان جدًا.
A Are you Salamatou Issoufou? I have something that belongs to you.|Êtes-vous Salamatou Issoufou ? J’ai quelque chose qui vous appartient.|هل أنت سلاماتو إيسوفو؟ لدي شيء يخصك.
N The old woman looked at the writing, and she had to sit down.|La vieille femme a regardé l’écriture et a dû s’asseoir.|نظرت العجوز إلى الخط واضطرت إلى الجلوس.
B It’s my brother’s. We had quarrelled. He left without saying goodbye.|C’est de mon frère. Nous nous étions disputés. Il est parti sans dire au revoir.|إنه خط أخي. كنا قد تشاجرنا. رحل دون وداع.
B I waited for a letter for years. I thought he hadn’t forgiven me.|J’ai attendu une lettre pendant des années. Je croyais qu’il ne m’avait pas pardonné.|انتظرت رسالة لسنوات. ظننت أنه لم يسامحني.
N Her hands were shaking so much that she couldn’t open it.|Ses mains tremblaient tellement qu’elle ne pouvait pas l’ouvrir.|كانت يداها ترتجفان لدرجة أنها لم تستطع فتحها.
B Would you read it to me, please?|Voudriez-vous me la lire, s’il vous plaît ?|هل يمكنك أن تقرئيها لي من فضلك؟
? Qui a écrit la lettre ?|من كتب الرسالة؟
o Le frère de Salamatou;أخو سلاماتو|Son mari;زوجها|Son fils;ابنها
w *It’s my brother’s.*|قالت: *It’s my brother’s.*
? Que croyait-elle ?|ماذا كانت تظن؟
o Que son frère ne lui avait pas pardonné;أن أخاها لم يسامحها|Que la lettre était perdue;أن الرسالة ضاعت|Que son frère était médecin;أن أخاها طبيب
w *I thought he hadn’t forgiven me.*|قالت: *I thought he hadn’t forgiven me.*
C Dear sister|Chère sœur|أختي العزيزة
N Rahina read slowly: “Dear sister, I was wrong, and I’m sorry.”|Rahina a lu lentement : « Chère sœur, j’avais tort, et je te demande pardon. »|قرأت رحينة ببطء: «أختي العزيزة، كنت مخطئًا وأنا آسف.»
N “I’ve found work in Kumasi. If you write to me, I’ll come home.”|« J’ai trouvé du travail à Kumasi. Si tu m’écris, je rentrerai. »|«وجدت عملًا في كوماسي. إذا كتبتِ لي فسأعود.»
N Nobody spoke. Outside, children were playing.|Personne ne parlait. Dehors, des enfants jouaient.|لم يتكلم أحد. في الخارج كان الأطفال يلعبون.
A There’s an address. We could try.|Il y a une adresse. Nous pourrions essayer.|هناك عنوان. يمكننا أن نحاول.
N It took two months. Then, one evening, Rahina’s phone rang.|Cela a pris deux mois. Puis, un soir, le téléphone de Rahina a sonné.|استغرق ذلك شهرين. ثم ذات مساء رن هاتف رحينة.
B He’s here! He’s sitting in my kitchen, and he’s still talking too much!|Il est là ! Il est assis dans ma cuisine et il parle toujours autant !|إنه هنا! يجلس في مطبخي وما زال يتكلم كثيرًا!
N The next morning, Rahina went back to her shelves. There were nine hundred boxes left.|Le lendemain, Rahina est retournée à ses étagères. Il restait neuf cents boîtes.|في الصباح التالي عادت رحينة إلى رفوفها. بقي تسعمئة صندوق.
? Que promettait le frère dans la lettre ?|بماذا وعد الأخ في الرسالة؟
o De rentrer si elle lui écrivait;بالعودة إذا كتبت له|D’envoyer de l’argent;بإرسال المال|De ne jamais revenir;بعدم العودة أبدًا
w *If you write to me, I’ll come home.*|كتب: *If you write to me, I’ll come home.*
? Comment l’histoire finit-elle ?|كيف تنتهي القصة؟
o Le frère et la sœur sont réunis.;يجتمع الأخ والأخت.|Le frère est mort.;مات الأخ.|Rahina perd son travail.;تفقد رحينة عملها.
w *He’s sitting in my kitchen.*|قالت: *He’s sitting in my kitchen.*
L pharmacien|B2|The Quiet Pharmacist|Le pharmacien discret|الصيدلي الهادئ|Une boîte de médicaments ne ressemble pas aux autres.|علبة دواء لا تشبه غيرها.|#ff9468,#8c3a28
I <path d="M9 3h6v5l4 11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L9 8z"/><path d="M12 12v5M9.500 14.500h5"/>
C One letter wrong|Une lettre de trop|حرف واحد خاطئ
N Dr Karim was known for two things: he spoke little, and he noticed everything.|Karim était connu pour deux choses : il parlait peu et remarquait tout.|كان الدكتور كريم معروفًا بأمرين: قليل الكلام ويلاحظ كل شيء.
N That Tuesday, a new supplier had delivered forty boxes at half the usual price.|Ce mardi-là, un nouveau fournisseur avait livré quarante boîtes à moitié prix.|في ذلك الثلاثاء سلّم مورّد جديد أربعين علبة بنصف السعر المعتاد.
N He was putting them on the shelf when something stopped him.|Il les rangeait sur l’étagère quand quelque chose l’a arrêté.|كان يضعها على الرف عندما أوقفه شيء.
A Come and look at this. How do you spell “tablets”?|Viens voir. Comment écrit-on « tablets » ?|تعال وانظر. كيف تُكتب كلمة «tablets»؟
B With one “l”. Why?|Avec un seul « l ». Pourquoi ?|بحرف «l» واحد. لماذا؟
A Because whoever printed this box used two.|Parce que celui qui a imprimé cette boîte en a mis deux.|لأن من طبع هذه العلبة وضع اثنين.
N It might have been a simple mistake. He didn’t believe so.|Cela aurait pu être une simple erreur. Il n’en croyait rien.|ربما كان مجرد خطأ بسيط. لم يصدق ذلك.
? Qu’est-ce qui alerte Karim ?|ما الذي نبّه كريم؟
o Une faute d’orthographe sur la boîte;خطأ إملائي على العلبة|L’odeur du médicament;رائحة الدواء|Un client malade;زبون مريض
w Le mot *tablets* était écrit avec deux « l ».|كُتبت كلمة *tablets* بحرفي «l».
? Quel autre indice était suspect ?|ما الدليل المريب الآخر؟
o Le prix, deux fois moins cher;السعر النصف|La couleur de l’étagère;لون الرف|Le jour de livraison;يوم التسليم
w *at half the usual price* = à moitié prix.|*at half the usual price* تعني بنصف السعر المعتاد.
C The phone call|Le coup de fil|المكالمة
N He had the boxes locked in a cupboard and called the supplier.|Il a fait enfermer les boîtes dans une armoire et a appelé le fournisseur.|أمر بإغلاق خزانة على العلب واتصل بالمورّد.
A I was wondering if you could send me the certificate for this batch.|Je me demandais si vous pouviez m’envoyer le certificat de ce lot.|كنت أتساءل إن كان بإمكانك إرسال شهادة هذه الدفعة.
B Of course. By the way, we could offer you another ten percent off.|Bien sûr. Au fait, nous pourrions vous offrir encore dix pour cent de remise.|بالطبع. بالمناسبة، يمكننا أن نقدم لك خصمًا إضافيًا عشرة بالمئة.
A That’s generous. And the certificate?|C’est généreux. Et le certificat ?|هذا كرم منك. والشهادة؟
N There was a silence that lasted a little too long.|Il y eut un silence un peu trop long.|ساد صمت طال قليلًا أكثر من اللازم.
B Some questions are bad for business, my friend.|Certaines questions nuisent aux affaires, mon ami.|بعض الأسئلة تضر بالتجارة يا صديقي.
N Karim thanked him politely and wrote down the exact time of the call.|Karim l’a remercié poliment et a noté l’heure exacte de l’appel.|شكره كريم بأدب ودوّن وقت المكالمة بالضبط.
? Que demande Karim au fournisseur ?|ماذا طلب كريم من المورّد؟
o Le certificat du lot;شهادة الدفعة|Une remise;خصمًا|D’autres boîtes;علبًا أخرى
w *the certificate for this batch*|طلب *the certificate for this batch*.
? Que signifie la dernière phrase du fournisseur ?|ماذا تعني جملة المورّد الأخيرة؟
o Une menace voilée;تهديد مبطن|Un conseil amical;نصيحة ودية|Une excuse;اعتذار
w *bad for business* : il l’invite à se taire.|*bad for business*: يدعوه إلى الصمت.
C Doing nothing|Ne rien faire|عدم فعل شيء
N His brother, who shared the rent, was not pleased.|Son frère, qui partageait le loyer, n’était pas content.|لم يكن أخوه الذي يتقاسم معه الإيجار مسرورًا.
B You could simply send them back. Why make enemies?|Tu pourrais simplement les renvoyer. Pourquoi te faire des ennemis ?|يمكنك ببساطة إعادتها. لماذا تصنع أعداء؟
A If I send them back, they’ll be sold to somebody else.|Si je les renvoie, elles seront vendues à quelqu’un d’autre.|إذا أعدتها فستُباع لشخص آخر.
B And if they come here at night?|Et s’ils viennent ici la nuit ?|وإذا جاؤوا إلى هنا ليلًا؟
N Karim thought of a child who had been treated the previous year and hadn’t recovered.|Karim pensa à un enfant soigné l’année précédente et qui n’avait pas guéri.|فكّر كريم في طفل عولج في العام السابق ولم يُشفَ.
N Nobody had ever asked what was in the box.|Personne n’avait jamais demandé ce que contenait la boîte.|لم يسأل أحد قط عما كان في العلبة.
A I’ve been quiet all my life. Not this time.|J’ai été discret toute ma vie. Pas cette fois.|كنت هادئًا طوال حياتي. ليس هذه المرة.
? Pourquoi Karim refuse-t-il de renvoyer les boîtes ?|لماذا رفض كريم إعادة العلب؟
o Elles seraient vendues ailleurs.;ستُباع في مكان آخر.|Il veut être remboursé.;يريد استرداد ماله.|Son frère les veut.;أخوه يريدها.
w *they’ll be sold to somebody else*|لأنها: *they’ll be sold to somebody else*.
? À quoi pense-t-il ?|فيمَ يفكر؟
o À un enfant qui n’a pas guéri;في طفل لم يُشفَ|À son loyer;في إيجاره|À son diplôme;في شهادته
w *a child who … hadn’t recovered*|فكّر في طفل لم يتعافَ.
C Forty boxes|Quarante boîtes|أربعون علبة
N The laboratory’s answer was given in one line: no active ingredient had been found.|La réponse du laboratoire tenait en une ligne : aucun principe actif n’avait été trouvé.|جاء رد المختبر في سطر واحد: لم يُعثر على أي مادة فعالة.
N Within a week, three warehouses had been searched.|En une semaine, trois entrepôts avaient été fouillés.|خلال أسبوع جرى تفتيش ثلاثة مستودعات.
N A journalist asked Karim what had made him suspicious.|Un journaliste demanda à Karim ce qui avait éveillé ses soupçons.|سأل صحفي كريم عما أثار شكوكه.
A A spelling mistake.|Une faute d’orthographe.|خطأ إملائي.
B Is that all?|C’est tout ?|أهذا كل شيء؟
A If people had looked more closely before, it would have been enough.|Si l’on avait regardé de plus près avant, cela aurait suffi.|لو دقق الناس النظر من قبل لكان ذلك كافيًا.
N Then he excused himself. There was a queue, and somebody’s grandmother needed her medicine explained.|Puis il s’excusa. Il y avait la queue, et la grand-mère de quelqu’un avait besoin qu’on lui explique son traitement.|ثم استأذن. كان هناك طابور وجدّة أحدهم تحتاج إلى من يشرح لها دواءها.
? Que contenaient les boîtes ?|ماذا كان في العلب؟
o Aucun produit efficace;لا مادة فعالة|Un poison violent;سمًا قويًا|Le bon médicament;الدواء الصحيح
w *no active ingredient* = aucun principe actif.|*no active ingredient* تعني لا مادة فعالة.
? Que fait Karim à la fin ?|ماذا يفعل كريم في النهاية؟
o Il retourne s’occuper des patients.;يعود إلى خدمة المرضى.|Il ferme la pharmacie.;يغلق الصيدلية.|Il part en voyage.;يسافر.
w Il y avait la queue, et une dame à aider.|كان هناك طابور وسيدة تحتاج إلى المساعدة.
L interprete|C1|The Interpreter|L’interprète|المترجمة|Entre deux hommes en colère, une seule personne comprend tout.|بين رجلين غاضبين شخص واحد يفهم كل شيء.|#ff5a36,#4d2528
I <path d="M4 5h9v7H8l-3 3v-3H4z"/><path d="M13 10h7v7h-1v3l-3-3h-5v-3"/>
C The empty chair|La chaise vide|الكرسي الفارغ
N Interpreters are taught to disappear, and Hadiza had become remarkably good at it.|On apprend aux interprètes à disparaître, et Hadiza y excellait.|يتعلم المترجمون أن يختفوا، وكانت هاديزا بارعة في ذلك.
N For eleven years, presidents had looked straight through her.|Pendant onze ans, des présidents avaient regardé à travers elle.|طوال أحد عشر عامًا كان الرؤساء ينظرون من خلالها.
N That morning, she had been called to replace a colleague who had fallen ill.|Ce matin-là, on l’avait appelée pour remplacer un collègue tombé malade.|في ذلك الصباح استُدعيت لتحل محل زميل مرض.
N Two men who hadn’t spoken for a decade were to share a river, or go on fighting over it.|Deux hommes qui ne s’étaient pas parlé depuis dix ans devaient partager un fleuve, ou continuer à se le disputer.|رجلان لم يتحدثا منذ عقد عليهما أن يتقاسما نهرًا أو يستمرا في التنازع عليه.
B You will translate everything, word for word. Is that clear?|Vous traduirez tout, mot à mot. Est-ce clair ?|ستترجمين كل شيء حرفيًا. هل هذا واضح؟
A Perfectly clear, sir.|Parfaitement clair, monsieur.|واضح تمامًا يا سيدي.
N It was the first lie of the day, albeit a small one.|C’était le premier mensonge de la journée, quoique petit.|كانت أول كذبة في اليوم، وإن كانت صغيرة.
? Que doit faire Hadiza ?|ما مهمة هاديزا؟
o Traduire mot à mot;الترجمة حرفيًا|Conseiller le président;تقديم المشورة للرئيس|Écrire un accord;كتابة اتفاق
w *You will translate everything, word for word.*|قيل لها: *You will translate everything, word for word.*
? Pourquoi est-elle là ?|لماذا هي هناك؟
o Elle remplace un collègue malade.;تحل محل زميل مريض.|Elle connaît les deux hommes.;تعرف الرجلين.|Elle l’a demandé.;هي طلبت ذلك.
w *to replace a colleague who had fallen ill*|جاءت *to replace a colleague*.
C A word like a stone|Un mot comme une pierre|كلمة كالحجر
N By noon, the room had grown hot, and politeness was wearing thin.|À midi, la salle était étouffante et la politesse s’usait.|عند الظهر اشتد حر القاعة وبدأت المجاملة تنفد.
N Then the older man leaned forward and used a word that has no exact equivalent.|Puis le plus âgé se pencha et employa un mot sans équivalent exact.|ثم انحنى الأكبر سنًا واستعمل كلمة لا مقابل دقيق لها.
N In his language, it can mean “stubborn”. It can also mean “son of nobody”.|Dans sa langue, il peut vouloir dire « têtu ». Il peut aussi vouloir dire « fils de personne ».|في لغته قد تعني «عنيد»، وقد تعني أيضًا «ابن لا أحد».
N Every face turned towards her. She had perhaps two seconds.|Tous les visages se tournèrent vers elle. Elle avait peut-être deux secondes.|التفتت إليها كل الوجوه. كان لديها ربما ثانيتان.
A The minister says that you are a determined man.|Le ministre dit que vous êtes un homme déterminé.|يقول الوزير إنك رجل مصمم.
N The other man hesitated. Then, for the first time, he almost smiled.|L’autre hésita. Puis, pour la première fois, il sourit presque.|تردد الآخر. ثم لأول مرة كاد يبتسم.
B Tell him it takes one to know one.|Dites-lui qu’il faut l’être pour le reconnaître.|قولي له إن المرء يعرف شبيهه.
? Pourquoi ce mot est-il dangereux ?|لماذا هذه الكلمة خطيرة؟
o Il a un sens courant et un sens insultant.;لها معنى عادي ومعنى مهين.|Personne ne le connaît.;لا يعرفها أحد.|Il est interdit par la loi.;هي ممنوعة قانونًا.
w Il peut vouloir dire « têtu » ou « fils de personne ».|قد تعني «عنيد» أو «ابن لا أحد».
? Que choisit de dire Hadiza ?|ماذا اختارت هاديزا أن تقول؟
o Un mot plus positif;كلمة أكثر إيجابية|L’insulte exacte;الإهانة حرفيًا|Rien du tout;لا شيء
w *determined* au lieu de l’insulte.|قالت *determined* بدل الإهانة.
C The corridor|Le couloir|الممر
N During the break, the older man was waiting for her in the corridor.|Pendant la pause, le plus âgé l’attendait dans le couloir.|أثناء الاستراحة كان الأكبر سنًا ينتظرها في الممر.
B I studied in London, you know. I understood exactly what you said.|J’ai étudié à Londres, vous savez. J’ai parfaitement compris ce que vous avez dit.|درست في لندن كما تعلمين. فهمت تمامًا ما قلته.
N Hadiza felt her career quietly leaving the building.|Hadiza sentit sa carrière quitter discrètement le bâtiment.|أحست هاديزا أن مسيرتها المهنية تغادر المبنى بهدوء.
A Then you could have corrected me.|Alors vous auriez pu me corriger.|إذن كان بإمكانك تصحيحي.
B I could have. I was about to. And then I saw his face.|J’aurais pu. J’allais le faire. Puis j’ai vu son visage.|كان بإمكاني. كنت على وشك ذلك. ثم رأيت وجهه.
B In ten years, nobody had given either of us a way out.|En dix ans, personne ne nous avait offert de porte de sortie, ni à l’un ni à l’autre.|خلال عشر سنوات لم يمنح أحد أيًا منا مخرجًا.
N He straightened his jacket and went back in, having asked her for nothing.|Il rajusta sa veste et rentra, sans rien lui avoir demandé.|عدّل سترته وعاد إلى الداخل دون أن يطلب منها شيئًا.
? Que révèle le vieil homme ?|ماذا يكشف الرجل المسن؟
o Il comprend l’anglais.;يفهم الإنجليزية.|Il est malade.;هو مريض.|Il va la renvoyer.;سيطردها.
w *I studied in London … I understood exactly.*|قال: *I understood exactly what you said.*
? Pourquoi ne l’a-t-il pas corrigée ?|لماذا لم يصححها؟
o Elle leur offrait une issue.;كانت تمنحهما مخرجًا.|Il n’avait rien entendu.;لم يسمع شيئًا.|Il avait peur d’elle.;كان يخاف منها.
w *nobody had given either of us a way out*|لأنها منحتهما *a way out*.
C Word for word|Mot à mot|حرفيًا
N The agreement was signed at ten past nine that evening.|L’accord fut signé à neuf heures dix ce soir-là.|وُقّع الاتفاق في التاسعة وعشر دقائق ذلك المساء.
N In the photographs, one can make out a sleeve at the edge of the frame. It is hers.|Sur les photos, on distingue une manche au bord du cadre. C’est la sienne.|في الصور يمكن تمييز كمّ عند حافة الإطار. إنه كمّها.
N She resigned the following month, though nobody had reproached her with anything.|Elle démissionna le mois suivant, bien que personne ne lui eût rien reproché.|استقالت في الشهر التالي مع أن أحدًا لم يلمها على شيء.
B Why leave now? You were right.|Pourquoi partir maintenant ? Tu avais raison.|لماذا ترحلين الآن؟ كنت على حق.
A That time, yes. What frightens me is how easy it was.|Cette fois-là, oui. Ce qui me fait peur, c’est la facilité.|تلك المرة نعم. ما يخيفني هو كم كان الأمر سهلًا.
N These days, she teaches. On the first morning, she writes a single question on the board.|Aujourd’hui, elle enseigne. Le premier matin, elle écrit une seule question au tableau.|هي الآن تدرّس. في الصباح الأول تكتب سؤالًا واحدًا على السبورة.
N “To whom are you faithful: the words, or the people?”|« À qui êtes-vous fidèle : aux mots, ou aux gens ? »|«لمن أنت وفيّ: للكلمات أم للناس؟»
? Pourquoi Hadiza démissionne-t-elle ?|لماذا استقالت هاديزا؟
o Son propre pouvoir l’inquiète.;تقلقها سلطتها الخاصة.|On l’a punie.;لقد عوقبت.|Elle est mal payée.;راتبها ضعيف.
w *What frightens me is how easy it was.*|قالت: *What frightens me is how easy it was.*
? Que voit-on d’elle sur les photos ?|ماذا يُرى منها في الصور؟
o Une manche;كمّ|Son visage;وجهها|Rien;لا شيء
w *a sleeve at the edge of the frame*|يظهر *a sleeve* عند الحافة.
L fleuve|C2|What the River Keeps|Ce que garde le fleuve|ما يحتفظ به النهر|Un vieux passeur, une dernière traversée, et des mots à demi dits.|معدّاوي عجوز وعبور أخير وكلمات لم تكتمل.|#5cc7d6,#1f2f6b
I <path d="M3 13h18l-3 5H6zM12 13V4l5 6h-5M3 21c2-1.500 4 1.500 6 0s4 1.500 6 0 4 1.500 6 0"/>
C Low water|Les basses eaux|انحسار الماء
N The bridge was finished in March, and by April nobody needed him.|Le pont fut achevé en mars et, dès avril, plus personne n’avait besoin de lui.|اكتمل الجسر في مارس، وفي أبريل لم يعد أحد يحتاج إليه.
N Old Djibo went on tying his boat to the same post, as one goes on setting a place at table.|Le vieux Djibo continuait d’attacher sa pirogue au même pieu, comme on continue de mettre un couvert.|ظل العجوز جيبو يربط قاربه بالوتد نفسه كمن يواصل وضع طبق على المائدة.
N Lorries crossed above his head, and dust came down like a slow, dry rain.|Les camions passaient au-dessus de sa tête, et la poussière tombait comme une pluie lente et sèche.|كانت الشاحنات تعبر فوق رأسه وينزل الغبار كمطر بطيء جاف.
B Sell it, Father. The wood is still good.|Vends-la, père. Le bois est encore bon.|بعه يا أبي. الخشب ما زال جيدًا.
A So is the river.|Le fleuve aussi.|والنهر كذلك.
N His son looked at the bridge, at the boat, and said no more about it.|Son fils regarda le pont, la pirogue, et n’en dit pas davantage.|نظر ابنه إلى الجسر وإلى القارب ولم يزد كلمة.
? Pourquoi n’a-t-on plus besoin de Djibo ?|لماذا لم يعد أحد يحتاج إلى جيبو؟
o Un pont a été construit.;بُني جسر.|Le fleuve est à sec.;جف النهر.|Il est trop vieux.;هو كبير السن.
w *The bridge was finished in March.*|الجملة: *The bridge was finished in March.*
? « Setting a place at table » évoque…|عبارة «setting a place at table» توحي بـ…
o une habitude gardée malgré l’absence;عادة مستمرة رغم الغياب|un grand repas de fête;وليمة احتفال|un métier de cuisinier;مهنة طبّاخ
w L’image dit le manque sans le nommer.|الصورة تعبّر عن الفقد دون تسميته.
C The passenger|La passagère|الراكبة
N She came one evening with a small suitcase and the wrong shoes.|Elle arriva un soir avec une petite valise et des chaussures inadaptées.|جاءت ذات مساء بحقيبة صغيرة وحذاء غير مناسب.
B I’d like to cross.|Je voudrais traverser.|أريد أن أعبر.
A There’s a bridge.|Il y a un pont.|هناك جسر.
B I know. I was carried over in a boat, the first time.|Je sais. La première fois, on m’a portée en pirogue.|أعرف. في المرة الأولى حُملت في قارب.
N He looked at her then, at the line of her jaw, and began untying the rope.|Il la regarda alors, vit la ligne de sa mâchoire, et se mit à dénouer la corde.|نظر إليها حينها، إلى خط فكها، وبدأ يفك الحبل.
N Some things are asked in such a way that the answer has already been given.|Certaines choses se demandent de telle façon que la réponse est déjà donnée.|بعض الأشياء تُطلب بطريقة تجعل الجواب معطى سلفًا.
? Pourquoi ne prend-elle pas le pont ?|لماذا لا تعبر الجسر؟
o Elle a un souvenir lié à la pirogue.;لها ذكرى مرتبطة بالقارب.|Le pont est fermé.;الجسر مغلق.|Elle a peur des camions.;تخاف من الشاحنات.
w *I was carried over in a boat, the first time.*|قالت: *I was carried over in a boat, the first time.*
? Que laisse entendre « the line of her jaw » ?|بماذا توحي «the line of her jaw»؟
o Il croit la reconnaître.;يظن أنه يعرفها.|Elle est en colère.;هي غاضبة.|Elle est blessée.;هي مصابة.
w Un trait du visage lui rappelle quelqu’un.|ملامح وجهها تذكره بشخص ما.
C Midstream|Au milieu du fleuve|وسط النهر
N Neither spoke until the lights of the town had shrunk to seeds.|Aucun ne parla avant que les lumières de la ville ne soient plus que des graines.|لم يتكلم أي منهما حتى صغرت أضواء المدينة كالبذور.
B My mother said a man here refused her money, the night of the flood.|Ma mère disait qu’un homme d’ici avait refusé son argent, la nuit de la crue.|كانت أمي تقول إن رجلًا هنا رفض مالها ليلة الفيضان.
A People say all sorts of things.|Les gens disent toutes sortes de choses.|الناس يقولون أشياء كثيرة.
B She said he went back for the others. Four times. And that the fifth…|Elle disait qu’il était reparti chercher les autres. Quatre fois. Et que la cinquième…|قالت إنه عاد من أجل الآخرين. أربع مرات. وأن الخامسة…
N He rowed. The oar went in, came out, went in.|Il ramait. La rame entrait, sortait, entrait.|كان يجدّف. يدخل المجداف ويخرج ويدخل.
A The fifth time, the water had already decided.|La cinquième fois, l’eau avait déjà décidé.|في المرة الخامسة كان الماء قد قرر.
N It was more than he had told his son in thirty years.|C’était plus qu’il n’en avait dit à son fils en trente ans.|كان ذلك أكثر مما قاله لابنه في ثلاثين سنة.
? Que s’est-il passé la nuit de la crue ?|ماذا حدث ليلة الفيضان؟
o Il a sauvé des gens, mais pas tous.;أنقذ أناسًا لكن ليس الجميع.|Il a perdu son argent.;فقد ماله.|Il a refusé d’aider.;رفض المساعدة.
w « L’eau avait déjà décidé » : il est arrivé trop tard.|«كان الماء قد قرر»: وصل متأخرًا.
? Quel effet produit la phrase « The oar went in, came out, went in » ?|ما أثر الجملة «The oar went in, came out, went in»؟
o Le rythme remplace ce qu’il ne dit pas.;الإيقاع يحل محل ما لا يقوله.|Elle fait rire.;تُضحك.|Elle donne une leçon de navigation.;تعطي درسًا في الملاحة.
w La répétition fait entendre son silence.|التكرار يُسمعنا صمته.
C The far bank|L’autre rive|الضفة الأخرى
N On the far bank, she held out a note. He closed her hand around it.|Sur l’autre rive, elle tendit un billet. Il referma sa main dessus.|على الضفة الأخرى مدت ورقة نقدية فأغلق يدها عليها.
B That makes twice.|Cela fait deux fois.|هذه المرة الثانية.
N She laughed, and it was a laugh he had last heard above rushing water.|Elle rit, et c’était un rire qu’il avait entendu pour la dernière fois par-dessus le fracas de l’eau.|ضحكت، وكانت ضحكة سمعها آخر مرة فوق هدير الماء.
N He rowed home without hurrying. The bridge hummed with its important traffic.|Il rentra à la rame sans se presser. Le pont bourdonnait de son trafic important.|عاد يجدّف دون عجلة. كان الجسر يطنّ بحركته المهمة.
N His son was waiting by the post, holding a lamp.|Son fils l’attendait près du pieu, une lampe à la main.|كان ابنه ينتظر قرب الوتد حاملًا مصباحًا.
A Sit down. There is something I ought to have told you.|Assieds-toi. Il y a une chose que j’aurais dû te dire.|اجلس. هناك شيء كان عليّ أن أخبرك به.
N And the river, which keeps everything, let that much go.|Et le fleuve, qui garde tout, laissa au moins cela partir.|والنهر الذي يحتفظ بكل شيء ترك هذا القدر يمضي.
? « That makes twice. » Que veut-elle dire ?|«That makes twice.» ماذا تقصد؟
o Il refuse l’argent pour la deuxième fois.;يرفض المال للمرة الثانية.|Elle traverse deux fois par jour.;تعبر مرتين في اليوم.|Le billet vaut le double.;قيمة الورقة مضاعفة.
w Il avait déjà refusé l’argent de sa mère.|كان قد رفض مال أمها من قبل.
? Que change cette traversée pour Djibo ?|ماذا غيّر هذا العبور في جيبو؟
o Il parle enfin à son fils.;يتحدث أخيرًا إلى ابنه.|Il vend sa pirogue.;يبيع قاربه.|Il quitte la région.;يغادر المنطقة.
w *There is something I ought to have told you.*|قال: *There is something I ought to have told you.*`);

;
// Une mission réelle à la fin de chaque leçon : id|consigne|ar
window.MISSIONS = Object.fromEntries(`a1-1|Épelez votre nom et le nom de votre ville à voix haute.|تهجَّ اسمك واسم مدينتك بصوت عالٍ.
a1-2|Présentez-vous en 3 phrases : nom, pays, métier.|قدّم نفسك في 3 جمل: الاسم والبلد والمهنة.
a1-3|Écrivez 4 phrases avec *to be* : 2 vraies pour vous, 2 négatives.|اكتب 4 جمل بـ *to be*: اثنتان صحيحتان عنك واثنتان منفيتان.
a1-4|Écrivez votre âge, l’heure qu’il est et l’heure de votre réveil.|اكتب عمرك والساعة الآن وساعة استيقاظك.
a1-5|Nommez 6 objets autour de vous avec *a*, *an* ou un pluriel.|سمِّ 6 أشياء حولك مع *a* أو *an* أو بصيغة الجمع.
a1-6|Écrivez 4 questions pour faire connaissance avec quelqu’un.|اكتب 4 أسئلة للتعرف على شخص.
a1m2-1|Racontez votre journée en 5 phrases.|احكِ يومك في 5 جمل.
a1m2-2|Dites 2 choses que vous faites toujours et 2 que vous ne faites jamais.|اذكر شيئين تفعلهما دائمًا وشيئين لا تفعلهما أبدًا.
a1m2-3|Présentez 3 personnes de votre famille.|قدّم 3 أشخاص من عائلتك.
a1m2-4|Décrivez votre quartier : 4 choses qu’il y a, et où.|صف حيّك: 4 أشياء موجودة فيه وأين.
a1m2-5|Écrivez votre liste de courses, puis demandez poliment un prix.|اكتب قائمة مشترياتك ثم اسأل بلطف عن سعر.
a1m2-6|Dites ce que vous faites maintenant et 3 choses que vous savez faire.|قل ماذا تفعل الآن و3 أشياء تجيدها.
a1m3-1|Regardez autour de vous : montrez 4 choses avec *this, that, these, those*.|انظر حولك وأشر إلى 4 أشياء بـ *this, that, these, those*.
a1m3-2|Écrivez 3 dates importantes pour vous.|اكتب 3 تواريخ مهمة لك.
a1m3-3|Écrivez 2 choses que vous adorez faire et 2 que vous détestez.|اكتب شيئين تعشق فعلهما وشيئين تكرههما.
a1m3-4|Décrivez le temps d’aujourd’hui et un objet que vous aimez.|صف طقس اليوم وشيئًا تحبه.
a1m3-5|Racontez hier en 4 phrases : où, quoi, quand.|احكِ عن الأمس في 4 جمل: أين وماذا ومتى.
a1m3-6|Écrivez vos projets du week-end, puis une invitation.|اكتب خططك لنهاية الأسبوع ثم دعوة.
a2-1|Racontez votre dernière journée de repos en 5 phrases.|احكِ آخر يوم عطلة في 5 جمل.
a2-2|Racontez un petit voyage : départ, événement, retour.|احكِ عن رحلة قصيرة: المغادرة والحدث والعودة.
a2-3|Écrivez 3 projets décidés et 2 prédictions.|اكتب 3 خطط مقررة وتوقعين.
a2-4|Comparez deux villes que vous connaissez en 4 phrases.|قارن بين مدينتين تعرفهما في 4 جمل.
a2-5|Donnez 3 conseils à un ami fatigué et citez 2 obligations.|قدّم 3 نصائح لصديق متعب واذكر واجبين.
a2-6|Dites 3 choses que vous avez déjà faites et 2 jamais faites.|اذكر 3 أشياء فعلتها من قبل واثنين لم تفعلهما قط.
a2m2-1|Que faisiez-vous hier à 20 h ? Racontez, puis dites ce qui est arrivé.|ماذا كنت تفعل أمس في الثامنة مساءً؟ احكِ ثم قل ما حدث.
a2m2-2|Expliquez un problème de santé simple à un médecin.|اشرح مشكلة صحية بسيطة لطبيب.
a2m2-3|Écrivez un message court : vous serez en retard, pourquoi, à quelle heure.|اكتب رسالة قصيرة: ستتأخر ولماذا ومتى ستصل.
a2m2-4|Donnez votre avis sur les téléphones à l’école, avec une raison.|أعطِ رأيك في الهواتف بالمدرسة مع سبب.
a2m2-5|Décrivez votre ville avec *too much, not enough, a lot of, a few*.|صف مدينتك بـ *too much, not enough, a lot of, a few*.
a2m2-6|Racontez votre matin avec 4 verbes à particule.|احكِ صباحك بأربعة أفعال مركبة.
a2m3-1|Écrivez votre agenda de la semaine en 4 phrases.|اكتب جدول أسبوعك في 4 جمل.
a2m3-2|Écrivez 3 phrases avec *if* sur votre journée de demain.|اكتب 3 جمل بـ *if* عن يومك غدًا.
a2m3-3|Dites comment vous conduisez, cuisinez, écrivez et parlez anglais.|قل كيف تقود وتطبخ وتكتب وتتكلم الإنجليزية.
a2m3-4|Expliquez le chemin de votre maison à votre travail ou école.|اشرح الطريق من بيتك إلى عملك أو مدرستك.
a2m3-5|Citez 4 objets de votre maison et dites à qui ils sont.|اذكر 4 أشياء في بيتك وقل لمن هي.
a2m3-6|Expliquez pourquoi vous apprenez l’anglais, en 4 phrases.|اشرح لماذا تتعلم الإنجليزية في 4 جمل.
b1-1|Dites depuis quand vous habitez, travaillez et apprenez l’anglais.|قل منذ متى تسكن وتعمل وتتعلم الإنجليزية.
b1-2|Écrivez 4 promesses ou avertissements avec *if, when, unless*.|اكتب 4 وعود أو تحذيرات بـ *if, when, unless*.
b1-3|Comparez votre enfance et aujourd’hui en 5 phrases.|قارن بين طفولتك واليوم في 5 جمل.
b1-4|Votre ami ne répond pas depuis hier. Faites 3 hypothèses.|صديقك لا يرد منذ أمس. ضع 3 افتراضات.
b1-5|Définissez 3 personnes et 3 objets avec *who, which, where*.|عرّف 3 أشخاص و3 أشياء بـ *who, which, where*.
b1-6|Parlez de vos goûts et projets avec 3 verbes en *-ing* et 3 avec *to*.|تحدث عن أذواقك وخططك بثلاثة أفعال مع *-ing* وثلاثة مع *to*.
b1m2-1|Racontez une petite aventure en 6 phrases, avec une surprise.|احكِ مغامرة صغيرة في 6 جمل مع مفاجأة.
b1m2-2|Invitez un ami, puis écrivez sa réponse polie de refus.|ادعُ صديقًا ثم اكتب رده المهذب بالرفض.
b1m2-3|Un téléphone acheté hier ne marche pas. Écrivez votre réclamation.|هاتف اشتريته أمس لا يعمل. اكتب شكواك.
b1m2-4|Décrivez une personne que vous admirez : allure et caractère.|صف شخصًا تعجب به: مظهره وطباعه.
b1m2-5|Expliquez une décision importante : cause, but, conséquence.|اشرح قرارًا مهمًا: السبب والغرض والنتيجة.
b1m3-1|Que feriez-vous avec un million ? Répondez en 5 phrases.|ماذا ستفعل بمليون؟ أجب في 5 جمل.
b1m3-2|Décrivez un produit de votre région : comment et où il est fait.|صف منتجًا من منطقتك: كيف وأين يُصنع.
b1m3-3|Rapportez une conversation d’hier en 5 phrases.|انقل محادثة من الأمس في 5 جمل.
b1m3-4|Écrivez 5 phrases qui se terminent par une petite question.|اكتب 5 جمل تنتهي بسؤال صغير.
b1m3-5|Décrivez votre pays dans 20 ans, du sûr au possible.|صف بلدك بعد 20 سنة من المؤكد إلى الممكن.
b1m3-6|Comparez deux téléphones, deux métiers ou deux plats avec finesse.|قارن بدقة بين هاتفين أو مهنتين أو طبقين.
b2-1|Écrivez 3 souhaits sur le présent et 2 regrets sur le passé.|اكتب 3 أمنيات عن الحاضر وندمين على الماضي.
b2-2|Écrivez un court article de presse au passif.|اكتب خبرًا صحفيًا قصيرًا بالمبني للمجهول.
b2-3|Rapportez une interview : 2 questions, 2 réponses, 1 conseil.|انقل مقابلة: سؤالان وجوابان ونصيحة.
b2-4|Écrivez un paragraphe pour ou contre le travail à distance.|اكتب فقرة مع العمل عن بعد أو ضده.
b2-5|Écrivez un courriel professionnel qui demande un document.|اكتب بريدًا مهنيًا تطلب فيه وثيقة.
b2m2-1|Écoutez une histoire de l’application sans texte et résumez-la.|استمع إلى قصة في التطبيق دون نص ولخّصها.
b2m2-2|Négociez un prix par écrit : offre, objection, accord.|فاوض على سعر كتابةً: عرض واعتراض واتفاق.
b2m2-3|Racontez 4 choses que l’on vous a fait faire ou laissé faire.|احكِ 4 أشياء جعلوك تفعلها أو سمحوا لك بها.
b2m2-4|Racontez votre semaine avec 6 couples *make, do, take, have*.|احكِ أسبوعك بستة تعابير مع *make, do, take, have*.
b2m2-5|Présentez l’évolution d’un prix que vous connaissez.|اعرض تطور سعر تعرفه.
b2m3-1|Racontez une occasion manquée et ce qui aurait pu arriver.|احكِ عن فرصة ضائعة وما كان يمكن أن يحدث.
b2m3-2|Racontez un souvenir avec les quatre temps du passé.|احكِ ذكرى بأزمنة الماضي الأربعة.
b2m3-3|Écrivez où vous en serez dans 5 ans : en cours et terminé.|اكتب أين ستكون بعد 5 سنوات: ما هو جارٍ وما انتهى.
b2m3-4|Écrivez 5 demandes très polies à un inconnu.|اكتب 5 طلبات مهذبة جدًا لشخص غريب.
b2m3-5|Décrivez une photo de famille sans utiliser *who is*.|صف صورة عائلية دون استعمال *who is*.
b2m3-6|Décrivez un voyage : pays, fleuves, villes, et *the whole*.|صف رحلة: بلدان وأنهار ومدن مع *the whole*.
c1-1|Analysez une erreur célèbre : que se serait-il passé sinon ?|حلّل خطأً مشهورًا: ماذا كان سيحدث لولاه؟
c1-2|Réécrivez 4 phrases simples en insistant sur l’essentiel.|أعد كتابة 4 جمل بسيطة مع إبراز المهم.
c1-3|Écrivez un avis prudent sur un sujet délicat, en 6 phrases.|اكتب رأيًا حذرًا في موضوع حساس في 6 جمل.
c1-4|Préparez l’ouverture et la conclusion d’un exposé de 5 minutes.|حضّر افتتاح وختام عرض من 5 دقائق.
c1m2-1|Résumez un article de presse en 3 phrases, sans avis.|لخّص مقالًا صحفيًا في 3 جمل دون رأيك.
c1m2-2|Écrivez l’introduction d’un essai : problème, thèse, plan.|اكتب مقدمة مقال: المشكلة والفكرة والخطة.
c1m2-3|Parlez une minute sans note sur votre métier, puis écrivez-le.|تكلم دقيقة دون ملاحظات عن مهنتك ثم اكتب ذلك.
c1m2-4|Racontez un imprévu au travail avec 6 verbes à particule.|احكِ عن طارئ في العمل بستة أفعال مركبة.
c1m2-5|Racontez un succès : situation, tâche, action, résultat.|احكِ عن نجاح: الموقف والمهمة والفعل والنتيجة.
c1m3-1|Racontez un projet abandonné et ce qui est venu à la place.|احكِ عن مشروع تُرك وما حل محله.
c1m3-2|Condensez un paragraphe de 6 phrases en 3.|كثّف فقرة من 6 جمل في 3.
c1m3-3|Écrivez une brève de presse sur une rumeur, sans l’affirmer.|اكتب خبرًا قصيرًا عن شائعة دون تأكيدها.
c1m3-4|Écrivez deux paragraphes liés par *this* + un nom.|اكتب فقرتين مرتبطتين بـ *this* مع اسم.
c1m3-5|Écoutez une histoire, prenez des notes, puis résumez-la.|استمع إلى قصة ودوّن ملاحظات ثم لخّصها.
c2-1|Glissez 4 expressions imagées dans un récit naturel.|أدخل 4 تعابير مجازية في قصة طبيعية.
c2-2|Refusez un projet sans jamais écrire *no*.|ارفض مشروعًا دون كتابة *no* أبدًا.
c2-3|Écrivez une recommandation officielle avec le subjonctif.|اكتب توصية رسمية بالصيغة الشرطية الخاصة.
c2-4|Confrontez deux avis opposés, puis tranchez.|قابل بين رأيين متعارضين ثم احسم.
c2m2-1|Écrivez la même demande à un ami, un collègue et un ministre.|اكتب الطلب نفسه لصديق وزميل ووزير.
c2m2-2|Racontez une catastrophe du quotidien avec humour et litote.|احكِ عن كارثة يومية بفكاهة وتلطيف.
c2m2-3|Écrivez 4 clauses de contrat sans aucune ambiguïté.|اكتب 4 بنود عقد دون أي غموض.
c2m2-4|Écrivez l’ouverture et la fin d’un discours de mariage.|اكتب افتتاح وختام خطاب زفاف.
c2m3-1|Décrivez la même personne deux fois : en bien, puis en mal.|صف الشخص نفسه مرتين: بشكل إيجابي ثم سلبي.
c2m3-2|Écrivez une scène de tristesse sans employer *sad*.|اكتب مشهد حزن دون استعمال *sad*.
c2m3-3|Reformulez un paragraphe sans garder aucune structure.|أعد صياغة فقرة دون الإبقاء على أي تركيب.
c2m3-4|Écrivez un dialogue où personne ne dit ce qu’il pense.|اكتب حوارًا لا يقول فيه أحد ما يفكر فيه.`.split('\n').map(l => { const [i, a, b] = l.split('|'); return [i, [a, b]]; }));

;
// « Faites passer le message » : lire dans sa langue, transmettre l'essentiel en anglais (médiation).
// niveau|id|situation fr|situation ar|message fr|message ar|exemple de réponse
window.MESSAGES = `A1|a1|Votre colocataire ne parle qu’anglais. Votre mère a laissé ce mot.|زميلك في السكن لا يتكلم إلا الإنجليزية. تركت أمك هذه الرسالة.|Le repas est sur la table. Je reviens à huit heures.|الطعام على الطاولة. سأعود في الثامنة.|The food is on the table. My mother is coming back at eight o’clock.
A1|a2|Un touriste lit cette affiche et ne comprend pas.|سائح يقرأ هذا الإعلان ولا يفهم.|Fermé le lundi. Ouvert de 9 h à 17 h les autres jours.|مغلق يوم الاثنين. مفتوح من 9 إلى 17 في الأيام الأخرى.|It is closed on Monday. It is open from nine to five on the other days.
A1|a3|Votre voisin anglophone cherche la pharmacie.|جارك الناطق بالإنجليزية يبحث عن الصيدلية.|La pharmacie est à côté de l’école. Elle est grande et verte.|الصيدلية بجانب المدرسة. إنها كبيرة وخضراء.|The pharmacy is next to the school. It is big and green.
A1|a4|Un ami anglophone vient à la fête.|صديق ناطق بالإنجليزية سيأتي إلى الحفل.|La fête est samedi à 18 heures, chez Awa. Apportez une boisson.|الحفل يوم السبت في السادسة مساءً عند أوا. أحضروا مشروبًا.|The party is on Saturday at six, at Awa’s house. Please bring a drink.
A2|b1|Votre collègue anglophone n’était pas à la réunion.|زميلك الناطق بالإنجليزية لم يحضر الاجتماع.|La réunion de demain est annulée. Elle aura lieu jeudi à 10 heures, dans la salle 2.|أُلغي اجتماع الغد. سيُعقد يوم الخميس في العاشرة في القاعة 2.|Tomorrow’s meeting is cancelled. It will be on Thursday at ten in room 2.
A2|b2|À la gare routière, une voyageuse vous demande de l’aide.|في محطة الحافلات تطلب منك مسافرة المساعدة.|Le bus de Tahoua a deux heures de retard à cause d’une panne. Gardez votre billet.|حافلة طاوة متأخرة ساعتين بسبب عطل. احتفظوا بتذاكركم.|The bus to Tahoua is two hours late because it broke down. Please keep your ticket.
A2|b3|Un client anglophone lit cet avis.|زبون ناطق بالإنجليزية يقرأ هذا التنبيه.|Pour retirer de l’argent, présentez une pièce d’identité et le code reçu par SMS.|لسحب المال قدّم بطاقة هوية والرمز الذي وصلك برسالة قصيرة.|To withdraw money, you need an ID and the code you received by text message.
A2|b4|Votre ami anglophone doit suivre ces consignes.|على صديقك الناطق بالإنجليزية اتباع هذه التعليمات.|Ne mangez rien après minuit. Venez à 7 heures avec vos anciens examens.|لا تأكل شيئًا بعد منتصف الليل. تعال في السابعة مع فحوصك القديمة.|Don’t eat anything after midnight. Come at seven and bring your old test results.
B1|c1|Votre responsable anglophone veut l’essentiel de ce message.|مديرك الناطق بالإنجليزية يريد خلاصة هذه الرسالة.|Bonjour, la livraison prévue ce matin arrivera seulement vendredi, car la route est coupée par la pluie. Nous sommes désolés et nous vous offrons le transport.|مرحبًا، التوصيل المقرر هذا الصباح لن يصل إلا يوم الجمعة لأن الطريق مقطوع بسبب المطر. نعتذر ونتحمل تكلفة النقل.|The delivery won’t arrive until Friday because the rain has cut the road. They apologise, and they won’t charge us for transport.
B1|c2|Une bénévole anglophone arrive au village.|متطوعة ناطقة بالإنجليزية تصل إلى القرية.|Le puits est en réparation. Jusqu’à dimanche, l’eau est distribuée devant l’école, matin et soir. Venez avec vos bidons.|البئر قيد الإصلاح. حتى الأحد توزَّع المياه أمام المدرسة صباحًا ومساءً. أحضروا أوانيكم.|The well is being repaired. Until Sunday, water is given out in front of the school every morning and evening. Bring your own containers.
B1|c3|Vous résumez un avis pour un ami anglophone.|تلخص رأيًا لصديق ناطق بالإنجليزية.|L’hôtel est propre et bien placé, mais la chambre était bruyante et le petit déjeuner peu varié. Je recommande quand même, pour le prix.|الفندق نظيف وموقعه جيد، لكن الغرفة كانت صاخبة والفطور قليل التنوع. ومع ذلك أنصح به بالنظر إلى السعر.|The hotel is clean and well located, but the room was noisy and breakfast wasn’t very varied. The guest still recommends it for the price.
B1|c4|Un parent anglophone n’a pas compris le mot de l’école.|أحد الأولياء الناطقين بالإنجليزية لم يفهم رسالة المدرسة.|En raison de la chaleur, les cours finiront à midi toute la semaine prochaine. Les enfants doivent avoir une gourde et une casquette.|بسبب الحر ستنتهي الدروس عند الظهر طوال الأسبوع القادم. على الأطفال إحضار قارورة ماء وقبعة.|Because of the heat, lessons will finish at noon all next week. Children must bring a water bottle and a cap.
B2|d1|Votre partenaire étranger attend un résumé de trois phrases.|شريكك الأجنبي ينتظر ملخصًا من ثلاث جمل.|Le comité n’a pas rejeté le projet, mais il demande un budget plus détaillé et des garanties sur les délais. Une nouvelle version doit être remise avant le 15. La décision finale sera prise en fin de mois.|لم ترفض اللجنة المشروع لكنها تطلب ميزانية أكثر تفصيلًا وضمانات بشأن المواعيد. يجب تسليم نسخة جديدة قبل يوم 15، وسيُتخذ القرار النهائي في آخر الشهر.|The committee hasn’t rejected the project, but it wants a more detailed budget and guarantees about the schedule. We have to submit a new version by the 15th. The final decision will be made at the end of the month.
B2|d2|Une cliente anglophone demande ce que dit cette clause.|زبونة ناطقة بالإنجليزية تسأل عما يقوله هذا البند.|Le client peut annuler sans frais jusqu’à sept jours avant la date prévue. Passé ce délai, la moitié du montant reste due, sauf en cas de maladie justifiée.|يمكن للزبون الإلغاء مجانًا حتى سبعة أيام قبل الموعد. وبعد ذلك يبقى نصف المبلغ مستحقًا إلا في حالة مرض مثبت.|You can cancel free of charge up to seven days before the date. After that, you still have to pay half, unless you can prove that you were ill.
B2|d3|Vous rapportez ce désaccord avec tact.|تنقل هذا الخلاف بلباقة.|Franchement, leur proposition ne tient pas debout. C’est trop cher et ils n’ont même pas lu notre demande !|بصراحة اقتراحهم غير منطقي. إنه مكلف جدًا ولم يقرؤوا حتى طلبنا!|My colleague has some concerns about your proposal. The price is higher than we expected, and some points of our request don’t seem to be covered.
B2|d4|Un collègue anglophone vous demande ce que montre l’étude.|زميل ناطق بالإنجليزية يسألك عما تُظهره الدراسة.|Les élèves qui lisent dix minutes par jour progressent deux fois plus vite, selon une enquête menée dans douze écoles. Les auteurs restent prudents : l’échantillon était petit.|يتقدم التلاميذ الذين يقرؤون عشر دقائق يوميًا أسرع بمرتين حسب استطلاع في اثنتي عشرة مدرسة. لكن الباحثين حذرون لأن العينة صغيرة.|According to a survey of twelve schools, pupils who read for ten minutes a day progress twice as fast. However, the authors are cautious because the sample was small.
C1|e1|Vous présentez ce débat à un public anglophone neutre.|تعرض هذا النقاش على جمهور محايد ناطق بالإنجليزية.|Les uns voient dans le télétravail une liberté gagnée ; les autres, un bureau qui s’est invité à la maison. Entre les deux, la plupart demandent simplement des règles claires.|يرى البعض في العمل عن بعد حرية مكتسبة، ويرى آخرون مكتبًا دخل البيت دون دعوة. وبين هؤلاء وأولئك يطلب معظمهم قواعد واضحة فقط.|Some people regard remote working as a new freedom, whereas others feel that the office has moved into their homes. Most, however, stand somewhere in between and are simply asking for clear rules.
C1|e2|Vous expliquez ce proverbe à une collègue.|تشرح هذا المثل لزميلة.|« Petit à petit, l’oiseau fait son nid. »|«قطرة قطرة يمتلئ الإناء.»|It’s a proverb about patience. It means that great things are built little by little, through small, steady efforts rather than in one go.
C1|e3|Vous adoucissez et résumez cette lettre pour la direction.|تلخص هذه الرسالة للإدارة بأسلوب ألطف.|Voilà trois fois que je vous écris et personne ne daigne répondre. Votre service est une honte. J’exige un remboursement sous huit jours, faute de quoi je saisirai la justice.|هذه ثالث مرة أكتب إليكم ولا أحد يكلف نفسه الرد. خدمتكم مخزية. أطالب باسترداد مالي خلال ثمانية أيام وإلا سألجأ إلى القضاء.|This customer has contacted us three times without receiving a reply and is understandably frustrated. She is requesting a refund within eight days and is prepared to take legal action if this is not settled.
C1|e4|Vous vulgarisez cette phrase technique.|تبسّط هذه الجملة التقنية.|La résilience du système repose sur la redondance des serveurs et la réplication des données en temps réel.|تعتمد متانة النظام على تعدد الخوادم ونسخ البيانات في الوقت الحقيقي.|The system keeps working even if something breaks, because there are several machines doing the same job and every piece of data is copied instantly.
C2|f1|Vous rendez le ton de cette remarque ironique.|تنقل نبرة هذه الملاحظة الساخرة.|Quelle ponctualité ! Seulement deux heures de retard, c’est presque un record.|يا للالتزام بالمواعيد! ساعتان فقط من التأخير، يكاد يكون رقمًا قياسيًا.|Well, how punctual! A mere two hours late, which must be something of a record.
C2|f2|Vous transmettez une critique sans blesser, dans un registre très soigné.|تنقل نقدًا دون تجريح وبأسلوب رفيع.|Le texte est creux, trop long, et l’auteur se regarde écrire.|النص أجوف وطويل جدًا، والكاتب معجب بنفسه.|The piece would benefit from some tightening. At present, the style tends to draw attention to itself at the expense of the argument, which deserves to be developed further.
C2|f3|Vous condensez cette idée en une phrase élégante.|تكثّف هذه الفكرة في جملة أنيقة.|On croit souvent que les langues servent seulement à communiquer. Mais chaque langue découpe le monde à sa façon, et en apprendre une autre, c’est accepter que la sienne n’est qu’un point de vue.|نظن غالبًا أن اللغات للتواصل فقط. لكن كل لغة تقسّم العالم بطريقتها، وتعلم لغة أخرى يعني أن تقبل أن لغتك مجرد وجهة نظر.|To learn another language is not merely to gain a tool, but to discover that one’s own is only one way of carving up the world.
C2|f4|Vous conciliez deux positions dans un compte rendu.|توفّق بين موقفين في محضر.|Le directeur refuse tout recrutement ; l’équipe dit qu’elle ne tiendra pas un mois de plus.|المدير يرفض أي توظيف، والفريق يقول إنه لن يصمد شهرًا آخر.|While management maintains that recruitment is out of the question for now, the team has made it clear that the current workload is unsustainable, and both sides would welcome an interim solution.`.split('\n').map(l => { const p = l.split('|'); return { niv: p[0], id: p[1], ou: [p[2], p[3]], msg: [p[4], p[5]], ex: p[6] }; });

;
// Compléments : une partie et des exercices de plus pour les leçons les plus courtes.
lisCours(`A a2m2-1
S Relier les deux actions|الربط بين الحدثين
P *When* introduit souvent l’action courte, *while* l’action longue. Les deux peuvent ouvrir la phrase.|غالبًا تأتي *when* مع الحدث القصير و*while* مع الطويل، ويمكن أن تبدأ الجملة بأي منهما.
t When she arrived, we were eating.|Quand elle est arrivée, nous mangions.|عندما وصلت كنا نأكل.
t He fell while he was running.|Il est tombé pendant qu’il courait.|سقط بينما كان يركض.
t At this time yesterday, I was travelling.|Hier à cette heure-ci, je voyageais.|في مثل هذا الوقت أمس كنت مسافرًا.
t All evening, they were talking.|Toute la soirée, ils discutaient.|طوال المساء كانوا يتحدثون.
Q I hurt my foot while I ___ football.|was playing|played was|am playing|Action longue après *while*.|حدث طويل بعد *while*.
Q At eight last night, we ___ dinner.|were having|are having|have|À un moment précis du passé, l’action était en cours.|في لحظة محددة من الماضي كان الحدث مستمرًا.
W They were waiting for me|Écrivez : « Ils m’attendaient. »|اكتب: «كانوا ينتظرونني.»|*were* + *waiting*, puis *for me*.|*were waiting* ثم *for me*.
A a2m2-2
S Parler d’un proche malade|التحدث عن قريب مريض
P Pour raconter ce qu’a quelqu’un : *has* pour un symptôme, *is* pour un état.|للحديث عن مرض شخص: *has* للعرض و*is* للحالة.
t My son has a fever.|Mon fils a de la fièvre.|ابني لديه حمى.
t She is much better today.|Elle va beaucoup mieux aujourd’hui.|هي أفضل بكثير اليوم.
t He needs to rest.|Il a besoin de se reposer.|يحتاج إلى الراحة.
t Get well soon!|Bon rétablissement !|أتمنى لك الشفاء العاجل!
Q My daughter ___ a cough.|has|is|does|Un symptôme : *has*.|عرض مرضي: *has*.
Q He ___ to rest.|needs|need|is need|*he* → *needs to*.|مع *he* نقول *needs to*.
W Get well soon;Get well soon!|Écrivez : « Bon rétablissement ! »|اكتب: «أتمنى لك الشفاء العاجل!»|Expression à retenir en bloc.|عبارة تُحفظ كما هي.
A a2m2-3
S Épeler et vérifier au téléphone|التهجئة والتأكد عبر الهاتف
P Au téléphone, on répète toujours les noms et les chiffres. *Double* sert pour deux lettres pareilles.|في الهاتف نكرر دائمًا الأسماء والأرقام. و*double* لحرفين متماثلين.
t Could you spell your name?|Pouvez-vous épeler votre nom ?|هل يمكنك تهجئة اسمك؟
t The line is bad.|La ligne est mauvaise.|الخط سيئ.
t Did you say fifteen or fifty?|Avez-vous dit quinze ou cinquante ?|هل قلت خمسة عشر أم خمسين؟
t I’ll text you the address.|Je vous enverrai l’adresse par message.|سأرسل لك العنوان في رسالة.
Q Could you ___ your name, please?|spell|speak|write out loud|Donner les lettres une par une : *spell*.|تهجئة الحروف: *spell*.
E I’ll text you the address.|I’ll text you the address.|I’ll test you on the address.|I’ll take you to the address.|*text* = envoyer un message.|*text* تعني إرسال رسالة.
W The line is bad|Écrivez : « La ligne est mauvaise. »|اكتب: «الخط سيئ.»|Sujet + *is* + adjectif.|الفاعل ثم *is* ثم الصفة.
A a2m2-4
S Demander l’avis de l’autre|سؤال الآخر عن رأيه
P Une discussion se fait à deux. Après *What do you think*, on utilise *of* ou *about*.|النقاش بين شخصين. بعد *What do you think* نستعمل *of* أو *about*.
t What do you think about it?|Qu’en pensez-vous ?|ما رأيك في ذلك؟
t Do you agree?|Êtes-vous d’accord ?|هل توافق؟
t You’re right.|Vous avez raison.|أنت محق.
t I’m not sure about that.|Je n’en suis pas sûr.|لست متأكدًا من ذلك.
Q You ___ right. I was wrong.|are|have|do|« Avoir raison » se dit *to be right*.|«على حق» تُقال *to be right*.
Q ___ you agree with me?|Do|Are|Is|*Agree* est un verbe : *Do you agree?*|*agree* فعل: *Do you agree?*
W What do you think?;What do you think|Écrivez : « Qu’en pensez-vous ? »|اكتب: «ما رأيك؟»|*What* + *do you think*.|*What* ثم *do you think*.
A a2m2-5
S None, some, most, all|لا أحد، بعض، معظم، كل
P Devant un groupe précis, on ajoute *of the* : *most of the shops*. En général : *most shops*.|أمام مجموعة محددة نضيف *of the*: ‏*most of the shops*، وعمومًا نقول *most shops*.
t All the children are here.|Tous les enfants sont là.|كل الأطفال هنا.
t Most people like music.|La plupart des gens aiment la musique.|معظم الناس يحبون الموسيقى.
t Some of the shops are closed.|Certaines boutiques sont fermées.|بعض المحلات مغلقة.
t None of us knew.|Aucun de nous ne savait.|لم يكن أحد منا يعرف.
Q ___ people need sleep.|Most|Most of|The most|En général : *most* + nom.|عمومًا: *most* ثم الاسم.
Q ___ of us speaks Chinese.|None|No|Any|Aucun d’entre nous : *none of us*.|لا أحد منا: *none of us*.
R Some of the shops are closed .|Remettez dans l’ordre : « Certaines boutiques sont fermées. »|رتّب: «بعض المحلات مغلقة.»|*some of the* + nom pluriel.|*some of the* ثم اسم جمع.
A a2m2-6
S Encore plus utiles|أفعال أخرى مفيدة
P Apprenez-les avec une phrase, jamais seuls : le sens vient du tout.|احفظها داخل جملة لا وحدها، فالمعنى يأتي من الكل.
t I get up at six.|Je me lève à six heures.|أستيقظ في السادسة.
t We ran out of water.|Nous n’avons plus d’eau.|نفد الماء عندنا.
t They get on well.|Ils s’entendent bien.|هم متفاهمون.
t Hurry up!|Dépêche-toi !|أسرع!
Q We ran ___ of petrol.|out|off|up|*run out of* = ne plus avoir de.|*run out of* تعني نفد.
Q I ___ on well with my sister.|get|take|go to|*get on well* = bien s’entendre.|*get on well* تعني التفاهم.
C Que veut dire *Hurry up!* ?|ما معنى *Hurry up!*؟|Dépêche-toi !;أسرع!|Lève-toi !;انهض!|Raccroche !;أغلق الهاتف!|*hurry up* = se dépêcher.|*hurry up* تعني الإسراع.
A b1-1
S Ce qui vient de changer|ما تغير مؤخرًا
P Avec *recently, so far, this week*, la période n’est pas finie : *have* + participe.|مع *recently, so far, this week* الفترة لم تنتهِ: *have* مع التصريف الثالث.
t Prices have gone up recently.|Les prix ont augmenté récemment.|ارتفعت الأسعار مؤخرًا.
t So far, we have sold ten.|Jusqu’ici, nous en avons vendu dix.|حتى الآن بعنا عشرة.
t I haven’t seen him lately.|Je ne l’ai pas vu ces derniers temps.|لم أره في الفترة الأخيرة.
t It’s the first time I’ve tried it.|C’est la première fois que j’essaie.|هذه أول مرة أجربه.
Q So far, we ___ three houses.|have visited|visited last|are visit|*so far* → *have* + participe.|*so far* تحتاج إلى *have* مع التصريف الثالث.
Q It’s the first time I ___ this dish.|have eaten|eat|am eating|Après *the first time*, present perfect.|بعد *the first time* نستعمل المضارع التام.
W I haven’t seen him lately;I have not seen him lately;I haven’t seen him recently|Écrivez avec *lately* : « Je ne l’ai pas vu ces derniers temps. »|اكتب مع *lately*: «لم أره في الفترة الأخيرة.»|*haven’t seen* + *lately* à la fin.|*haven’t seen* ثم *lately* في النهاية.
A b1-2
S Conseiller et avertir avec if|النصح والتحذير مع if
P Après *if*, on peut donner un ordre ou un conseil. *Otherwise* = sinon.|بعد *if* يمكن إعطاء أمر أو نصيحة. و*otherwise* تعني وإلا.
t If you feel ill, go home.|Si vous vous sentez mal, rentrez.|إذا شعرت بالمرض فاذهب إلى البيت.
t If you see him, tell him.|Si tu le vois, dis-le-lui.|إذا رأيته فأخبره.
t Leave now, otherwise you’ll be late.|Pars maintenant, sinon tu seras en retard.|اذهب الآن وإلا ستتأخر.
t If I can, I’ll help.|Si je peux, j’aiderai.|إذا استطعت فسأساعد.
Q If you need help, ___ me.|call|you call to|will call|Un ordre après *if* : verbe seul.|أمر بعد *if*: الفعل وحده.
Q Write it down, ___ you’ll forget.|otherwise|unless|until|*otherwise* = sinon.|*otherwise* تعني وإلا.
R If you see him tell him the truth .|Remettez dans l’ordre : « Si tu le vois, dis-lui la vérité. »|رتّب: «إذا رأيته فأخبره بالحقيقة.»|*if* + présent, puis un ordre.|*if* مع المضارع ثم أمر.
A b1-3
S Raconter son enfance avec would|حكاية الطفولة مع would
P *Would* décrit aussi une habitude passée, mais seulement pour des actions, pas pour des états.|تصف *would* أيضًا عادة ماضية، لكن للأفعال فقط وليس للحالات.
t Every summer, we would swim in the river.|Chaque été, nous nagions dans le fleuve.|كل صيف كنا نسبح في النهر.
t My grandmother would tell us stories.|Ma grand-mère nous racontait des histoires.|كانت جدتي تحكي لنا قصصًا.
t We used to have a donkey.|Nous avions un âne autrefois.|كان لدينا حمار فيما مضى.
t Things have changed a lot.|Les choses ont beaucoup changé.|تغيرت الأمور كثيرًا.
Q When I was a child, I ___ a red bike.|used to have|would have a|use to have|*Have* est un état : *used to*, pas *would*.|*have* حالة: نستعمل *used to* لا *would*.
Q Every evening, my father would ___ us a story.|read|reads|reading|*would* + verbe nu.|*would* مع الفعل المجرد.
W Things have changed a lot|Écrivez : « Les choses ont beaucoup changé. »|اكتب: «تغيرت الأمور كثيرًا.»|*have changed*, puis *a lot*.|*have changed* ثم *a lot*.
A b1-4
S Dire son degré de certitude|التعبير عن درجة اليقين
P *I’m sure* (certain), *I guess* (je suppose), *I doubt* (je doute). Ces formules adoucissent la réponse.|*I’m sure* لليقين، و*I guess* للظن، و*I doubt* للشك. هذه العبارات تلطف الجواب.
t I’m sure he’ll come.|Je suis sûr qu’il viendra.|أنا متأكد أنه سيأتي.
t I guess so.|Je suppose que oui.|أظن ذلك.
t I doubt it.|J’en doute.|أشك في ذلك.
t As far as I know, it’s open.|À ma connaissance, c’est ouvert.|على حد علمي هو مفتوح.
C Quelle phrase exprime un doute ?|أي جملة تعبّر عن الشك؟|I doubt it.|I’m sure.|Of course.|*doubt* = douter.|*doubt* تعني يشك.
Q As ___ as I know, she is married.|far|long|well|Expression figée : *as far as I know*.|عبارة ثابتة: *as far as I know*.
W I guess so|Écrivez : « Je suppose que oui. »|اكتب: «أظن ذلك.»|Réponse courte à retenir.|جواب قصير للحفظ.
A b1-5
S Ajouter une information|إضافة معلومة
P Entre deux virgules, on ajoute un détail. Ici *that* est impossible : seulement *who* ou *which*.|بين فاصلتين نضيف تفصيلًا. هنا لا نستعمل *that* بل *who* أو *which* فقط.
t My brother, who lives in Dakar, is a doctor.|Mon frère, qui vit à Dakar, est médecin.|أخي الذي يعيش في داكار طبيب.
t The hotel, which is new, is full.|L’hôtel, qui est neuf, est complet.|الفندق، وهو جديد، ممتلئ.
t He was late, which surprised us.|Il était en retard, ce qui nous a surpris.|تأخر، وهذا ما فاجأنا.
t the day when we met|le jour où nous nous sommes rencontrés|اليوم الذي التقينا فيه
Q Mrs Diallo, ___ teaches maths, is ill.|who|that|which|Une personne, entre virgules : *who*.|شخص بين فاصلتين: *who*.
Q She passed the exam, ___ made us happy.|which|that|what|« Ce qui » après une virgule : *which*.|«وهذا ما» بعد فاصلة: *which*.
R I remember the day when we met .|Remettez dans l’ordre : « Je me souviens du jour où nous nous sommes rencontrés. »|رتّب: «أتذكر اليوم الذي التقينا فيه.»|Pour un moment : *when*.|للزمن: *when*.
A b1-6
S Des paires à retenir|أزواج للحفظ
P *Look forward to*, *be used to* et *object to* sont suivis de *-ing* : ici *to* est une préposition.|بعد *look forward to* و*be used to* و*object to* نضع *-ing*، لأن *to* هنا حرف جر.
t I look forward to seeing you.|J’ai hâte de vous voir.|أتطلع إلى رؤيتك.
t It’s worth trying.|Ça vaut la peine d’essayer.|يستحق التجربة.
t I can’t help laughing.|Je ne peux pas m’empêcher de rire.|لا أستطيع منع نفسي من الضحك.
t She refused to pay.|Elle a refusé de payer.|رفضت الدفع.
Q I look forward to ___ from you.|hearing|hear|heard|Ici *to* est une préposition : *-ing*.|*to* هنا حرف جر: *-ing*.
Q This museum is worth ___.|visiting|to visit|visit it|*be worth* + *-ing*.|*be worth* مع *-ing*.
Q He refused ___ the paper.|to sign|signing|sign|*refuse to do*.|نقول *refuse to do*.
A b2-1
S Adoucir et rêver|التلطيف والحلم
P *If only* renforce le regret. *Suppose* et *imagine* ouvrent une hypothèse avec un verbe au passé.|*if only* تقوي الندم، و*suppose* و*imagine* تفتحان فرضية مع فعل ماضٍ.
t If only I knew!|Si seulement je savais !|ليتني كنت أعرف!
t Suppose you won a million.|Suppose que tu gagnes un million.|افترض أنك ربحت مليونًا.
t I’d buy it if it were cheaper.|Je l’achèterais si c’était moins cher.|كنت سأشتريه لو كان أرخص.
t It would be better to wait.|Il vaudrait mieux attendre.|من الأفضل الانتظار.
Q If only I ___ the answer!|knew|know|will know|*If only* + passé.|*if only* مع الماضي.
Q I would go if I ___ free.|were|would be|am|Après *if*, pas de *would*.|بعد *if* لا نستعمل *would*.
W It would be better to wait|Écrivez : « Il vaudrait mieux attendre. »|اكتب: «من الأفضل الانتظار.»|*would be better* + *to* + verbe.|*would be better* ثم *to* مع الفعل.
A b2-2
S Le passif des informations|المبني للمجهول في الأخبار
P Pour rapporter sans être sûr : *is said to*, *is believed to*, *is expected to*.|لنقل خبر دون تأكيد: *is said to* و*is believed to* و*is expected to*.
t He is said to be very rich.|On dit qu’il est très riche.|يُقال إنه غني جدًا.
t The president is expected to speak.|Le président devrait prendre la parole.|من المتوقع أن يتحدث الرئيس.
t Two people were injured.|Deux personnes ont été blessées.|أُصيب شخصان.
t No decision has been made yet.|Aucune décision n’a encore été prise.|لم يُتخذ أي قرار بعد.
Q She is ___ to be the best.|said|tell|say|On dit d’elle : *is said to*.|يُقال عنها: *is said to*.
Q The match ___ been cancelled.|has|is|was|Present perfect passif : *has been* + participe.|مبني للمجهول تام: *has been* مع التصريف الثالث.
R No decision has been made yet .|Remettez dans l’ordre : « Aucune décision n’a encore été prise. »|رتّب: «لم يُتخذ أي قرار بعد.»|*yet* se place à la fin.|*yet* تأتي في النهاية.
A b2-3
S Des verbes plus précis que say|أفعال أدق من say
P Choisissez le verbe qui dit l’intention : promettre, proposer, refuser, prévenir.|اختر الفعل الذي يبيّن القصد: وعد، اقترح، رفض، حذّر.
t She promised to help.|Elle a promis d’aider.|وعدت بالمساعدة.
t He suggested taking a taxi.|Il a proposé de prendre un taxi.|اقترح أخذ سيارة أجرة.
t They warned us not to swim.|Ils nous ont avertis de ne pas nager.|حذرونا من السباحة.
t He admitted that he was wrong.|Il a reconnu qu’il avait tort.|اعترف بأنه مخطئ.
Q She suggested ___ early.|leaving|to leave|leave to|*suggest* + *-ing*.|*suggest* مع *-ing*.
Q He promised ___ me back.|to call|calling|call|*promise* + *to*.|*promise* مع *to*.
Q They ___ us not to touch it.|warned|said|suggested|*warn someone not to*.|نقول *warn someone not to*.
A b2-4
S Organiser un paragraphe|تنظيم الفقرة
P Une idée par paragraphe : annoncez-la, prouvez-la avec un exemple, puis concluez.|فكرة واحدة لكل فقرة: أعلنها ثم ادعمها بمثال ثم اختم.
t First of all, it saves time.|Tout d’abord, cela fait gagner du temps.|أولًا، إنه يوفر الوقت.
t For instance, you can pay online.|Par exemple, vous pouvez payer en ligne.|مثلًا يمكنك الدفع عبر الإنترنت.
t In addition, it is free.|De plus, c’est gratuit.|بالإضافة إلى ذلك فهو مجاني.
t As a result, sales increased.|En conséquence, les ventes ont augmenté.|ونتيجة لذلك ارتفعت المبيعات.
Q It’s cheap. ___, it’s easy to use.|In addition|As a result|Although|On ajoute une idée.|نضيف فكرة.
Q He didn’t study. ___, he failed.|As a result|For instance|In addition|Une conséquence.|نتيجة.
W For instance;For example|Écrivez : « Par exemple ».|اكتب: «مثلًا».|*For instance* et *for example* ont le même sens.|*For instance* و*for example* بالمعنى نفسه.
A b2-5
S Relancer et rester clair|التذكير والوضوح
P Un bon courriel a un objet précis, une seule demande et une date. Pour relancer : *I’m following up on…*|الرسالة الجيدة لها عنوان دقيق وطلب واحد وتاريخ. وللتذكير: *I’m following up on…*
t I’m following up on my last email.|Je reviens vers vous au sujet de mon dernier courriel.|أتابع معكم بخصوص رسالتي الأخيرة.
t Could you let me know by Monday?|Pourriez-vous me répondre d’ici lundi ?|هل يمكنك إخباري قبل يوم الاثنين؟
t Please find the details below.|Vous trouverez les détails ci-dessous.|تجدون التفاصيل أدناه.
t Feel free to contact me.|N’hésitez pas à me contacter.|لا تتردد في الاتصال بي.
Q I’m following ___ on my request.|up|down|in|*follow up on* = relancer.|*follow up on* تعني المتابعة.
Q Could you reply ___ Friday at the latest?|by|until|since|Date limite : *by*.|موعد نهائي: *by*.
R Feel free to contact me .|Remettez dans l’ordre : « N’hésitez pas à me contacter. »|رتّب: «لا تتردد في الاتصال بي.»|*Feel free to* + verbe.|*Feel free to* مع الفعل.
A c1-1
S Critiquer ce qui a été fait|نقد ما حدث
P *Should have*, *could have* et *needn’t have* jugent le passé. *Needn’t have* : on l’a fait pour rien.|*should have* و*could have* و*needn’t have* للحكم على الماضي. و*needn’t have* تعني أننا فعلناه دون حاجة.
t You should have told me.|Tu aurais dû me le dire.|كان عليك أن تخبرني.
t We could have won.|Nous aurions pu gagner.|كان بإمكاننا الفوز.
t You needn’t have waited.|Ce n’était pas la peine d’attendre.|لم يكن هناك داعٍ للانتظار.
t But for you, I’d have failed.|Sans vous, j’aurais échoué.|لولاك لفشلت.
Q You should ___ me earlier.|have called|had called|call yesterday|*should have* + participe.|*should have* مع التصريف الثالث.
Q You ___ have cooked. We had already eaten.|needn’t|mustn’t|can’t|C’était inutile : *needn’t have*.|لم يكن ضروريًا: *needn’t have*.
W We could have won|Écrivez : « Nous aurions pu gagner. »|اكتب: «كان بإمكاننا الفوز.»|*could have* + participe.|*could have* مع التصريف الثالث.
A c1-2
S Placer l’information forte|إبراز المعلومة المهمة
P L’anglais garde l’essentiel pour la fin. *Only then*, *little did he know* et *so* en tête entraînent une inversion.|تترك الإنجليزية الأهم للنهاية. و*only then* و*little did he know* و*so* في البداية تستوجب التقديم.
t Only then did I understand.|C’est alors seulement que j’ai compris.|عندها فقط فهمت.
t Little did he know what awaited him.|Il était loin de se douter de ce qui l’attendait.|لم يكن يدري ما ينتظره.
t So tired was she that she fell asleep.|Elle était si fatiguée qu’elle s’endormit.|كانت متعبة لدرجة أنها نامت.
t The thing is, we have no choice.|Le fait est que nous n’avons pas le choix.|الحقيقة أنه ليس لدينا خيار.
Q Only later ___ the mistake.|did we notice|we noticed|we did notice|Inversion après *only later*.|تقديم الفعل المساعد بعد *only later*.
Q Little ___ that she was watching.|did he know|he knew|knew he did|*little* en tête : inversion.|*little* في البداية تستوجب التقديم.
R Only then did I understand .|Remettez dans l’ordre : « C’est alors seulement que j’ai compris. »|رتّب: «عندها فقط فهمت.»|*only then* + *did* + sujet + verbe.|*only then* ثم *did* ثم الفاعل ثم الفعل.
A c1-3
S Du mot simple au mot juste|من الكلمة البسيطة إلى الدقيقة
P Remplacez *very* + adjectif par un seul mot fort. Ces mots ne prennent pas *very*, mais *absolutely*.|استبدل *very* مع الصفة بكلمة قوية واحدة. هذه الكلمات لا تقبل *very* بل *absolutely*.
t exhausted|épuisé (très fatigué)|منهك
t huge|énorme (très grand)|ضخم
t furious|furieux (très en colère)|غاضب جدًا
t absolutely essential|absolument essentiel|ضروري للغاية
Q After the race, I was absolutely ___.|exhausted|tired|very tired|Adjectif fort après *absolutely*.|صفة قوية بعد *absolutely*.
C Quel mot remplace *very big* ?|أي كلمة تحل محل *very big*؟|huge|tiny|wide|*huge* = énorme.|*huge* تعني ضخم.
W She was furious|Écrivez : « Elle était furieuse. »|اكتب: «كانت غاضبة جدًا.»|*furious* se passe de *very*.|*furious* لا تحتاج إلى *very*.
A c1-4
S Mener une réunion|إدارة اجتماع
P Celui qui anime distribue la parole, recentre et fixe la suite.|من يدير الاجتماع يوزع الكلمة ويعيد التركيز ويحدد الخطوات التالية.
t Shall we get started?|On commence ?|هل نبدأ؟
t Let’s get back to the point.|Revenons à notre sujet.|لنعد إلى الموضوع.
t Would anyone like to add something?|Quelqu’un veut-il ajouter quelque chose ?|هل يود أحد إضافة شيء؟
t Let’s meet again next week.|Revoyons-nous la semaine prochaine.|لنلتقِ مجددًا الأسبوع القادم.
Q Let’s get ___ to the point.|back|up|along|*get back to* = revenir à.|*get back to* تعني العودة إلى.
Q Shall we get ___?|started|starting|start|Expression : *get started*.|عبارة: *get started*.
R Would anyone like to add something ?|Remettez dans l’ordre : « Quelqu’un veut-il ajouter quelque chose ? »|رتّب: «هل يود أحد إضافة شيء؟»|*would* + *anyone* + *like to*.|*would* ثم *anyone* ثم *like to*.
A c2-1
S Pour le temps et l’argent|عن الوقت والمال
P Une image ne se traduit pas mot à mot. Cherchez l’idée, puis l’expression française qui y répond.|لا تُترجم الصورة حرفيًا. ابحث عن الفكرة ثم عن التعبير المقابل.
t It cost an arm and a leg.|Ça a coûté les yeux de la tête.|كلّف ثروة.
t better late than never|mieux vaut tard que jamais|أن تصل متأخرًا خير من ألا تصل
t make ends meet|joindre les deux bouts|يدبّر أمور معيشته
t at the eleventh hour|à la toute dernière minute|في اللحظة الأخيرة
Q They signed at the ___ hour.|eleventh|last eleven|twelve|*at the eleventh hour* = au dernier moment.|*at the eleventh hour* تعني في اللحظة الأخيرة.
C Que veut dire *make ends meet* ?|ما معنى *make ends meet*؟|Joindre les deux bouts;تدبير المعيشة|Mettre fin à une réunion;إنهاء اجتماع|Rencontrer la fin;لقاء النهاية|Avoir juste assez d’argent pour vivre.|أن يكون المال كافيًا للعيش فقط.
W Better late than never|Écrivez : « Mieux vaut tard que jamais. »|اكتب: «أن تصل متأخرًا خير من ألا تصل.»|Proverbe à apprendre en bloc.|مثل يُحفظ كما هو.
A c2-2
S Lire entre les lignes|القراءة بين السطور
P *Quite good* peut être tiède, *interesting* peut cacher un doute. Le ton et le contexte décident.|قد تكون *quite good* فاترة، وقد تخفي *interesting* شكًا. النبرة والسياق يحسمان.
t That’s an interesting idea.|C’est une idée intéressante. (peut-être un doute)|فكرة مثيرة للاهتمام. (ربما شك)
t I hear what you’re saying, but…|Je vous entends, mais…|أفهم ما تقوله، لكن…
t It’s not quite what I had in mind.|Ce n’est pas tout à fait ce que j’imaginais.|ليس هذا ما كنت أتصوره تمامًا.
t Correct me if I’m wrong.|Corrigez-moi si je me trompe.|صحّح لي إن كنت مخطئًا.
C *It’s not quite what I had in mind* veut souvent dire…|*It’s not quite what I had in mind* تعني غالبًا…|Refaites-le autrement.;أعد عمله بشكل آخر.|C’est parfait.;هذا مثالي.|J’ai oublié.;لقد نسيت.|Une critique polie.|نقد مهذب.
Q ___ me if I’m wrong.|Correct|Right|Fix up|Formule polie avant un désaccord.|عبارة مهذبة قبل الاختلاف.
W That’s an interesting idea;That is an interesting idea|Écrivez : « C’est une idée intéressante. »|اكتب: «فكرة مثيرة للاهتمام.»|*an* devant une voyelle.|*an* قبل حرف متحرك.
A c2-3
S Tours littéraires encore vivants|تراكيب أدبية ما زالت حية
P Vous les lirez dans la presse et les discours. Reconnaissez-les avant de les employer.|ستقرؤها في الصحافة والخطب. تعرّف عليها قبل استعمالها.
t Be that as it may, …|Quoi qu’il en soit, …|مهما يكن من أمر، …
t Come what may, we’ll stay.|Quoi qu’il arrive, nous resterons.|مهما حدث سنبقى.
t Suffice it to say that he left.|Disons simplement qu’il est parti.|يكفي القول إنه رحل.
t so to speak|pour ainsi dire|إن صح التعبير
Q Come what ___, I’ll be there.|may|might be|will|Expression figée : *come what may*.|عبارة ثابتة: *come what may*.
Q Suffice ___ to say that it failed.|it|that|is|*Suffice it to say*.|العبارة هي *Suffice it to say*.
R We will stay come what may .|Remettez dans l’ordre : « Nous resterons, quoi qu’il arrive. »|رتّب: «سنبقى مهما حدث.»|*come what may* reste en bloc.|*come what may* تبقى كتلة واحدة.
A c2-4
S Citer et prendre ses distances|الاقتباس مع أخذ مسافة
P Le verbe choisi montre votre position : *shows* approuve, *claims* doute, *concedes* reconnaît à regret.|الفعل المختار يبيّن موقفك: *shows* للتأييد، و*claims* للشك، و*concedes* للإقرار على مضض.
t The study shows a clear link.|L’étude montre un lien net.|تُظهر الدراسة صلة واضحة.
t Critics contend that it is too late.|Les détracteurs soutiennent qu’il est trop tard.|يرى المنتقدون أن الأوان قد فات.
t He concedes that mistakes were made.|Il concède que des erreurs ont été commises.|يقر بأن أخطاء ارتُكبت.
t This raises a further question.|Cela soulève une autre question.|هذا يثير سؤالًا آخر.
C Quel verbe garde ses distances ?|أي فعل يأخذ مسافة؟|claims|proves|shows|*claim* = affirmer, sans preuve admise.|*claim* تعني الزعم دون إثبات.
Q This ___ a further question.|raises|rises|arises|*raise a question* ; *rise* n’a pas de complément.|نقول *raise a question*، أما *rise* فلا مفعول له.
W The study shows a clear link|Écrivez : « L’étude montre un lien net. »|اكتب: «تُظهر الدراسة صلة واضحة.»|Présent pour présenter une étude.|المضارع لعرض دراسة.`);

;
// Modules 2 des classes C1 et C2.
lisCours(`M c1m2|C1|Classe C1 · Module 2|المستوى C1 · الوحدة 2|Lire, écrire et débattre comme au travail ou à l’université|القراءة والكتابة والنقاش كما في العمل أو الجامعة
L c1m2-1|Lire un article exigeant|قراءة مقال صعب
B Trouver vite l’idée principale, l’opinion de l’auteur et le sens d’un mot inconnu.|أن تجد بسرعة الفكرة الرئيسية ورأي الكاتب ومعنى كلمة مجهولة.
S Lire en trois passages|القراءة على ثلاث مراحل
P Titre et première phrase de chaque paragraphe, puis lecture rapide, puis détails. Ne traduisez pas tout.|العنوان والجملة الأولى من كل فقرة، ثم قراءة سريعة، ثم التفاصيل. لا تترجم كل شيء.
t The article deals with climate.|L’article traite du climat.|يتناول المقال المناخ.
t The main point is clear.|L’idée principale est claire.|الفكرة الرئيسية واضحة.
t in the second paragraph|dans le deuxième paragraphe|في الفقرة الثانية
S Deviner un mot|تخمين كلمة
P Coupez-le : *un-predict-able* = que l’on ne peut pas prévoir. Le début et la fin donnent la moitié du sens.|قسّم الكلمة: *un-predict-able* أي لا يمكن التنبؤ به. البداية والنهاية تعطيان نصف المعنى.
t unpredictable|imprévisible|لا يمكن التنبؤ به
t to underestimate|sous-estimer|يستهين بـ
t widespread|très répandu|واسع الانتشار
S Fait ou opinion ?|حقيقة أم رأي؟
P Repérez les mots qui jugent : *surprisingly, unfortunately, so-called, merely*.|لاحظ الكلمات التي تحكم: *surprisingly, unfortunately, so-called, merely*.
t Surprisingly, few people complained.|Étonnamment, peu de gens se sont plaints.|من المفاجئ أن قليلين اشتكوا.
t the so-called experts|les soi-disant experts|من يُسمَّون خبراء
t It is merely a theory.|Ce n’est qu’une théorie.|إنها مجرد نظرية.
S Résumer|التلخيص
P Trois phrases suffisent : le sujet, la thèse, la conclusion. Avec vos mots, sans votre avis.|ثلاث جمل تكفي: الموضوع والفكرة والخلاصة، بكلماتك ودون رأيك.
t The text argues that cities must adapt.|Le texte soutient que les villes doivent s’adapter.|يرى النص أن المدن يجب أن تتكيف.
t It concludes with a warning.|Il se termine par un avertissement.|يختم بتحذير.
t In short, action is needed.|En bref, il faut agir.|باختصار، يجب التحرك.
D A|Did you finish the article on cities?|Tu as fini l’article sur les villes ?|هل أنهيت المقال عن المدن؟
D B|Yes. The author argues that heat is widely underestimated.|Oui. L’auteur soutient que la chaleur est largement sous-estimée.|نعم. يرى الكاتب أن الحرارة يُستهان بها كثيرًا.
D A|Is that a fact or an opinion?|Est-ce un fait ou une opinion ?|هل هذه حقيقة أم رأي؟
D B|Mostly a fact. But “merely a theory” shows his own view.|Surtout un fait. Mais « qu’une théorie » montre son avis.|حقيقة في معظمها. لكن عبارة «مجرد نظرية» تُظهر رأيه.
O The article deals with climate.
O Surprisingly, few people complained.
O It concludes with a warning.
O In short, action is needed.
C Que veut dire *widespread* ?|ما معنى *widespread*؟|très répandu;واسع الانتشار|très large;عريض جدًا|rare;نادر|*wide* (large) + *spread* (étendre).|*wide* (واسع) مع *spread* (ينتشر).
Q The article ___ with education.|deals|treats|speaks|*deal with* = traiter de.|*deal with* تعني يتناول.
C Quel mot montre l’avis de l’auteur ?|أي كلمة تُظهر رأي الكاتب؟|unfortunately|yesterday|second|*unfortunately* est un jugement.|*unfortunately* حكم.
R The text argues that cities must adapt .|Remettez dans l’ordre : « Le texte soutient que les villes doivent s’adapter. »|رتّب: «يرى النص أن المدن يجب أن تتكيف.»|*argue that* + phrase.|*argue that* تليها جملة.
E It is merely a theory.|It is merely a theory.|It is nearly a theory.|It is really a theory.|*merely* = seulement ; *nearly* = presque.|*merely* تعني فقط، و*nearly* تعني تقريبًا.
W In short, action is needed;In short action is needed|Écrivez : « En bref, il faut agir. »|اكتب: «باختصار، يجب التحرك.»|*action is needed* : passif.|*action is needed*: مبني للمجهول.
L c1m2-2|Écrire un essai convaincant|كتابة مقال مقنع
B Construire une introduction, des arguments reliés et une conclusion nette.|أن تبني مقدمة وحججًا مترابطة وخاتمة واضحة.
S Annoncer sa position|إعلان الموقف
P L’introduction pose le problème, puis votre réponse. Évitez *I think* : préférez une forme impersonnelle.|تطرح المقدمة المشكلة ثم جوابك. تجنب *I think* وفضّل صيغة غير شخصية.
t It is often claimed that phones harm children.|On affirme souvent que les téléphones nuisent aux enfants.|يُزعم غالبًا أن الهواتف تضر الأطفال.
t This essay examines both sides.|Cet essai examine les deux points de vue.|يتناول هذا المقال الجانبين.
t The question is whether it works.|La question est de savoir si cela marche.|السؤال هو هل ينجح ذلك.
S Développer|التطوير
P Un argument, une preuve, une conséquence. *Such* + nom reprend l’idée précédente.|حجة ثم دليل ثم نتيجة. و*such* مع الاسم تستعيد الفكرة السابقة.
t One reason for this is cost.|L’une des raisons est le coût.|أحد أسباب ذلك هو التكلفة.
t Such changes take time.|De tels changements prennent du temps.|مثل هذه التغييرات تحتاج إلى وقت.
t This is why training matters.|C’est pourquoi la formation compte.|لهذا السبب التدريب مهم.
S Reconnaître l’autre côté|الاعتراف بالرأي الآخر
P *Admittedly* et *while it is true that* rendent votre texte plus crédible.|*admittedly* و*while it is true that* تجعلان نصك أكثر مصداقية.
t Admittedly, the project is expensive.|Certes, le projet est coûteux.|صحيح أن المشروع مكلف.
t While it is true that prices rose, demand did not fall.|S’il est vrai que les prix ont augmenté, la demande n’a pas baissé.|صحيح أن الأسعار ارتفعت، لكن الطلب لم ينخفض.
t Nevertheless, it is worth the effort.|Néanmoins, cela en vaut la peine.|ومع ذلك فهو يستحق الجهد.
S Le style formel|الأسلوب الرسمي
P Pas de contractions (*do not*, pas *don’t*), et des verbes précis : *obtain* pour *get*, *require* pour *need*.|لا اختصارات (*do not* وليس *don’t*)، وأفعال دقيقة: *obtain* بدل *get* و*require* بدل *need*.
t to obtain a permit|obtenir un permis|الحصول على تصريح
t This requires careful planning.|Cela exige une préparation soignée.|يتطلب هذا تخطيطًا دقيقًا.
t a significant increase|une hausse importante|زيادة كبيرة
D A|Your essay is good, but it sounds too informal.|Ton essai est bon, mais il paraît trop familier.|مقالك جيد لكنه يبدو غير رسمي.
D B|Is it because I wrote “don’t” and “a lot of”?|Est-ce parce que j’ai écrit « don’t » et « a lot of » ?|هل لأنني كتبت «don’t» و«a lot of»؟
D A|Exactly. And you should admit the other side has a point.|Exactement. Et tu devrais reconnaître que l’autre camp n’a pas tort.|بالضبط. وعليك أن تعترف بأن للطرف الآخر وجهة نظر.
D B|So I could start with “Admittedly”.|Je pourrais donc commencer par « Admittedly ».|إذن يمكنني أن أبدأ بـ «Admittedly».
O This essay examines both sides.
O Such changes take time.
O Admittedly, the project is expensive.
O This requires careful planning.
Q ___, the plan has a cost, but it will save lives.|Admittedly|Therefore|For instance|On concède d’abord un point.|نعترف بنقطة أولًا.
Q ___ reforms are rarely popular.|Such|So|Such a|*such* + nom pluriel.|*such* مع اسم جمع.
C Quelle phrase est formelle ?|أي جملة رسمية؟|We do not have sufficient time.|We don’t have a lot of time.|No time, sorry.|Pas de contraction, mot précis.|دون اختصار وبكلمة دقيقة.
Q This ___ more research.|requires|is require|gets need|*require* = exiger.|*require* تعني يتطلب.
R The question is whether it works .|Remettez dans l’ordre : « La question est de savoir si cela marche. »|رتّب: «السؤال هو هل ينجح ذلك.»|*whether* = si (oui ou non).|*whether* تعني «هل».
W Such changes take time|Écrivez : « De tels changements prennent du temps. »|اكتب: «مثل هذه التغييرات تحتاج إلى وقت.»|*such* + pluriel, sans article.|*such* مع الجمع دون أداة.
L c1m2-3|Parler avec aisance|التحدث بطلاقة
B Enchaîner sans blanc, reformuler et réagir naturellement.|أن تتكلم دون توقف وتعيد الصياغة وتتفاعل طبيعيًا.
S Remplir les silences|ملء الصمت
P Au lieu de « euh », utilisez de vraies phrases courtes. Elles vous donnent deux secondes.|بدل «آه» استعمل عبارات قصيرة حقيقية تمنحك ثانيتين.
t Let me put it this way.|Disons-le comme ça.|دعني أقولها هكذا.
t How shall I put it?|Comment dire ?|كيف أقولها؟
t To be honest, I’m not convinced.|Pour être honnête, je ne suis pas convaincu.|بصراحة لست مقتنعًا.
S Se corriger|تصحيح الذات
P Tout le monde se reprend. *I mean* et *or rather* le font avec élégance.|الجميع يصحح كلامه. *I mean* و*or rather* تفعلان ذلك بأناقة.
t It’s on Monday. Or rather, Tuesday.|C’est lundi. Ou plutôt mardi.|إنه الاثنين. أو بالأحرى الثلاثاء.
t What I mean is that we need help.|Ce que je veux dire, c’est qu’il nous faut de l’aide.|ما أعنيه أننا نحتاج إلى مساعدة.
t in other words|autrement dit|بعبارة أخرى
S Relancer l’autre|تشجيع الآخر على الكلام
P Une question courte montre que vous suivez : *Did he? Are you?* On reprend l’auxiliaire.|سؤال قصير يبيّن أنك تتابع: *Did he? Are you?* نعيد الفعل المساعد.
t “He resigned.” “Did he?”|« Il a démissionné. » « Ah bon ? »|«لقد استقال.» «حقًا؟»
t Speaking of which, how is Aïcha?|À ce propos, comment va Aïcha ?|بالمناسبة، كيف حال عائشة؟
t I couldn’t agree more.|Je suis entièrement d’accord.|أوافقك تمامًا.
S La musique de la phrase|نغمة الجملة
P Un seul mot porte l’accent, et il change le sens : *I* didn’t say that (un autre l’a dit), I didn’t *say* that (je l’ai pensé).|كلمة واحدة تحمل النبر وتغيّر المعنى: *I* didn’t say that (قالها غيري)، I didn’t *say* that (فكرت فيها فقط).
t I didn’t say that.|Je n’ai pas dit ça.|لم أقل ذلك.
t That’s what I thought.|C’est bien ce que je pensais.|هذا ما ظننته.
t You did what?|Tu as fait quoi ?|فعلت ماذا؟
D A|I heard Moussa left the company.|J’ai entendu dire que Moussa avait quitté l’entreprise.|سمعت أن موسى ترك الشركة.
D B|Did he? When?|Ah bon ? Quand ça ?|حقًا؟ متى؟
D A|Last week. Or rather, two weeks ago.|La semaine dernière. Ou plutôt il y a deux semaines.|الأسبوع الماضي. أو بالأحرى قبل أسبوعين.
D B|To be honest, I’m not surprised.|Pour être honnête, cela ne m’étonne pas.|بصراحة لست متفاجئًا.
O Let me put it this way.
O What I mean is that we need help.
O I couldn’t agree more.
O To be honest, I’m not convinced.
C « She has moved. » Quelle relance est juste ?|«She has moved.» ما الرد الصحيح؟|Has she?|Did she has?|Is she?|On reprend l’auxiliaire *has*.|نعيد الفعل المساعد *has*.
C *I couldn’t agree more* veut dire…|*I couldn’t agree more* تعني…|Je suis tout à fait d’accord.;أوافق تمامًا.|Je ne suis pas d’accord.;لا أوافق.|Je ne peux plus accepter.;لم أعد أقبل.|Mot à mot : impossible d’être plus d’accord.|حرفيًا: لا يمكن أن أوافق أكثر.
Q It costs ten, or ___, twelve.|rather|other|instead|*or rather* = ou plutôt.|*or rather* تعني أو بالأحرى.
Q ___ of which, have you called him?|Speaking|Talking on|Saying|*Speaking of which* = à ce propos.|*Speaking of which* تعني بالمناسبة.
E In other words, it failed.|In other words, it failed.|In other worlds, it failed.|In all the words, it failed.|*words* = mots, *worlds* = mondes.|*words* كلمات و*worlds* عوالم.
W That’s what I thought;That is what I thought|Écrivez : « C’est bien ce que je pensais. »|اكتب: «هذا ما ظننته.»|*what I thought* : ordre normal.|*what I thought*: ترتيب عادي.
L c1m2-4|Les verbes à particule avancés|الأفعال المركبة المتقدمة
B Comprendre et employer les verbes à particule du travail et des médias.|أن تفهم وتستعمل الأفعال المركبة في العمل والإعلام.
S Au travail|في العمل
P Le même sens existe souvent avec un verbe latin, plus formel : *put off* = *postpone*.|غالبًا يوجد فعل لاتيني رسمي بالمعنى نفسه: *put off* تعني *postpone*.
t put off a meeting|reporter une réunion|يؤجل اجتماعًا
t carry out a survey|mener une enquête|يجري استطلاعًا
t deal with a complaint|traiter une réclamation|يعالج شكوى
S Dans les nouvelles|في الأخبار
P *Break out*, *break down*, *break up* : seule la particule change, et tout change.|*break out* و*break down* و*break up*: يتغير الحرف فيتغير المعنى كله.
t A fire broke out.|Un incendie s’est déclaré.|اندلع حريق.
t The car broke down.|La voiture est tombée en panne.|تعطلت السيارة.
t They called off the match.|Ils ont annulé le match.|ألغوا المباراة.
S Avec deux particules|مع حرفين
P Trois mots inséparables : le complément vient toujours après.|ثلاث كلمات لا تنفصل، والمفعول يأتي دائمًا بعدها.
t come up with an idea|trouver une idée|يبتكر فكرة
t put up with the noise|supporter le bruit|يتحمل الضجيج
t catch up with the others|rattraper les autres|يلحق بالآخرين
S Où mettre le complément ?|أين نضع المفعول؟
P Un pronom se met au milieu quand le verbe est séparable : *call it off*, jamais *call off it*.|يوضع الضمير في الوسط إذا كان الفعل منفصلًا: *call it off* وليس *call off it*.
t Let’s call it off.|Annulons-le.|لنلغِه.
t I’ll look into it.|Je vais me pencher là-dessus.|سأنظر في الأمر.
t Don’t put it off again.|Ne le reporte pas encore.|لا تؤجله مرة أخرى.
D A|The printer has broken down again.|L’imprimante est encore en panne.|تعطلت الطابعة مجددًا.
D B|I’ll look into it. Can we put off the meeting?|Je m’en occupe. Peut-on reporter la réunion ?|سأنظر في الأمر. هل يمكن تأجيل الاجتماع؟
D A|No, but we could come up with another solution.|Non, mais nous pourrions trouver une autre solution.|لا، لكن يمكننا إيجاد حل آخر.
D B|Fine. I can’t put up with these delays any more.|D’accord. Je ne supporte plus ces retards.|حسنًا. لم أعد أتحمل هذا التأخير.
O The car broke down on the way.
O I’ll look into it.
O She came up with a good idea.
O They called off the match.
Q The meeting was put ___ until Friday.|off|out|up|*put off* = reporter.|*put off* تعني التأجيل.
Q Who came up ___ this idea?|with|to|of|*come up with* = trouver.|*come up with* تعني ابتكار.
Q My car ___ down yesterday.|broke|cut|fell|*break down* = tomber en panne.|*break down* تعني التعطل.
Q The match? They called ___.|it off|off it|it of|Le pronom se met au milieu.|الضمير في الوسط.
C Que veut dire *put up with* ?|ما معنى *put up with*؟|supporter;يتحمل|construire;يبني|ranger;يرتب|*put up with* + quelque chose de pénible.|*put up with* مع شيء مزعج.
W I’ll look into it;I will look into it|Écrivez : « Je vais me pencher là-dessus. »|اكتب: «سأنظر في الأمر.»|*look into* = examiner.|*look into* تعني الفحص.
L c1m2-5|Réussir un entretien exigeant|النجاح في مقابلة صعبة
B Raconter un succès, parler d’une faiblesse et poser les bonnes questions.|أن تحكي نجاحًا وتتحدث عن نقطة ضعف وتطرح الأسئلة المناسبة.
S Raconter un succès|رواية نجاح
P Quatre temps : la situation, votre tâche, votre action, le résultat chiffré.|أربع خطوات: الموقف ومهمتك وما فعلته والنتيجة بالأرقام.
t I was in charge of ten people.|J’étais responsable de dix personnes.|كنت مسؤولًا عن عشرة أشخاص.
t We were running behind schedule.|Nous étions en retard sur le planning.|كنا متأخرين عن الجدول.
t As a result, we saved two weeks.|Résultat : nous avons gagné deux semaines.|ونتيجة لذلك وفّرنا أسبوعين.
S Parler d’une faiblesse|الحديث عن نقطة ضعف
P Choisissez une vraie limite, puis dites ce que vous faites pour progresser.|اختر نقطة حقيقية ثم قل ماذا تفعل لتتحسن.
t I used to find it hard to delegate.|J’avais autrefois du mal à déléguer.|كان يصعب عليّ التفويض.
t I’ve been working on it.|J’y travaille.|أعمل على تحسينه.
t I’ve learned to ask for help.|J’ai appris à demander de l’aide.|تعلمت طلب المساعدة.
S Se vendre sans se vanter|إبراز نفسك دون تفاخر
P Des faits plutôt que des adjectifs. *I have a proven record in…* reste factuel.|الوقائع أفضل من الصفات. عبارة *I have a proven record in…* تبقى واقعية.
t I have five years’ experience in sales.|J’ai cinq ans d’expérience dans la vente.|لدي خمس سنوات خبرة في المبيعات.
t I’m confident I can do the job.|Je suis certain de pouvoir faire ce travail.|أنا واثق من قدرتي على هذا العمل.
t What sets me apart is patience.|Ce qui me distingue, c’est la patience.|ما يميزني هو الصبر.
S Poser vos questions|طرح أسئلتك
P Gardez toujours deux questions. Elles montrent votre intérêt.|احتفظ دائمًا بسؤالين، فهما يُظهران اهتمامك.
t What would a typical day look like?|À quoi ressemblerait une journée type ?|كيف سيكون اليوم العادي؟
t How do you measure success?|Comment mesurez-vous la réussite ?|كيف تقيسون النجاح؟
t What are the next steps?|Quelles sont les prochaines étapes ?|ما الخطوات التالية؟
D A|Can you tell me about a difficult project?|Pouvez-vous me parler d’un projet difficile ?|هل يمكنك أن تحدثني عن مشروع صعب؟
D B|Last year, we were running behind schedule, so I reorganised the team.|L’an dernier, nous étions en retard, alors j’ai réorganisé l’équipe.|في العام الماضي كنا متأخرين فأعدت تنظيم الفريق.
D A|And what was the result?|Et quel a été le résultat ?|وما كانت النتيجة؟
D B|We delivered on time. What sets me apart is that I stay calm.|Nous avons livré à temps. Ce qui me distingue, c’est que je reste calme.|سلّمنا في الموعد. ما يميزني أنني أبقى هادئًا.
O I was in charge of ten people.
O I have five years’ experience in sales.
O I’ve learned to ask for help.
O What are the next steps?
Q I was ___ charge of the budget.|in|on|at|*in charge of* = responsable de.|*in charge of* تعني مسؤول عن.
Q What sets me ___ is my patience.|apart|away|aside of|*set apart* = distinguer.|*set apart* تعني التمييز.
Q I’ve been working ___ my French.|on|at it|in|*work on* = chercher à améliorer.|*work on* تعني العمل على التحسين.
C Quelle réponse convient sur une faiblesse ?|ما الجواب المناسب عن نقطة ضعف؟|I used to be shy, but I’ve taken a course.|I have no weaknesses.|I’m always late.|Une vraie limite, puis un progrès.|نقطة حقيقية ثم تحسّن.
R What would a typical day look like ?|Remettez dans l’ordre : « À quoi ressemblerait une journée type ? »|رتّب: «كيف سيكون اليوم العادي؟»|*what* + *would* + sujet + *look like*.|*what* ثم *would* ثم الفاعل ثم *look like*.
W What are the next steps?;What are the next steps|Écrivez : « Quelles sont les prochaines étapes ? »|اكتب: «ما الخطوات التالية؟»|Bonne question de fin d’entretien.|سؤال جيد لختام المقابلة.
T Surprisingly, few people complained.|Admittedly, the project is expensive.|What I mean is that we need help.|She came up with a good idea.|I was in charge of ten people.
XQ The report ___ with public health.|deals|treats|speaks|*deal with*.|نقول *deal with*.
XQ ___ decisions are never easy.|Such|So|Such a|*such* + pluriel.|*such* مع الجمع.
XQ “They won!” “___?”|Did they|Have won they|Do they won|On reprend l’auxiliaire du passé.|نعيد الفعل المساعد في الماضي.
XQ A fire broke ___ in the kitchen.|out|down|off|*break out* = se déclarer.|*break out* تعني الاندلاع.
XQ I can’t put up ___ this noise.|with|to|by|*put up with*.|نقول *put up with*.
XQ She is in charge ___ sales.|of|for|on|*in charge of*.|نقول *in charge of*.
XR What sets me apart is patience .|Remettez dans l’ordre : « Ce qui me distingue, c’est la patience. »|رتّب: «ما يميزني هو الصبر.»|*what sets me apart* est le sujet.|*what sets me apart* هي الفاعل.
XE Nevertheless, it is worth the effort.|Nevertheless, it is worth the effort.|Never mind, it is worth the effort.|Nevertheless, it was the effort.|*nevertheless* = néanmoins.|*nevertheless* تعني ومع ذلك.
XW In other words|Écrivez : « autrement dit ».|اكتب: «بعبارة أخرى».|Sert à reformuler.|لإعادة الصياغة.
M c2m2|C2|Classe C2 · Module 2|المستوى C2 · الوحدة 2|Registre, humour, précision et art de convaincre|المستويات اللغوية والفكاهة والدقة وفن الإقناع
L c2m2-1|Changer de registre|تغيير مستوى اللغة
B Dire la même chose à un ami, à un collègue et dans un texte officiel.|أن تقول الشيء نفسه لصديق ولزميل وفي نص رسمي.
S Trois niveaux pour une idée|ثلاثة مستويات لفكرة واحدة
P Le vocabulaire germanique est courant, le vocabulaire latin est formel : *ask*, *enquire*.|المفردات الجرمانية يومية واللاتينية رسمية: *ask* و*enquire*.
t Give me a shout.|Fais-moi signe. (familier)|أخبرني. (عامي)
t Please let me know.|Merci de me le dire. (neutre)|أرجو إخباري. (محايد)
t Kindly inform us of your decision.|Veuillez nous informer de votre décision. (formel)|يرجى إعلامنا بقراركم. (رسمي)
S Du courant au formel|من اليومي إلى الرسمي
P Apprenez les mots par paires. Dans un texte officiel, un seul mot familier suffit à gêner.|احفظ الكلمات أزواجًا. كلمة عامية واحدة تكفي لإفساد نص رسمي.
t to buy, to purchase|acheter (courant, formel)|يشتري (يومي، رسمي)
t to start, to commence|commencer (courant, formel)|يبدأ (يومي، رسمي)
t to end, to terminate|terminer (courant, formel)|ينهي (يومي، رسمي)
S Le familier à reconnaître|العامية التي يجب فهمها
P Vous les entendrez partout. Attendez d’être à l’aise avant de les employer.|ستسمعها في كل مكان. انتظر حتى تتقن السياق قبل استعمالها.
t I’m broke.|Je suis fauché.|أنا مفلس.
t It’s a rip-off.|C’est de l’arnaque.|هذا نصب.
t No worries.|Pas de souci.|لا مشكلة.
S Éviter le faux pas|تجنب الزلة
P Trop formel avec un ami paraît froid, trop familier avec un juge paraît insolent.|الرسمية الزائدة مع صديق تبدو باردة، والعامية مع قاضٍ تبدو وقحة.
t Would you be so kind as to wait?|Auriez-vous l’amabilité de patienter ?|هل تتفضل بالانتظار؟
t Hang on a second.|Attends une seconde.|انتظر لحظة.
t I regret to inform you that it is closed.|J’ai le regret de vous informer que c’est fermé.|يؤسفني إبلاغكم بأنه مغلق.
D A|I wrote “give me a shout” to the minister’s office.|J’ai écrit « fais-moi signe » au cabinet du ministre.|كتبت «give me a shout» إلى مكتب الوزير.
D B|Oh no. That’s far too casual.|Oh non. C’est beaucoup trop familier.|يا إلهي. هذا عامي جدًا.
D A|What should I have written?|Qu’aurais-je dû écrire ?|ماذا كان عليّ أن أكتب؟
D B|“Kindly inform us of your decision” would have been safer.|« Veuillez nous informer de votre décision » aurait été plus sûr.|كانت عبارة «Kindly inform us of your decision» أسلم.
O Kindly inform us of your decision.
O Would you be so kind as to wait?
O Hang on a second.
O I regret to inform you that it is closed.
C Quelle phrase va dans une lettre officielle ?|أي جملة تناسب رسالة رسمية؟|Kindly confirm receipt.|Give me a shout.|No worries!|*kindly* est formel.|*kindly* رسمية.
C Que veut dire *It’s a rip-off* ?|ما معنى *It’s a rip-off*؟|C’est de l’arnaque.;هذا نصب.|C’est déchiré.;إنه ممزق.|C’est gratuit.;إنه مجاني.|Familier : c’est beaucoup trop cher.|عامية: غالٍ جدًا دون وجه حق.
Q We would like to ___ your services. (formel)|purchase|grab|get hold|*purchase* est le mot formel.|*purchase* هي الكلمة الرسمية.
Q I ___ to inform you that we cannot accept.|regret|am sad|sorry|*I regret to inform you* : formule officielle.|*I regret to inform you* صيغة رسمية.
E Hang on a second.|Hang on a second.|Hang up a second.|Hand on a second.|*hang on* = attendre ; *hang up* = raccrocher.|*hang on* انتظر، و*hang up* أغلق الهاتف.
W Please let me know|Écrivez de façon neutre : « Merci de me le dire. »|اكتب بصيغة محايدة: «أرجو إخباري.»|*let me know* convient presque partout.|*let me know* تصلح في معظم المواقف.
L c2m2-2|Humour, ironie et litote|الفكاهة والسخرية والتلطيف
B Reconnaître quand un anglophone plaisante et y répondre.|أن تدرك متى يمزح المتحدث وكيف ترد.
S La litote|التقليل المقصود
P L’anglais britannique dit souvent moins pour faire comprendre plus.|كثيرًا ما تقول الإنجليزية البريطانية أقل لتُفهم أكثر.
t It’s a bit chilly. (minus ten degrees)|Il fait un peu frais. (moins dix degrés)|الجو بارد قليلًا. (عشر درجات تحت الصفر)
t He’s not the sharpest tool in the box.|Ce n’est pas une lumière.|ليس أذكى الناس.
t That went well. (after a disaster)|Ça s’est bien passé. (après un désastre)|سار ذلك جيدًا. (بعد كارثة)
S Repérer l’ironie|كشف السخرية
P Un mot positif, une situation négative, une voix plate : c’est de l’ironie.|كلمة إيجابية مع موقف سلبي وصوت رتيب: هذه سخرية.
t Great. Another meeting.|Super. Encore une réunion.|رائع. اجتماع آخر.
t Thanks a lot!|Merci bien ! (sincère ou fâché)|شكرًا جزيلًا! (صادق أو غاضب)
t Just what I needed.|Il ne manquait plus que ça.|هذا ما كان ينقصني.
S Plaisanter sans blesser|المزاح دون جرح
P Se moquer de soi est sans risque. On évite l’origine, le corps et la religion.|السخرية من النفس آمنة. ونتجنب الأصل والجسد والدين.
t I can’t cook to save my life.|Je suis nul en cuisine.|لا أجيد الطبخ إطلاقًا.
t I’m only joking.|Je plaisante.|أنا أمزح فقط.
t No offence.|Sans vouloir vous vexer.|دون إساءة.
S Répondre avec esprit|الرد بذكاء
P Une réponse courte suffit : *Fair enough*, *Touché*, *Very funny*.|يكفي رد قصير: *Fair enough* أو *Touché* أو *Very funny*.
t Fair enough.|Soit, c’est juste.|معك حق.
t Very funny.|Très drôle. (souvent ironique)|مضحك جدًا. (غالبًا بسخرية)
t You’re pulling my leg.|Tu me fais marcher.|أنت تمازحني.
D A|The car broke down, it rained, and I lost my phone.|La voiture est tombée en panne, il a plu et j’ai perdu mon téléphone.|تعطلت السيارة وأمطرت وفقدت هاتفي.
D B|So, a quiet day, then.|Une journée tranquille, donc.|إذن كان يومًا هادئًا.
D A|Very funny.|Très drôle.|مضحك جدًا.
D B|I’m only joking. Come in and have some tea.|Je plaisante. Entre prendre un thé.|أمزح فقط. ادخل واشرب الشاي.
O Great. Another meeting.
O You’re pulling my leg.
O Fair enough.
O I can’t cook to save my life.
C Il pleut sur votre pique-nique et l’on dit *Lovely weather!* C’est…|تمطر على نزهتكم ويقول أحدهم *Lovely weather!* هذا…|de l’ironie;سخرية|un compliment;مدح|une question;سؤال|Mot positif, situation négative.|كلمة إيجابية وموقف سلبي.
C *You’re pulling my leg* veut dire…|*You’re pulling my leg* تعني…|Tu me fais marcher.;أنت تمازحني.|Tu me fais mal.;أنت تؤلمني.|Tu m’aides.;أنت تساعدني.|Expression imagée : tu plaisantes.|تعبير مجازي: أنت تمزح.
Q I can’t sing to ___ my life.|save|keep|help|*to save my life* = même si ma vie en dépendait.|*to save my life* أي حتى لو توقفت حياتي على ذلك.
Q No ___, but your plan is risky.|offence|offend|defence|*No offence* prépare une critique.|*No offence* تمهّد لنقد.
E That went well.|That went well.|That went bell.|That sent well.|Selon le ton, sincère ou ironique.|حسب النبرة: صادق أو ساخر.
W I’m only joking;I’m just joking;I am only joking;I am just joking|Écrivez : « Je plaisante. »|اكتب: «أنا أمزح فقط.»|*only* ou *just* se place après *am*.|*only* أو *just* بعد *am*.
L c2m2-3|Précision et ambiguïté|الدقة والغموض
B Écrire des consignes et des accords sans double sens.|أن تكتب تعليمات واتفاقات دون معنى مزدوج.
S Un mot mal placé|كلمة في غير مكانها
P *Only* porte sur le mot qui suit. Déplacez-le et le sens change.|*only* تخص الكلمة التي تليها. إذا غيرت مكانها تغير المعنى.
t Only she knows the code.|Elle seule connaît le code.|هي وحدها تعرف الرمز.
t She knows only the code.|Elle ne connaît que le code.|لا تعرف إلا الرمز.
t We almost lost everything.|Nous avons failli tout perdre.|كدنا نفقد كل شيء.
S La virgule qui change tout|الفاصلة التي تغير كل شيء
P Sans virgules, on parle d’une partie du groupe. Avec virgules, on parle de tout le groupe.|دون فواصل نتحدث عن جزء من المجموعة، ومع الفواصل عن المجموعة كلها.
t The staff who arrived late were warned.|Les employés arrivés en retard ont été avertis. (certains)|حُذّر الموظفون الذين تأخروا. (بعضهم)
t The staff, who arrived late, were warned.|Les employés, arrivés en retard, ont été avertis. (tous)|حُذّر الموظفون، وقد تأخروا جميعًا. (كلهم)
t Let’s eat, Grandma!|On mange, mamie !|هيا نأكل يا جدتي!
S Shall, must, may dans un contrat|shall وmust وmay في العقود
P *Shall* fixe une obligation, *may* un droit, *may not* une interdiction.|*shall* للإلزام، و*may* للحق، و*may not* للمنع.
t The tenant shall pay monthly.|Le locataire paie chaque mois. (obligation)|يلتزم المستأجر بالدفع شهريًا.
t Either party may end the contract.|Chaque partie peut mettre fin au contrat.|يحق لأي طرف إنهاء العقد.
t This document may not be copied.|Ce document ne peut pas être copié.|لا يجوز نسخ هذه الوثيقة.
S Dates et quantités sans piège|تواريخ وكميات دون لبس
P 03/04 se lit différemment à Londres et à New York : écrivez le mois en lettres.|تُقرأ 03/04 بشكل مختلف في لندن ونيويورك: اكتب الشهر بالحروف.
t by 5 March at the latest|au plus tard le 5 mars|في 5 مارس على أبعد تقدير
t up to and including Friday|jusqu’à vendredi inclus|حتى يوم الجمعة ضمنًا
t at least ten days’ notice|un préavis d’au moins dix jours|إشعار قبل عشرة أيام على الأقل
D A|The contract says “payment by 03/04”. Is that March or April?|Le contrat dit « paiement avant le 03/04 ». C’est mars ou avril ?|يقول العقد «الدفع قبل 03/04». هل هو مارس أم أبريل؟
D B|Good question. It depends on who wrote it.|Bonne question. Cela dépend de qui l’a écrit.|سؤال جيد. يعتمد على من كتبه.
D A|Let’s write “3 April at the latest”.|Écrivons « le 3 avril au plus tard ».|لنكتب «3 أبريل على أبعد تقدير».
D B|Perfect. And add that either party may end it.|Parfait. Et ajoutez que chaque partie peut y mettre fin.|ممتاز. وأضف أنه يحق لأي طرف إنهاؤه.
O Only she knows the code.
O Either party may end the contract.
O We need at least ten days’ notice.
O We almost lost everything.
C *Only Ali saw the bird.* Que comprend-on ?|*Only Ali saw the bird.* ماذا نفهم؟|Ali seul l’a vu.;علي وحده رآه.|Ali n’a vu que l’oiseau.;لم ير علي إلا الطائر.|Ali l’a presque vu.;كاد علي يراه.|*only* porte sur *Ali*.|*only* تخص *Ali*.
Q The buyer ___ pay within thirty days. (contrat)|shall|might|would|Obligation dans un contrat : *shall*.|إلزام في العقد: *shall*.
Q Up to and ___ Sunday.|including|include|inclusive of it|*up to and including* = inclus.|*up to and including* تعني ضمنًا.
C *The students, who failed, were sad.* Qui a échoué ?|*The students, who failed, were sad.* من رسب؟|Tous les étudiants;كل الطلاب|Certains étudiants;بعض الطلاب|Personne;لا أحد|Avec les virgules, on parle de tout le groupe.|مع الفواصل نتحدث عن المجموعة كلها.
R Either party may end the contract .|Remettez dans l’ordre : « Chaque partie peut mettre fin au contrat. »|رتّب: «يحق لأي طرف إنهاء العقد.»|*either party* + *may*.|*either party* ثم *may*.
W We almost lost everything;We nearly lost everything|Écrivez : « Nous avons failli tout perdre. »|اكتب: «كدنا نفقد كل شيء.»|*almost* se place avant le verbe.|*almost* قبل الفعل.
L c2m2-4|L’art du discours|فن الخطابة
B Ouvrir, captiver et conclure un discours en anglais.|أن تفتتح خطابًا وتشد الجمهور وتختمه بالإنجليزية.
S Capter l’attention|جذب الانتباه
P Une histoire, une question ou un chiffre : jamais *My name is…* en premier.|قصة أو سؤال أو رقم، ولا تبدأ أبدًا بـ *My name is…*
t Picture this.|Imaginez la scène.|تخيلوا هذا.
t What if I told you that it is possible?|Et si je vous disais que c’est possible ?|ماذا لو قلت لكم إن ذلك ممكن؟
t Ten years ago, this was a desert.|Il y a dix ans, c’était un désert.|قبل عشر سنوات كان هذا صحراء.
S Le rythme par trois|إيقاع الثلاثة
P Trois éléments de même forme restent en mémoire.|ثلاثة عناصر بالصيغة نفسها تبقى في الذاكرة.
t We listened, we learned, we acted.|Nous avons écouté, appris, agi.|استمعنا وتعلمنا وعملنا.
t It is simple, fair and fast.|C’est simple, juste et rapide.|إنه بسيط وعادل وسريع.
t not for me, but for you|non pour moi, mais pour vous|ليس من أجلي بل من أجلكم
S Le contraste|التضاد
P Opposez deux idées dans la même structure : la phrase devient facile à retenir.|قابل بين فكرتين بالبنية نفسها فتصبح الجملة سهلة الحفظ.
t The problem is big, but our will is bigger.|Le problème est grand, mais notre volonté l’est plus encore.|المشكلة كبيرة لكن إرادتنا أكبر.
t We cannot change the past, but we can shape the future.|On ne peut pas changer le passé, mais on peut façonner l’avenir.|لا نستطيع تغيير الماضي لكن يمكننا صنع المستقبل.
t The more we share, the more we have.|Plus nous partageons, plus nous avons.|كلما شاركنا أكثر ملكنا أكثر.
S Conclure et remercier|الختام والشكر
P Revenez à votre première image, appelez à agir, puis taisez-vous deux secondes.|عد إلى صورتك الأولى وادعُ إلى العمل ثم اصمت ثانيتين.
t Let me leave you with one thought.|Je vous laisse sur une pensée.|أترككم مع فكرة واحدة.
t The time to act is now.|C’est maintenant qu’il faut agir.|حان وقت العمل الآن.
t I’m happy to take your questions.|Je répondrai volontiers à vos questions.|يسعدني الرد على أسئلتكم.
D A|How did you start your speech?|Comment as-tu commencé ton discours ?|كيف بدأت خطابك؟
D B|With a story: “Picture this. A girl walks ten kilometres to school.”|Par une histoire : « Imaginez. Une fille marche dix kilomètres pour aller à l’école. »|بقصة: «تخيلوا. فتاة تمشي عشرة كيلومترات إلى المدرسة.»
D A|Powerful. And how did you end?|C’est fort. Et comment as-tu fini ?|مؤثر. وكيف ختمت؟
D B|I came back to the girl, and I said: “The time to act is now.”|Je suis revenu à la fille et j’ai dit : « C’est maintenant qu’il faut agir. »|عدت إلى الفتاة وقلت: «حان وقت العمل الآن.»
O We listened, we learned, we acted.
O The more we share, the more we have.
O Let me leave you with one thought.
O The time to act is now.
Q The more you practise, ___ you become.|the better|better|the best|*the more…, the better…*.|كلما… كان أفضل: *the more…, the better…*.
C Quelle ouverture est la plus forte ?|أي افتتاح أقوى؟|Picture this: a village without water.|My name is Paul and I’m nervous.|Sorry, this will be long.|Une image parle plus qu’une excuse.|الصورة أبلغ من الاعتذار.
C Quelle phrase suit le rythme par trois ?|أي جملة تتبع إيقاع الثلاثة؟|It is simple, fair and fast.|It is simple and quickly.|It is a simple thing.|Trois adjectifs de même forme.|ثلاث صفات بالصيغة نفسها.
Q I’m happy to ___ your questions.|take|make|do|*take questions* = répondre aux questions.|*take questions* تعني الرد على الأسئلة.
R The time to act is now .|Remettez dans l’ordre : « C’est maintenant qu’il faut agir. »|رتّب: «حان وقت العمل الآن.»|*the time to act* est le sujet.|*the time to act* هي الفاعل.
W Let me leave you with one thought|Écrivez : « Je vous laisse sur une pensée. »|اكتب: «أترككم مع فكرة واحدة.»|*let me* + verbe nu.|*let me* مع الفعل المجرد.
T Kindly inform us of your decision.|You’re pulling my leg.|Either party may end the contract.|The more we share, the more we have.
XQ I ___ to inform you that the office is closed.|regret|sorry|am regret|Formule officielle.|صيغة رسمية.
XC Que veut dire *Fair enough* ?|ما معنى *Fair enough*؟|Soit, c’est juste.;معك حق.|C’est assez loin.;هذا بعيد بما يكفي.|Il fait beau.;الجو جميل.|On accepte l’argument de l’autre.|نقبل حجة الآخر.
XQ I can’t dance to ___ my life.|save|keep|win|Expression figée.|عبارة ثابتة.
XQ The tenant ___ not sublet the flat. (contrat)|may|can be|is|Interdiction : *may not*.|منع: *may not*.
XQ We need ___ least a week.|at|in|on|*at least* = au moins.|*at least* تعني على الأقل.
XQ The earlier we start, ___ we finish.|the sooner|sooner|the soonest|*the* + comparatif, deux fois.|*the* مع صيغة المقارنة مرتين.
XR Only she knows the code .|Remettez dans l’ordre : « Elle seule connaît le code. »|رتّب: «هي وحدها تعرف الرمز.»|*only* juste devant *she*.|*only* مباشرة قبل *she*.
XE Just what I needed.|Just what I needed.|Just what I need it.|Just want I needed.|Souvent ironique.|غالبًا بسخرية.
XW The time to act is now|Écrivez : « C’est maintenant qu’il faut agir. »|اكتب: «حان وقت العمل الآن.»|Une phrase courte pour conclure.|جملة قصيرة للختام.`);

;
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

;
// Parcours métiers : commerce, voyage, transfert d'argent. Même format que cours-a1.js.
window.COURS = window.COURS || [];
COURS.push({
  id: 'commerce', niv: 'pro', titre: ['Commerce et vente', 'التجارة والبيع'],
  sous: ['Accueillir, conseiller et encaisser un client étranger', 'استقبال زبون أجنبي ونصحه وقبض الثمن'],
  lecons: [
  { id: 'commerce-1', titre: ['Accueillir et montrer un produit', 'استقبال الزبون وعرض المنتج'],
    but: ['Accueillir un client et décrire ce que vous vendez.', 'أن تستقبل زبونًا وتصف ما تبيعه.'],
    sec: [
      { h: ['Les premiers mots', 'الكلمات الأولى'],
        p: ['Commencez par *Welcome!* puis *Can I help you?* Le client répond souvent *I’m just looking* : il regarde seulement. Laissez-le tranquille avec *Take your time*.', 'ابدأ بـ *Welcome!* ثم *Can I help you?* كثيرًا ما يجيب الزبون *I’m just looking* أي «أتفرج فقط». قل له *Take your time*.'],
        t: [['Welcome!', ['Bienvenue !', 'أهلًا وسهلًا!']], ['What are you looking for?', ['Que cherchez-vous ?', 'عمّ تبحث؟']], ['I’m just looking.', ['Je regarde seulement.', 'أتفرج فقط.']], ['Take your time.', ['Prenez votre temps.', 'خذ وقتك.']]] },
      { h: ['Tailles et couleurs', 'المقاسات والألوان'],
        p: ['La couleur se place avant le nom et ne prend pas de *s* : *two red dresses*. Pour un vêtement, la taille se dit *size*.', 'يأتي اللون قبل الاسم ولا يأخذ *s*: *two red dresses*. ومقاس الملابس هو *size*.'],
        t: [['small, medium, large', ['petit, moyen, grand', 'صغير، متوسط، كبير']], ['What size do you need?', ['Quelle taille vous faut-il ?', 'ما المقاس الذي تحتاجه؟']], ['We have it in blue.', ['Nous l’avons en bleu.', 'لدينا باللون الأزرق.']], ['You can try it on.', ['Vous pouvez l’essayer.', 'يمكنك تجربته.']]] },
      { h: ['Dire ce qui est disponible', 'قول ما هو متوفر'],
        p: ['Deux expressions à connaître : *in stock* = disponible, *out of stock* = épuisé. Proposez toujours une solution après un « non ».', 'عبارتان مهمتان: *in stock* متوفر، و*out of stock* نفد. اقترح دائمًا حلًا بعد «لا».'],
        t: [['It’s in stock.', ['C’est disponible.', 'إنه متوفر.']], ['Sorry, it’s out of stock.', ['Désolé, c’est épuisé.', 'آسف، لقد نفد.']], ['I can order it for you.', ['Je peux vous le commander.', 'يمكنني طلبه لك.']], ['Come back on Thursday.', ['Revenez jeudi.', 'عد يوم الخميس.']]] }],
    dialogue: [['A', 'Welcome! What are you looking for?', ['Bienvenue ! Que cherchez-vous ?', 'أهلًا! عمّ تبحثين؟']], ['B', 'I need a dress for a wedding.', ['Il me faut une robe pour un mariage.', 'أحتاج إلى فستان لحفل زفاف.']], ['A', 'What size do you need?', ['Quelle taille ?', 'ما المقاس؟']], ['B', 'Medium, please. Do you have it in green?', ['Moyenne. L’avez-vous en vert ?', 'متوسط من فضلك. هل لديكم باللون الأخضر؟']], ['A', 'Yes, we do. You can try it on.', ['Oui. Vous pouvez l’essayer.', 'نعم. يمكنك تجربته.']]],
    oral: ['Can I help you?', 'What size do you need?', 'You can try it on.', 'I can order it for you.'],
    exo: [
      { q: ['Le client dit *I’m just looking*. Vous répondez :', 'يقول الزبون *I’m just looking*. تجيب:'], o: ['Take your time.', 'Buy it now.', 'Look at me.'], w: ['Accueillant, sans insister.', 'ترحيب دون إلحاح.'] },
      { q: 'two ___ dresses', o: ['red', 'reds'], w: ['La couleur est invariable.', 'اللون لا يتغير.'] },
      { ecoute: 'Sorry, it’s out of stock.', o: [['C’est épuisé', 'لقد نفد'], ['C’est disponible', 'إنه متوفر'], ['C’est cher', 'إنه غالٍ']], w: ['*out of stock* = épuisé.', '*out of stock* تعني نفد.'] },
      { ordre: 'What size do you need ?', q: ['« Quelle taille vous faut-il ? »', '«ما المقاس الذي تحتاجه؟»'], w: ['*What size* + *do you need*.', '*What size* ثم *do you need*.'] },
      { ecrit: ['Welcome'], q: ['Écrivez « Bienvenue ».', 'اكتب «أهلًا وسهلًا».'], w: ['Un seul *l* : *Welcome*.', 'حرف *l* واحد: *Welcome*.'] }] },
  { id: 'commerce-2', titre: ['Prix, paiement et problèmes', 'السعر والدفع والمشاكل'],
    but: ['Annoncer un prix, encaisser et gérer une réclamation.', 'أن تذكر السعر وتقبض الثمن وتعالج شكوى.'],
    sec: [
      { h: ['Annoncer le prix', 'ذكر السعر'],
        p: ['*It’s* pour un article, *they’re* pour plusieurs. Le total : *That’s … in total*. Une remise se dit *a discount*.', 'نقول *It’s* لشيء واحد و*they’re* لعدة أشياء. والمجموع *That’s … in total*. والتخفيض *a discount*.'],
        t: [['It’s twenty dollars.', ['C’est vingt dollars.', 'عشرون دولارًا.']], ['That’s sixty in total.', ['Ça fait soixante au total.', 'المجموع ستون.']], ['I can give you a discount.', ['Je peux vous faire une remise.', 'يمكنني أن أعطيك تخفيضًا.']], ['It’s a fixed price.', ['C’est un prix fixe.', 'السعر ثابت.']]] },
      { h: ['Encaisser', 'قبض الثمن'],
        p: ['Pour le moyen de paiement : *by card*, mais *in cash*. Retenez la différence de préposition.', 'لطريقة الدفع: *by card* لكن *in cash*. انتبه إلى اختلاف حرف الجر.'],
        t: [['How would you like to pay?', ['Comment voulez-vous payer ?', 'كيف تريد أن تدفع؟']], ['in cash', ['en espèces', 'نقدًا']], ['by card', ['par carte', 'بالبطاقة']], ['by mobile money', ['par mobile money', 'عبر الهاتف']], ['Here is your receipt.', ['Voici votre reçu.', 'تفضل الإيصال.']]] },
      { h: ['Un client mécontent', 'زبون غير راضٍ'],
        p: ['Trois temps : s’excuser, comprendre, proposer. *I’m sorry about that. What’s the problem? I can exchange it.* *Refund* = rembourser, *exchange* = échanger.', 'ثلاث خطوات: اعتذر، افهم، اقترح. *I’m sorry about that. What’s the problem? I can exchange it.* و*refund* إرجاع المال، و*exchange* استبدال.'],
        t: [['I’m sorry about that.', ['Je suis désolé.', 'أعتذر عن ذلك.']], ['It doesn’t work.', ['Ça ne marche pas.', 'إنه لا يعمل.']], ['I can exchange it.', ['Je peux l’échanger.', 'يمكنني استبداله.']], ['Do you have the receipt?', ['Avez-vous le reçu ?', 'هل لديك الإيصال؟']]] }],
    dialogue: [['A', 'How would you like to pay?', ['Comment voulez-vous payer ?', 'كيف تريد أن تدفع؟']], ['B', 'In cash. Can I have a discount?', ['En espèces. Puis-je avoir une remise ?', 'نقدًا. هل يمكنني الحصول على تخفيض؟']], ['A', 'If you buy two, yes.', ['Si vous en achetez deux, oui.', 'إذا اشتريت اثنين، نعم.']], ['B', 'OK, I’ll take two.', ['D’accord, j’en prends deux.', 'حسنًا، سآخذ اثنين.']], ['A', 'Thank you. Here is your receipt.', ['Merci. Voici votre reçu.', 'شكرًا. تفضل الإيصال.']]],
    oral: ['How would you like to pay?', 'Here is your receipt.', 'I am sorry about that.', 'I can give you a discount.'],
    exo: [
      { q: 'I’d like to pay ___ cash.', o: ['in', 'by', 'with the'], w: ['*in cash*, *by card*.', '*in cash* و*by card*.'] },
      { q: ['*a refund* :', '*a refund*:'], o: [['un remboursement', 'إرجاع المال'], ['un reçu', 'إيصال'], ['un refus', 'رفض']], w: ['*receipt* = reçu.', '*receipt* هو الإيصال.'] },
      { ecoute: 'It doesn’t work.', o: [['Ça ne marche pas', 'إنه لا يعمل'], ['Je ne travaille pas', 'أنا لا أعمل'], ['C’est du travail', 'إنه عمل']], w: ['Pour un objet, *work* = fonctionner.', 'مع الأشياء تعني *work* يشتغل.'] },
      { ordre: 'Here is your receipt', q: ['« Voici votre reçu. »', '«تفضل الإيصال.»'], w: ['*Here is* + objet.', '*Here is* ثم الشيء.'] },
      { ecrit: ['a discount', 'discount'], q: ['Écrivez « une remise ».', 'اكتب «تخفيض».'], w: ['*a discount*.', '*a discount*.'] }] }],
  examen: [
    { q: 'What ___ are you looking for?', o: ['size', 'time', 'old'] }, { q: 'You can try it ___.', o: ['on', 'in', 'at'] }, { q: 'She paid ___ card.', o: ['by', 'in', 'on'] },
    { q: ['*It’s a fixed price* veut dire :', '*It’s a fixed price* تعني:'], o: [['On ne négocie pas', 'لا مساومة'], ['Il y a une remise', 'يوجد تخفيض'], ['C’est réparé', 'تم إصلاحه']] },
    { ecoute: 'That’s forty in total.', o: ['40', '14', '400'] }, { ordre: 'I can order it for you', q: ['« Je peux vous le commander. »', '«يمكنني طلبه لك.»'] }],
  examenOral: ['Welcome! Can I help you?', 'How would you like to pay?', 'I can exchange it.', 'Sorry, it is out of stock.']
}, {
  id: 'voyage', niv: 'pro', titre: ['Voyage', 'السفر'],
  sous: ['Aéroport, frontière et imprévus', 'المطار والحدود والمواقف المفاجئة'],
  lecons: [
  { id: 'voyage-1', titre: ['À l’aéroport', 'في المطار'],
    but: ['Vous enregistrer et trouver votre porte.', 'أن تسجّل للرحلة وتجد بوابتك.'],
    sec: [
      { h: ['Les mots de l’aéroport', 'كلمات المطار'],
        p: ['Lisez ces mots sur les panneaux. *Boarding pass* est la carte d’embarquement, *gate* la porte. *Delayed* = retardé, *cancelled* = annulé.', 'ستقرأ هذه الكلمات على اللوحات. *boarding pass* بطاقة الصعود، و*gate* البوابة. *delayed* متأخرة، و*cancelled* ملغاة.'],
        t: [['a flight', ['un vol', 'رحلة جوية']], ['the gate', ['la porte', 'البوابة']], ['a boarding pass', ['une carte d’embarquement', 'بطاقة الصعود']], ['luggage', ['les bagages', 'الأمتعة']], ['delayed', ['retardé', 'متأخرة']], ['cancelled', ['annulé', 'ملغاة']]] },
      { h: ['À l’enregistrement', 'عند تسجيل الرحلة'],
        p: ['*Luggage* ne se compte pas : *two bags*, jamais « two luggages ». On vous demandera *window or aisle* : hublot ou couloir.', 'كلمة *luggage* لا تُعدّ: قل *two bags* وليس «two luggages». وسيسألونك *window or aisle*: النافذة أم الممر.'],
        t: [['Can I see your passport?', ['Puis-je voir votre passeport ?', 'هل يمكنني رؤية جواز سفرك؟']], ['I have two bags.', ['J’ai deux sacs.', 'لدي حقيبتان.']], ['a window seat', ['une place côté hublot', 'مقعد بجانب النافذة']], ['an aisle seat', ['une place côté couloir', 'مقعد بجانب الممر']]] },
      { h: ['Demander son chemin', 'السؤال عن الطريق'],
        p: ['Une seule structure suffit : *Where is… ?* au singulier, *Where are…?* au pluriel.', 'تكفيك صيغة واحدة: *Where is…?* للمفرد، و*Where are…?* للجمع.'],
        t: [['Where is gate twelve?', ['Où est la porte douze ?', 'أين البوابة اثنا عشر؟']], ['Where are the toilets?', ['Où sont les toilettes ?', 'أين دورات المياه؟']], ['Is the flight on time?', ['Le vol est-il à l’heure ?', 'هل الرحلة في موعدها؟']]] }],
    dialogue: [['A', 'Good morning. Can I see your passport?', ['Bonjour. Votre passeport ?', 'صباح الخير. هل يمكنني رؤية جواز سفرك؟']], ['B', 'Here it is. I have one bag.', ['Le voici. J’ai un sac.', 'تفضلي. لدي حقيبة واحدة.']], ['A', 'Would you like a window seat or an aisle seat?', ['Hublot ou couloir ?', 'النافذة أم الممر؟']], ['B', 'A window seat, please. Is the flight on time?', ['Hublot. Le vol est-il à l’heure ?', 'النافذة من فضلك. هل الرحلة في موعدها؟']], ['A', 'Yes. Go to gate seven.', ['Oui. Allez à la porte sept.', 'نعم. اذهب إلى البوابة سبعة.']]],
    oral: ['Where is the gate, please?', 'I have two bags.', 'A window seat, please.', 'Is the flight on time?'],
    exo: [
      { q: 'I have two ___.', o: ['bags', 'luggages', 'luggage'], w: ['*luggage* ne se compte pas.', '*luggage* لا تُعدّ.'] },
      { q: ['Le panneau indique *delayed* :', 'اللوحة تعرض *delayed*:'], o: [['Le vol est en retard', 'الرحلة متأخرة'], ['Le vol est annulé', 'الرحلة ملغاة'], ['Le vol part maintenant', 'الرحلة تقلع الآن']], w: ['*cancelled* = annulé.', '*cancelled* تعني ملغاة.'] },
      { ecoute: 'Your flight is at gate thirty.', o: ['Gate 30', 'Gate 13', 'Gate 3'], w: ['*thirty* = 30, *thirteen* = 13.', '*thirty* هي 30.'] },
      { ordre: 'Where are the toilets ?', q: ['« Où sont les toilettes ? »', '«أين دورات المياه؟»'], w: ['Pluriel : *are*.', 'جمع: *are*.'] },
      { ecrit: ['a flight', 'flight'], q: ['Écrivez « un vol » (avion).', 'اكتب «رحلة جوية».'], w: ['*a flight*.', '*a flight*.'] }] },
  { id: 'voyage-2', titre: ['À la frontière et en cas de souci', 'على الحدود وعند المشاكل'],
    but: ['Répondre à un agent et demander de l’aide.', 'أن تجيب موظف الحدود وتطلب المساعدة.'],
    sec: [
      { h: ['Les questions de l’agent', 'أسئلة الموظف'],
        p: ['Répondez court et vrai. *What’s the purpose of your visit?* demande le but du voyage : *I’m here on business* ou *I’m visiting family*.', 'أجب باختصار وصدق. *What’s the purpose of your visit?* تسأل عن سبب الزيارة: *I’m here on business* أو *I’m visiting family*.'],
        t: [['What’s the purpose of your visit?', ['Quel est le but de votre visite ?', 'ما سبب زيارتك؟']], ['I’m here on business.', ['Je suis ici pour affaires.', 'أنا هنا للعمل.']], ['I’m visiting family.', ['Je rends visite à ma famille.', 'أزور عائلتي.']], ['I’m staying for one week.', ['Je reste une semaine.', 'سأبقى أسبوعًا.']]] },
      { h: ['Quand quelque chose ne va pas', 'عندما تحدث مشكلة'],
        p: ['Le passé simple suffit : *I lost my bag*. *Lost* sert aussi à dire que l’on est perdu : *I’m lost*.', 'يكفيك الماضي: *I lost my bag*. و*lost* تعني أيضًا أنك تائه: *I’m lost*.'],
        t: [['I lost my passport.', ['J’ai perdu mon passeport.', 'فقدت جواز سفري.']], ['I missed my flight.', ['J’ai raté mon vol.', 'فاتتني رحلتي.']], ['I’m lost.', ['Je suis perdu.', 'أنا تائه.']], ['My bag didn’t arrive.', ['Mon sac n’est pas arrivé.', 'لم تصل حقيبتي.']]] },
      { h: ['Demander de l’aide', 'طلب المساعدة'],
        p: ['Pour une urgence, une phrase courte et forte : *I need help!* Sinon, plus poli : *Could you help me, please?*', 'في الطوارئ جملة قصيرة وقوية: *I need help!* وإلا فالأكثر أدبًا: *Could you help me, please?*'],
        t: [['I need help!', ['J’ai besoin d’aide !', 'أحتاج إلى مساعدة!']], ['Call the police, please.', ['Appelez la police, s’il vous plaît.', 'اتصل بالشرطة من فضلك.']], ['I need a doctor.', ['J’ai besoin d’un médecin.', 'أحتاج إلى طبيب.']], ['Where is the embassy?', ['Où est l’ambassade ?', 'أين السفارة؟']]] }],
    dialogue: [['A', 'What’s the purpose of your visit?', ['Quel est le but de votre visite ?', 'ما سبب زيارتك؟']], ['B', 'I’m here on business.', ['Je suis ici pour affaires.', 'أنا هنا للعمل.']], ['A', 'How long are you staying?', ['Combien de temps restez-vous ?', 'كم ستبقى؟']], ['B', 'I’m staying for one week.', ['Je reste une semaine.', 'سأبقى أسبوعًا.']], ['A', 'Where are you staying?', ['Où logez-vous ?', 'أين ستقيم؟']], ['B', 'At the Palm Hotel.', ['À l’hôtel Palm.', 'في فندق بالم.']]],
    oral: ['I am here on business.', 'I am staying for one week.', 'I lost my passport.', 'Could you help me, please?'],
    exo: [
      { q: 'I’m here ___ business.', o: ['on', 'in', 'at'], w: ['Bloc fixe : *on business*.', 'عبارة ثابتة: *on business*.'] },
      { q: ['*I missed my flight* :', '*I missed my flight*:'], o: [['J’ai raté mon vol', 'فاتتني رحلتي'], ['Mon vol me manque', 'أشتاق إلى رحلتي'], ['J’ai pris mon vol', 'أخذت رحلتي']], w: ['*miss* = rater un transport.', '*miss* تعني أن يفوتك النقل.'] },
      { ecoute: 'How long are you staying?', o: [['La durée du séjour', 'مدة الإقامة'], ['Le lieu du séjour', 'مكان الإقامة'], ['Le but du séjour', 'سبب الزيارة']], w: ['*How long* = combien de temps.', '*How long* للمدة.'] },
      { ordre: 'My bag didn’t arrive', q: ['« Mon sac n’est pas arrivé. »', '«لم تصل حقيبتي.»'], w: ['Après *didn’t*, verbe simple.', 'بعد *didn’t* فعل بسيط.'] },
      { ecrit: ['I need help'], q: ['Écrivez : « J’ai besoin d’aide ».', 'اكتب: «أحتاج إلى مساعدة».'], w: ['*I need help*, sans article.', '*I need help* دون أداة.'] }] }],
  examen: [
    { q: 'Where ___ gate nine?', o: ['is', 'are', 'does'] }, { q: 'I’m staying ___ five days.', o: ['for', 'since', 'at'] }, { q: ['*an aisle seat* :', '*an aisle seat*:'], o: [['côté couloir', 'بجانب الممر'], ['côté hublot', 'بجانب النافذة'], ['une île', 'جزيرة']] },
    { ecoute: 'The flight is cancelled.', o: [['Vol annulé', 'رحلة ملغاة'], ['Vol à l’heure', 'رحلة في موعدها'], ['Vol retardé', 'رحلة متأخرة']] }, { ordre: 'I lost my passport', q: ['« J’ai perdu mon passeport. »', '«فقدت جواز سفري.»'] }, { q: 'I’m visiting ___.', o: ['family', 'the family of me', 'families my'] }],
  examenOral: ['Is the flight on time?', 'I am visiting family.', 'My bag didn’t arrive.', 'Where is the embassy?']
}, {
  id: 'transfert', niv: 'pro', titre: ['Transfert d’argent', 'تحويل الأموال'],
  sous: ['Servir un client anglophone au guichet', 'خدمة زبون يتكلم الإنجليزية في الشباك'],
  lecons: [
  { id: 'transfert-1', titre: ['Envoyer de l’argent', 'إرسال المال'],
    but: ['Prendre une demande d’envoi sans erreur.', 'أن تستقبل طلب إرسال دون خطأ.'],
    sec: [
      { h: ['Les mots du guichet', 'كلمات الشباك'],
        p: ['*Send* = envoyer, *receive* = recevoir. L’expéditeur est *the sender*, le bénéficiaire *the receiver*. *Fee* désigne les frais.', '*send* يرسل، و*receive* يستلم. المرسل *the sender*، والمستلم *the receiver*. والرسوم هي *fee*.'],
        t: [['to send money', ['envoyer de l’argent', 'إرسال المال']], ['the sender', ['l’expéditeur', 'المرسل']], ['the receiver', ['le bénéficiaire', 'المستلم']], ['the amount', ['le montant', 'المبلغ']], ['the fee', ['les frais', 'الرسوم']]] },
      { h: ['Les questions à poser', 'الأسئلة المطلوبة'],
        p: ['Posez-les toujours dans le même ordre : montant, pays, nom du bénéficiaire. Pour l’orthographe d’un nom : *Can you spell it, please?*', 'اطرحها دائمًا بالترتيب نفسه: المبلغ، البلد، اسم المستلم. ولكتابة الاسم: *Can you spell it, please?*'],
        t: [['How much would you like to send?', ['Combien voulez-vous envoyer ?', 'كم تريد أن ترسل؟']], ['Which country?', ['Quel pays ?', 'أي بلد؟']], ['What is the receiver’s full name?', ['Quel est le nom complet du bénéficiaire ?', 'ما الاسم الكامل للمستلم؟']], ['Can I see your ID, please?', ['Votre pièce d’identité, s’il vous plaît ?', 'بطاقة هويتك من فضلك؟']]] },
      { h: ['Confirmer avant de valider', 'التأكيد قبل التنفيذ'],
        p: ['Relisez à voix haute : c’est votre meilleure protection contre l’erreur. *Let me check* annonce la vérification, *Is that correct?* demande l’accord.', 'أعد القراءة بصوت عالٍ: هذه أفضل حماية من الخطأ. *Let me check* للتحقق، و*Is that correct?* لطلب الموافقة.'],
        t: [['Let me check.', ['Laissez-moi vérifier.', 'دعني أتحقق.']], ['Is that correct?', ['Est-ce exact ?', 'هل هذا صحيح؟']], ['Please sign here.', ['Signez ici, s’il vous plaît.', 'وقّع هنا من فضلك.']], ['Keep your receipt.', ['Gardez votre reçu.', 'احتفظ بالإيصال.']]] }],
    dialogue: [['A', 'Good morning. I’d like to send money to Ghana.', ['Bonjour. Je voudrais envoyer de l’argent au Ghana.', 'صباح الخير. أريد إرسال المال إلى غانا.']], ['B', 'Of course. How much would you like to send?', ['Bien sûr. Combien ?', 'بالطبع. كم تريد أن ترسل؟']], ['A', 'Two hundred dollars. How much is the fee?', ['Deux cents dollars. Quels sont les frais ?', 'مئتي دولار. كم الرسوم؟']], ['B', 'Let me check. What is the receiver’s full name?', ['Je vérifie. Le nom complet du bénéficiaire ?', 'دعني أتحقق. ما الاسم الكامل للمستلم؟']], ['A', 'Kwame Mensah.', ['Kwame Mensah.', 'كوامي منساه.']], ['B', 'Can you spell it, please?', ['Pouvez-vous l’épeler ?', 'هل يمكنك تهجئته من فضلك؟']]],
    oral: ['How much would you like to send?', 'Can I see your ID, please?', 'Is that correct?', 'Please sign here.'],
    exo: [
      { q: ['*the receiver* est :', '*the receiver* هو:'], o: [['celui qui reçoit', 'من يستلم'], ['celui qui envoie', 'من يرسل'], ['le reçu', 'الإيصال']], w: ['*sender* = expéditeur.', '*sender* هو المرسل.'] },
      { q: 'How ___ would you like to send?', o: ['much', 'many', 'long'], w: ['L’argent ne se compte pas : *much*.', 'المال لا يُعدّ: *much*.'] },
      { ecoute: 'three hundred and fifty', o: ['350', '315', '3050'], w: ['*fifty* = 50.', '*fifty* هي 50.'] },
      { ordre: 'Can I see your ID ?', q: ['« Puis-je voir votre pièce d’identité ? »', '«هل يمكنني رؤية بطاقة هويتك؟»'], w: ['*Can I* + verbe simple.', '*Can I* ثم فعل بسيط.'] },
      { ecrit: ['the amount', 'amount'], q: ['Écrivez « le montant ».', 'اكتب «المبلغ».'], w: ['*the amount*.', '*the amount*.'] }] },
  { id: 'transfert-2', titre: ['Retirer, corriger, protéger', 'السحب والتصحيح والحماية'],
    but: ['Gérer un retrait, un code erroné et un risque d’arnaque.', 'أن تعالج سحبًا أو رمزًا خاطئًا أو محاولة احتيال.'],
    sec: [
      { h: ['Le retrait', 'السحب'],
        p: ['Le client dit *I’m here to collect money*. Demandez le code et la pièce d’identité. Comptez toujours devant lui.', 'يقول الزبون *I’m here to collect money*. اطلب الرمز وبطاقة الهوية. وعدّ المال دائمًا أمامه.'],
        t: [['I’m here to collect money.', ['Je viens retirer de l’argent.', 'جئت لاستلام المال.']], ['What is the transfer code?', ['Quel est le code du transfert ?', 'ما رمز التحويل؟']], ['Please count the money.', ['Comptez l’argent, s’il vous plaît.', 'عدّ المال من فضلك.']]] },
      { h: ['Quand ça bloque', 'عندما توجد مشكلة'],
        p: ['Dites ce qui se passe, puis ce que le client peut faire. *The code is not valid. Please call the sender.*', 'قل ما المشكلة ثم ما يمكن للزبون فعله. *The code is not valid. Please call the sender.*'],
        t: [['The code is not valid.', ['Le code n’est pas valable.', 'الرمز غير صالح.']], ['The name is different.', ['Le nom est différent.', 'الاسم مختلف.']], ['The network is down.', ['Le réseau est en panne.', 'الشبكة معطلة.']], ['Please wait a moment.', ['Patientez un instant.', 'انتظر لحظة من فضلك.']]] },
      { h: ['Prévenir une arnaque', 'التحذير من الاحتيال'],
        p: ['Le mot est *a scam*. Une question simple protège souvent le client : *Do you know this person?*', 'الكلمة هي *a scam*. وسؤال بسيط يحمي الزبون كثيرًا: *Do you know this person?*'],
        t: [['Do you know this person?', ['Connaissez-vous cette personne ?', 'هل تعرف هذا الشخص؟']], ['It may be a scam.', ['C’est peut-être une arnaque.', 'قد يكون احتيالًا.']], ['Never share your code.', ['Ne partagez jamais votre code.', 'لا تشارك رمزك أبدًا.']]] }],
    dialogue: [['A', 'Hello, I’m here to collect money.', ['Bonjour, je viens retirer de l’argent.', 'مرحبًا، جئت لاستلام المال.']], ['B', 'What is the transfer code, please?', ['Le code du transfert ?', 'ما رمز التحويل من فضلك؟']], ['A', 'Here it is.', ['Le voici.', 'تفضل.']], ['B', 'I’m sorry, the code is not valid.', ['Désolé, le code n’est pas valable.', 'آسف، الرمز غير صالح.']], ['A', 'What can I do?', ['Que puis-je faire ?', 'ماذا يمكنني أن أفعل؟']], ['B', 'Please call the sender and check the code.', ['Appelez l’expéditeur et vérifiez le code.', 'اتصل بالمرسل وتحقق من الرمز.']]],
    oral: ['What is the transfer code?', 'Please count the money.', 'The code is not valid.', 'Do you know this person?'],
    exo: [
      { q: 'I’m here ___ collect money.', o: ['to', 'for', 'at'], w: ['But : *to* + verbe.', 'للغرض: *to* ثم الفعل.'] },
      { q: ['*It may be a scam* :', '*It may be a scam*:'], o: [['C’est peut-être une arnaque', 'قد يكون احتيالًا'], ['C’est au mois de mai', 'في شهر مايو'], ['C’est gratuit', 'إنه مجاني']], w: ['*may* = il est possible que.', '*may* تعني ربما.'] },
      { ecoute: 'The network is down.', o: [['Le réseau est en panne', 'الشبكة معطلة'], ['Le bureau est en bas', 'المكتب في الأسفل'], ['Le code est bon', 'الرمز صحيح']], w: ['*down* = en panne.', '*down* تعني معطل.'] },
      { ordre: 'Please count the money', q: ['« Comptez l’argent, s’il vous plaît. »', '«عدّ المال من فضلك.»'], w: ['*Please* + verbe.', '*Please* ثم الفعل.'] },
      { ecrit: ['Never share your code'], q: ['Écrivez : « Ne partagez jamais votre code ».', 'اكتب: «لا تشارك رمزك أبدًا».'], w: ['*Never* + verbe.', '*Never* ثم الفعل.'] }] }],
  examen: [
    { q: ['*the fee* :', '*the fee*:'], o: [['les frais', 'الرسوم'], ['la fille', 'الفتاة'], ['le montant', 'المبلغ']] }, { q: 'What is the ___ full name?', o: ['receiver’s', 'receiver', 'receipt'] }, { q: 'The code ___ valid.', o: ['is not', 'does not', 'not'] },
    { ecoute: 'I’d like to send five hundred dollars.', o: ['500', '5000', '50'] }, { ordre: 'Do you know this person ?', q: ['« Connaissez-vous cette personne ? »', '«هل تعرف هذا الشخص؟»'] }, { q: 'Please ___ your receipt.', o: ['keep', 'keeps', 'keeping'] }],
  examenOral: ['How much would you like to send?', 'Can I see your ID, please?', 'Please count the money.', 'Never share your code.']
});

;
// Anglais médical module 2, métiers complétés, emploi.
lisCours(`M med2|med|Anglais médical · Module 2|الإنجليزية الطبية · الوحدة 2|Expliquer, rassurer et transmettre|الشرح والطمأنة ونقل المعلومات
V Ce module enseigne la langue. Ce n’est pas un guide de soins.|هذه الوحدة لتعليم اللغة وليست دليلًا للعلاج.
L med2-1|Examiner un patient|فحص المريض
B Donner des consignes simples et prévenir avant chaque geste.|أن تعطي تعليمات بسيطة وتخبر المريض قبل كل حركة.
S Demander l’accord|طلب الموافقة
P Dites toujours ce que vous allez faire : *I’m going to…* Puis demandez : *Is that all right?*|قل دائمًا ما ستفعله: *I’m going to…* ثم اسأل: *Is that all right?*
t I’m going to examine you.|Je vais vous examiner.|سأفحصك.
t Is that all right?|Êtes-vous d’accord ?|هل توافق؟
t Tell me if it hurts.|Dites-moi si cela fait mal.|أخبرني إذا كان يؤلم.
S Donner une consigne|إعطاء تعليمات
P Un ordre seul paraît sec : ajoutez *please*, *could you* ou *for me*.|الأمر وحده يبدو جافًا: أضف *please* أو *could you* أو *for me*.
t Please lie down.|Allongez-vous, s’il vous plaît.|استلقِ من فضلك.
t Take a deep breath.|Respirez profondément.|خذ نفسًا عميقًا.
t Could you roll up your sleeve?|Pouvez-vous remonter votre manche ?|هل يمكنك رفع كمّك؟
t Open your mouth for me.|Ouvrez la bouche, s’il vous plaît.|افتح فمك من فضلك.
S Mesurer|القياس
P *Take* sert pour la température et le pouls, *check* pour vérifier.|*take* للحرارة والنبض، و*check* للفحص.
t I’ll take your temperature.|Je vais prendre votre température.|سأقيس حرارتك.
t Let me check your blood pressure.|Laissez-moi vérifier votre tension.|دعني أفحص ضغطك.
t We need a blood sample.|Il nous faut une prise de sang.|نحتاج إلى عينة دم.
S Terminer|الإنهاء
P Annoncez la fin de l’examen et la suite.|أعلن نهاية الفحص وما سيأتي.
t You can get dressed now.|Vous pouvez vous rhabiller.|يمكنك ارتداء ملابسك الآن.
t We’re almost done.|C’est presque fini.|كدنا ننتهي.
t The results will be ready tomorrow.|Les résultats seront prêts demain.|ستكون النتائج جاهزة غدًا.
D A|I’m going to examine your stomach. Is that all right?|Je vais examiner votre ventre. Êtes-vous d’accord ?|سأفحص بطنك. هل توافق؟
D B|Yes, of course.|Oui, bien sûr.|نعم، بالطبع.
D A|Please lie down, and tell me if it hurts.|Allongez-vous, et dites-moi si cela fait mal.|استلقِ وأخبرني إذا كان يؤلم.
D B|Ouch! It hurts on this side.|Aïe ! Ça fait mal de ce côté.|آه! يؤلم في هذا الجانب.
D A|Thank you. You can get dressed now.|Merci. Vous pouvez vous rhabiller.|شكرًا. يمكنك ارتداء ملابسك الآن.
O I’m going to examine you.
O Tell me if it hurts.
O Take a deep breath.
O Let me check your blood pressure.
Q Please ___ down on your back.|lie|lay|lying|*lie down* = s’allonger. *Lay* = poser quelque chose.|*lie down* تعني الاستلقاء، و*lay* وضع شيء.
Q ___ a deep breath.|Take|Make|Do|*take a breath* = respirer.|*take a breath* تعني التنفس.
C Quelle phrase demande l’accord ?|أي جملة تطلب الموافقة؟|Is that all right?|Lie down.|We’re almost done.|On vérifie que le patient accepte.|نتأكد من موافقة المريض.
E Could you roll up your sleeve?|Pouvez-vous remonter votre manche ?;هل يمكنك رفع كمّك؟|Pouvez-vous dormir ?;هل يمكنك النوم؟|Pouvez-vous vous retourner ?;هل يمكنك الالتفاف؟|*sleeve* = manche ; *sleep* = dormir.|*sleeve* كمّ و*sleep* نوم.
R The results will be ready tomorrow .|Remettez dans l’ordre : « Les résultats seront prêts demain. »|رتّب: «ستكون النتائج جاهزة غدًا.»|*will be* + adjectif.|*will be* مع الصفة.
W Tell me if it hurts|Écrivez : « Dites-moi si cela fait mal. »|اكتب: «أخبرني إذا كان يؤلم.»|*it hurts* : avec *-s*.|*it hurts* مع *-s*.
L med2-2|Expliquer une ordonnance|شرح الوصفة الطبية
B Dire quand, comment et combien de temps prendre un médicament, puis vérifier.|أن تشرح متى وكيف وكم يستمر أخذ الدواء، ثم تتأكد من الفهم.
S La fréquence|عدد المرات
P *Once, twice, three times a day*. *Every eight hours* veut dire jour et nuit.|*once, twice, three times a day*. وعبارة *every eight hours* تعني ليلًا ونهارًا.
t three times a day|trois fois par jour|ثلاث مرات في اليوم
t every eight hours|toutes les huit heures|كل ثماني ساعات
t at bedtime|au coucher|عند النوم
S Le moment et la façon|الوقت والطريقة
P Précisez par rapport aux repas : *before*, *with*, *after*, *on an empty stomach*.|حدد بالنسبة إلى الوجبات: *before* و*with* و*after* و*on an empty stomach*.
t with food|en mangeant|مع الطعام
t on an empty stomach|à jeun|على معدة فارغة
t Swallow it with water.|Avalez-le avec de l’eau.|ابلعه مع الماء.
t Shake the bottle first.|Agitez d’abord le flacon.|رجّ الزجاجة أولًا.
S La durée et la prudence|المدة والحذر
P *Finish the course* = aller au bout du traitement prescrit. *Keep out of reach of children* est écrit sur les boîtes.|*Finish the course* تعني إكمال العلاج الموصوف. و*Keep out of reach of children* مكتوبة على العلب.
t Finish the course.|Allez au bout du traitement.|أكمل العلاج حتى نهايته.
t Don’t take more than the doctor told you.|Ne dépassez pas ce que le médecin a dit.|لا تتجاوز ما قاله الطبيب.
t It may make you sleepy.|Cela peut vous donner sommeil.|قد يسبب لك النعاس.
t Keep out of reach of children.|Tenir hors de portée des enfants.|يُحفظ بعيدًا عن متناول الأطفال.
S Vérifier la compréhension|التأكد من الفهم
P Ne demandez pas *Do you understand?* On répond toujours oui. Faites redire la consigne.|لا تسأل *Do you understand?* فالجواب دائمًا نعم. اطلب من المريض إعادة التعليمات.
t Can you tell me how you’ll take it?|Pouvez-vous me dire comment vous allez le prendre ?|هل يمكنك أن تخبرني كيف ستأخذه؟
t Do you have any questions?|Avez-vous des questions ?|هل لديك أسئلة؟
t Come back if it doesn’t get better.|Revenez si cela ne va pas mieux.|عد إذا لم تتحسن.
D A|Take one tablet twice a day, with food, as the doctor wrote.|Prenez un comprimé deux fois par jour, en mangeant, comme le médecin l’a écrit.|خذ حبة مرتين في اليوم مع الطعام كما كتب الطبيب.
D B|Can I drive?|Puis-je conduire ?|هل يمكنني القيادة؟
D A|Be careful. It may make you sleepy.|Soyez prudent. Cela peut donner sommeil.|كن حذرًا. قد يسبب النعاس.
D B|All right.|D’accord.|حسنًا.
D A|Can you tell me how you’ll take it?|Pouvez-vous me dire comment vous allez le prendre ?|هل يمكنك أن تخبرني كيف ستأخذه؟
D B|One in the morning and one in the evening, with food.|Un le matin et un le soir, en mangeant.|واحدة صباحًا وواحدة مساءً مع الطعام.
O Take it three times a day.
O It may make you sleepy.
O Do you have any questions?
O Can you tell me how you’ll take it?
C Que veut dire *on an empty stomach* ?|ما معنى *on an empty stomach*؟|à jeun;على معدة فارغة|en mangeant;مع الطعام|au coucher;عند النوم|*empty* = vide.|*empty* تعني فارغ.
C Que veut dire *twice a day* ?|ما معنى *twice a day*؟|deux fois par jour;مرتين في اليوم|tous les deux jours;كل يومين|douze fois par jour;اثنتي عشرة مرة في اليوم|*twice* = deux fois.|*twice* تعني مرتين.
Q ___ the bottle before use.|Shake|Shape|Share|*shake* = agiter.|*shake* تعني الرج.
E every eight hours|toutes les huit heures;كل ثماني ساعات|à huit heures;في الساعة الثامنة|toutes les heures;كل ساعة|*every* + durée = intervalle.|*every* مع مدة تعني فاصلًا زمنيًا.
R Come back if it does not get better .|Remettez dans l’ordre : « Revenez si cela ne va pas mieux. »|رتّب: «عد إذا لم تتحسن.»|*get better* = aller mieux.|*get better* تعني التحسن.
W Do you have any questions?;Do you have any questions|Écrivez : « Avez-vous des questions ? »|اكتب: «هل لديك أسئلة؟»|Question : *any*.|سؤال: *any*.
L med2-3|Annoncer et rassurer|الإبلاغ والطمأنة
B Expliquer un résultat simplement et accueillir l’inquiétude.|أن تشرح نتيجة ببساطة وتتعامل مع القلق.
S Dire le résultat|إعلان النتيجة
P Commencez par l’essentiel. Attention : en médecine, *negative* est souvent une bonne nouvelle, *positive* non.|ابدأ بالأهم. انتبه: في الطب *negative* غالبًا خبر جيد و*positive* ليست كذلك.
t The test is negative.|Le test est négatif.|نتيجة الفحص سلبية.
t Everything looks normal.|Tout paraît normal.|كل شيء يبدو طبيعيًا.
t We found something we need to check.|Nous avons vu quelque chose à vérifier.|وجدنا شيئًا يحتاج إلى فحص.
S Remplacer le jargon|استبدال المصطلحات
P Préférez le mot courant : *high blood pressure* plutôt que *hypertension*, *swelling* plutôt que *oedema*.|فضّل الكلمة الشائعة: *high blood pressure* بدل *hypertension* و*swelling* بدل *oedema*.
t high blood pressure|la tension élevée|ارتفاع ضغط الدم
t swelling|un gonflement|تورّم
t It means that your blood sugar is high.|Cela veut dire que votre sucre est élevé.|هذا يعني أن السكر في دمك مرتفع.
S Montrer que vous comprenez|إظهار التفهم
P Nommez l’émotion, puis laissez un silence. *Don’t worry* seul peut sembler léger.|سمِّ الشعور ثم اترك لحظة صمت. عبارة *Don’t worry* وحدها قد تبدو سطحية.
t I can see you’re worried.|Je vois que vous êtes inquiet.|أرى أنك قلق.
t Take your time.|Prenez votre temps.|خذ وقتك.
t We’ll take care of you.|Nous allons nous occuper de vous.|سنعتني بك.
S Dire la suite|شرح الخطوة التالية
P Terminez par une étape concrète et une date.|اختم بخطوة واضحة وموعد.
t I’d like to refer you to a specialist.|J’aimerais vous adresser à un spécialiste.|أود إحالتك إلى مختص.
t Let’s see you again in a week.|Revoyons-nous dans une semaine.|لنرك مجددًا بعد أسبوع.
t If it gets worse, go to the hospital.|Si cela s’aggrave, allez à l’hôpital.|إذا ساءت الحالة فاذهب إلى المستشفى.
D A|I have your results. Everything looks normal except one thing.|J’ai vos résultats. Tout paraît normal, sauf une chose.|لدي نتائجك. كل شيء طبيعي إلا أمرًا واحدًا.
D B|Is it serious, doctor?|C’est grave, docteur ?|هل الأمر خطير يا دكتور؟
D A|I can see you’re worried. Your blood sugar is a little high.|Je vois que vous êtes inquiet. Votre sucre est un peu élevé.|أرى أنك قلق. السكر مرتفع قليلًا.
D B|What happens now?|Que se passe-t-il maintenant ?|ماذا سيحدث الآن؟
D A|I’d like to refer you to a specialist this week.|J’aimerais vous adresser à un spécialiste cette semaine.|أود إحالتك إلى مختص هذا الأسبوع.
O Everything looks normal.
O I can see you’re worried.
O We’ll take care of you.
O I’d like to refer you to a specialist.
C *The test is negative* veut dire en général…|*The test is negative* تعني عادة…|On n’a pas trouvé ce que l’on cherchait.;لم نجد ما كنا نبحث عنه.|Le résultat est mauvais.;النتيجة سيئة.|Le test est perdu.;ضاع الفحص.|*negative* = rien trouvé.|*negative* تعني لم يُعثر على شيء.
C Quel mot courant remplace *hypertension* ?|ما الكلمة الشائعة بدل *hypertension*؟|high blood pressure|high temperature|high tension wire|*blood pressure* = tension artérielle.|*blood pressure* تعني ضغط الدم.
Q I’d like to ___ you to a specialist.|refer|prefer|offer|*refer someone to* = adresser à.|*refer someone to* تعني الإحالة إلى.
Q If it gets ___, call us.|worse|bad more|worst|*bad → worse*.|*bad → worse*.
R We will take care of you .|Remettez dans l’ordre : « Nous allons nous occuper de vous. »|رتّب: «سنعتني بك.»|*take care of* = s’occuper de.|*take care of* تعني الاعتناء بـ.
W Take your time|Écrivez : « Prenez votre temps. »|اكتب: «خذ وقتك.»|Une phrase simple qui apaise.|جملة بسيطة تطمئن.
L med2-4|L’urgence et les secours|الطوارئ والإسعاف
B Appeler à l’aide, décrire la situation et poser les questions vitales.|أن تطلب المساعدة وتصف الموقف وتطرح الأسئلة الأساسية.
S Appeler|الاتصال
P Donnez d’abord le lieu, puis le problème, puis le nombre de personnes.|اذكر المكان أولًا ثم المشكلة ثم عدد الأشخاص.
t We need an ambulance.|Il nous faut une ambulance.|نحتاج إلى سيارة إسعاف.
t There’s been an accident.|Il y a eu un accident.|وقع حادث.
t Two people are injured.|Deux personnes sont blessées.|هناك شخصان مصابان.
S Décrire l’état|وصف الحالة
P *Unconscious* = sans connaissance. *Bleeding* = qui saigne. Employez le présent continu.|*unconscious* تعني فاقد الوعي، و*bleeding* ينزف. استعمل المضارع المستمر.
t He is unconscious.|Il est sans connaissance.|إنه فاقد الوعي.
t She is bleeding.|Elle saigne.|إنها تنزف.
t He isn’t breathing.|Il ne respire pas.|إنه لا يتنفس.
t She can’t move her arm.|Elle ne peut pas bouger le bras.|لا تستطيع تحريك ذراعها.
S Parler au blessé|التحدث إلى المصاب
P Phrases courtes, voix calme, une question à la fois.|جمل قصيرة وصوت هادئ وسؤال واحد في كل مرة.
t Can you hear me?|M’entendez-vous ?|هل تسمعني؟
t Help is coming.|Les secours arrivent.|المساعدة في الطريق.
t Try not to move.|Essayez de ne pas bouger.|حاول ألا تتحرك.
S Répondre au téléphone|الرد على الهاتف
P L’opérateur vous guide. Restez en ligne : *Stay on the line.*|يوجهك المشغّل. ابقَ على الخط: *Stay on the line.*
t Where are you exactly?|Où êtes-vous exactement ?|أين أنت بالضبط؟
t Stay on the line.|Restez en ligne.|ابقَ على الخط.
t We’re next to the main market.|Nous sommes à côté du grand marché.|نحن بجانب السوق الكبير.
D A|Emergency services. Where are you exactly?|Services de secours. Où êtes-vous exactement ?|خدمات الطوارئ. أين أنت بالضبط؟
D B|Next to the main market. There’s been an accident.|À côté du grand marché. Il y a eu un accident.|بجانب السوق الكبير. وقع حادث.
D A|Is anyone injured?|Y a-t-il des blessés ?|هل هناك مصابون؟
D B|Yes, one man. He is awake, but he is bleeding.|Oui, un homme. Il est éveillé, mais il saigne.|نعم، رجل واحد. هو واعٍ لكنه ينزف.
D A|Help is coming. Stay on the line.|Les secours arrivent. Restez en ligne.|المساعدة في الطريق. ابقَ على الخط.
O We need an ambulance.
O There’s been an accident.
O Can you hear me?
O Stay on the line.
Q There’s ___ an accident.|been|being|be|*there has been* = il y a eu.|*there has been* تعني وقع.
Q She ___ bleeding.|is|has|does|Présent continu : *is* + *-ing*.|مضارع مستمر: *is* مع *-ing*.
C Que veut dire *unconscious* ?|ما معنى *unconscious*؟|sans connaissance;فاقد الوعي|imprudent;متهور|endormi;نائم|Faux ami : ce n’est pas « inconscient » au sens d’imprudent.|حالة طبية تعني فقدان الوعي.
E He isn’t breathing.|He isn’t breathing.|He is breathing.|He isn’t bleeding.|Écoutez *isn’t* et *breathing* : l’erreur serait grave.|انتبه إلى *isn’t* و*breathing* فالخطأ خطير.
R Try not to move .|Remettez dans l’ordre : « Essayez de ne pas bouger. »|رتّب: «حاول ألا تتحرك.»|*try not to* + verbe.|*try not to* مع الفعل.
W We need an ambulance|Écrivez : « Il nous faut une ambulance. »|اكتب: «نحتاج إلى سيارة إسعاف.»|*an* devant une voyelle.|*an* قبل حرف متحرك.
L med2-5|Transmettre à un collègue|نقل المعلومات إلى زميل
B Présenter un patient de façon courte et ordonnée.|أن تعرض حالة مريض باختصار وترتيب.
S L’ordre à suivre|الترتيب المتبع
P Situation, antécédents, évaluation, demande. En anglais, cette méthode s’appelle SBAR.|الموقف ثم السوابق ثم التقييم ثم الطلب. تُسمى هذه الطريقة بالإنجليزية SBAR.
t I’m calling about a patient.|Je vous appelle au sujet d’un patient.|أتصل بخصوص مريض.
t She was admitted yesterday.|Elle a été hospitalisée hier.|أُدخلت المستشفى أمس.
t I’m concerned about his breathing.|Sa respiration m’inquiète.|يقلقني تنفسه.
S Présenter en une phrase|العرض في جملة واحدة
P Âge, sexe, plainte principale, durée : *a 45-year-old man with…* Sans *-s* à *year*.|العمر والجنس والشكوى والمدة: *a 45-year-old man with…* دون *-s* في *year*.
t a 45-year-old man with chest pain|un homme de 45 ans avec une douleur à la poitrine|رجل عمره 45 سنة يعاني ألمًا في الصدر
t She presented with a high fever.|Elle s’est présentée avec une forte fièvre.|حضرت بحمى شديدة.
t He has a history of asthma.|Il a des antécédents d’asthme.|لديه سوابق ربو.
S Dire l’évolution|وصف التطور
P *Stable, improving, getting worse* : trois mots suffisent souvent.|*stable, improving, getting worse*: ثلاث كلمات تكفي غالبًا.
t He is stable.|Il est stable.|حالته مستقرة.
t She is responding to treatment.|Elle réagit bien au traitement.|تستجيب للعلاج.
t The pain is under control.|La douleur est maîtrisée.|الألم تحت السيطرة.
S Demander et confirmer|الطلب والتأكيد
P Faites une demande précise, puis faites répéter ce qui compte.|قدّم طلبًا دقيقًا ثم اطلب تكرار المهم.
t Could you come and see him?|Pourriez-vous venir le voir ?|هل يمكنك المجيء لرؤيته؟
t Just to confirm, she is allergic to penicillin.|Pour confirmer, elle est allergique à la pénicilline.|للتأكيد، لديها حساسية من البنسلين.
t Please write it in the file.|Notez-le dans le dossier, s’il vous plaît.|اكتب ذلك في الملف من فضلك.
D A|Hello, I’m calling about a 60-year-old woman with a high fever.|Bonjour, je vous appelle au sujet d’une femme de 60 ans avec une forte fièvre.|مرحبًا، أتصل بخصوص امرأة عمرها 60 سنة لديها حمى شديدة.
D B|How long has she had it?|Depuis combien de temps ?|منذ متى؟
D A|For two days. She has a history of diabetes.|Depuis deux jours. Elle a des antécédents de diabète.|منذ يومين. لديها سوابق سكري.
D B|Is she stable?|Est-elle stable ?|هل حالتها مستقرة؟
D A|Yes, but I’m concerned. Could you come and see her?|Oui, mais je suis inquiet. Pourriez-vous venir la voir ?|نعم، لكنني قلق. هل يمكنك المجيء لرؤيتها؟
O I’m calling about a patient.
O He has a history of asthma.
O She is responding to treatment.
O Could you come and see him?
C Quelle phrase est juste ?|أي جملة صحيحة؟|a 45-year-old man|a 45-years-old man|a man of 45 year|Devant un nom, *year* reste au singulier.|قبل الاسم تبقى *year* مفردة.
Q He has a ___ of asthma.|history|story|past time|*a history of* = des antécédents de.|*a history of* تعني سوابق.
Q She was ___ yesterday.|admitted|entered in|accepted to|*be admitted* = être hospitalisé.|*be admitted* تعني دخول المستشفى.
Q I’m concerned ___ his breathing.|about|of|for the|*concerned about* = inquiet de.|*concerned about* تعني قلق بشأن.
R She is responding to treatment .|Remettez dans l’ordre : « Elle réagit bien au traitement. »|رتّب: «تستجيب للعلاج.»|*respond to*.|نقول *respond to*.
W He is stable;He’s stable|Écrivez : « Il est stable. »|اكتب: «حالته مستقرة.»|Une phrase très courte et très utile.|جملة قصيرة ومفيدة جدًا.
T Tell me if it hurts.|Do you have any questions?|I can see you’re worried.|There’s been an accident.|He has a history of asthma.
XQ Please ___ down on your side.|lie|lay|lying|*lie down* = s’allonger.|*lie down* تعني الاستلقاء.
XC Que veut dire *Finish the course* ?|ما معنى *Finish the course*؟|Allez au bout du traitement.;أكمل العلاج.|Finissez la course.;أكمل السباق.|Quittez le cours.;غادر الدرس.|*course* = ici, la durée du traitement.|*course* هنا مدة العلاج.
XQ Take it twice ___ day.|a|the|by|*twice a day*.|نقول *twice a day*.
XQ I’d like to refer you ___ a specialist.|to|at|for|*refer to*.|نقول *refer to*.
XQ Two people ___ injured.|are|is|has|*people* + *are*.|*people* مع *are*.
XE It may make you sleepy.|Cela peut donner sommeil.;قد يسبب النعاس.|Cela peut vous réveiller.;قد يوقظك.|Vous devez dormir.;يجب أن تنام.|*sleepy* = qui a sommeil.|*sleepy* تعني نعسان.
XR I am calling about a patient .|Remettez dans l’ordre : « Je vous appelle au sujet d’un patient. »|رتّب: «أتصل بخصوص مريض.»|*call about* = appeler au sujet de.|*call about* تعني الاتصال بخصوص.
XW Can you hear me?;Can you hear me|Écrivez : « M’entendez-vous ? »|اكتب: «هل تسمعني؟»|Première question à une personne blessée.|أول سؤال لشخص مصاب.
Y commerce
L commerce-3|Conseiller et fidéliser|النصح وكسب الزبائن
B Comparer deux articles, conclure la vente et donner envie de revenir.|أن تقارن بين سلعتين وتتم البيع وتشجع الزبون على العودة.
S Comprendre le besoin|فهم الحاجة
P Posez une question ouverte avant de montrer : *What will you use it for?*|اطرح سؤالًا مفتوحًا قبل العرض: *What will you use it for?*
t What will you use it for?|Pour quel usage ?|لأي غرض ستستعمله؟
t Is it a gift?|C’est pour offrir ?|هل هو هدية؟
t What’s your budget?|Quel est votre budget ?|ما ميزانيتك؟
S Comparer|المقارنة
P Dites un avantage de chaque article, puis votre conseil.|اذكر ميزة لكل سلعة ثم نصيحتك.
t This one is cheaper, but that one lasts longer.|Celui-ci est moins cher, mais celui-là dure plus longtemps.|هذا أرخص لكن ذاك يدوم أطول.
t I’d recommend the blue one.|Je vous conseille le bleu.|أنصحك بالأزرق.
t It’s our best seller.|C’est notre meilleure vente.|إنه الأكثر مبيعًا لدينا.
S Conclure et fidéliser|إتمام البيع وكسب الزبون
P Proposez un service simple, puis remerciez.|اقترح خدمة بسيطة ثم اشكر.
t Would you like a bag?|Voulez-vous un sac ?|هل تريد كيسًا؟
t We deliver for free.|Nous livrons gratuitement.|نوصل مجانًا.
t Follow us on Facebook for new arrivals.|Suivez-nous sur Facebook pour les nouveautés.|تابعونا على فيسبوك لمعرفة الجديد.
t Thank you, see you soon!|Merci, à bientôt !|شكرًا، إلى اللقاء قريبًا!
D A|Hello! Is it a gift?|Bonjour ! C’est pour offrir ?|مرحبًا! هل هو هدية؟
D B|Yes, for my sister. I can’t decide.|Oui, pour ma sœur. J’hésite.|نعم، لأختي. أنا متردد.
D A|This one is cheaper, but that one is prettier.|Celui-ci est moins cher, mais celui-là est plus joli.|هذا أرخص لكن ذاك أجمل.
D B|You’re right. I’ll take that one.|Vous avez raison. Je prends celui-là.|معك حق. سآخذ ذاك.
D A|Great choice! Would you like a bag?|Très bon choix ! Voulez-vous un sac ?|اختيار رائع! هل تريد كيسًا؟
O What will you use it for?
O I’d recommend the blue one.
O We deliver for free.
O Would you like a bag?
Q This one is cheaper ___ that one.|than|that|as|Comparaison : *than*.|مقارنة: *than*.
Q I’d recommend the red ___.|one|it|once|*one* évite de répéter le nom.|*one* تغني عن تكرار الاسم.
C Que veut dire *best seller* ?|ما معنى *best seller*؟|l’article le plus vendu;الأكثر مبيعًا|le meilleur vendeur seulement;أفضل بائع فقط|le moins cher;الأرخص|Ici, il s’agit de l’article.|المقصود هنا السلعة.
E We deliver for free.|We deliver for free.|We deliver at three.|We deliver for three.|*free* = gratuit ; *three* = trois.|*free* مجاني و*three* ثلاثة.
R What will you use it for ?|Remettez dans l’ordre : « Pour quel usage ? »|رتّب: «لأي غرض ستستعمله؟»|*for* reste à la fin.|*for* تبقى في النهاية.
W Is it a gift?;Is it a present?;Is it a gift;Is it a present|Écrivez : « C’est pour offrir ? » (Est-ce un cadeau ?)|اكتب: «هل هو هدية؟»|*gift* ou *present* = cadeau.|*gift* أو *present* تعني هدية.
Y voyage
L voyage-3|En ville et à table|في المدينة وعلى المائدة
B Se déplacer, visiter et commander un repas sans stress.|أن تتنقل وتزور وتطلب وجبة دون توتر.
S Demander son chemin|السؤال عن الطريق
P Commencez par *Excuse me*. Retenez trois mots : *left*, *right*, *straight on*.|ابدأ بـ *Excuse me*. واحفظ ثلاث كلمات: *left* و*right* و*straight on*.
t Excuse me, how do I get to the museum?|Pardon, comment va-t-on au musée ?|عذرًا، كيف أصل إلى المتحف؟
t Go straight on, then turn left.|Allez tout droit, puis tournez à gauche.|سر مستقيمًا ثم انعطف يسارًا.
t It’s a ten-minute walk.|C’est à dix minutes à pied.|يبعد عشر دقائق سيرًا.
S Prendre les transports|استعمال المواصلات
P *A single* = un aller simple. *A return* = un aller-retour. Aux États-Unis : *one-way*, *round trip*.|*a single* ذهاب فقط، و*a return* ذهاب وإياب. وفي أمريكا: *one-way* و*round trip*.
t A return ticket to London, please.|Un aller-retour pour Londres, s’il vous plaît.|تذكرة ذهاب وإياب إلى لندن من فضلك.
t Which platform is it?|C’est quel quai ?|أي رصيف؟
t Does this bus go to the centre?|Ce bus va-t-il au centre ?|هل تذهب هذه الحافلة إلى المركز؟
S Au restaurant|في المطعم
P Dites ce que vous ne mangez pas dès le début.|قل منذ البداية ما لا تأكله.
t A table for two, please.|Une table pour deux, s’il vous plaît.|طاولة لشخصين من فضلك.
t Is there any pork in this?|Y a-t-il du porc dedans ?|هل يوجد لحم خنزير في هذا؟
t Is it halal?|Est-ce halal ?|هل هو حلال؟
t Can we have the bill, please?|L’addition, s’il vous plaît.|الحساب من فضلك.
D A|Good evening. A table for two, please.|Bonsoir. Une table pour deux, s’il vous plaît.|مساء الخير. طاولة لشخصين من فضلك.
D B|Of course. Here is the menu.|Bien sûr. Voici la carte.|بالطبع. تفضل القائمة.
D A|Is there any pork in the soup?|Y a-t-il du porc dans la soupe ?|هل يوجد لحم خنزير في الحساء؟
D B|No, it’s only vegetables.|Non, seulement des légumes.|لا، خضار فقط.
D A|Perfect. We’ll have two soups.|Parfait. Nous prendrons deux soupes.|ممتاز. سنأخذ حساءين.
O How do I get to the museum?
O A return ticket, please.
O Is there any pork in this?
O Can we have the bill, please?
Q Go straight on, then ___ left.|turn|take to|go in|*turn left* = tourner à gauche.|*turn left* تعني الانعطاف يسارًا.
C Vous voulez un aller-retour. Vous demandez…|تريد تذكرة ذهاب وإياب. تطلب…|a return ticket|a single ticket|a ticket back only|*return* = aller-retour.|*return* تعني ذهابًا وإيابًا.
Q It’s a ten-___ walk.|minute|minutes|minute’s of|Devant un nom, *minute* reste au singulier.|قبل الاسم تبقى *minute* مفردة.
E Which platform is it?|Which platform is it?|Which flat form is it?|Which plate is it?|*platform* = quai.|*platform* تعني رصيف.
R Does this bus go to the centre ?|Remettez dans l’ordre : « Ce bus va-t-il au centre ? »|رتّب: «هل تذهب هذه الحافلة إلى المركز؟»|*Does* + sujet + verbe nu.|*Does* ثم الفاعل ثم الفعل المجرد.
W Can we have the bill, please?;Can we have the bill please;Can we have the bill?|Écrivez : « Pouvons-nous avoir l’addition, s’il vous plaît ? »|اكتب: «هل يمكننا الحصول على الحساب من فضلك؟»|*the bill* = l’addition.|*the bill* تعني الحساب.
Y transfert
L transfert-3|Client pressé, client mécontent|زبون مستعجل وزبون غاضب
B Garder son calme, expliquer un délai et donner une solution.|أن تحافظ على هدوئك وتشرح التأخير وتقدم حلًا.
S Accueillir la colère|التعامل مع الغضب
P Écoutez, excusez-vous pour la gêne, puis agissez. Ne promettez que ce que vous pouvez tenir.|استمع ثم اعتذر عن الإزعاج ثم تصرف. لا تعد إلا بما تستطيع.
t I understand your concern.|Je comprends votre inquiétude.|أتفهم قلقك.
t I’m sorry for the delay.|Je suis désolé pour ce retard.|أعتذر عن التأخير.
t Let me see what I can do.|Voyons ce que je peux faire.|دعني أرى ما يمكنني فعله.
S Expliquer un transfert en attente|شرح تحويل معلّق
P *Pending* = en attente. *Processed* = traité. *Cancelled* = annulé.|*pending* قيد الانتظار، و*processed* تمت معالجته، و*cancelled* ملغى.
t Your transfer is still pending.|Votre transfert est encore en attente.|تحويلك ما زال قيد الانتظار.
t It has been processed.|Il a été traité.|تمت معالجته.
t You will get a text message.|Vous recevrez un SMS.|ستصلك رسالة نصية.
S Proposer une solution|اقتراح حل
P Donnez un délai, un numéro ou un nom : le client repart rassuré.|أعطِ مهلة أو رقمًا أو اسمًا، فيغادر الزبون مطمئنًا.
t I’ll call the other agency now.|J’appelle l’autre agence tout de suite.|سأتصل بالوكالة الأخرى الآن.
t Please fill in this form.|Remplissez ce formulaire, s’il vous plaît.|املأ هذه الاستمارة من فضلك.
t We will contact you by tomorrow.|Nous vous contacterons d’ici demain.|سنتصل بك قبل الغد.
t Is there anything else I can do for you?|Puis-je faire autre chose pour vous ?|هل من خدمة أخرى؟
D A|I sent money yesterday and it has not arrived!|J’ai envoyé de l’argent hier et il n’est pas arrivé !|أرسلت مالًا أمس ولم يصل!
D B|I understand your concern. Do you have the receipt?|Je comprends votre inquiétude. Avez-vous le reçu ?|أتفهم قلقك. هل لديك الإيصال؟
D A|Yes, here it is.|Oui, le voici.|نعم، تفضل.
D B|Thank you. It’s still pending. I’ll call the other agency now.|Merci. Il est encore en attente. J’appelle l’autre agence tout de suite.|شكرًا. ما زال قيد الانتظار. سأتصل بالوكالة الأخرى الآن.
D A|All right. I’ll wait.|D’accord. J’attends.|حسنًا. سأنتظر.
O I understand your concern.
O Your transfer is still pending.
O I’ll call the other agency now.
O Is there anything else I can do for you?
C Que veut dire *pending* ?|ما معنى *pending*؟|en attente;قيد الانتظار|perdu;مفقود|terminé;منتهٍ|Le transfert n’est pas encore traité.|لم تتم معالجة التحويل بعد.
Q I’m sorry ___ the delay.|for|of|from|*sorry for* + nom.|*sorry for* مع اسم.
Q We will contact you ___ tomorrow at the latest.|by|until|since|Date limite : *by*.|موعد نهائي: *by*.
E It has been processed.|Il a été traité.;تمت معالجته.|Il a été volé.;سُرق.|Il est en attente.;قيد الانتظار.|*processed* = traité.|*processed* تعني تمت معالجته.
R Let me see what I can do .|Remettez dans l’ordre : « Voyons ce que je peux faire. »|رتّب: «دعني أرى ما يمكنني فعله.»|*what I can do* : ordre normal.|*what I can do*: ترتيب عادي.
W I’m sorry for the delay;I am sorry for the delay|Écrivez : « Je suis désolé pour ce retard. »|اكتب: «أعتذر عن التأخير.»|*delay* = retard ; faux ami de « délai ».|*delay* تعني تأخير.
M emploi|pro|Trouver un emploi|البحث عن عمل|CV, lettre, entretien et premiers jours|السيرة الذاتية والرسالة والمقابلة والأيام الأولى
L emploi-1|Le CV et la candidature|السيرة الذاتية وطلب العمل
B Écrire un CV court et un message de candidature en anglais.|أن تكتب سيرة ذاتية قصيرة ورسالة ترشح بالإنجليزية.
S Les rubriques|الأقسام
P Un CV anglais commence souvent par un court profil. En général, pas de photo ni d’âge.|تبدأ السيرة الإنجليزية غالبًا بنبذة قصيرة، وعادة دون صورة ولا عمر.
t work experience|expérience professionnelle|الخبرة المهنية
t education|formation (faux ami)|التعليم والتكوين
t skills|compétences|المهارات
t references available on request|références sur demande|المراجع عند الطلب
S Des verbes d’action|أفعال قوية
P Chaque ligne commence par un verbe au passé, sans *I*, et si possible un chiffre.|يبدأ كل سطر بفعل ماضٍ دون *I* ومع رقم إن أمكن.
t Managed a team of five.|Dirigé une équipe de cinq personnes.|أدار فريقًا من خمسة أشخاص.
t Trained new employees.|Formé de nouveaux employés.|درّب موظفين جددًا.
t Improved customer service.|Amélioré le service client.|حسّن خدمة الزبائن.
S Le message|الرسالة
P Trois phrases : le poste, votre atout, votre disponibilité.|ثلاث جمل: الوظيفة وميزتك وتوفرك.
t I am writing to apply for the post of cashier.|Je vous écris pour postuler au poste de caissier.|أكتب إليكم للتقدم لوظيفة أمين صندوق.
t Please find my CV attached.|Vous trouverez mon CV ci-joint.|تجدون سيرتي الذاتية مرفقة.
t I am available immediately.|Je suis disponible immédiatement.|أنا متاح فورًا.
D A|Can you look at my CV?|Peux-tu regarder mon CV ?|هل يمكنك النظر إلى سيرتي الذاتية؟
D B|Sure. Start each line with a verb: “Managed”, “Trained”…|Bien sûr. Commence chaque ligne par un verbe : « Managed », « Trained »…|بالتأكيد. ابدأ كل سطر بفعل: «Managed» و«Trained»…
D A|And should I add a photo?|Et dois-je mettre une photo ?|وهل أضيف صورة؟
D B|Usually not. Add your skills instead.|En général, non. Ajoute plutôt tes compétences.|عادة لا. أضف مهاراتك بدلًا منها.
O I am writing to apply for the post of cashier.
O Please find my CV attached.
O I am available immediately.
O I managed a team of five.
C Dans un CV, *education* veut dire…|في السيرة الذاتية *education* تعني…|la formation, les études;الدراسة والتكوين|la politesse;الأدب|le métier;المهنة|Faux ami du français.|تعني المسار الدراسي.
Q I am writing to apply ___ the job.|for|to have|at|*apply for* = postuler à.|*apply for* تعني التقدم لـ.
C Quelle ligne est la meilleure dans un CV ?|أي سطر أفضل في السيرة الذاتية؟|Trained ten new employees.|I was doing many things.|Good worker, very nice.|Verbe au passé et chiffre.|فعل ماضٍ ورقم.
Q Please ___ my CV attached.|find|look|search|Formule fixe : *Please find attached*.|عبارة ثابتة: *Please find attached*.
R I am available from next Monday .|Remettez dans l’ordre : « Je suis disponible à partir de lundi prochain. »|رتّب: «أنا متاح ابتداءً من الاثنين القادم.»|*from* = à partir de.|*from* تعني ابتداءً من.
W I am available immediately;I’m available immediately|Écrivez : « Je suis disponible immédiatement. »|اكتب: «أنا متاح فورًا.»|*available* = disponible.|*available* تعني متاح.
L emploi-2|L’entretien d’embauche|مقابلة العمل
B Répondre aux cinq questions les plus fréquentes.|أن تجيب عن الأسئلة الخمسة الأكثر شيوعًا.
S Se présenter en une minute|تقديم النفس في دقيقة
P Le présent, le passé, puis pourquoi ce poste. Pas votre vie entière.|الحاضر ثم الماضي ثم لماذا هذه الوظيفة، لا قصة حياتك كلها.
t I currently work as an accountant.|Je travaille actuellement comme comptable.|أعمل حاليًا محاسبًا.
t Before that, I worked in a bank.|Avant cela, j’ai travaillé dans une banque.|قبل ذلك عملت في بنك.
t I’m looking for a new challenge.|Je cherche un nouveau défi.|أبحث عن تحدٍّ جديد.
S Pourquoi vous ?|لماذا أنت؟
P Reliez une qualité à une preuve : *I’m reliable. I’ve never missed a deadline.*|اربط الصفة بدليل: *I’m reliable. I’ve never missed a deadline.*
t I’m reliable and I learn quickly.|Je suis fiable et j’apprends vite.|أنا موثوق وأتعلم بسرعة.
t I’ve never missed a deadline.|Je n’ai jamais manqué une échéance.|لم أتأخر عن موعد قط.
t I work well under pressure.|Je travaille bien sous pression.|أعمل جيدًا تحت الضغط.
S Salaire et horaires|الراتب والدوام
P Si l’on vous demande un chiffre, donnez une fourchette ou renvoyez la question poliment.|إذا سُئلت عن رقم فاذكر نطاقًا أو أعد السؤال بلطف.
t What are the working hours?|Quels sont les horaires de travail ?|ما ساعات العمل؟
t What salary range do you have in mind?|Quelle fourchette de salaire envisagez-vous ?|ما نطاق الراتب الذي تفكرون فيه؟
t When could you start?|Quand pourriez-vous commencer ?|متى يمكنك البدء؟
D A|Tell me about yourself.|Parlez-moi de vous.|حدثني عن نفسك.
D B|I currently work as a cashier. Before that, I worked in a shop.|Je travaille actuellement comme caissier. Avant cela, j’ai travaillé dans une boutique.|أعمل حاليًا أمين صندوق. قبل ذلك عملت في متجر.
D A|Why should we hire you?|Pourquoi devrions-nous vous engager ?|لماذا يجب أن نوظفك؟
D B|I’m reliable, and I work well under pressure.|Je suis fiable et je travaille bien sous pression.|أنا موثوق وأعمل جيدًا تحت الضغط.
O I’m looking for a new challenge.
O I work well under pressure.
O I’ve never missed a deadline.
O What are the working hours?
Q I work ___ an accountant.|as|like|for being|Un métier : *work as*.|المهنة: *work as*.
Q I ___ work in a bank. (en ce moment)|currently|actually not|eventually|*currently* = actuellement ; *actually* = en fait.|*currently* حاليًا و*actually* في الواقع.
C *Why should we hire you?* On vous demande…|*Why should we hire you?* يسألونك…|pourquoi vous engager;لماذا يوظفونك|pourquoi vous êtes haut;لماذا أنت مرتفع|combien vous gagnez;كم تكسب|*hire* = engager.|*hire* تعني توظيف.
E When could you start?|When could you start?|Where could you start?|When could you stop?|*when* = quand, *where* = où.|*when* متى و*where* أين.
R I work well under pressure .|Remettez dans l’ordre : « Je travaille bien sous pression. »|رتّب: «أعمل جيدًا تحت الضغط.»|*well* après le verbe.|*well* بعد الفعل.
W I learn quickly;I learn fast|Écrivez : « J’apprends vite. »|اكتب: «أتعلم بسرعة.»|*quickly* se place après le verbe.|*quickly* بعد الفعل.
L emploi-3|Les premiers jours au bureau|الأيام الأولى في المكتب
B Demander de l’aide, participer et rendre compte.|أن تطلب المساعدة وتشارك وتقدم تقريرًا عن عملك.
S Poser des questions|طرح الأسئلة
P Mieux vaut demander que se tromper. Commencez par *Sorry to bother you*.|السؤال أفضل من الخطأ. ابدأ بـ *Sorry to bother you*.
t Sorry to bother you.|Excusez-moi de vous déranger.|عذرًا على الإزعاج.
t Could you show me how it works?|Pourriez-vous me montrer comment cela marche ?|هل يمكنك أن تريني كيف يعمل؟
t Who should I ask?|À qui dois-je m’adresser ?|من يجب أن أسأل؟
S Papiers et bureau|الأوراق والمكتب
P Les verbes utiles : *file* (classer), *print* (imprimer), *sign* (signer), *scan* (numériser).|أفعال مفيدة: *file* يصنّف، *print* يطبع، *sign* يوقّع، *scan* يمسح ضوئيًا.
t Please file these documents.|Classez ces documents, s’il vous plaît.|صنّف هذه الوثائق من فضلك.
t Where do we keep the archives?|Où garde-t-on les archives ?|أين نحفظ الأرشيف؟
t I need your signature here.|Il me faut votre signature ici.|أحتاج إلى توقيعك هنا.
S Rendre compte|تقديم التقرير عن العمل
P Dites ce qui est fait, ce qui reste et ce qui bloque.|قل ما أُنجز وما بقي وما يعيق.
t I’ve finished the first part.|J’ai fini la première partie.|أنهيت الجزء الأول.
t I’m still working on the rest.|Je travaille encore sur le reste.|ما زلت أعمل على الباقي.
t It will be ready by Thursday.|Ce sera prêt d’ici jeudi.|سيكون جاهزًا قبل الخميس.
D A|Sorry to bother you. Where do we keep the archives?|Excusez-moi de vous déranger. Où garde-t-on les archives ?|عذرًا على الإزعاج. أين نحفظ الأرشيف؟
D B|On the first floor. Could you file these documents too?|Au premier étage. Pourriez-vous aussi classer ces documents ?|في الطابق الأول. هل يمكنك تصنيف هذه الوثائق أيضًا؟
D A|Of course. When do you need them?|Bien sûr. Pour quand en avez-vous besoin ?|بالطبع. متى تحتاجها؟
D B|By Thursday, please.|D’ici jeudi, s’il vous plaît.|قبل الخميس من فضلك.
O Sorry to bother you.
O Could you show me how it works?
O Please file these documents.
O It will be ready by Thursday.
C Que veut dire *Please file these documents* ?|ما معنى *Please file these documents*؟|Classez ces documents.;صنّف هذه الوثائق.|Jetez ces documents.;ارمِ هذه الوثائق.|Lisez ces documents.;اقرأ هذه الوثائق.|*to file* = classer.|*to file* تعني التصنيف.
Q Could you show me how it ___?|works|work|does work it|Question indirecte : ordre normal.|سؤال غير مباشر: ترتيب عادي.
Q I’m still working ___ the report.|on|at the|in|*work on* = travailler sur.|*work on* تعني العمل على.
E Who should I ask?|Who should I ask?|What should I ask?|Who should ask?|*who* = qui.|*who* تعني من.
R Where do we keep the archives ?|Remettez dans l’ordre : « Où garde-t-on les archives ? »|رتّب: «أين نحفظ الأرشيف؟»|*Where* + *do* + sujet + verbe.|*Where* ثم *do* ثم الفاعل ثم الفعل.
W It will be ready by Thursday;It’ll be ready by Thursday|Écrivez : « Ce sera prêt d’ici jeudi. »|اكتب: «سيكون جاهزًا قبل الخميس.»|*by* = au plus tard.|*by* تعني على أبعد تقدير.
T Please find my CV attached.|I currently work as a cashier.|I work well under pressure.|Could you show me how it works?|It will be ready by Thursday.
XQ I would like to apply ___ this post.|for|at|to be|*apply for*.|نقول *apply for*.
XC Que veut dire *skills* ?|ما معنى *skills*؟|compétences;مهارات|écoles;مدارس|loisirs;هوايات|*skills* = ce que l’on sait faire.|*skills* تعني ما تجيد فعله.
XQ I work ___ a driver.|as|like|to|*work as* + métier.|*work as* ثم المهنة.
XQ I have never ___ a deadline.|missed|miss|lost it|*have never* + participe.|*have never* مع التصريف الثالث.
XE What are the working hours?|What are the working hours?|What are the walking hours?|What are the opening hours?|*working hours* = horaires.|*working hours* تعني ساعات العمل.
XR Sorry to bother you again .|Remettez dans l’ordre : « Désolé de vous déranger encore. »|رتّب: «عذرًا على إزعاجك مجددًا.»|*sorry to* + verbe.|*sorry to* مع الفعل.
XW I’m reliable;I am reliable|Écrivez : « Je suis fiable. »|اكتب: «أنا موثوق.»|*reliable* = fiable.|*reliable* تعني موثوق.`);

;
// Parcours métier : développement et informatique. Même format que cours-a1.js.
window.COURS = window.COURS || [];
COURS.push({
  id: 'dev', niv: 'pro', titre: ['Développeur et informatique', 'المطوّر والمعلوماتية'],
  sous: ['Tous les métiers du développement, du web à la cybersécurité', 'كل مهن التطوير من الويب إلى الأمن السيبراني'],
  lecons: [
  { id: 'dev-1', titre: ['Les 25 métiers du développement', 'مهن التطوير الـ 25'],
    but: ['Nommer votre spécialité et comprendre celle des autres.', 'أن تسمّي تخصصك وتفهم تخصصات الآخرين.'],
    sec: [
      { h: ['Web, mobile et bureau', 'الويب والهاتف وسطح المكتب'],
        p: ['La spécialité se place avant *developer*, à l’inverse du français. *Developer* prend un seul *p*. *Software* ne se compte pas : *a software*, c’est faux ; dites *an app* ou *a program*.', 'يأتي التخصص قبل كلمة *developer*، عكس العربية. وكلمة *software* لا تُعدّ: لا نقول «a software» بل *an app* أو *a program*.'],
        t: [['front-end developer', ['développeur front-end', 'مطوّر الواجهة الأمامية']], ['back-end developer', ['développeur back-end', 'مطوّر الواجهة الخلفية']], ['full-stack developer', ['développeur full-stack', 'مطوّر متكامل']], ['web developer', ['développeur web', 'مطوّر ويب']], ['mobile developer', ['développeur mobile', 'مطوّر تطبيقات الهاتف']], ['desktop application developer', ['développeur d’applications desktop', 'مطوّر تطبيقات سطح المكتب']], ['software developer', ['développeur logiciel', 'مطوّر برمجيات']], ['game developer', ['développeur de jeux vidéo', 'مطوّر ألعاب']], ['UX/UI designer', ['concepteur UX/UI', 'مصمم تجربة وواجهة المستخدم']]] },
      { h: ['Données, IA et cloud', 'البيانات والذكاء الاصطناعي والسحابة'],
        p: ['Dans ces métiers, *engineer* est souvent plus courant que *developer*. *AI* se prononce lettre par lettre.', 'في هذه المهن كلمة *engineer* أكثر شيوعًا من *developer*. وتُنطق *AI* حرفًا حرفًا.'],
        t: [['AI developer', ['développeur IA', 'مطوّر ذكاء اصطناعي']], ['data engineer', ['développeur data', 'مهندس بيانات']], ['big data engineer', ['développeur big data', 'مهندس بيانات ضخمة']], ['database developer', ['développeur de bases de données', 'مطوّر قواعد بيانات']], ['cloud engineer', ['développeur cloud', 'مهندس سحابة']], ['DevOps engineer', ['développeur DevOps', 'مهندس DevOps']], ['API developer', ['développeur API', 'مطوّر واجهات برمجية']], ['GIS developer', ['développeur SIG', 'مطوّر نظم معلومات جغرافية']]] },
      { h: ['Systèmes, entreprise et sécurité', 'الأنظمة والمؤسسات والأمن'],
        p: ['*Embedded* veut dire « intégré dans une machine ». *IoT* = *Internet of Things*. En sécurité, on dit *security engineer*.', '*Embedded* تعني «مدمج في جهاز». و*IoT* هي *Internet of Things*. وفي الأمن نقول *security engineer*.'],
        t: [['cybersecurity engineer', ['développeur en cybersécurité', 'مهندس أمن سيبراني']], ['embedded developer', ['développeur embarqué', 'مطوّر أنظمة مدمجة']], ['IoT developer', ['développeur IoT', 'مطوّر إنترنت الأشياء']], ['systems developer', ['développeur systèmes', 'مطوّر أنظمة']], ['automation engineer', ['développeur automatisation', 'مهندس أتمتة']], ['ERP developer', ['développeur ERP', 'مطوّر أنظمة ERP']], ['enterprise application developer', ['développeur d’applications d’entreprise', 'مطوّر تطبيقات المؤسسات']], ['blockchain developer', ['développeur blockchain', 'مطوّر بلوك تشين']]] },
      { h: ['Parler de son métier', 'التحدث عن مهنتك'],
        p: ['Avec l’article : *I’m a back-end developer*. Pour les outils : *I work with*. Pour l’expérience : *I’ve been coding for five years*.', 'مع الأداة: *I’m a back-end developer*. وللأدوات: *I work with*. وللخبرة: *I’ve been coding for five years*.'],
        t: [['I’m a back-end developer.', ['Je suis développeur back-end.', 'أنا مطوّر واجهة خلفية.']], ['I work with databases.', ['Je travaille avec des bases de données.', 'أعمل مع قواعد البيانات.']], ['I’ve been coding for five years.', ['Je code depuis cinq ans.', 'أبرمج منذ خمس سنوات.']]] }],
    dialogue: [['A', 'What do you do?', ['Que faites-vous dans la vie ?', 'ما عملك؟']], ['B', 'I’m a mobile developer. And you?', ['Je suis développeur mobile. Et vous ?', 'أنا مطوّر تطبيقات هاتف. وأنت؟']], ['A', 'I’m a data engineer. I work with big databases.', ['Je suis ingénieure data. Je travaille avec de grandes bases.', 'أنا مهندسة بيانات. أعمل مع قواعد بيانات كبيرة.']], ['B', 'Great! We need someone like you.', ['Super ! Nous cherchons quelqu’un comme vous.', 'رائع! نحتاج إلى شخص مثلك.']]],
    oral: ['I am a software developer.', 'I work with databases.', 'What do you do?'],
    exo: [
      { q: ['« Développeur de jeux vidéo » :', '«مطوّر ألعاب»:'], o: ['game developer', 'developer of game', 'play developer'], w: ['Spécialité + *developer*.', 'التخصص ثم *developer*.'] },
      { q: ['*embedded developer* travaille sur :', '*embedded developer* يعمل على:'], o: [['des systèmes intégrés dans des machines', 'أنظمة مدمجة في الأجهزة'], ['des sites web', 'مواقع ويب'], ['des images', 'صور']], w: ['*embedded* = embarqué.', '*embedded* تعني مدمج.'] },
      { q: ['Laquelle est correcte ?', 'أي جملة صحيحة؟'], o: ['I built an app.', 'I built a software.', 'I built softwares.'], w: ['*software* ne se compte pas.', '*software* لا تُعدّ.'] },
      { ecoute: 'I’m a cybersecurity engineer.', o: [['Cybersécurité', 'أمن سيبراني'], ['Cloud', 'سحابة'], ['Base de données', 'قواعد بيانات']], w: ['*cybersecurity* = cybersécurité.', '*cybersecurity* هو الأمن السيبراني.'] },
      { ordre: 'I’ve been coding for five years', q: ['« Je code depuis cinq ans. »', '«أبرمج منذ خمس سنوات.»'], w: ['*have been* + *-ing* + *for*.', '*have been* مع *-ing* ثم *for*.'] }] },
  { id: 'dev-2', titre: ['Le travail en équipe', 'العمل ضمن فريق'],
    but: ['Parler en réunion quotidienne et décrire un bug.', 'أن تتكلم في الاجتماع اليومي وتصف خللًا.'],
    sec: [
      { h: ['La réunion du matin', 'اجتماع الصباح'],
        p: ['Le *stand-up* tient en trois phrases : hier au passé, aujourd’hui avec *-ing* ou *going to*, puis ce qui bloque avec *blocked*.', 'اجتماع *stand-up* ثلاث جمل: أمس بالماضي، واليوم بـ *-ing* أو *going to*، ثم ما يعيقك بـ *blocked*.'],
        t: [['Yesterday I fixed the login page.', ['Hier, j’ai corrigé la page de connexion.', 'أمس أصلحت صفحة الدخول.']], ['Today I’m working on the tests.', ['Aujourd’hui, je travaille sur les tests.', 'اليوم أعمل على الاختبارات.']], ['I’m blocked by the API.', ['Je suis bloqué par l’API.', 'تعيقني الواجهة البرمجية.']]] },
      { h: ['Décrire un bug', 'وصف خلل'],
        p: ['Trois éléments : ce que j’ai fait, ce que j’attendais, ce qui s’est passé. *Expected* et *actual* structurent tous les rapports de bug.', 'ثلاثة عناصر: ماذا فعلت، ماذا توقعت، ماذا حدث. وكلمتا *expected* و*actual* تنظمان كل تقرير.'],
        t: [['The app crashes when I click Save.', ['L’appli plante quand je clique sur Enregistrer.', 'يتعطل التطبيق عندما أضغط حفظ.']], ['Expected: the file is saved.', ['Attendu : le fichier est enregistré.', 'المتوقع: حفظ الملف.']], ['I can’t reproduce it.', ['Je n’arrive pas à le reproduire.', 'لا أستطيع إعادة إنتاجه.']]] },
      { h: ['Relire le code', 'مراجعة الشفرة'],
        p: ['Critiquez le code, pas la personne. Une question passe mieux qu’un ordre : *Could we rename this?*', 'انتقد الشفرة لا الشخص. والسؤال ألطف من الأمر: *Could we rename this?*'],
        t: [['Could we rename this variable?', ['Pourrait-on renommer cette variable ?', 'هل يمكننا تغيير اسم هذا المتغير؟']], ['Looks good to me.', ['Ça me semble bon.', 'يبدو جيدًا لي.']], ['Please add a test for this case.', ['Ajoutez un test pour ce cas.', 'أضف اختبارًا لهذه الحالة من فضلك.']]] }],
    dialogue: [['A', 'What are you working on today?', ['Sur quoi travailles-tu aujourd’hui ?', 'على ماذا تعمل اليوم؟']], ['B', 'I’m fixing a bug. The app crashes on old phones.', ['Je corrige un bug. L’appli plante sur les vieux téléphones.', 'أصلح خللًا. يتعطل التطبيق على الهواتف القديمة.']], ['A', 'Can you reproduce it?', ['Tu arrives à le reproduire ?', 'هل تستطيع إعادة إنتاجه؟']], ['B', 'Yes. I’ll add a test before I deploy.', ['Oui. J’ajouterai un test avant de déployer.', 'نعم. سأضيف اختبارًا قبل النشر.']]],
    oral: ['Today I am working on the tests.', 'The app crashes when I click here.', 'Looks good to me.'],
    exo: [
      { q: 'Yesterday I ___ two bugs.', o: ['fixed', 'fix', 'am fixing'], w: ['Hier : passé simple.', 'أمس: الماضي البسيط.'] },
      { q: ['*The app crashes* :', '*The app crashes*:'], o: [['L’appli plante', 'يتعطل التطبيق'], ['L’appli est lente', 'التطبيق بطيء'], ['L’appli est prête', 'التطبيق جاهز']], w: ['*crash* = planter.', '*crash* تعني يتعطل.'] },
      { q: ['La remarque la plus constructive :', 'الملاحظة الأكثر إيجابية:'], o: ['Could we rename this?', 'This is stupid.', 'You always do this.'], w: ['Une question sur le code.', 'سؤال عن الشفرة.'] },
      { ordre: 'I can’t reproduce the bug', q: ['« Je n’arrive pas à reproduire le bug. »', '«لا أستطيع إعادة إنتاج الخلل.»'], w: ['*can’t* + verbe simple.', '*can’t* ثم فعل بسيط.'] },
      { ecoute: 'I’m blocked by the database.', o: [['La base de données me bloque', 'قاعدة البيانات تعيقني'], ['J’ai fini la base', 'أنهيت القاعدة'], ['Je supprime la base', 'أحذف القاعدة']], w: ['*blocked by* = bloqué par.', '*blocked by* تعني معاق بسبب.'] }] },
  { id: 'dev-3', titre: ['Lire la documentation et les erreurs', 'قراءة الوثائق ورسائل الخطأ'],
    but: ['Comprendre un message d’erreur et une notice technique.', 'أن تفهم رسالة خطأ ووثيقة تقنية.'],
    sec: [
      { h: ['Les mots des messages d’erreur', 'كلمات رسائل الخطأ'],
        p: ['Les messages suppriment souvent *is* et les articles : *File not found* = *The file was not found*.', 'تحذف الرسائل غالبًا *is* والأدوات: *File not found* تعني *The file was not found*.'],
        t: [['File not found', ['Fichier introuvable', 'الملف غير موجود']], ['Access denied', ['Accès refusé', 'الوصول مرفوض']], ['Connection timed out', ['Délai de connexion dépassé', 'انتهت مهلة الاتصال']], ['Invalid password', ['Mot de passe incorrect', 'كلمة سر غير صحيحة']], ['Missing argument', ['Argument manquant', 'معامل ناقص']]] },
      { h: ['Les verbes de la documentation', 'أفعال الوثائق'],
        p: ['Les notices donnent des ordres : verbe seul en tête. *Deprecated* prévient que la fonction va disparaître.', 'تستعمل الوثائق صيغة الأمر: الفعل وحده في البداية. و*deprecated* تحذير بأن الوظيفة ستُلغى.'],
        t: [['Run the command', ['Lancez la commande', 'شغّل الأمر']], ['Set the value to true', ['Mettez la valeur à true', 'اجعل القيمة true']], ['This feature is deprecated.', ['Cette fonction est obsolète.', 'هذه الميزة ستُلغى.']], ['Make sure the server is running.', ['Vérifiez que le serveur tourne.', 'تأكد من أن الخادم يعمل.']]] },
      { h: ['Must, should, may', 'must وshould وmay'],
        p: ['Dans une norme technique, ces mots ont un sens strict : *must* = obligatoire, *should* = recommandé, *may* = facultatif.', 'في المعايير التقنية لهذه الكلمات معنى دقيق: *must* إلزامي، و*should* موصى به، و*may* اختياري.'],
        t: [['The key must be unique.', ['La clé doit être unique.', 'يجب أن يكون المفتاح فريدًا.']], ['You should encrypt the data.', ['Il est recommandé de chiffrer les données.', 'يُنصح بتشفير البيانات.']], ['You may skip this step.', ['Vous pouvez passer cette étape.', 'يمكنك تخطي هذه الخطوة.']]] }],
    dialogue: [['A', 'It says “Access denied”.', ['Ça dit « Accès refusé ».', 'يظهر «الوصول مرفوض».']], ['B', 'Make sure you have the right permissions.', ['Vérifie que tu as les bons droits.', 'تأكد من أن لديك الصلاحيات المناسبة.']], ['A', 'I do. Now it says “Connection timed out”.', ['Oui. Maintenant : « Délai dépassé ».', 'نعم. والآن «انتهت المهلة».']], ['B', 'Then the server isn’t running. Restart it.', ['Alors le serveur ne tourne pas. Redémarre-le.', 'إذن الخادم لا يعمل. أعد تشغيله.']]],
    oral: ['Make sure the server is running.', 'The connection timed out.', 'You should encrypt the data.'],
    exo: [
      { q: ['*This feature is deprecated* :', '*This feature is deprecated*:'], o: [['Elle va disparaître, évitez-la', 'ستُلغى فتجنبها'], ['Elle est nouvelle', 'جديدة'], ['Elle est obligatoire', 'إلزامية']], w: ['*deprecated* = obsolète.', '*deprecated* تعني قديمة وستُلغى.'] },
      { q: ['Dans une norme, *may* signifie :', 'في المعايير تعني *may*:'], o: [['facultatif', 'اختياري'], ['obligatoire', 'إلزامي'], ['interdit', 'ممنوع']], w: ['Obligatoire : *must*.', 'إلزامي: *must*.'] },
      { q: 'Make sure the server is ___.', o: ['running', 'run', 'ran'], w: ['*is running* = en marche.', '*is running* يعمل الآن.'] },
      { ecoute: 'File not found.', o: [['Fichier introuvable', 'الملف غير موجود'], ['Fichier trop grand', 'الملف كبير جدًا'], ['Fichier enregistré', 'حُفظ الملف']], w: ['*found* est le participe de *find*.', '*found* تصريف *find*.'] },
      { ecrit: ['Access denied'], q: ['Écrivez « Accès refusé ».', 'اكتب «الوصول مرفوض».'], w: ['*Access denied*.', '*Access denied*.'] }] },
  { id: 'dev-4', titre: ['Entretien, client et sécurité', 'المقابلة والزبون والأمن'],
    but: ['Présenter un projet, un délai et un risque.', 'أن تعرض مشروعًا وموعدًا ومخاطرة.'],
    sec: [
      { h: ['Présenter un projet', 'تقديم مشروع'],
        p: ['Problème, action, résultat, avec un chiffre vrai : *I built an app that reduced errors.* Dites *I* pour votre part, *we* pour l’équipe.', 'المشكلة ثم ما فعلته ثم النتيجة، مع رقم حقيقي: *I built an app that reduced errors.* قل *I* لعملك و*we* لعمل الفريق.'],
        t: [['I built an app for a school.', ['J’ai créé une application pour une école.', 'أنشأت تطبيقًا لمدرسة.']], ['It reduced the waiting time.', ['Cela a réduit le temps d’attente.', 'قلّل وقت الانتظار.']], ['I was responsible for the design.', ['J’étais responsable du design.', 'كنت مسؤولًا عن التصميم.']]] },
      { h: ['Parler délais avec un client', 'الحديث عن المواعيد مع الزبون'],
        p: ['Ne promettez pas trop vite. *It depends on* + nom. *Estimate* = estimation, *deadline* = date limite.', 'لا تَعِد بسرعة. *It depends on* ثم اسم. و*estimate* تقدير، و*deadline* موعد نهائي.'],
        t: [['It depends on the features.', ['Cela dépend des fonctionnalités.', 'يعتمد على الميزات.']], ['It will take about three weeks.', ['Cela prendra environ trois semaines.', 'سيستغرق نحو ثلاثة أسابيع.']], ['Can I send you an estimate?', ['Puis-je vous envoyer une estimation ?', 'هل يمكنني إرسال تقدير لك؟']]] },
      { h: ['Alerter sur la sécurité', 'التنبيه إلى الأمن'],
        p: ['Soyez direct sur un risque : *leak* = fuite, *breach* = intrusion, *backup* = sauvegarde. Le nom est *a backup*, le verbe *to back up*.', 'كن مباشرًا في المخاطر: *leak* تسريب، و*breach* اختراق، و*backup* نسخة احتياطية. الاسم *a backup* والفعل *to back up*.'],
        t: [['We need a backup every night.', ['Il nous faut une sauvegarde chaque nuit.', 'نحتاج إلى نسخة احتياطية كل ليلة.']], ['There was a data leak.', ['Il y a eu une fuite de données.', 'حدث تسريب للبيانات.']], ['Never share your password.', ['Ne partagez jamais votre mot de passe.', 'لا تشارك كلمة السر أبدًا.']]] }],
    dialogue: [['A', 'How long will it take?', ['Combien de temps cela prendra-t-il ?', 'كم سيستغرق ذلك؟']], ['B', 'It depends on the features. About three weeks.', ['Cela dépend des fonctionnalités. Environ trois semaines.', 'يعتمد على الميزات. نحو ثلاثة أسابيع.']], ['A', 'Can we skip the backups to go faster?', ['Peut-on se passer des sauvegardes pour aller plus vite ?', 'هل يمكننا الاستغناء عن النسخ الاحتياطية للإسراع؟']], ['B', 'I wouldn’t recommend it. You could lose everything.', ['Je ne le conseille pas. Vous pourriez tout perdre.', 'لا أنصح بذلك. قد تفقدون كل شيء.']]],
    oral: ['It will take about three weeks.', 'It depends on the features.', 'We need a backup every night.'],
    exo: [
      { q: 'It depends ___ the budget.', o: ['on', 'of', 'to'], w: ['*depend on*, pas *of*.', '*depend on*.'] },
      { q: ['*a data leak* :', '*a data leak*:'], o: [['une fuite de données', 'تسريب بيانات'], ['une sauvegarde', 'نسخة احتياطية'], ['un lac de données', 'بحيرة بيانات']], w: ['*leak* = fuite.', '*leak* تعني تسريب.'] },
      { q: 'We must ___ the files tonight.', o: ['back up', 'backup of', 'up back'], w: ['Verbe en deux mots : *back up*.', 'الفعل من كلمتين: *back up*.'] },
      { ordre: 'I was responsible for the design', q: ['« J’étais responsable du design. »', '«كنت مسؤولًا عن التصميم.»'], w: ['*responsible for*.', '*responsible for*.'] },
      { ecoute: 'It will take about two weeks.', o: [['Environ deux semaines', 'نحو أسبوعين'], ['Il y a deux semaines', 'قبل أسبوعين'], ['Dans deux semaines pile', 'بعد أسبوعين بالضبط']], w: ['*about* = environ.', '*about* تعني نحو.'] }] }],
  examen: [
    { q: ['*back-end* concerne :', '*back-end* يتعلق بـ:'], o: [['le serveur et les données', 'الخادم والبيانات'], ['l’apparence de la page', 'مظهر الصفحة'], ['le clavier', 'لوحة المفاتيح']] }, { q: 'The app ___ when I open it.', o: ['crashes', 'crash', 'crashing'] }, { q: 'Today I’m working ___ the API.', o: ['on', 'at', 'to'] },
    { q: ['*Access denied* :', '*Access denied*:'], o: [['Accès refusé', 'الوصول مرفوض'], ['Accès rapide', 'وصول سريع'], ['Accès ouvert', 'وصول مفتوح']] }, { q: 'The password ___ contain a number. It’s required.', o: ['must', 'may', 'might'] }, { q: 'I’m ___ IoT developer.', o: ['an', 'a', '—'] },
    { ecoute: 'We need a backup every night.', o: [['Une sauvegarde chaque nuit', 'نسخة احتياطية كل ليلة'], ['Un pack de nuit', 'حزمة ليلية'], ['Un retour demain', 'عودة غدًا']] }, { ordre: 'Can you reproduce the bug ?', q: ['« Pouvez-vous reproduire le bug ? »', '«هل يمكنك إعادة إنتاج الخلل؟»'] }],
  examenOral: ['I am a full stack developer.', 'The app crashes when I click here.', 'Make sure the server is running.', 'It depends on the features.']
});

;
// Guide de grammaire : fiches courtes, exemples, piège des francophones et des arabophones, mini-test.
// G id|niveau|famille|titre fr|ar  U usage fr|ar  F étiquette fr|ar|modèle anglais  t anglais|fr|ar  X faux|juste|fr|ar  Q question|juste|faux|faux|pourquoi fr|ar
window.FAMILLES = { present: ['Le présent', 'المضارع'], passe: ['Le passé', 'الماضي'], futur: ['Futur, pouvoir, devoir', 'المستقبل والقدرة والواجب'], phrase: ['Construire la phrase', 'بناء الجملة'], nom: ['Noms, adjectifs, petits mots', 'الأسماء والصفات والأدوات'] };
window.GRAM = `G be|A1|present|To be : être|الفعل to be
U *To be* dit qui vous êtes, où vous êtes et comment vous allez. En anglais, une phrase a toujours un verbe et un sujet.|يعبّر *to be* عمّن أنت وأين أنت وكيف حالك. الجملة الإنجليزية تحتاج دائمًا إلى فاعل وفعل، حتى حين لا تحتاج العربية إلى فعل.
F Affirmation|الإثبات|I am · you are · he is · we are
F Négation|النفي|I am not · she isn’t · they aren’t
F Question|السؤال|Are you…? · Is he…?
t I am from Niamey.|Je suis de Niamey.|أنا من نيامي.
t She isn’t at home.|Elle n’est pas à la maison.|هي ليست في البيت.
t Are they ready?|Sont-ils prêts ?|هل هم جاهزون؟
X I have 25 years.|I am 25 years old.|Pour l’âge, la faim, la soif et le froid, l’anglais dit « être ».|للعمر والجوع والعطش والبرد نستعمل *to be*.
X He teacher.|He is a teacher.|Le verbe *is* est obligatoire.|الفعل *is* ضروري ولا يُحذف.
Q They ___ my brothers.|are|is|am|*they* → *are*.|مع *they* نستعمل *are*.
Q ___ she a doctor?|Is|Are|Does|Avec *to be*, on inverse : *Is she…?*|مع *to be* نقدّم الفعل: *Is she…?*
Q I ___ hungry.|am|have|is|La faim se dit avec *to be*.|نعبّر عن الجوع بـ *to be*.
Q We ___ late. We are early.|aren’t|isn’t|don’t|Négation de *are* : *aren’t*.|نفي *are* هو *aren’t*.
G present|A1|present|Présent simple : habitudes et vérités|المضارع البسيط: العادات والحقائق
U On l’utilise pour ce qui est habituel, toujours vrai ou permanent. Mots amis : *always, usually, often, never, every day*.|نستعمله للعادات والحقائق والأمور الدائمة. كلمات تدل عليه: *always, usually, often, never, every day*.
F Affirmation|الإثبات|I work · he works
F Négation|النفي|I don’t work · he doesn’t work
F Question|السؤال|Do you work? · Does he work?
t I work every day.|Je travaille tous les jours.|أعمل كل يوم.
t She doesn’t eat meat.|Elle ne mange pas de viande.|هي لا تأكل اللحم.
t Do you speak Arabic?|Parlez-vous arabe ?|هل تتكلم العربية؟
X He work here.|He works here.|Avec *he, she, it*, le verbe prend *-s*.|مع *he, she, it* نضيف *-s* للفعل.
X She doesn’t works.|She doesn’t work.|Le *-s* est déjà dans *does* : une seule fois suffit.|حرف *-s* موجود في *does* فلا نكرره.
Q My sister ___ in a bank.|works|work|working|*my sister* = *she* → *-s*.|*my sister* تعني *she* فنضيف *-s*.
Q ___ you like tea?|Do|Are|Does|Avec *you*, la question commence par *do*.|مع *you* نبدأ السؤال بـ *do*.
Q He ___ drink coffee.|doesn’t|don’t|isn’t|Avec *he*, négation : *doesn’t*.|مع *he* النفي هو *doesn’t*.
Q Water ___ at 100 degrees.|boils|is boiling|boil|C’est toujours vrai : présent simple.|حقيقة دائمة: مضارع بسيط.
G encours|A1|present|Présent continu : en ce moment|المضارع المستمر: الآن
U On l’utilise pour une action en train de se passer, ou temporaire. Mots amis : *now, right now, at the moment, today*.|نستعمله لحدث يجري الآن أو مؤقت. كلمات تدل عليه: *now, right now, at the moment*.
F Affirmation|الإثبات|I am working · she is working
F Négation|النفي|We aren’t working
F Question|السؤال|Are you working?
t I’m cooking now.|Je suis en train de cuisiner.|أنا أطبخ الآن.
t They aren’t sleeping.|Ils ne dorment pas.|هم ليسوا نائمين الآن.
t What are you doing?|Que faites-vous ?|ماذا تفعل الآن؟
X I working now.|I am working now.|Il faut deux morceaux : *be* + verbe en *-ing*.|نحتاج إلى جزأين: *be* ثم الفعل مع *-ing*.
X I am knowing him.|I know him.|*Know, like, want, need, understand* ne se mettent presque jamais en *-ing*.|أفعال مثل *know, like, want, need* لا تأتي عادة مع *-ing*.
Q Listen! The baby ___.|is crying|cries|crying|« Écoute ! » : cela se passe maintenant.|«اسمع!» تعني أن الحدث يجري الآن.
Q We ___ lunch at the moment.|are having|have|having|*at the moment* → *be* + *-ing*.|*at the moment* تعني الآن: *be* مع *-ing*.
Q I ___ what you mean.|understand|am understanding|understanding|*Understand* reste au présent simple.|*understand* يبقى في المضارع البسيط.
Q ___ it raining?|Is|Does|Are|Question : *Is it raining?*|السؤال: *Is it raining?*
G choix|A2|present|Simple ou continu ? Bien choisir|بسيط أم مستمر؟
U Posez-vous une question : « D’habitude, ou en ce moment ? » D’habitude → présent simple. En ce moment → *be* + *-ing*.|اسأل نفسك: «عادةً أم الآن؟» عادةً: المضارع البسيط. الآن: *be* مع *-ing*.
F D’habitude|عادةً|I drink tea every morning.
F En ce moment|الآن|I am drinking tea now.
F Projet déjà fixé|موعد محدد|I am seeing the doctor tomorrow.
t He usually walks, but today he is taking the bus.|D’habitude il marche, mais aujourd’hui il prend le bus.|يمشي عادةً لكنه اليوم يركب الحافلة.
t I live in Zinder.|J’habite à Zinder.|أسكن في زندر.
t I’m staying with a friend this week.|Cette semaine, je loge chez un ami.|أقيم هذا الأسبوع عند صديق.
X I am going to work every day.|I go to work every day.|*every day* annonce une habitude.|*every day* تدل على عادة.
Q She ___ to music every evening.|listens|is listening|listen|Habitude : présent simple.|عادة: مضارع بسيط.
Q Be quiet! I ___ to concentrate.|am trying|try|tries|Maintenant : *be* + *-ing*.|الآن: *be* مع *-ing*.
Q We ___ our cousins on Saturday. It is planned.|are visiting|visits|visit usually|Un projet fixé se dit souvent avec *be* + *-ing*.|الموعد المحدد نعبّر عنه غالبًا بـ *be* مع *-ing*.
Q The sun ___ in the east.|rises|is rising|rise|Vérité générale.|حقيقة عامة.
G passe|A2|passe|Passé simple : c’est fini|الماضي البسيط: حدث انتهى
U On l’utilise pour une action terminée à un moment précis. Mots amis : *yesterday, last week, two days ago, in 2020*.|نستعمله لحدث انتهى في وقت محدد. كلمات تدل عليه: *yesterday, last week, two days ago*.
F Régulier|منتظم|work → worked · study → studied
F Irrégulier|غير منتظم|go → went · buy → bought
F Négation|النفي|I didn’t go
F Question|السؤال|Did you go?
t I visited my uncle yesterday.|J’ai rendu visite à mon oncle hier.|زرت عمي أمس.
t We didn’t see the film.|Nous n’avons pas vu le film.|لم نشاهد الفيلم.
t Did she call you?|Vous a-t-elle appelé ?|هل اتصلت بك؟
X I didn’t went.|I didn’t go.|Après *did* et *didn’t*, le verbe revient à la forme de base.|بعد *did* و*didn’t* يعود الفعل إلى صيغته الأصلية.
X I have seen him yesterday.|I saw him yesterday.|Avec *yesterday*, jamais *have* : on prend le passé simple.|مع *yesterday* لا نستعمل *have* بل الماضي البسيط.
Q They ___ to Agadez last month.|went|go|have gone|*last month* : passé simple, *go* → *went*.|*last month*: ماضٍ بسيط، *go* تصبح *went*.
Q Did you ___ the message?|read|readed|reading|Après *did*, forme de base.|بعد *did* نستعمل الصيغة الأصلية.
Q She ___ like the food.|didn’t|doesn’t liked|wasn’t|Négation au passé : *didn’t* + base.|النفي في الماضي: *didn’t* ثم الفعل الأصلي.
Q He ___ English two years ago.|studied|studyed|has studied|*y* devient *ied*, et *ago* demande le passé simple.|*y* تصبح *ied*، و*ago* تحتاج إلى الماضي البسيط.
G passecont|A2|passe|Passé continu : l’action en cours|الماضي المستمر
U Il décrit une action qui était en cours. Souvent, une autre action arrive et la coupe.|يصف حدثًا كان مستمرًا، وغالبًا ما يقطعه حدث آخر.
F Forme|الصيغة|was / were + verbe-ing
F Longue + courte|حدث طويل ثم قصير|I was sleeping when he called.
F Deux actions en même temps|حدثان معًا|She was reading while I was cooking.
t I was working at eight.|À huit heures, je travaillais.|كنت أعمل في الثامنة.
t They were eating when we arrived.|Ils mangeaient quand nous sommes arrivés.|كانوا يأكلون عندما وصلنا.
t What were you doing?|Que faisiez-vous ?|ماذا كنت تفعل؟
X I was slept.|I was sleeping.|Après *was*, on met *-ing* pour une action en cours.|بعد *was* نضيف *-ing* للحدث المستمر.
Q I ___ TV when the lights went out.|was watching|watched|were watching|Action longue coupée par une courte.|حدث طويل قطعه حدث قصير.
Q While she was cooking, he ___ the door.|opened|was open|opens|L’action courte est au passé simple.|الحدث القصير في الماضي البسيط.
Q They ___ playing outside.|were|was|did|*they* → *were*.|مع *they* نستعمل *were*.
Q What ___ you doing at noon?|were|did|was|Question : *were you doing*.|السؤال: *were you doing*.
G perfect|A2|passe|Present perfect : le passé qui touche le présent|المضارع التام
U On l’utilise quand le moment n’est pas dit, quand le résultat compte maintenant, ou quand cela continue encore. Mots amis : *ever, never, just, already, yet, for, since*.|نستعمله عندما لا نحدد الوقت، أو حين تهم النتيجة الآن، أو حين يستمر الحدث. كلمات تدل عليه: *ever, never, just, already, yet, for, since*.
F Affirmation|الإثبات|I have finished · she has finished
F Négation|النفي|I haven’t finished
F Question|السؤال|Have you finished?
F Durée|مدة|for three years · since 2020
t I have lost my keys.|J’ai perdu mes clés (je ne les ai pas).|أضعت مفاتيحي (ليست معي الآن).
t Have you ever been to London?|Êtes-vous déjà allé à Londres ?|هل زرت لندن من قبل؟
t I have lived here for five years.|J’habite ici depuis cinq ans.|أسكن هنا منذ خمس سنوات.
X I live here since 2020.|I have lived here since 2020.|« Depuis » en français va avec le présent. En anglais, il faut *have* + participe.|مع *since* لا نستعمل المضارع البسيط بل *have* مع التصريف الثالث.
X since three years|for three years|*for* + durée, *since* + point de départ.|*for* مع المدة، و*since* مع نقطة البداية.
Q I ___ here since Monday.|have been|am|was|*since* → *have* + participe.|*since* تحتاج إلى *have* مع التصريف الثالث.
Q She has worked here ___ ten years.|for|since|ago|Dix ans est une durée : *for*.|عشر سنوات مدة: *for*.
Q Have you ___ eaten camel meat?|ever|never|yet|« Déjà » dans une question d’expérience : *ever*.|«من قبل» في السؤال: *ever*.
Q He ___ just arrived.|has|have|is|*he* → *has*.|مع *he* نستعمل *has*.
G perfpasse|B1|passe|I did ou I have done ?|متى نقول I did ومتى I have done؟
U Demandez-vous : « Est-ce que je dis quand ? » Si oui, passé simple. Si non, present perfect.|اسأل نفسك: «هل أذكر الوقت؟» إن نعم فالماضي البسيط، وإن لا فالمضارع التام.
F Moment dit|الوقت مذكور|I saw her yesterday.
F Moment non dit|الوقت غير مذكور|I have seen her.
F Période terminée|فترة انتهت|I lived in Tahoua for two years. (not now)
F Période en cours|فترة مستمرة|I have lived in Tahoua for two years. (still)
t We have bought a car. We bought it last week.|Nous avons acheté une voiture. Nous l’avons achetée la semaine dernière.|اشترينا سيارة. اشتريناها الأسبوع الماضي.
t When did you arrive?|Quand êtes-vous arrivé ?|متى وصلت؟
t I haven’t eaten yet.|Je n’ai pas encore mangé.|لم آكل بعد.
X When have you arrived?|When did you arrive?|*When* demande un moment : passé simple.|*When* تسأل عن وقت محدد: ماضٍ بسيط.
Q I ___ my homework. Can I go out now?|have finished|finished yesterday it|finish|Le résultat compte maintenant.|النتيجة مهمة الآن.
Q She ___ to Dakar in 2019.|went|has gone|has been|Date précise : passé simple.|تاريخ محدد: ماضٍ بسيط.
Q ___ you ever ridden a horse?|Have|Did|Are|Expérience sans date : *have*.|تجربة دون تاريخ: *have*.
Q He ___ here for six months, and he likes it.|has worked|worked|works|Il travaille encore ici.|ما زال يعمل هنا.
G plusque|B1|passe|Had done : le passé avant le passé|الماضي التام
U Il montre ce qui s’est passé en premier quand vous racontez une histoire au passé.|يبيّن ما حدث أولًا عندما تحكي قصة في الماضي.
F Forme|الصيغة|had + participe passé
F Ordre|الترتيب|The bus had left when I arrived.
F Négation|النفي|I hadn’t eaten.
t I was tired because I hadn’t slept.|J’étais fatigué parce que je n’avais pas dormi.|كنت متعبًا لأنني لم أنم.
t She had already gone.|Elle était déjà partie.|كانت قد ذهبت.
t Had you met him before?|L’aviez-vous déjà rencontré ?|هل كنت قد قابلته من قبل؟
X When I arrived, the bus left already.|When I arrived, the bus had already left.|Le bus est parti avant : *had left*.|غادرت الحافلة قبل وصولي: *had left*.
Q The film ___ when we got there.|had started|has started|starts|Le film a commencé avant.|بدأ الفيلم قبل وصولنا.
Q I couldn’t pay because I ___ my card.|had forgotten|have forgotten|forget|L’oubli vient avant.|حدث النسيان أولًا.
Q She ___ never seen the sea before that day.|had|has|was|Avant un moment du passé : *had*.|قبل لحظة في الماضي: *had*.
G futur|A2|futur|Le futur : will, going to, -ing|المستقبل: will و going to
U Trois futurs : *will* pour décider maintenant ou prédire, *going to* pour une intention, *be* + *-ing* pour un rendez-vous fixé.|ثلاث صيغ: *will* لقرار الآن أو توقع، و*going to* لنيّة مسبقة، و*be* مع *-ing* لموعد محدد.
F Décision sur le moment|قرار الآن|I’ll help you.
F Intention|نيّة|I’m going to learn English.
F Rendez-vous|موعد|I’m meeting Ali at five.
F Négation|النفي|I won’t be late.
t The phone is ringing. I’ll answer it.|Le téléphone sonne. Je vais répondre.|الهاتف يرن. سأجيب.
t We’re going to buy a house.|Nous allons acheter une maison (c’est décidé).|سنشتري منزلًا (قررنا ذلك).
t It will be hot tomorrow.|Il fera chaud demain.|سيكون الجو حارًا غدًا.
X I will to go.|I will go.|Jamais *to* après *will*.|لا نضع *to* بعد *will*.
X When I will arrive, I’ll call you.|When I arrive, I’ll call you.|Après *when* et *if*, pas de *will*.|بعد *when* و*if* لا نستعمل *will*.
Q Wait! I ___ carry your bag.|will|am going|do|Décision prise à l’instant.|قرار في لحظته.
Q She ___ study medicine. She decided last year.|is going to|will to|goes to|Intention déjà décidée.|نيّة محددة من قبل.
Q When he ___, we’ll eat.|comes|will come|came|Après *when*, présent.|بعد *when* نستعمل المضارع.
Q Don’t worry, I ___ forget.|won’t|don’t will|not will|*will not* = *won’t*.|*will not* تصبح *won’t*.
G pouvoir|A2|futur|Can, could, may : pouvoir et demander|can و could و may
U *Can* dit ce que vous savez ou pouvez faire. *Could* rend la demande plus polie, ou parle du passé. *May* demande la permission.|*can* للقدرة، و*could* لطلب مهذب أو للماضي، و*may* لطلب الإذن.
F Capacité|القدرة|I can swim. · I can’t drive.
F Demande polie|طلب مهذب|Could you help me?
F Permission|الإذن|May I come in?
F Passé|الماضي|I could run fast when I was young.
t Can you hear me?|Vous m’entendez ?|هل تسمعني؟
t Could you repeat that, please?|Pourriez-vous répéter, s’il vous plaît ?|هل يمكنك الإعادة من فضلك؟
t You can’t park here.|Vous ne pouvez pas vous garer ici.|لا يمكنك الوقوف هنا.
X She cans swim.|She can swim.|*Can* ne change jamais, même avec *she*.|*can* لا تتغير أبدًا.
X I can to swim.|I can swim.|Jamais *to* après *can*.|لا نضع *to* بعد *can*.
Q He ___ speak three languages.|can|cans|can to|Même forme pour tous.|الصيغة نفسها مع الجميع.
Q ___ you open the window, please?|Could|Are|May|Demande polie à quelqu’un.|طلب مهذب من شخص.
Q When I was five, I ___ read.|could|can|may|Capacité au passé.|قدرة في الماضي.
Q ___ I use your phone?|May|Do|Am|On demande la permission.|نطلب الإذن.
G devoir|A2|futur|Must, have to, should : devoir|must و have to و should
U *Must* et *have to* sont des obligations. *Should* est un conseil. Attention : *mustn’t* interdit, *don’t have to* veut dire « ce n’est pas nécessaire ».|*must* و*have to* للواجب، و*should* للنصيحة. انتبه: *mustn’t* للمنع، أما *don’t have to* فتعني «ليس ضروريًا».
F Obligation|واجب|You must stop. · I have to work.
F Conseil|نصيحة|You should rest.
F Interdiction|منع|You mustn’t smoke here.
F Pas nécessaire|غير ضروري|You don’t have to pay.
t I have to get up early.|Je dois me lever tôt.|يجب أن أستيقظ مبكرًا.
t You should see a doctor.|Vous devriez voir un médecin.|ينبغي أن ترى طبيبًا.
t We don’t have to go.|Nous ne sommes pas obligés d’y aller.|لسنا مضطرين للذهاب.
X You must to come.|You must come.|Pas de *to* après *must* et *should*.|لا نضع *to* بعد *must* و*should*.
Q It’s free. You ___ pay.|don’t have to|mustn’t|must|Ce n’est pas nécessaire.|ليس ضروريًا.
Q You look ill. You ___ go home.|should|should to|must to|Un conseil, sans *to*.|نصيحة، دون *to*.
Q You ___ touch that! It’s dangerous.|mustn’t|don’t have to|should|Interdiction.|منع.
Q She ___ to work on Sundays.|has|have|must|*she* → *has to*.|مع *she* نقول *has to*.
G questions|A1|phrase|Poser une question|كيف نسأل؟
U L’ordre est presque toujours le même : mot interrogatif + auxiliaire + sujet + verbe.|الترتيب ثابت غالبًا: أداة السؤال ثم الفعل المساعد ثم الفاعل ثم الفعل.
F Avec be|مع be|Where are you?
F Avec do, does, did|مع do و does و did|Where do you live? · When did he leave?
F Quand « qui » est le sujet|عندما تكون who هي الفاعل|Who called? (pas de did)
F Mots|الأدوات|what · where · when · why · who · how
t Where do you live?|Où habitez-vous ?|أين تسكن؟
t How long does it take?|Combien de temps cela prend-il ?|كم يستغرق ذلك؟
t Why are you late?|Pourquoi êtes-vous en retard ?|لماذا أنت متأخر؟
X Where you live?|Where do you live?|Il manque l’auxiliaire *do*.|ينقص الفعل المساعد *do*.
X How you are?|How are you?|Avec *be*, le verbe passe devant le sujet.|مع *be* يأتي الفعل قبل الفاعل.
Q What time ___ the shop open?|does|do|is|*the shop* = *it* → *does*.|*the shop* تعني *it* فنستعمل *does*.
Q Where ___ you born?|were|did|are|On dit *to be born* : *were you born*.|نقول *to be born*: ‏*were you born*.
Q ___ did you do that?|Why|Who|Whose|On demande la raison.|نسأل عن السبب.
Q Who ___ the window?|broke|did break|did broke|*Who* est le sujet : pas de *did*.|*who* هي الفاعل فلا نستعمل *did*.
G ordre|A1|phrase|L’ordre des mots|ترتيب الكلمات
U En anglais, l’ordre donne le sens : sujet + verbe + complément + lieu + temps. L’adjectif se place avant le nom.|الترتيب يحدد المعنى: فاعل ثم فعل ثم مفعول ثم مكان ثم زمان. والصفة تأتي قبل الاسم.
F Phrase|الجملة|I bought a book in town yesterday.
F Adjectif|الصفة|a red car · two big houses
F Fréquence|التكرار|I often read. · She is always late.
t We eat dinner at home every evening.|Nous dînons à la maison tous les soirs.|نتعشى في البيت كل مساء.
t It’s a beautiful city.|C’est une belle ville.|إنها مدينة جميلة.
t He never drinks coffee.|Il ne boit jamais de café.|لا يشرب القهوة أبدًا.
X a car red|a red car|L’adjectif vient avant le nom, et ne prend jamais de *-s*.|الصفة قبل الاسم ولا تأخذ *-s* أبدًا.
X I speak very well English.|I speak English very well.|On ne sépare pas le verbe et son complément.|لا نفصل بين الفعل ومفعوله.
Q She has ___.|a small shop|a shop small|small a shop|Adjectif avant le nom.|الصفة قبل الاسم.
Q I ___ late for work.|am never|never am|never|Après *be*, avant les autres verbes.|بعد *be* وقبل بقية الأفعال.
Q They have three ___ children.|young|youngs|younger of|Pas de *-s* à l’adjectif.|الصفة لا تأخذ *-s*.
Q He plays ___.|football on Fridays|on Fridays football|Fridays football|Complément puis temps.|المفعول ثم الزمان.
G si|B1|phrase|Les phrases avec if|الجمل الشرطية if
U Le temps change selon la chance que cela arrive : toujours vrai, possible, imaginaire, ou trop tard.|يتغير الزمن حسب احتمال الحدوث: حقيقة، ممكن، خيالي، أو فات الأوان.
F Toujours vrai|حقيقة|If you heat ice, it melts.
F Possible|ممكن|If it rains, I’ll stay home.
F Imaginaire|خيالي|If I had money, I would travel.
F Trop tard|فات الأوان|If I had known, I would have come.
t If you study, you will succeed.|Si vous étudiez, vous réussirez.|إذا درست فستنجح.
t If I were you, I’d wait.|À votre place, j’attendrais.|لو كنت مكانك لانتظرت.
t I won’t go unless you come.|Je n’irai pas, sauf si vous venez.|لن أذهب إلا إذا أتيت.
X If I will have time, I’ll call.|If I have time, I’ll call.|Pas de *will* juste après *if*.|لا نستعمل *will* بعد *if* مباشرة.
X If I would be rich…|If I were rich…|Après *if*, le passé et non *would*.|بعد *if* نستعمل الماضي وليس *would*.
Q If it ___ tomorrow, we won’t play.|rains|will rain|rained|Possible : présent après *if*.|ممكن: مضارع بعد *if*.
Q If I ___ a car, I would drive you.|had|have|would have|Imaginaire : passé après *if*.|خيالي: ماضٍ بعد *if*.
Q If she had called, I ___ her.|would have helped|will help|would help|Trop tard : *would have* + participe.|فات الأوان: *would have* مع التصريف الثالث.
Q You’ll be late ___ you leave now.|unless|if|when|*unless* = sauf si.|*unless* تعني إلا إذا.
G passif|B2|phrase|Le passif : ce qui est fait|المبني للمجهول
U On l’utilise quand l’action compte plus que la personne, ou quand on ne sait pas qui l’a faite.|نستعمله عندما يكون الفعل أهم من الفاعل أو حين نجهل الفاعل.
F Présent|المضارع|It is made in Niger.
F Passé|الماضي|It was built in 1960.
F Futur|المستقبل|It will be finished soon.
F Qui l’a fait|الفاعل|by + personne
t English is spoken here.|On parle anglais ici.|يُتحدث بالإنجليزية هنا.
t The letter was sent yesterday.|La lettre a été envoyée hier.|أُرسلت الرسالة أمس.
t My phone has been stolen.|On m’a volé mon téléphone.|سُرق هاتفي.
X The house built in 1990.|The house was built in 1990.|Il faut *be* + participe passé.|نحتاج إلى *be* مع التصريف الثالث.
Q The bridge ___ last year.|was repaired|repaired|is repair|*be* au passé + participe.|*be* في الماضي مع التصريف الثالث.
Q Rice ___ in many countries.|is grown|grows by|is growing by|Passif présent : *is* + *grown*.|مبني للمجهول في المضارع: *is grown*.
Q This book was written ___ a doctor.|by|from|with|L’auteur est introduit par *by*.|نذكر الفاعل بعد *by*.
Q The results will ___ tomorrow.|be announced|announce|been announced|*will be* + participe.|*will be* مع التصريف الثالث.
G rapporte|B2|phrase|Rapporter des paroles|الكلام المنقول
U Quand vous racontez ce que quelqu’un a dit, le verbe recule d’un temps et les mots de temps changent.|عندما تنقل كلام شخص يرجع الفعل خطوة إلى الماضي وتتغير كلمات الزمن.
F Présent → passé|من المضارع إلى الماضي|“I am tired.” → He said he was tired.
F Will → would|من will إلى would|“I will come.” → She said she would come.
F Question|السؤال|He asked where I lived.
F Ordre|الأمر|She told me to wait.
t She said that she was busy.|Elle a dit qu’elle était occupée.|قالت إنها مشغولة.
t He asked if I spoke English.|Il a demandé si je parlais anglais.|سأل إن كنت أتكلم الإنجليزية.
t They told us not to worry.|Ils nous ont dit de ne pas nous inquiéter.|قالوا لنا ألا نقلق.
X He said me that…|He told me that…|*say something*, mais *tell someone*.|نقول *say something* لكن *tell someone*.
X He asked where did I live.|He asked where I lived.|Dans une question rapportée, l’ordre redevient normal.|في السؤال المنقول يعود الترتيب عاديًا.
Q She ___ me she was ill.|told|said|asked to|*tell* + personne.|*tell* يليها الشخص.
Q He said he ___ help us.|would|will|can|*will* devient *would*.|*will* تصبح *would*.
Q I asked him where he ___.|worked|did work|does work|Ordre normal, un temps en arrière.|ترتيب عادي مع الرجوع في الزمن.
Q The doctor told me ___ smoke.|not to|don’t|to not don’t|Ordre négatif : *not to*.|الأمر المنفي: *not to*.
G relatives|B1|phrase|Who, which, that, where, whose|الأسماء الموصولة
U Ces mots relient deux idées et précisent de qui ou de quoi on parle.|تربط هذه الكلمات فكرتين وتحدد عمّن أو عمّ نتحدث.
F Personnes|الأشخاص|the man who called
F Choses|الأشياء|the book which / that I read
F Lieux|الأماكن|the town where I was born
F Possession|الملكية|the girl whose father is a pilot
t I know a man who speaks six languages.|Je connais un homme qui parle six langues.|أعرف رجلًا يتكلم ست لغات.
t This is the phone that I bought.|C’est le téléphone que j’ai acheté.|هذا هو الهاتف الذي اشتريته.
t That’s the house where we lived.|C’est la maison où nous habitions.|هذا هو البيت الذي سكنا فيه.
X the man which called|the man who called|*Which* est pour les choses.|*which* للأشياء فقط.
X the book that I read it|the book that I read|On ne répète pas *it*.|لا نكرر الضمير *it* كما في العربية.
Q The woman ___ lives here is a nurse.|who|which|whose|Une personne : *who*.|شخص: *who*.
Q The film ___ we saw was long.|that|who|where|Une chose : *that* ou *which*.|شيء: *that* أو *which*.
Q The boy ___ bike was stolen is sad.|whose|who|which|Le vélo du garçon : *whose*.|دراجة الولد: *whose*.
Q This is the café ___ we met.|where|which|who|Un lieu : *where*.|مكان: *where*.
G toing|B1|phrase|To do ou doing ?|to do أم doing؟
U Le premier verbe décide de la forme du second. Il faut l’apprendre avec le verbe.|الفعل الأول يحدد صيغة الثاني، لذلك احفظهما معًا.
F Avec to|مع to|want · need · decide · hope · learn to do
F Avec -ing|مع -ing|enjoy · finish · avoid · mind · stop doing
F Après une préposition|بعد حرف جر|good at cooking · thank you for coming
F Le but|الغرض|I came to help.
t I want to learn English.|Je veux apprendre l’anglais.|أريد أن أتعلم الإنجليزية.
t She enjoys reading.|Elle aime lire.|تستمتع بالقراءة.
t Thank you for helping me.|Merci de m’avoir aidé.|شكرًا على مساعدتي.
X I enjoy to read.|I enjoy reading.|*Enjoy* est toujours suivi de *-ing*.|بعد *enjoy* دائمًا *-ing*.
X I came for help you.|I came to help you.|Le but se dit avec *to*, pas *for*.|نعبّر عن الغرض بـ *to* وليس *for*.
Q We decided ___ home.|to go|going|go|On dit *decide to do*.|نقول *decide to do*.
Q Have you finished ___?|eating|to eat|eat|On dit *finish doing*.|نقول *finish doing*.
Q He is good at ___.|drawing|draw|to draw|Après une préposition : *-ing*.|بعد حرف الجر: *-ing*.
Q I went to the shop ___ bread.|to buy|for buy|buying for|Le but : *to* + verbe.|الغرض: *to* مع الفعل.
G articles|A1|nom|A, an, the, ou rien|الأدوات a و an و the
U *A* : un parmi d’autres. *The* : celui que l’on connaît. Rien : une généralité.|*a* لشيء غير محدد، و*the* لشيء معروف، ولا نضع شيئًا عند التعميم.
F Un, une|غير محدد|a car · an apple · an hour
F Précis|محدد|the car over there
F En général|التعميم|I like music. · Life is short.
F Métier|المهنة|She is a nurse.
t I need a pen.|J’ai besoin d’un stylo.|أحتاج إلى قلم.
t The pen on the table is mine.|Le stylo sur la table est à moi.|القلم الذي على الطاولة لي.
t Children need sleep.|Les enfants ont besoin de sommeil.|الأطفال يحتاجون إلى النوم.
X I like the music.|I like music.|En général : pas de *the*, contrairement au français et à l’arabe.|عند التعميم لا نضع *the* رغم «الـ» في العربية.
X She is doctor.|She is a doctor.|Un métier demande *a* ou *an*.|المهنة تحتاج إلى *a* أو *an*.
Q He is ___ engineer.|an|a|the|Son de voyelle : *an*.|صوت متحرك: *an*.
Q I bought a shirt. ___ shirt is blue.|The|A|An|On sait déjà de quelle chemise on parle.|أصبح القميص معروفًا.
Q ___ is good for you.|Water|The water|A water|L’eau en général : rien.|الماء عمومًا: دون أداة.
Q It takes ___ hour.|an|a|the an|Le *h* de *hour* est muet.|حرف *h* في *hour* لا يُنطق.
G pluriel|A1|nom|Pluriel et noms qu’on ne compte pas|الجمع والأسماء غير المعدودة
U La plupart des noms prennent *-s*. Certains changent complètement, et d’autres ne se comptent jamais.|معظم الأسماء تأخذ *-s*، وبعضها يتغير كليًا، وبعضها لا يُعد أبدًا.
F Règle|القاعدة|book → books · bus → buses · baby → babies
F Irréguliers|شاذ|man → men · child → children · foot → feet
F Jamais au pluriel|لا تُجمع|information · advice · money · luggage · work
t Two children and three women.|Deux enfants et trois femmes.|طفلان وثلاث نساء.
t Can I give you some advice?|Puis-je vous donner un conseil ?|هل يمكنني أن أنصحك؟
t The news is good.|Les nouvelles sont bonnes.|الأخبار جيدة.
X informations|information|On dit *some information*, ou *a piece of information*.|نقول *some information* أو *a piece of information*.
X People is kind.|People are kind.|*People* est un pluriel.|*people* جمع.
Q There are five ___ in the room.|men|mans|mens|*man* → *men*.|*man* جمعها *men*.
Q I need some ___.|information|informations|an information|Indénombrable : jamais de *-s*.|غير معدود: دون *-s*.
Q She has two ___.|babies|babys|babyes|Consonne + *y* → *ies*.|حرف ساكن ثم *y* يصبح *ies*.
Q People ___ waiting outside.|are|is|was|*people* + *are*.|*people* مع *are*.
G quantite|A2|nom|Some, any, much, many|some و any و much و many
U Demandez-vous d’abord : « Est-ce que je peux compter ? » Des pommes, oui. De l’eau, non.|اسأل أولًا: «هل يمكن عدّه؟» التفاح نعم، والماء لا.
F On peut compter|معدود|many books · a few books
F On ne peut pas|غير معدود|much water · a little water
F Phrase affirmative|جملة مثبتة|some bread · a lot of friends
F Négation et question|النفي والسؤال|I don’t have any. · Is there any?
t How many children do you have?|Combien d’enfants avez-vous ?|كم طفلًا لديك؟
t We don’t have much time.|Nous n’avons pas beaucoup de temps.|ليس لدينا وقت كثير.
t Would you like some tea?|Voulez-vous du thé ?|هل تريد بعض الشاي؟
X How much people?|How many people?|Les personnes se comptent : *many*.|الناس يُعدّون: *many*.
Q How ___ sugar do you want?|much|many|a few|Le sucre ne se compte pas.|السكر غير معدود.
Q There aren’t ___ eggs.|any|some|much|Négation : *any*.|نفي: *any*.
Q I have ___ friends here.|a few|a little|much|Les amis se comptent.|الأصدقاء معدودون.
Q We need ___ milk.|some|a|many|Phrase affirmative, indénombrable.|جملة مثبتة وشيء غير معدود.
G pronoms|A1|nom|I, me, my, mine|الضمائر والملكية
U La forme change selon la place : sujet, complément, ou possession. *His* et *her* dépendent du propriétaire, pas de l’objet.|تتغير الصيغة حسب الموقع: فاعل أو مفعول أو ملكية. و*his* و*her* تتبعان المالك لا الشيء.
F Sujet|فاعل|I · you · he · she · it · we · they
F Complément|مفعول|me · you · him · her · it · us · them
F Possession + nom|ملكية مع اسم|my · your · his · her · its · our · their
F Possession seule|ملكية وحدها|mine · yours · his · hers · ours · theirs
t I know him and he knows me.|Je le connais et il me connaît.|أعرفه وهو يعرفني.
t Amina loves her father.|Amina aime son père.|أمينة تحب أباها.
t This bag is mine.|Ce sac est à moi.|هذه الحقيبة لي.
X Amina loves his father.|Amina loves her father.|Le propriétaire est Amina, une femme : *her*.|المالك أمينة وهي أنثى: *her*.
Q Can you help ___?|us|we|our|Complément : *us*.|مفعول: *us*.
Q Moussa called ___ mother.|his|her|him|Le propriétaire est Moussa.|المالك موسى.
Q Is this book ___?|yours|your|you|Sans nom après : *yours*.|دون اسم بعدها: *yours*.
Q ___ live next door.|They|Them|Their|Sujet : *they*.|فاعل: *they*.
G compare|A2|nom|Comparer : bigger, more, the best|المقارنة
U Adjectif court : *-er, the -est*. Adjectif long : *more, the most*. Quelques-uns sont irréguliers.|الصفة القصيرة: *-er* و*the -est*. والطويلة: *more* و*the most*. وبعضها شاذ.
F Court|قصيرة|small → smaller → the smallest
F Long|طويلة|expensive → more expensive → the most expensive
F Irrégulier|شاذ|good → better → best · bad → worse → worst
F Égal|تساوٍ|as tall as
t Niamey is bigger than Dosso.|Niamey est plus grande que Dosso.|نيامي أكبر من دوسو.
t This is the best tea in town.|C’est le meilleur thé de la ville.|هذا أفضل شاي في المدينة.
t He is as tall as his brother.|Il est aussi grand que son frère.|هو بطول أخيه.
X more big|bigger|Jamais *more* avec un adjectif court.|لا نستعمل *more* مع الصفة القصيرة.
X bigger that|bigger than|« Plus… que » : *than*, pas *that*.|«من» في المقارنة هي *than*.
Q Today is ___ than yesterday.|hotter|more hot|hottest|Court : *-er*, consonne doublée.|قصيرة: *-er* مع مضاعفة الحرف.
Q This exercise is ___ difficult.|more|most of|er|Long : *more*.|طويلة: *more*.
Q It was the ___ day of my life.|best|better|goodest|Superlatif irrégulier.|تفضيل شاذ.
Q She is as old ___ me.|as|than|that|Égalité : *as… as*.|تساوٍ: *as… as*.
G prep|A2|nom|In, on, at : temps et lieu|حروف الجر in و on و at
U Du plus large au plus précis : *in* (grand), *on* (jour, surface), *at* (heure, point).|من الأوسع إلى الأدق: *in* للكبير، و*on* لليوم والسطح، و*at* للساعة والنقطة.
F Temps|الزمن|in 2027 · in May · on Monday · at 8 o’clock
F Lieu|المكان|in Niger · on the table · at the door
F Mouvement|الحركة|go to school · go home
F À retenir|للحفظ|at night · in the morning · by bus
t The meeting is on Friday at ten.|La réunion est vendredi à dix heures.|الاجتماع يوم الجمعة في العاشرة.
t I was born in July.|Je suis né en juillet.|ولدت في يوليو.
t She arrived at the station.|Elle est arrivée à la gare.|وصلت إلى المحطة.
X in Monday|on Monday|Un jour demande *on*.|مع اليوم نستعمل *on*.
X I go at school.|I go to school.|Un déplacement demande *to*.|مع الحركة نستعمل *to*.
Q The shop opens ___ nine.|at|on|in|Une heure : *at*.|ساعة: *at*.
Q My birthday is ___ March.|in|on|at|Un mois : *in*.|شهر: *in*.
Q The keys are ___ the table.|on|at|in|Une surface : *on*.|سطح: *on*.
Q We went ___ the market.|to|at|in|Un déplacement : *to*.|حركة: *to*.
G ilya|A1|phrase|There is, there are : il y a|there is و there are: يوجد
U « Il y a » change en anglais : *there is* pour une chose, *there are* pour plusieurs.|«يوجد» تتغير في الإنجليزية: *there is* للمفرد و*there are* للجمع.
F Singulier|المفرد|There is a bank here.
F Pluriel|الجمع|There are two banks.
F Négation|النفي|There isn’t any water. · There aren’t any seats.
F Question|السؤال|Is there a doctor? · Are there any questions?
t There is a mosque near my house.|Il y a une mosquée près de chez moi.|يوجد مسجد قرب بيتي.
t There are ten students.|Il y a dix élèves.|يوجد عشرة طلاب.
t Is there a problem?|Y a-t-il un problème ?|هل توجد مشكلة؟
X It has a problem here.|There is a problem here.|« Il y a » ne se dit jamais avec *have*.|لا نقول «يوجد» بالفعل *have* أبدًا.
X There is five people.|There are five people.|Pluriel : *there are*.|الجمع: *there are*.
Q ___ a pharmacy near here?|Is there|There is|Are there|Question au singulier : *Is there*.|سؤال للمفرد: *Is there*.
Q There ___ many cars today.|are|is|has|*many cars* est un pluriel.|*many cars* جمع.
Q There ___ any milk left.|isn’t|aren’t|hasn’t|Le lait ne se compte pas : *isn’t*.|الحليب غير معدود: *isn’t*.
G ordres|A1|phrase|Ordres, conseils, invitations|الأوامر والنصائح والدعوات
U Le verbe seul suffit, sans sujet. *Don’t* interdit, *let’s* propose, *please* adoucit.|يكفي الفعل وحده دون فاعل. و*don’t* للمنع، و*let’s* للاقتراح، و*please* للتلطيف.
F Ordre|أمر|Open the door.
F Interdiction|منع|Don’t touch it.
F Proposition|اقتراح|Let’s go.
F Poli|بلطف|Please sit down.
t Turn right at the corner.|Tournez à droite au coin.|انعطف يمينًا عند الزاوية.
t Don’t be late.|Ne soyez pas en retard.|لا تتأخر.
t Let’s eat together.|Mangeons ensemble.|هيا نأكل معًا.
X You open the door, please.|Open the door, please.|On ne met pas *you*.|لا نضع *you*.
X Let’s to go.|Let’s go.|Pas de *to* après *let’s*.|لا نضع *to* بعد *let’s*.
Q ___ forget your keys!|Don’t|Not|Doesn’t|Interdiction : *Don’t* + verbe.|منع: *Don’t* مع الفعل.
Q ___ quiet, please.|Be|Are|Being|L’ordre de *to be* est *be*.|أمر *to be* هو *be*.
Q Let’s ___ a taxi.|take|to take|taking|*let’s* + verbe nu.|*let’s* مع الفعل المجرد.
G trop|A2|nom|Too, very, enough, so|too و very و enough و so
U *Very* = beaucoup, sans jugement. *Too* = trop, c’est un problème. *Enough* = assez.|*very* تعني جدًا دون مشكلة، و*too* أكثر من اللازم وهي مشكلة، و*enough* كافٍ.
F Avec un adjectif|مع الصفة|very hot · too hot · hot enough
F Avec un nom|مع الاسم|enough time · too much noise · too many cars
F Suite|تكملة|too tired to walk · old enough to drive
t It’s very hot, but I like it.|Il fait très chaud, mais j’aime ça.|الجو حار جدًا لكنني أحبه.
t It’s too hot to work.|Il fait trop chaud pour travailler.|الجو أشد حرارة من أن نعمل.
t She isn’t old enough to vote.|Elle n’est pas assez âgée pour voter.|ليست كبيرة بما يكفي لتصوّت.
X It’s enough big.|It’s big enough.|*Enough* se place après l’adjectif.|*enough* بعد الصفة.
X This is too good! (compliment)|This is so good!|Pour un compliment, *so* ou *very*, pas *too*.|للمدح نستعمل *so* أو *very* وليس *too*.
Q This bag is ___ heavy. I can’t carry it.|too|enough|very much|C’est un problème : *too*.|هناك مشكلة: *too*.
Q Is the room ___?|big enough|enough big|enough of big|*enough* après l’adjectif.|*enough* بعد الصفة.
Q We don’t have ___ money.|enough|too|very|*enough* avant le nom.|*enough* قبل الاسم.
Q There are too ___ people.|many|much|more|Les personnes se comptent.|الناس معدودون.
G adverbes|A2|nom|Good ou well ? Adjectif ou adverbe|good أم well؟ الصفة والحال
U L’adjectif décrit un nom, l’adverbe décrit une action. On ajoute souvent *-ly*.|الصفة تصف الاسم، والحال يصف الفعل، وغالبًا نضيف *-ly*.
F Règle|القاعدة|slow → slowly · easy → easily
F Irréguliers|شاذ|good → well · fast → fast · hard → hard
F Après be, look, feel|بعد be و look و feel|You look tired. (adjectif)
t She speaks English well.|Elle parle bien anglais.|تتكلم الإنجليزية جيدًا.
t He drives carefully.|Il conduit prudemment.|يقود بحذر.
t They work hard.|Ils travaillent dur.|يعملون بجد.
X She speaks good.|She speaks well.|Pour une action, *well*.|لوصف الفعل نستعمل *well*.
X He works hardly.|He works hard.|*Hardly* veut dire « à peine » !|*hardly* تعني «بالكاد»!
Q Please speak ___.|slowly|slow person|slower than|On décrit l’action : adverbe.|نصف الفعل: حال.
Q The food smells ___.|good|well|goodly|Après *smell*, un adjectif.|بعد *smell* نستعمل صفة.
Q He plays football very ___.|well|good|goods|Comment joue-t-il ? *well*.|كيف يلعب؟ *well*.
Q This is an ___ question.|easy|easily|ease|Devant un nom : adjectif.|قبل الاسم: صفة.
G usedto|B1|passe|Used to, be used to, get used to|used to و be used to و get used to
U Trois formes proches, trois sens : une habitude finie, être habitué, s’habituer.|ثلاث صيغ متقاربة بثلاثة معانٍ: عادة انتهت، والتعود، والاعتياد التدريجي.
F Autrefois|فيما مضى|I used to smoke.
F Être habitué|معتاد|I’m used to the heat.
F S’habituer|يعتاد|I’m getting used to the noise.
F Négation|النفي|I didn’t use to like tea.
t He used to live in Maradi.|Il habitait autrefois à Maradi.|كان يسكن في مرادي.
t She is used to working at night.|Elle a l’habitude de travailler la nuit.|هي معتادة على العمل ليلًا.
t You’ll get used to it.|Vous vous y habituerez.|ستعتاد على ذلك.
X I am used to wake up early.|I am used to waking up early.|Après *be used to* : nom ou *-ing*.|بعد *be used to*: اسم أو *-ing*.
X I use to go every day.|I usually go every day.|*Used to* n’existe qu’au passé. Au présent : *usually*.|*used to* للماضي فقط، وفي الحاضر *usually*.
Q When I was a child, I ___ walk to school.|used to|am used to|use to|Habitude du passé.|عادة في الماضي.
Q He is used to ___ alone.|living|live|lived|*be used to* + *-ing*.|*be used to* مع *-ing*.
Q Did you ___ to play football?|use|used|using|Après *did*, forme de base : *use*.|بعد *did* الصيغة الأصلية: *use*.
G modaux|B1|passe|Must have, should have, could have|must have و should have و could have
U Pour deviner, regretter ou reprocher à propos du passé : modal + *have* + participe passé.|للتخمين أو الندم أو اللوم حول الماضي: فعل ناقص ثم *have* ثم التصريف الثالث.
F Presque sûr|شبه مؤكد|She must have left.
F Possible|ممكن|She may have left.
F Impossible|مستحيل|She can’t have left.
F Regret, reproche|ندم أو لوم|You should have called.
t He must have forgotten.|Il a dû oublier.|لا بد أنه نسي.
t We should have waited.|Nous aurions dû attendre.|كان علينا الانتظار.
t It could have been worse.|Cela aurait pu être pire.|كان يمكن أن يكون أسوأ.
X You should have went.|You should have gone.|Participe passé, pas le passé simple.|التصريف الثالث وليس الماضي البسيط.
X She must left.|She must have left.|Sans *have*, on ne parle pas du passé.|دون *have* لا نتحدث عن الماضي.
Q The street is wet. It ___ rained.|must have|should have|can’t have|On déduit : *must have*.|نستنتج: *must have*.
Q I failed. I ___ studied more.|should have|must have|may have|Un regret.|ندم.
Q He can’t have ___ it. He was with me.|stolen|stole|steal|Participe passé.|التصريف الثالث.
G souhaits|B2|phrase|I wish, if only : souhaits et regrets|I wish و if only: التمني والندم
U Le verbe recule d’un temps : passé pour le présent, *had* + participe pour le passé.|يرجع الفعل خطوة في الزمن: الماضي للحاضر، و*had* مع التصريف الثالث للماضي.
F Présent irréel|حاضر غير واقعي|I wish I had a car.
F Passé regretté|ندم على الماضي|I wish I had listened.
F Agacement|انزعاج|I wish he would stop.
t I wish I were taller.|J’aimerais être plus grand.|ليتني أطول.
t If only we had known!|Si seulement nous avions su !|ليتنا كنا نعرف!
t I wish it would rain.|J’aimerais qu’il pleuve.|ليت المطر ينزل.
X I wish I have time.|I wish I had time.|Un souhait sur le présent se dit au passé.|التمني عن الحاضر يكون بصيغة الماضي.
Q I wish I ___ speak Chinese.|could|can|will|*can* recule et devient *could*.|*can* تصبح *could*.
Q I wish you ___ me yesterday.|had told|told|have told|Regret du passé : *had* + participe.|ندم على الماضي: *had* مع التصريف الثالث.
Q If only she ___ here now!|were|is|will be|Situation irréelle : *were*.|موقف غير واقعي: *were*.
G liens|B2|phrase|Although, despite, however, so that|أدوات الربط
U Certains mots de liaison veulent une phrase, d’autres un nom. C’est la seule difficulté.|بعض أدوات الربط تليها جملة وبعضها يليها اسم، وهذه هي الصعوبة الوحيدة.
F + phrase|+ جملة|although · because · so that · whereas
F + nom ou -ing|+ اسم أو -ing|despite · because of · due to
F Nouvelle phrase|جملة جديدة|However, … · Therefore, … · Moreover, …
t Although it was late, we stayed.|Bien qu’il fût tard, nous sommes restés.|رغم أن الوقت كان متأخرًا بقينا.
t Despite the rain, they played.|Malgré la pluie, ils ont joué.|رغم المطر لعبوا.
t Speak up so that everyone can hear.|Parlez plus fort pour que tout le monde entende.|ارفع صوتك حتى يسمع الجميع.
X Despite it was raining, …|Although it was raining, …|*Despite* ne peut pas être suivi d’une phrase.|*despite* لا تليها جملة.
X Although he was tired, but he came.|Although he was tired, he came.|Pas de *but* après *although*.|لا نضع *but* بعد *although*.
Q ___ his age, he runs every day.|Despite|Although|However|Un nom suit : *despite*.|يليها اسم: *despite*.
Q ___ she is young, she is wise.|Although|Despite|Due to|Une phrase suit : *although*.|تليها جملة: *although*.
Q The flight was cancelled due ___ fog.|to|of|for|*due to*.|نقول *due to*.
G inversion|C1|phrase|Never have I… : insister par l’inversion|التقديم للتأكيد
U Quand un mot négatif ouvre la phrase, l’auxiliaire passe devant le sujet, comme dans une question.|عندما تبدأ الجملة بكلمة نفي يتقدم الفعل المساعد على الفاعل كما في السؤال.
F Never, rarely|never و rarely|Never have I seen this.
F Not only|not only|Not only is it cheap, but it is also good.
F Only|only|Only then did he speak.
F À la place de if|بدل if|Had I known, … · Should you need help, …
t Rarely do we agree.|Nous sommes rarement d’accord.|نادرًا ما نتفق.
t No sooner had he left than it rained.|À peine était-il parti qu’il a plu.|ما إن غادر حتى أمطرت.
t Under no circumstances should you open it.|Vous ne devez l’ouvrir sous aucun prétexte.|لا تفتحه تحت أي ظرف.
X Never I have seen this.|Never have I seen this.|L’auxiliaire passe avant le sujet.|الفعل المساعد قبل الفاعل.
Q Rarely ___ late.|is she|she is|she|Inversion après *rarely*.|تقديم بعد *rarely*.
Q Not only ___ the race, but he broke the record.|did he win|he won|he did win|*did* + sujet + verbe nu.|*did* ثم الفاعل ثم الفعل.
Q ___ you need help, call me.|Should|Would|If should|*Should you* remplace *if you should*.|*Should you* تحل محل *if you should*.
G demo|A1|nom|This, that, these, those|أسماء الإشارة this وthat وthese وthose
U Deux questions suffisent : « C’est près ou loin ? » et « Il y en a un ou plusieurs ? »|يكفي سؤالان: «قريب أم بعيد؟» و«واحد أم أكثر؟»
F Près, un seul|قريب ومفرد|this book
F Loin, un seul|بعيد ومفرد|that book
F Près, plusieurs|قريب وجمع|these books
F Loin, plusieurs|بعيد وجمع|those books
t This is my brother.|Voici mon frère.|هذا أخي.
t Those houses are old.|Ces maisons, là-bas, sont vieilles.|تلك البيوت قديمة.
t I prefer these ones.|Je préfère ceux-ci.|أفضّل هذه.
X this shoes|these shoes|Au pluriel, *this* devient *these*.|في الجمع تصبح *this* ‏*these*.
Q ___ children over there are my cousins.|Those|That|This|Plusieurs, loin.|جمع بعيد.
Q Take ___ pen, here.|this|these|those|Un seul, près.|مفرد قريب.
Q ___ are my keys, in my hand.|These|This|That|Plusieurs, près.|جمع قريب.
G reflexifs|A2|nom|Myself, yourself, each other|myself وyourself وeach other
U On les emploie quand l’action revient sur le sujet, ou pour dire « tout seul, moi-même ».|نستعملها عندما يعود الفعل على الفاعل، أو لنقول «بنفسي».
F Singulier|المفرد|myself · yourself · himself · herself · itself
F Pluriel|الجمع|ourselves · yourselves · themselves
F L’un l’autre|بعضهم بعضًا|each other
F Tout seul|وحدي|by myself
t He taught himself English.|Il a appris l’anglais tout seul.|علّم نفسه الإنجليزية.
t We help each other.|Nous nous aidons.|نساعد بعضنا بعضًا.
t I live by myself.|Je vis seul.|أعيش وحدي.
X I wash myself and I dress myself.|I wash and get dressed.|Pour les gestes du matin, l’anglais n’ajoute rien.|في أفعال الصباح لا نضيف شيئًا بالإنجليزية.
X They love themselves. (l’un l’autre)|They love each other.|*Themselves* : chacun s’aime soi-même. *Each other* : l’un aime l’autre.|*themselves*: كل واحد يحب نفسه، و*each other*: يحب أحدهما الآخر.
Q She cut ___ with a knife.|herself|her|hers|L’action revient sur elle.|يعود الفعل عليها.
Q My sister and I phone ___ every day.|each other|ourselves|us|L’une appelle l’autre.|كل واحدة تتصل بالأخرى.
Q Did you paint it ___?|yourself|you|yours|« Vous-même ».|«بنفسك».
G tags|B1|phrase|Isn’t it? Aren’t you? : la petite question|السؤال الصغير: Isn’t it?
U On l’ajoute à la fin pour vérifier ou lancer la conversation. Elle inverse le signe de la phrase.|نضيفه في النهاية للتأكد أو لبدء الحديث، وهو يعكس إشارة الجملة.
F Positive → négative|مثبتة ← منفية|You’re Ali, aren’t you?
F Négative → positive|منفية ← مثبتة|He isn’t here, is he?
F Présent simple|مضارع بسيط|You smoke, don’t you?
F Passé|ماضٍ|She left, didn’t she?
t It’s late, isn’t it?|Il est tard, n’est-ce pas ?|الوقت متأخر، أليس كذلك؟
t You can drive, can’t you?|Tu sais conduire, non ?|تستطيع القيادة، أليس كذلك؟
t They haven’t eaten, have they?|Ils n’ont pas mangé, si ?|لم يأكلوا، أليس كذلك؟
X You like tea, no?|You like tea, don’t you?|L’anglais n’a pas un seul « n’est-ce pas » : il change avec le verbe.|لا توجد عبارة واحدة ثابتة بالإنجليزية بل تتغير مع الفعل.
Q He’s a teacher, ___ he?|isn’t|doesn’t|is|Avec *be* : *isn’t*.|مع *be*: ‏*isn’t*.
Q You didn’t call, ___ you?|did|didn’t|do|Négative → fin positive.|منفية ← نهاية مثبتة.
Q She works here, ___ she?|doesn’t|isn’t|don’t|Présent simple : *doesn’t*.|مضارع بسيط: *doesn’t*.
G indirectes|B2|phrase|Do you know where he is? : questions indirectes|الأسئلة غير المباشرة
U Elles sont plus polies. Après la formule d’ouverture, l’ordre redevient celui d’une phrase normale.|هي أكثر لطفًا. وبعد عبارة الافتتاح يعود الترتيب عاديًا.
F Mot interrogatif|أداة سؤال|Could you tell me where it is?
F Oui ou non|نعم أو لا|Do you know if he’s here?
F Doute|شك|I wonder what she wants.
F Service|خدمة|Would you mind waiting?
t Do you know what time it is?|Savez-vous l’heure qu’il est ?|هل تعرف كم الساعة؟
t I’d like to know how much it costs.|J’aimerais savoir combien ça coûte.|أود أن أعرف كم يكلف.
t Can you tell me if they’re open?|Pouvez-vous me dire s’ils sont ouverts ?|هل يمكنك أن تخبرني إن كانوا يفتحون؟
X Do you know where is the bank?|Do you know where the bank is?|Le verbe repasse après le sujet.|يعود الفعل بعد الفاعل.
X Can you tell me what does it mean?|Can you tell me what it means?|Pas de *do, does, did* dans la partie indirecte.|لا نستعمل *do, does, did* في الجزء غير المباشر.
Q I wonder why ___.|she left|did she leave|left she|Ordre normal.|ترتيب عادي.
Q Do you know ___ it’s true?|if|that is|does|Oui ou non : *if*.|نعم أو لا: *if*.
Q Would you mind ___ the window?|opening|to open|open|*mind* + *-ing*.|*mind* مع *-ing*.
G futurs2|B2|futur|Will be doing, will have done|will be doing وwill have done
U Le premier montre une action en cours à un moment du futur. Le second montre une action déjà finie à ce moment-là.|الأولى لحدث جارٍ في لحظة مستقبلية، والثانية لحدث منتهٍ حينها.
F En cours|جارٍ|At nine, I’ll be working.
F Terminé|منتهٍ|By nine, I’ll have finished.
F Durée|مدة|In May, I’ll have been here for a year.
F Mots amis|كلمات مرافقة|this time tomorrow · by Friday · by then
t This time tomorrow, I’ll be travelling.|Demain à cette heure, je serai en voyage.|في مثل هذا الوقت غدًا سأكون مسافرًا.
t She’ll have left by six.|Elle sera partie avant six heures.|ستكون قد غادرت قبل السادسة.
t Will you be needing the car?|Aurez-vous besoin de la voiture ?|هل ستحتاج إلى السيارة؟
X By Friday, I will finish it. (déjà fini ce jour-là)|By Friday, I will have finished it.|Avec *by*, on veut dire « ce sera déjà fait ».|مع *by* نقصد «سيكون قد تم».
Q Don’t call at eight. We ___ dinner.|’ll be having|’ll have had been|have|En cours à huit heures.|جارٍ في الثامنة.
Q By 2030, they ___ the bridge.|will have built|will building|will be build|Terminé avant cette date.|منتهٍ قبل ذلك التاريخ.
Q This time next week, I ___ on a beach.|’ll be lying|’ll have lie|lie|En cours à ce moment.|جارٍ في تلك اللحظة.
G participes|C1|phrase|Having done, seen from here : phrases courtes|جمل مختصرة بالتصريفات
U Le participe remplace une phrase entière, à condition que le sujet soit le même dans les deux parties.|يحل التصريف محل جملة كاملة بشرط أن يكون الفاعل واحدًا في الجزأين.
F En même temps|في الوقت نفسه|Walking home, I met Sara.
F Avant|قبله|Having eaten, we left.
F Passif|مبني للمجهول|Seen from here, it looks small.
F Négatif|منفي|Not knowing the way, I asked.
t Feeling ill, he went home.|Se sentant mal, il est rentré.|شعر بالمرض فعاد إلى البيت.
t Built in 1900, the house is still solid.|Construite en 1900, la maison est encore solide.|بُني البيت عام 1900 وما زال متينًا.
t Having lost my key, I had to wait.|Ayant perdu ma clé, j’ai dû attendre.|أضعت مفتاحي فاضطررت إلى الانتظار.
X Opening the door, the cat ran out.|When I opened the door, the cat ran out.|Le chat n’a pas ouvert la porte : les sujets sont différents.|القط لم يفتح الباب: الفاعلان مختلفان.
Q ___ the report, she went to bed.|Having finished|Finished|Having finish|Action terminée avant.|فعل انتهى قبله.
Q ___ from above, the river looks like a snake.|Seen|Seeing|See|On voit le fleuve : passif.|النهر هو المرئي: مبني للمجهول.
Q ___ wanting to disturb them, I left.|Not|Don’t|No|Négation : *not* + *-ing*.|النفي: *not* مع *-ing*.`.split(/\nG |^G /).filter(Boolean).map(b => {
  const [t, ...L] = b.trim().split('\n'), [id, niv, fam, a, c] = t.split('|'), g = { id, niv, fam, titre: [a, c], f: [], t: [], x: [], q: [] };
  for (const l of L) { const k = l[0], p = l.slice(2).split('|'); if (k === 'U') g.u = p; else if (k === 'F') g.f.push([[p[0], p[1]], p[2]]); else if (k === 't') g.t.push([p[0], [p[1], p[2]]]); else if (k === 'X') g.x.push([p[0], p[1], [p[2], p[3]]]); else if (k === 'Q') g.q.push({ q: p[0], o: p.slice(1, 4), w: [p[4], p[5]] }); }
  return g;
});
// Verbes irréguliers les plus utiles : base|passé|participe|fr|ar
window.VERBES = `be|was, were|been|être|يكون
have|had|had|avoir|يملك
do|did|done|faire|يفعل
go|went|gone|aller|يذهب
come|came|come|venir|يأتي
say|said|said|dire|يقول
tell|told|told|raconter|يخبر
get|got|got|obtenir, devenir|يحصل على
make|made|made|fabriquer|يصنع
take|took|taken|prendre|يأخذ
give|gave|given|donner|يعطي
see|saw|seen|voir|يرى
know|knew|known|savoir, connaître|يعرف
think|thought|thought|penser|يفكر
find|found|found|trouver|يجد
leave|left|left|partir, laisser|يغادر
feel|felt|felt|ressentir|يشعر
bring|brought|brought|apporter|يجلب
buy|bought|bought|acheter|يشتري
sell|sold|sold|vendre|يبيع
pay|paid|paid|payer|يدفع
send|sent|sent|envoyer|يرسل
spend|spent|spent|dépenser, passer|ينفق
lose|lost|lost|perdre|يخسر، يفقد
win|won|won|gagner|يفوز
keep|kept|kept|garder|يحتفظ
sleep|slept|slept|dormir|ينام
eat|ate|eaten|manger|يأكل
drink|drank|drunk|boire|يشرب
speak|spoke|spoken|parler|يتكلم
write|wrote|written|écrire|يكتب
read|read|read|lire|يقرأ
hear|heard|heard|entendre|يسمع
teach|taught|taught|enseigner|يعلّم
understand|understood|understood|comprendre|يفهم
forget|forgot|forgotten|oublier|ينسى
begin|began|begun|commencer|يبدأ
meet|met|met|rencontrer|يلتقي
stand|stood|stood|être debout|يقف
sit|sat|sat|s’asseoir|يجلس
run|ran|run|courir|يركض
drive|drove|driven|conduire|يقود
fly|flew|flown|voler (dans l’air)|يطير
break|broke|broken|casser|يكسر
fall|fell|fallen|tomber|يسقط
grow|grew|grown|grandir, cultiver|ينمو، يزرع
wear|wore|worn|porter (un vêtement)|يرتدي
choose|chose|chosen|choisir|يختار
build|built|built|construire|يبني
cut|cut|cut|couper|يقطع
put|put|put|mettre|يضع
hurt|hurt|hurt|blesser, faire mal|يؤذي
become|became|become|devenir|يصبح
hold|held|held|tenir|يمسك
lend|lent|lent|prêter|يعير
catch|caught|caught|attraper|يمسك، يلحق
sing|sang|sung|chanter|يغني
swim|swam|swum|nager|يسبح
steal|stole|stolen|voler (dérober)|يسرق
wake|woke|woken|réveiller|يستيقظ`.split('\n').map(l => l.split('|'));

;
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

;
// Histoires courtes : l = lignes [voix A/B/N, anglais, fr, ar] ; qs = questions (bonne réponse en premier).
window.HISTOIRES = [
  { id: 'telephone', titre: ['Le téléphone perdu', 'الهاتف الضائع'], sous: ['Karim cherche partout…', 'كريم يبحث في كل مكان…'], c: '#ff5a36,#4d2528',
    ico: '<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/>',
    l: [
      ['N', 'It is seven o’clock. Karim is late for work.', 'Il est sept heures. Karim est en retard pour le travail.', 'الساعة السابعة. كريم متأخر عن العمل.'],
      ['A', 'Where is my phone? I can’t find it!', 'Où est mon téléphone ? Je ne le trouve pas !', 'أين هاتفي؟ لا أجده!'],
      ['B', 'Is it on the table?', 'Est-il sur la table ?', 'هل هو على الطاولة؟'],
      ['A', 'No. And it isn’t in my bag.', 'Non. Et il n’est pas dans mon sac.', 'لا. وليس في حقيبتي.'],
      ['N', 'His wife takes her phone and calls him.', 'Sa femme prend son téléphone et l’appelle.', 'تأخذ زوجته هاتفها وتتصل به.'],
      ['B', 'Listen! I can hear it. It’s in the kitchen.', 'Écoute ! Je l’entends. Il est dans la cuisine.', 'اسمع! أسمعه. إنه في المطبخ.'],
      ['N', 'Karim opens the fridge. The phone is next to the milk.', 'Karim ouvre le réfrigérateur. Le téléphone est à côté du lait.', 'يفتح كريم الثلاجة. الهاتف بجانب الحليب.'],
      ['A', 'Now I have a very cold phone!', 'Maintenant, j’ai un téléphone très froid !', 'الآن لدي هاتف بارد جدًا!']],
    qs: [
      { q: ['Où est le téléphone ?', 'أين الهاتف؟'], o: [['Dans le réfrigérateur', 'في الثلاجة'], ['Dans le sac', 'في الحقيبة'], ['Sur la table', 'على الطاولة']], w: ['*in the fridge, next to the milk*.', '*in the fridge, next to the milk*.'] },
      { q: 'I ___ find my phone!', o: ['can’t', 'don’t', 'am not'], w: ['*can’t find* = ne trouve pas.', '*can’t find* تعني لا أجد.'] }] },
  { id: 'valise', titre: ['La mauvaise valise', 'الحقيبة الخطأ'], sous: ['À l’aéroport, une surprise.', 'مفاجأة في المطار.'], c: '#8fe9dc,#155e6b',
    ico: '<rect x="5" y="7" width="14" height="13" rx="2.500"/><path d="M9 7V3.500h6V7M9.500 11v5M14.500 11v5"/>',
    l: [
      ['N', 'Aïcha arrives in Accra. She takes a black suitcase.', 'Aïcha arrive à Accra. Elle prend une valise noire.', 'تصل عائشة إلى أكرا. تأخذ حقيبة سوداء.'],
      ['N', 'At the hotel, she opens it. There are football shoes and a ball!', 'À l’hôtel, elle l’ouvre. Il y a des chaussures de football et un ballon !', 'في الفندق تفتحها. فيها أحذية كرة قدم وكرة!'],
      ['A', 'Oh no! This isn’t my suitcase.', 'Oh non ! Ce n’est pas ma valise.', 'أوه لا! هذه ليست حقيبتي.'],
      ['N', 'Her phone rings.', 'Son téléphone sonne.', 'يرن هاتفها.'],
      ['B', 'Hello, my name is Kofi. I think I have your suitcase.', 'Bonjour, je m’appelle Kofi. Je crois que j’ai votre valise.', 'مرحبًا، اسمي كوفي. أظن أن حقيبتك معي.'],
      ['A', 'Yes! How do you know?', 'Oui ! Comment le savez-vous ?', 'نعم! كيف عرفت؟'],
      ['B', 'I have a match today, and I can’t play in a red dress.', 'J’ai un match aujourd’hui, et je ne peux pas jouer en robe rouge.', 'لدي مباراة اليوم ولا أستطيع اللعب بفستان أحمر.'],
      ['N', 'They meet at the hotel, and they laugh together.', 'Ils se retrouvent à l’hôtel et rient ensemble.', 'يلتقيان في الفندق ويضحكان معًا.']],
    qs: [
      { q: ['Pourquoi Kofi a-t-il besoin de sa valise ?', 'لماذا يحتاج كوفي إلى حقيبته؟'], o: [['Il a un match', 'لديه مباراة'], ['Il rentre chez lui', 'سيعود إلى بيته'], ['Il a froid', 'يشعر بالبرد']], w: ['*I have a match today.*', '*I have a match today.*'] },
      { q: 'This ___ my suitcase.', o: ['isn’t', 'don’t', 'not'], w: ['*This isn’t* = ce n’est pas.', '*This isn’t* تعني هذه ليست.'] }] },
  { id: 'voisine', titre: ['La nouvelle voisine', 'الجارة الجديدة'], sous: ['Elle ne parle qu’anglais.', 'لا تتكلم إلا الإنجليزية.'], c: '#ffb457,#b94a26',
    ico: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
    l: [
      ['N', 'There is a new woman next door. Her name is Grace.', 'Il y a une nouvelle femme à côté. Elle s’appelle Grace.', 'هناك امرأة جديدة في البيت المجاور. اسمها غريس.'],
      ['N', 'She comes from Nigeria, and she speaks only English.', 'Elle vient du Nigeria et ne parle qu’anglais.', 'هي من نيجيريا ولا تتكلم إلا الإنجليزية.'],
      ['A', 'Good evening! I’m making tea. Would you like some?', 'Bonsoir ! Je prépare du thé. En voulez-vous ?', 'مساء الخير! أنا أحضّر الشاي. هل تريدين بعضه؟'],
      ['B', 'Yes, please! You are very kind.', 'Oui, volontiers ! Vous êtes très gentille.', 'نعم من فضلك! أنت لطيفة جدًا.'],
      ['A', 'My English is small.', 'Mon anglais est petit.', 'إنجليزيتي قليلة.'],
      ['B', 'No problem. Your tea is big, and your heart is bigger!', 'Pas de problème. Votre thé est grand, et votre cœur encore plus !', 'لا مشكلة. شايك كبير وقلبك أكبر!'],
      ['N', 'Now they drink tea together every Friday.', 'Maintenant, elles boivent le thé ensemble tous les vendredis.', 'الآن تشربان الشاي معًا كل يوم جمعة.']],
    qs: [
      { q: ['D’où vient Grace ?', 'من أين غريس؟'], o: [['Du Nigeria', 'من نيجيريا'], ['Du Ghana', 'من غانا'], ['Du Niger', 'من النيجر']], w: ['*She comes from Nigeria.*', '*She comes from Nigeria.*'] },
      { q: ['Plus naturel que *My English is small* :', 'تعبير أفضل من *My English is small*:'], o: ['I speak a little English.', 'I am small English.', 'My English has small.'], w: ['*I speak a little English* = je parle un peu anglais.', '*I speak a little English* تعني أتكلم قليلًا من الإنجليزية.'] }] },
  { id: 'nuit', titre: ['La pharmacie de nuit', 'صيدلية الليل'], sous: ['Il est tard, un homme entre.', 'الوقت متأخر، يدخل رجل.'], c: '#5cc7d6,#0a3a43',
    ico: '<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/><path d="M17 3v4M15 5h4"/>',
    l: [
      ['N', 'It is late at night. A man comes into the pharmacy.', 'Il est tard dans la nuit. Un homme entre dans la pharmacie.', 'الوقت متأخر ليلًا. يدخل رجل إلى الصيدلية.'],
      ['A', 'Good evening. My son has a fever.', 'Bonsoir. Mon fils a de la fièvre.', 'مساء الخير. ابني لديه حمى.'],
      ['B', 'How old is he?', 'Quel âge a-t-il ?', 'كم عمره؟'],
      ['A', 'He is three weeks old.', 'Il a trois semaines.', 'عمره ثلاثة أسابيع.'],
      ['B', 'He is very young. He needs a doctor now. The hospital is open.', 'Il est très jeune. Il lui faut un médecin maintenant. L’hôpital est ouvert.', 'إنه صغير جدًا. يحتاج إلى طبيب الآن. المستشفى مفتوح.'],
      ['A', 'Can you call a taxi, please?', 'Pouvez-vous appeler un taxi, s’il vous plaît ?', 'هل يمكنك الاتصال بسيارة أجرة من فضلك؟'],
      ['B', 'Of course. I’m calling now.', 'Bien sûr. J’appelle tout de suite.', 'بالطبع. أتصل الآن.'],
      ['N', 'The next day, the man comes back. His son is better.', 'Le lendemain, l’homme revient. Son fils va mieux.', 'في اليوم التالي يعود الرجل. ابنه أفضل.']],
    qs: [
      { q: ['Où la pharmacienne envoie-t-elle l’enfant ?', 'إلى أين ترسل الصيدلانية الطفل؟'], o: [['À l’hôpital', 'إلى المستشفى'], ['À la maison', 'إلى البيت'], ['À l’école', 'إلى المدرسة']], w: ['*He needs a doctor now.*', '*He needs a doctor now.*'] },
      { q: 'How old ___ he?', o: ['is', 'has', 'does'], w: ['L’âge se dit avec *to be*.', 'العمر يُقال بفعل *to be*.'] }] }
];
// Sons proches. pour : fr, ar ou '' (tous). Conseil affiché après la réponse.
window.SONS = [
  { a: ['park', 'parc', 'حديقة'], b: ['bark', 'aboyer', 'ينبح'], pour: 'ar', ar: '*p*: أغلق شفتيك ثم أخرج الهواء دون صوت. ضع ورقة أمام فمك وستتحرك.' },
  { a: ['pen', 'stylo', 'قلم'], b: ['Ben', 'Ben (prénom)', 'بن (اسم)'], pour: 'ar', ar: 'في *pen* هواء قوي، وفي *Ben* صوت في الحلق.' },
  { a: ['van', 'camionnette', 'شاحنة صغيرة'], b: ['fan', 'ventilateur', 'مروحة'], pour: 'ar', ar: '*v* مثل *f* لكن مع صوت: تشعر باهتزاز في حلقك.' },
  { a: ['think', 'penser', 'يفكر'], b: ['sink', 'évier', 'مغسلة'], pour: 'fr', fr: '*th* : la langue touche les dents du haut. *s* : la langue reste derrière.' },
  { a: ['thank', 'remercier', 'يشكر'], b: ['tank', 'réservoir', 'خزان'], pour: 'fr', fr: '*th* est un souffle continu, *t* est un son bref.' },
  { a: ['hat', 'chapeau', 'قبعة'], b: ['at', 'à', 'في'], pour: 'fr', fr: 'Le *h* anglais se souffle, comme pour faire de la buée sur une vitre.' },
  { a: ['hair', 'cheveux', 'شعر'], b: ['air', 'air', 'هواء'], pour: 'fr', fr: 'Soufflez au début de *hair*. Sans souffle, on entend *air*.' },
  { a: ['ship', 'bateau', 'سفينة'], b: ['sheep', 'mouton', 'خروف'], pour: '', fr: '*ship* est court et détendu, *sheep* est long, avec un sourire.', ar: '*ship* قصير، و*sheep* طويل مثل الياء.' },
  { a: ['live', 'habiter', 'يسكن'], b: ['leave', 'partir', 'يغادر'], pour: '', fr: '*live* est court, *leave* est long.', ar: '*live* قصير و*leave* طويل.' },
  { a: ['thirteen', 'treize', 'ثلاثة عشر'], b: ['thirty', 'trente', 'ثلاثون'], pour: '', fr: 'Dans *thirteen*, la fin est longue et forte. Dans *thirty*, c’est le début.', ar: 'في *thirteen* النهاية طويلة وقوية، وفي *thirty* البداية هي القوية.' },
  { a: ['fifteen', 'quinze', 'خمسة عشر'], b: ['fifty', 'cinquante', 'خمسون'], pour: '', fr: 'Même règle : *-teen* est long, *-ty* est court.', ar: 'القاعدة نفسها: *-teen* طويلة و*-ty* قصيرة.' },
  { a: ['full', 'plein', 'ممتلئ'], b: ['fool', 'idiot', 'أحمق'], pour: '', fr: '*full* est court, *fool* est long, lèvres en avant.', ar: '*full* قصير، و*fool* طويل مثل الواو.' },
  { a: ['cat', 'chat', 'قط'], b: ['cut', 'couper', 'يقطع'], pour: '', fr: '*cat* : bouche bien ouverte. *cut* : bouche presque fermée.', ar: '*cat* بفم مفتوح، و*cut* بفم شبه مغلق.' }
];

;
// Sons : paires supplémentaires (priorités par langue maternelle) et accent des mots.
SONS.push(...`ar|pin|épingle|دبوس|bin|poubelle|سلة مهملات||*p* يخرج هواء قويًا دون صوت، و*b* بصوت.
ar|pack|emballer|يحزم|back|dos|ظهر||ضع يدك أمام فمك: مع *p* تشعر بالهواء.
ar|cup|tasse|فنجان|cub|petit d’un animal|شبل||في النهاية أيضًا: *p* دون صوت و*b* بصوت.
ar|vine|vigne|كرمة|fine|bien|جيد||*v* بصوت و*f* دون صوت، والفم في الوضع نفسه.
ar|save|sauver, garder|يحفظ|safe|en sécurité|آمن||الصوت قبل *v* أطول، والحلق يهتز.
ar|wait|attendre|ينتظر|wet|mouillé|مبتل||*wait* فيها حركة من إي إلى ياء، و*wet* صوت واحد قصير.
ar|late|en retard|متأخر|let|laisser|يدع||*late* طويل ومتحرك، و*let* قصير وثابت.
ar|paper|papier|ورق|pepper|poivre|فلفل||*pay-per* مقابل *pep-per*: الأول طويل.
ar|coat|manteau|معطف|caught|attrapé|أمسك||في *coat* تنغلق الشفتان في النهاية، وفي *caught* تبقى مفتوحة.
ar|low|bas|منخفض|law|loi|قانون||*low* تنتهي بصوت واو قصير، و*law* لا.
ar|chair|chaise|كرسي|share|partager|يشارك||*ch* تبدأ بتاء: ت + ش.
ar|watch|montre, regarder|ساعة، يشاهد|wash|laver|يغسل||*tch* فيها انفجار صغير، و*sh* هواء مستمر.
|pen|stylo|قلم|pin|épingle|دبوس|*pen* : bouche plus ouverte. *pin* : bouche presque fermée.|*pen* بفم أكثر انفتاحًا، و*pin* بفم شبه مغلق.
|desk|bureau (meuble)|مكتب|disk|disque|قرص|*e* comme dans « sept », *i* très court.|*e* مفتوحة و*i* قصيرة جدًا.
|price|prix|سعر|prize|prix gagné|جائزة|*price* finit par *s*, *prize* par *z* et sa voyelle est plus longue.|*price* تنتهي بسين، و*prize* بزاي وصوتها أطول.
|ice|glace|ثلج|eyes|yeux|عيون|Le son *z* à la fin allonge la voyelle.|الزاي في النهاية تطيل الصوت قبلها.
|bad|mauvais|سيئ|bed|lit|سرير|*bad* : mâchoire bien basse. *bed* : comme « bête », plus court.|*bad* بفك منخفض، و*bed* بفم أقل انفتاحًا.
|man|homme|رجل|men|hommes|رجال|Singulier *a* très ouvert, pluriel *e*.|المفرد *a* مفتوحة جدًا، والجمع *e*.
|work|travailler|يعمل|walk|marcher|يمشي|*work* : langue en arrière, son « eu ». *walk* : « o » long, le *l* ne se dit pas.|في *walk* لا ننطق *l*، والصوت مثل أو طويلة.
|sit|s’asseoir|يجلس|seat|siège|مقعد|*sit* court, *seat* long avec un sourire.|*sit* قصيرة و*seat* طويلة.
|fill|remplir|يملأ|feel|ressentir|يشعر|*fill* court, *feel* long.|*fill* قصيرة و*feel* طويلة.
|pull|tirer|يسحب|pool|piscine|مسبح|*pull* court, *pool* long, lèvres en avant.|*pull* قصيرة و*pool* طويلة.
|not|pas|ليس|note|note|ملاحظة|*not* est court. Dans *note*, la bouche se ferme à la fin.|*not* قصيرة، وفي *note* ينغلق الفم في النهاية.
|luck|chance|حظ|lock|fermer à clé|يقفل|*luck* : son court, bouche détendue. *lock* : « o » ouvert.|*luck* بفم مسترخٍ، و*lock* بصوت مفتوح.
|can|peux|يستطيع|can’t|ne peux pas|لا يستطيع|*can’t* est long et fort. *can* est souvent très faible dans la phrase.|*can’t* طويلة وقوية، أما *can* فضعيفة غالبًا في الجملة.
fr|then|alors|ثم|zen|zen|هادئ|*th* sonore : langue entre les dents, avec la voix. Pas un *z*.|
fr|breathe|respirer|يتنفس|breeze|brise|نسيم|Langue entre les dents pour *breathe*, derrière pour *breeze*.|
fr|mouth|bouche|فم|mouse|souris|فأر|*mouth* finit la langue entre les dents.|
fr|hungry|affamé|جائع|angry|en colère|غاضب|*hungry* commence par un souffle et *u* ; *angry* par *a* ouvert, sans souffle.|
fr|heat|chaleur|حرارة|eat|manger|يأكل|Sans le souffle du *h*, *heat* devient *eat*.|
fr|cheap|bon marché|رخيص|sheep|mouton|خروف|*ch* commence par un *t* : « tch ».|`.split('\n').map(l => { const p = l.split('|'); return { a: [p[1], p[2], p[3]], b: [p[4], p[5], p[6]], pour: p[0], ...(p[7] ? { fr: p[7] } : {}), ...(p[8] ? { ar: p[8] } : {}) }; }));
// Accent : la syllabe forte est en capitales.
window.ACCENTS = `TA-ble|table|طاولة
DOC-tor|médecin|طبيب
WA-ter|eau|ماء
MAR-ket|marché|سوق
HOS-pi-tal|hôpital|مستشفى
FA-mi-ly|famille|عائلة
BEAU-ti-ful|beau|جميل
DIF-fi-cult|difficile|صعب
HO-li-day|vacances|عطلة
in-TE-lli-gent|intelligent|ذكي
ho-TEL|hôtel|فندق
a-GAIN|encore|مجددًا
be-FORE|avant|قبل
be-CAUSE|parce que|لأن
for-GET|oublier|ينسى
re-PEAT|répéter|يكرر
de-CIDE|décider|يقرر
im-POR-tant|important|مهم
to-MO-rrow|demain|غدًا
com-PU-ter|ordinateur|حاسوب
re-MEM-ber|se souvenir|يتذكر
po-TA-to|pomme de terre|بطاطس
de-VE-lop|développer|يطوّر
e-LEC-tric|électrique|كهربائي
fan-TAS-tic|fantastique|رائع
e-co-NO-mic|économique|اقتصادي
in-for-MA-tion|information|معلومات
e-du-CA-tion|éducation|تعليم
con-ver-SA-tion|conversation|محادثة
af-ter-NOON|après-midi|بعد الظهر
un-der-STAND|comprendre|يفهم
en-gi-NEER|ingénieur|مهندس
Ja-pa-NESE|japonais|ياباني
pho-TO-gra-pher|photographe|مصور
PHO-to-graph|photographie|صورة
u-ni-VER-si-ty|université|جامعة
a-BI-li-ty|capacité|قدرة
MA-na-ger|responsable|مدير`.split('\n').map(l => l.split('|'));

;
// Scènes et histoires ajoutées. Écriture compacte.
// Z id|titre|ar|qui|ar|couleurs|ce que je sais faire|ar   I dessin   E réplique|fr|ar   = juste|fr|ar|pourquoi|ar   - faux|fr|ar|pourquoi|ar
// H id|titre|ar|sous-titre|ar|couleurs   I dessin   N, A ou B texte|fr|ar   ? question|ar   o juste;ar|faux;ar|faux;ar   w pourquoi|ar
((texte, histoires) => {
  let s, e, q;
  for (const l of texte.trim().split('\n')) {
    const k = l[0], p = l.slice(2).split('|');
    if (k === 'Z') SITUATIONS.push(s = { id: p[0], titre: [p[1], p[2]], qui: [p[3], p[4]], c: p[5], cap: [p[6], p[7]], ico: '', e: [] });
    else if (k === '*') s.med = 1; else if (k === 'I') s.ico = l.slice(2); else if (k === 'E') s.e.push(e = [p[0], p[1], p[2], []]); else e[3].push([k === '=' ? 1 : 0, ...p]);
  }
  for (const l of histoires.trim().split('\n')) {
    const k = l[0], p = l.slice(2).split('|');
    if (k === 'H') HISTOIRES.push(s = { id: p[0], titre: [p[1], p[2]], sous: [p[3], p[4]], c: p[5], ico: '', l: [], qs: [] });
    else if (k === 'I') s.ico = l.slice(2); else if ('NAB'.includes(k)) s.l.push([k, ...p]); else if (k === '?') s.qs.push(q = { q: p }); else if (k === 'o') q.o = p.map(x => x.split(';')); else q.w = p;
  }
})(`Z restaurant|Au restaurant|في المطعم|Un serveur vous accueille à Accra.|يستقبلك نادل في أكرا.|#ff9468,#8c3a28|Commander un repas et demander l’addition|أن أطلب وجبة وأطلب الحساب
I <path d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 3-3 6s1 4 3 4zM17 13v8"/>
E Good evening! Do you have a reservation?|Bonsoir ! Avez-vous une réservation ?|مساء الخير! هل لديك حجز؟
= No, but is there a table for two?|Non, mais y a-t-il une table pour deux ?|لا، لكن هل توجد طاولة لشخصين؟|*Is there…?* = y a-t-il.|*Is there…?* تعني هل يوجد.
- No, I am hungry two.|(phrase incorrecte)|(جملة غير صحيحة)|Dites le nombre après *for* : *a table for two*.|اذكر العدد بعد *for*: ‏*a table for two*.
- Yes, I like restaurants.|Oui, j’aime les restaurants.|نعم، أحب المطاعم.|Il demande si vous avez réservé.|يسأل إن كنت قد حجزت.
E Here is the menu. Are you ready to order?|Voici la carte. Êtes-vous prêt à commander ?|تفضل القائمة. هل أنت جاهز للطلب؟
= I’ll have the grilled fish, please.|Je vais prendre le poisson grillé, s’il vous plaît.|سآخذ السمك المشوي من فضلك.|*I’ll have…* est la façon naturelle de commander.|*I’ll have…* هي الطريقة الطبيعية للطلب.
- Give me fish!|Donne-moi du poisson !|أعطني سمكًا!|Compréhensible, mais trop sec. Ajoutez *please*.|مفهوم لكنه جاف. أضف *please*.
- I am a fish.|Je suis un poisson.|أنا سمكة.|*I am* dit ce que vous êtes. Le serveur sourit !|*I am* تعبّر عمّن أنت. النادل يبتسم!
E Would you like anything to drink?|Désirez-vous boire quelque chose ?|هل تريد شيئًا للشرب؟
= Just water, please.|Juste de l’eau, s’il vous plaît.|ماء فقط من فضلك.|*Just* = seulement.|*just* تعني فقط.
- Yes, I drink every day.|Oui, je bois tous les jours.|نعم، أشرب كل يوم.|Il attend une boisson, pas une habitude.|ينتظر اسم مشروب لا عادة.
- No, I don’t drinking.|(phrase incorrecte)|(جملة غير صحيحة)|Après *don’t*, le verbe est nu : *I don’t drink*.|بعد *don’t* يأتي الفعل مجردًا: *I don’t drink*.
E How was your meal?|Comment était votre repas ?|كيف كانت وجبتك؟
= Delicious! Could we have the bill, please?|Délicieux ! L’addition, s’il vous plaît ?|لذيذة! هل يمكننا الحصول على الحساب من فضلك؟|*the bill* = l’addition.|*the bill* تعني الحساب.
- It was delicious. Give me the money.|C’était délicieux. Donnez-moi l’argent.|كانت لذيذة. أعطني المال.|C’est vous qui payez ! Demandez *the bill*.|أنت من يدفع! اطلب *the bill*.
- I meal good.|(phrase incorrecte)|(جملة غير صحيحة)|Il manque le verbe : *It was good*.|ينقص الفعل: *It was good*.
Z aeroport|À l’aéroport|في المطار|Vous enregistrez votre valise.|تسجّل حقيبتك.|#5cc7d6,#155e6b|Enregistrer mes bagages et passer le contrôle|أن أسجل أمتعتي وأجتاز المراقبة
I <path d="M21 15v-2l-8-5V4a1.500 1.500 0 0 0-3 0v4l-8 5v2l8-2.500V18l-2 1.500V21l3.500-1 3.500 1v-1.500L13 18v-5.500z"/>
E Hello. Can I see your passport and ticket?|Bonjour. Puis-je voir votre passeport et votre billet ?|مرحبًا. هل يمكنني رؤية جواز سفرك وتذكرتك؟
= Here you are.|Les voici.|تفضل.|*Here you are* se dit en tendant quelque chose.|*Here you are* تُقال عند تقديم شيء.
- Here I am.|Me voici.|ها أنا ذا.|Vous dites « me voici ». L’agent veut vos papiers.|تعني «ها أنا». الموظف يريد أوراقك.
- I passport.|(phrase incorrecte)|(جملة غير صحيحة)|Il manque un verbe.|ينقص الفعل.
E How many bags are you checking in?|Combien de bagages enregistrez-vous ?|كم حقيبة تريد تسجيلها؟
= One, and this is my hand luggage.|Un, et ceci est mon bagage à main.|واحدة، وهذه حقيبة يدي.|*hand luggage* = bagage à main.|*hand luggage* تعني حقيبة اليد.
- Two hours.|Deux heures.|ساعتان.|*How many bags* demande un nombre de bagages.|*How many bags* تسأل عن عدد الحقائب.
- My luggages are heavy.|(phrase incorrecte)|(جملة غير صحيحة)|*Luggage* ne prend jamais de *-s*.|*luggage* لا تأخذ *-s* أبدًا.
E Did you pack your bag yourself?|Avez-vous fait votre valise vous-même ?|هل حزمت حقيبتك بنفسك؟
= Yes, I did.|Oui.|نعم.|Réponse courte : on reprend *did*.|جواب قصير: نعيد *did*.
- Yes, I am.|(ne répond pas)|(جواب غير مناسب)|La question est avec *did*, la réponse aussi.|السؤال بـ *did* والجواب كذلك.
- I don’t know, a man gave it to me.|Je ne sais pas, un homme me l’a donnée.|لا أعرف، أعطاني إياها رجل.|Ne transportez jamais la valise d’un inconnu.|لا تحمل أبدًا حقيبة شخص غريب.
E Boarding is at gate twelve at three thirty.|L’embarquement est porte douze à quinze heures trente.|الصعود من البوابة اثنتي عشرة في الثالثة والنصف.
= Gate twelve, three thirty. Thank you!|Porte douze, quinze heures trente. Merci !|البوابة اثنتا عشرة، الثالثة والنصف. شكرًا!|Répéter évite les erreurs.|التكرار يجنّب الأخطاء.
- Gate two, thirteen thirty?|Porte deux, treize heures trente ?|البوابة اثنتان، الواحدة والنصف؟|*twelve* = 12. Écoutez bien les nombres.|*twelve* تعني 12. انتبه للأرقام.
- I am boring.|Je suis ennuyeux.|أنا ممل.|*boarding* = embarquement ; *boring* = ennuyeux.|*boarding* الصعود و*boring* ممل.
Z rdv|Prendre rendez-vous|حجز موعد|La secrétaire d’un cabinet médical décroche.|تجيب سكرتيرة عيادة.|#8fe9dc,#0a6b55|Prendre rendez-vous chez le médecin|أن أحجز موعدًا عند الطبيب
I <rect x="3.500" y="5" width="17" height="15.500" rx="3"/><path d="M8 3v4M16 3v4M3.500 10h17M12 12.500v5M9.500 15h5"/>
E Doctor Smith’s office, good morning.|Cabinet du docteur Smith, bonjour.|عيادة الدكتور سميث، صباح الخير.
= Good morning. I’d like to make an appointment.|Bonjour. Je voudrais prendre rendez-vous.|صباح الخير. أود حجز موعد.|*make an appointment* = prendre rendez-vous.|*make an appointment* تعني حجز موعد.
- I want to make a date.|Je veux un rendez-vous amoureux.|أريد موعدًا غراميًا.|*A date* est un rendez-vous amoureux !|*a date* موعد غرامي!
- Is the doctor good?|Le docteur est-il bon ?|هل الطبيب جيد؟|Dites d’abord ce que vous voulez.|قل أولًا ما تريده.
E What seems to be the problem?|Quel est le problème ?|ما المشكلة؟
= I’ve had a cough for a week.|Je tousse depuis une semaine.|لدي سعال منذ أسبوع.|*have had* + *for* : depuis une durée.|*have had* مع *for* للمدة.
- I have a cough since a week.|(phrase incorrecte)|(جملة غير صحيحة)|« Depuis » + durée : *I’ve had… for a week*.|«منذ» مع مدة: *I’ve had… for a week*.
- No problem.|Pas de problème.|لا مشكلة.|Elle veut savoir pourquoi vous venez.|تريد معرفة سبب مجيئك.
E Can you come on Tuesday at nine?|Pouvez-vous venir mardi à neuf heures ?|هل يمكنك المجيء يوم الثلاثاء في التاسعة؟
= I’m afraid I’m working. Is Thursday possible?|Désolé, je travaille. Jeudi est-il possible ?|عذرًا، أعمل. هل الخميس ممكن؟|Une raison, puis une autre proposition.|سبب ثم اقتراح آخر.
- No.|Non.|لا.|Proposez un autre jour.|اقترح يومًا آخر.
- Yes, I can to come.|(phrase incorrecte)|(جملة غير صحيحة)|Pas de *to* après *can*.|لا نضع *to* بعد *can*.
E Yes, Thursday at ten. Your name, please?|Oui, jeudi à dix heures. Votre nom ?|نعم، الخميس في العاشرة. اسمك من فضلك؟
= Issa Moussa. That’s M, O, U, double S, A.|Issa Moussa. M, O, U, deux S, A.|عيسى موسى. M, O, U, double S, A.|*double S* = deux S.|*double S* تعني حرفي S.
- My name is Thursday.|Je m’appelle Jeudi.|اسمي الخميس.|Elle demande votre nom.|تسأل عن اسمك.
- I name Issa.|(phrase incorrecte)|(جملة غير صحيحة)|*My name is Issa* ou *I’m Issa*.|*My name is Issa* أو *I’m Issa*.
Z voisin|Le voisin bruyant|الجار المزعج|Il est minuit. La musique est très forte.|إنه منتصف الليل والموسيقى عالية جدًا.|#ff5a36,#c0392b|Me plaindre sans me fâcher|أن أشتكي دون غضب
I <path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>
E Hi! Can I help you?|Salut ! Je peux vous aider ?|مرحبًا! هل أساعدك؟
= Hi. I’m sorry to bother you. I live next door.|Bonsoir. Désolé de vous déranger. J’habite à côté.|مرحبًا. عذرًا على الإزعاج. أسكن بجوارك.|Commencer doucement aide à obtenir ce que l’on veut.|البداية اللطيفة تساعد على تحقيق ما تريد.
- Stop this noise now!|Arrêtez ce bruit tout de suite !|أوقف هذه الضوضاء الآن!|La colère ferme la discussion.|الغضب ينهي الحوار.
- I am the neighbour noisy.|(ordre des mots incorrect)|(ترتيب غير صحيح)|L’adjectif vient avant le nom.|الصفة قبل الاسم.
E Oh, is something wrong?|Oh, il y a un problème ?|أوه، هل هناك مشكلة؟
= Could you turn the music down a little?|Pourriez-vous baisser un peu la musique ?|هل يمكنك خفض الموسيقى قليلًا؟|*turn down* = baisser le son.|*turn down* تعني خفض الصوت.
- Could you turn down me?|(phrase incorrecte)|(جملة غير صحيحة)|C’est la musique qu’il faut baisser.|الموسيقى هي التي يجب خفضها.
- Turn it up, please.|Montez le son, s’il vous plaît.|ارفع الصوت من فضلك.|*up* = plus fort. C’est l’inverse !|*up* أعلى. هذا عكس المطلوب!
E I’m so sorry. I didn’t know it was so loud.|Je suis désolé. Je ne savais pas que c’était si fort.|أعتذر بشدة. لم أعرف أن الصوت عالٍ هكذا.
= That’s all right. I have to get up early.|Ce n’est pas grave. Je dois me lever tôt.|لا بأس. يجب أن أستيقظ مبكرًا.|Vous acceptez l’excuse et vous donnez la raison.|تقبل الاعتذار وتذكر السبب.
- You are a liar.|Vous êtes un menteur.|أنت كاذب.|Il s’est excusé : restez aimable.|لقد اعتذر: ابقَ لطيفًا.
- I must to sleep.|(phrase incorrecte)|(جملة غير صحيحة)|Pas de *to* après *must*.|لا نضع *to* بعد *must*.
E Come in for tea one day!|Venez prendre le thé un jour !|تفضل لشرب الشاي يومًا ما!
= With pleasure. Good night!|Avec plaisir. Bonne nuit !|بكل سرور. تصبح على خير!|À minuit, *good night* convient parfaitement.|في منتصف الليل *good night* مناسبة تمامًا.
- Good morning!|Bonjour !|صباح الخير!|Il est minuit !|إنه منتصف الليل!
- I am a tea.|Je suis un thé.|أنا شاي.|Répondez à l’invitation.|أجب عن الدعوة.
Z collegue|Aider un collègue|مساعدة زميل|Sara, nouvelle au bureau, est perdue.|سارة، زميلة جديدة، حائرة.|#ffb457,#b5611c|Expliquer une tâche à un collègue|أن أشرح مهمة لزميل
I <rect x="3" y="4" width="18" height="12" rx="2.500"/><path d="M8 20h8M12 16v4"/>
E Sorry to bother you. Do you have a minute?|Désolée de te déranger. Tu as une minute ?|عذرًا على الإزعاج. هل لديك دقيقة؟
= Of course. What’s up?|Bien sûr. Qu’y a-t-il ?|بالطبع. ما الأمر؟|*What’s up?* est amical entre collègues.|*What’s up?* ودية بين الزملاء.
- I have sixty seconds.|J’ai soixante secondes.|لدي ستون ثانية.|*a minute* = un petit moment.|*a minute* تعني لحظة قصيرة.
- What is your problem?|C’est quoi ton problème ?|ما مشكلتك؟|En anglais, cette phrase sonne agressive.|هذه العبارة تبدو عدوانية بالإنجليزية.
E I can’t print this report.|Je n’arrive pas à imprimer ce rapport.|لا أستطيع طباعة هذا التقرير.
= Let me have a look.|Laisse-moi regarder.|دعيني ألقي نظرة.|*have a look* = jeter un coup d’œil.|*have a look* تعني إلقاء نظرة.
- Let me to look.|(phrase incorrecte)|(جملة غير صحيحة)|*let me* + verbe nu.|*let me* مع الفعل المجرد.
- I look like a printer.|Je ressemble à une imprimante.|أبدو مثل الطابعة.|*look like* = ressembler à.|*look like* تعني يشبه.
E Is it broken?|Elle est cassée ?|هل هي معطلة؟
= No, it has just run out of paper.|Non, il n’y a juste plus de papier.|لا، نفد الورق فقط.|*run out of* = ne plus avoir de.|*run out of* تعني نفد.
- No, it ran out of the office.|Non, elle s’est enfuie du bureau.|لا، هربت من المكتب.|*run out of* + *the office* = sortir en courant.|هنا تعني الخروج جريًا.
- Yes, it is broke.|Oui, elle est fauchée.|نعم، هي مفلسة.|*broken* = cassé ; *broke* = sans argent.|*broken* مكسور و*broke* مفلس.
E Thank you so much! You saved my day.|Merci beaucoup ! Tu m’as sauvée.|شكرًا جزيلًا! أنقذت يومي.
= Any time. Just ask if you need anything.|Quand tu veux. Demande si tu as besoin.|في أي وقت. اسألي إذا احتجت شيئًا.|*Any time* = de rien, avec plaisir.|*Any time* تعني على الرحب والسعة.
- It’s nothing for you.|(maladroit)|(تعبير غير موفق)|Dites *You’re welcome* ou *Any time*.|قل *You’re welcome* أو *Any time*.
- Please.|S’il vous plaît.|من فضلك.|Pour répondre à merci : *You’re welcome*.|للرد على الشكر: *You’re welcome*.
Z urgence|Un accident dans la rue|حادث في الشارع|Vous appelez les secours.|تتصل بالإسعاف.|#ff5a36,#4d2528|Appeler les secours|أن أتصل بالإسعاف
*
I <path d="M12 3l9.500 17h-19z"/><path d="M12 10v4M12 17v.1"/>
E Emergency services. What’s happened?|Services de secours. Que s’est-il passé ?|خدمات الطوارئ. ماذا حدث؟
= There’s been an accident. A man is hurt.|Il y a eu un accident. Un homme est blessé.|وقع حادث. هناك رجل مصاب.|L’événement, puis la victime.|الحدث ثم المصاب.
- I am an accident.|Je suis un accident.|أنا حادث.|*There’s been an accident* = il y a eu un accident.|*There’s been an accident* تعني وقع حادث.
- Hello, how are you?|Bonjour, comment allez-vous ?|مرحبًا، كيف حالك؟|En urgence, allez droit au but.|في الطوارئ ادخل في الموضوع مباشرة.
E Where are you exactly?|Où êtes-vous exactement ?|أين أنت بالضبط؟
= On Market Street, next to the bank.|Rue du Marché, à côté de la banque.|في شارع السوق، بجانب البنك.|Une rue et un repère.|شارع ومعلم قريب.
- In the street.|Dans la rue.|في الشارع.|Trop vague : donnez un nom ou un repère.|غامض جدًا: اذكر اسمًا أو معلمًا.
- I am fine, thanks.|Je vais bien, merci.|أنا بخير، شكرًا.|On demande le lieu.|السؤال عن المكان.
E Is he awake? Is he breathing?|Est-il éveillé ? Respire-t-il ?|هل هو واعٍ؟ هل يتنفس؟
= He’s breathing, but he isn’t answering me.|Il respire, mais il ne me répond pas.|يتنفس لكنه لا يرد عليّ.|Dites ce que vous voyez, simplement.|قل ما تراه ببساطة.
- He is bread.|C’est du pain.|هو خبز.|*bread* = pain ; *breathing* = qui respire.|*bread* خبز و*breathing* يتنفس.
- Yes, he awake.|(phrase incorrecte)|(جملة غير صحيحة)|Il manque *is* : *he is awake*.|تنقص *is*: ‏*he is awake*.
E An ambulance is coming. Stay on the line.|Une ambulance arrive. Restez en ligne.|سيارة الإسعاف قادمة. ابقَ على الخط.
= OK, I’m staying with him.|D’accord, je reste avec lui.|حسنًا، سأبقى معه.|Vous confirmez ce que vous faites.|تؤكد ما تفعله.
- Goodbye!|Au revoir !|مع السلامة!|*Stay on the line* = ne raccrochez pas.|*Stay on the line* تعني لا تغلق الخط.
- I stay on the lion.|Je reste sur le lion.|أبقى على الأسد.|*line* = ligne ; *lion* = lion !|*line* خط و*lion* أسد!`, `H bus|Le dernier bus|الحافلة الأخيرة|Il est tard et il pleut…|الوقت متأخر والمطر ينزل…|#5cc7d6,#155e6b
I <rect x="4" y="4" width="16" height="13" rx="3"/><path d="M4 11h16M8 20v-3M16 20v-3"/>
N It was ten o’clock at night, and it was raining.|Il était dix heures du soir et il pleuvait.|كانت العاشرة ليلًا وكانت تمطر.
N Halima was running to the bus stop.|Halima courait vers l’arrêt de bus.|كانت حليمة تركض نحو موقف الحافلة.
A Wait! Please, wait!|Attendez ! S’il vous plaît, attendez !|انتظر! من فضلك انتظر!
N But the bus had already left.|Mais le bus était déjà parti.|لكن الحافلة كانت قد غادرت.
B Did you miss it too? I’m walking home. We can share my umbrella.|Vous l’avez raté aussi ? Je rentre à pied. Nous pouvons partager mon parapluie.|فاتتك أنت أيضًا؟ سأعود مشيًا. يمكننا مشاركة مظلتي.
A Thank you! Wait… aren’t you my new teacher?|Merci ! Attendez… n’êtes-vous pas ma nouvelle professeure ?|شكرًا! لحظة… ألستِ معلمتي الجديدة؟
B Yes! And don’t be late tomorrow!|Oui ! Et ne soyez pas en retard demain !|نعم! ولا تتأخري غدًا!
? Pourquoi Halima marche-t-elle ?|لماذا تمشي حليمة؟
o Elle a raté le bus.;فاتتها الحافلة.|Elle aime la pluie.;تحب المطر.|Le bus est trop cher.;الحافلة غالية.
w *The bus had already left* = le bus était déjà parti.|*The bus had already left* تعني أن الحافلة غادرت من قبل.
? Qui est la femme au parapluie ?|من هي المرأة صاحبة المظلة؟
o Sa nouvelle professeure;معلمتها الجديدة|Sa mère;أمها|La conductrice du bus;سائقة الحافلة
w *Aren’t you my new teacher?* Elle la reconnaît.|*Aren’t you my new teacher?* لقد عرفتها.
H gateau|Le gâteau salé|الكعكة المالحة|Un anniversaire surprise…|عيد ميلاد مفاجئ…|#ff9468,#8c3a28
I <path d="M4 20v-7h16v7zM4 16c3 2 5-2 8 0s5-2 8 0M12 13V8M12 5v.1"/>
N Omar wants to make a cake for his wife’s birthday.|Omar veut faire un gâteau pour l’anniversaire de sa femme.|يريد عمر أن يصنع كعكة لعيد ميلاد زوجته.
A Eggs, flour, sugar, butter… I have everything!|Œufs, farine, sucre, beurre… J’ai tout !|بيض ودقيق وسكر وزبدة… لدي كل شيء!
N Two hours later, the cake looks beautiful.|Deux heures plus tard, le gâteau est magnifique.|بعد ساعتين تبدو الكعكة رائعة.
B Oh, Omar! You made this for me? Let me taste it.|Oh, Omar ! Tu as fait ça pour moi ? Laisse-moi goûter.|أوه يا عمر! صنعت هذا من أجلي؟ دعني أتذوقها.
N She eats a piece. Her face changes.|Elle en mange un morceau. Son visage change.|تأكل قطعة فيتغير وجهها.
B Omar… which box did you use for the sugar?|Omar… quelle boîte as-tu utilisée pour le sucre ?|عمر… أي علبة استعملت للسكر؟
A The white one, next to the pepper. Oh no…|La blanche, à côté du poivre. Oh non…|البيضاء بجانب الفلفل. يا إلهي…
? Quelle erreur Omar a-t-il faite ?|ما الخطأ الذي ارتكبه عمر؟
o Il a mis du sel au lieu du sucre.;وضع الملح بدل السكر.|Il a oublié les œufs.;نسي البيض.|Il a brûlé le gâteau.;أحرق الكعكة.
w La boîte blanche était à côté du poivre : c’était le sel.|كانت العلبة البيضاء بجانب الفلفل: إنها الملح.
? Pour quelle occasion fait-il un gâteau ?|ما المناسبة؟
o L’anniversaire de sa femme;عيد ميلاد زوجته|Un mariage;زفاف|La fin de l’année;نهاية السنة
w *his wife’s birthday* = l’anniversaire de sa femme.|*his wife’s birthday* تعني عيد ميلاد زوجته.
H entretienh|Le mauvais étage|الطابق الخطأ|Un entretien important…|مقابلة مهمة…|#ffb457,#4d2528
I <path d="M5 21V3h14v18M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-5h4v5"/>
N Idriss had an important interview at nine.|Idriss avait un entretien important à neuf heures.|كان لدى إدريس مقابلة مهمة في التاسعة.
N In the lift, he met an old man carrying boxes.|Dans l’ascenseur, il a rencontré un vieil homme qui portait des cartons.|في المصعد التقى رجلًا مسنًا يحمل صناديق.
A Let me help you with those.|Laissez-moi vous aider.|دعني أساعدك.
B That’s kind of you, but you’ll be late.|C’est gentil, mais vous serez en retard.|هذا لطف منك لكنك ستتأخر.
A It’s fine. People come first.|Ce n’est rien. Les gens passent d’abord.|لا بأس. الناس أولًا.
N Idriss arrived ten minutes late. He opened the door and stopped.|Idriss est arrivé avec dix minutes de retard. Il a ouvert la porte et s’est arrêté.|وصل إدريس متأخرًا عشر دقائق. فتح الباب وتوقف.
B Sit down, please. I’m the director. I think we’ve already had the interview.|Asseyez-vous. Je suis le directeur. Je crois que nous avons déjà fait l’entretien.|تفضل بالجلوس. أنا المدير. أظن أننا أجرينا المقابلة بالفعل.
? Pourquoi Idriss était-il en retard ?|لماذا تأخر إدريس؟
o Il a aidé un homme.;ساعد رجلًا.|Il s’est réveillé tard.;استيقظ متأخرًا.|L’ascenseur était en panne.;كان المصعد معطلًا.
w Il a porté les cartons du vieil homme.|حمل صناديق الرجل المسن.
? Qui était le vieil homme ?|من كان الرجل المسن؟
o Le directeur;المدير|Un client;زبون|Le père d’Idriss;والد إدريس
w *I’m the director.*|قال: *I’m the director.*
H puits|Le puits du village|بئر القرية|Une idée simple change tout.|فكرة بسيطة تغير كل شيء.|#8fe9dc,#1f7f80
I <path d="M5 11h14v9H5zM7 11V4h10v7M12 4v10M10 14h4"/>
N For years, the women of the village had walked five kilometres for water.|Pendant des années, les femmes du village avaient marché cinq kilomètres pour l’eau.|لسنوات كانت نساء القرية يمشين خمسة كيلومترات لجلب الماء.
A If we had a pump, the girls could go to school.|Si nous avions une pompe, les filles pourraient aller à l’école.|لو كانت لدينا مضخة لاستطاعت البنات الذهاب إلى المدرسة.
B Pumps are expensive. Who would pay?|Les pompes coûtent cher. Qui paierait ?|المضخات غالية. من سيدفع؟
A Everyone. If each family gave a little, it would be enough.|Tout le monde. Si chaque famille donnait un peu, cela suffirait.|الجميع. لو أعطت كل أسرة القليل لكفى.
N Within six months, the pump had been installed.|En six mois, la pompe avait été installée.|خلال ستة أشهر تم تركيب المضخة.
N Today, forty girls who used to carry water are learning to read.|Aujourd’hui, quarante filles qui portaient l’eau apprennent à lire.|اليوم تتعلم القراءة أربعون فتاة كن يحملن الماء.
? Comment la pompe a-t-elle été payée ?|كيف دُفع ثمن المضخة؟
o Chaque famille a donné un peu.;أعطت كل أسرة القليل.|Un homme riche a payé.;دفع رجل غني.|L’école l’a achetée.;اشترتها المدرسة.
w *If each family gave a little, it would be enough.*|الفكرة: *If each family gave a little*.
? Qu’est-ce qui a changé pour les filles ?|ما الذي تغير للبنات؟
o Elles vont à l’école.;يذهبن إلى المدرسة.|Elles marchent plus loin.;يمشين أبعد.|Elles vendent de l’eau.;يبعن الماء.
w *are learning to read* = apprennent à lire.|*are learning to read* تعني يتعلمن القراءة.
H message|Le message à la mauvaise personne|رسالة إلى الشخص الخطأ|Un doigt trop rapide…|إصبع سريع جدًا…|#ff5a36,#c0392b
I <path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>
N Zeinab was fed up with the meeting, so she texted her friend.|Zeinab en avait assez de la réunion, alors elle a écrit à son amie.|ملّت زينب من الاجتماع فكتبت رسالة إلى صديقتها.
A “This meeting is never going to end. Save me!”|« Cette réunion ne finira jamais. Sauve-moi ! »|«هذا الاجتماع لن ينتهي أبدًا. أنقذيني!»
N A phone rang on the other side of the table. It was her boss’s.|Un téléphone a sonné de l’autre côté de la table. C’était celui de son patron.|رنّ هاتف على الجانب الآخر من الطاولة. كان هاتف مديرها.
N He read the message, looked up, and smiled.|Il a lu le message, levé les yeux et souri.|قرأ الرسالة ورفع عينيه وابتسم.
B I couldn’t agree more. Shall we call it a day?|Je suis tout à fait d’accord. On s’arrête là pour aujourd’hui ?|أوافق تمامًا. هل نكتفي بهذا اليوم؟
N From then on, Zeinab always checked the name before sending.|Depuis, Zeinab vérifie toujours le nom avant d’envoyer.|ومنذ ذلك الحين تتأكد زينب دائمًا من الاسم قبل الإرسال.
? Qui a reçu le message ?|من تلقى الرسالة؟
o Son patron;مديرها|Son amie;صديقتها|Sa sœur;أختها
w *It was her boss’s* = c’était celui de son patron.|*It was her boss’s* تعني أنه هاتف مديرها.
? Que veut dire *Shall we call it a day?*|ما معنى *Shall we call it a day?*
o On s’arrête là ?;هل نتوقف هنا؟|On s’appelle demain ?;هل نتصل غدًا؟|Quel jour sommes-nous ?;ما اليوم؟
w *call it a day* = arrêter le travail pour aujourd’hui.|*call it a day* تعني إنهاء العمل لهذا اليوم.`);

;
// Vocabulaire par sujet. m = mots, p = phrases : [anglais, français, arabe].
window.SUJETS = [
 { id: 'famille', titre: ['Famille et amis', 'العائلة والأصدقاء'], c: '#ff5a36,#c0392b', ico: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M15 14.5c4-.5 7 1.500 7 5.500"/>',
  m: [['parents','parents (père et mère)','الوالدان'],['child','enfant','طفل'],['baby','bébé','رضيع'],['twins','jumeaux','توأم'],['cousin','cousin, cousine','ابن العم أو الخال'],['nephew','neveu','ابن الأخ أو الأخت'],['niece','nièce','ابنة الأخ أو الأخت'],['neighbour','voisin','جار'],['friend','ami','صديق'],['wedding','mariage (cérémonie)','حفل زفاف'],['married','marié','متزوج'],['single','célibataire','أعزب']],
  p: [['I have a big family.','J’ai une grande famille.','لدي عائلة كبيرة.'],['This is my best friend.','C’est mon meilleur ami.','هذا أفضل صديق لي.'],['Are you married?','Êtes-vous marié ?','هل أنت متزوج؟'],['We grew up together.','Nous avons grandi ensemble.','كبرنا معًا.']] },
 { id: 'nourriture', titre: ['Nourriture', 'الطعام'], c: '#ff8a55,#b94a26', ico: '<path d="M4 11h16a8 8 0 0 1-16 0zM3 20h18M9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4"/>',
  m: [['bread','pain','خبز'],['rice','riz','أرز'],['meat','viande','لحم'],['fish','poisson','سمك'],['vegetables','légumes','خضروات'],['fruit','fruits','فواكه'],['egg','œuf','بيضة'],['milk','lait','حليب'],['salt','sel','ملح'],['sugar','sucre','سكر'],['spicy','épicé','حار (متبّل)'],['delicious','délicieux','لذيذ']],
  p: [['I’m hungry.','J’ai faim.','أنا جائع.'],['What’s for dinner?','Qu’y a-t-il au dîner ?','ماذا يوجد على العشاء؟'],['It’s too salty.','C’est trop salé.','إنه مالح جدًا.'],['Could I have some more?','Puis-je en avoir encore ?','هل يمكنني أخذ المزيد؟']] },
 { id: 'maison', titre: ['Maison', 'المنزل'], c: '#ffb457,#b5611c', ico: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
  m: [['kitchen','cuisine (pièce)','مطبخ'],['bedroom','chambre','غرفة نوم'],['bathroom','salle de bains','حمّام'],['living room','salon','غرفة الجلوس'],['door','porte','باب'],['window','fenêtre','نافذة'],['bed','lit','سرير'],['chair','chaise','كرسي'],['key','clé','مفتاح'],['rent','loyer','إيجار'],['clean','propre','نظيف'],['dirty','sale','متسخ']],
  p: [['Make yourself at home.','Faites comme chez vous.','البيت بيتك.'],['The power is out.','Il y a une coupure de courant.','الكهرباء مقطوعة.'],['Close the door, please.','Fermez la porte, s’il vous plaît.','أغلق الباب من فضلك.'],['How much is the rent?','Combien coûte le loyer ?','كم الإيجار؟']] },
 { id: 'sante', titre: ['Santé et corps', 'الصحة والجسم'], c: '#8fe9dc,#0a6b55', ico: '<path d="M12 20.500S3.500 15.500 3.500 9.500A4.500 4.500 0 0 1 12 7.300a4.500 4.500 0 0 1 8.500 2.200c0 6-8.500 11-8.500 11z"/><path d="M7 11h3l1.500-2.500L14 13l1-2h2"/>',
  m: [['heart','cœur','قلب'],['eye','œil','عين'],['ear','oreille','أذن'],['hand','main','يد'],['knee','genou','ركبة'],['blood','sang','دم'],['fever','fièvre','حمى'],['cough','toux','سعال'],['medicine','médicament','دواء'],['appointment','rendez-vous','موعد'],['healthy','en bonne santé','بصحة جيدة'],['tired','fatigué','متعب']],
  p: [['I don’t feel well.','Je ne me sens pas bien.','لا أشعر أنني بخير.'],['I need a doctor.','J’ai besoin d’un médecin.','أحتاج إلى طبيب.'],['Get well soon!','Bon rétablissement !','أتمنى لك الشفاء العاجل!'],['Where is the pharmacy?','Où est la pharmacie ?','أين الصيدلية؟']] },
 { id: 'travail', titre: ['Travail', 'العمل'], c: '#ff9468,#8c3a28', ico: '<rect x="3" y="8" width="18" height="12" rx="2.500"/><path d="M9 8V5h6v3M3 13h18"/>',
  m: [['job','emploi','وظيفة'],['boss','chef, patron','مدير، رئيس'],['colleague','collègue','زميل'],['meeting','réunion','اجتماع'],['office','bureau (lieu)','مكتب'],['salary','salaire','راتب'],['holiday','congé, vacances','إجازة'],['deadline','date limite','موعد نهائي'],['report','rapport','تقرير'],['file','dossier','ملف'],['busy','occupé','مشغول'],['late','en retard','متأخر']],
  p: [['I’m in a meeting.','Je suis en réunion.','أنا في اجتماع.'],['Can we talk later?','On peut en parler plus tard ?','هل يمكننا التحدث لاحقًا؟'],['I’m looking for a job.','Je cherche un emploi.','أبحث عن عمل.'],['Well done, team!','Bravo à l’équipe !','أحسنتم يا فريق!']] },
 { id: 'argent', titre: ['Argent et achats', 'المال والتسوق'], c: '#8fe9dc,#1f7f80', ico: '<rect x="3" y="6" width="18" height="12" rx="2.500"/><circle cx="12" cy="12" r="3"/><path d="M6.500 9.500v5M17.500 9.500v5"/>',
  m: [['money','argent','مال'],['price','prix','سعر'],['cheap','bon marché','رخيص'],['expensive','cher','غالٍ'],['cash','espèces','نقدًا'],['receipt','reçu','إيصال'],['change','monnaie rendue','باقي النقود'],['bill','facture, addition','فاتورة'],['bank','banque','بنك'],['to pay','payer','يدفع'],['to save','économiser','يدّخر'],['shop','magasin','متجر']],
  p: [['How much does it cost?','Combien ça coûte ?','كم يكلف؟'],['Can I pay by card?','Puis-je payer par carte ?','هل يمكنني الدفع بالبطاقة؟'],['I’d like a refund.','Je voudrais être remboursé.','أريد استرداد المال.'],['Keep the change.','Gardez la monnaie.','احتفظ بالباقي.']] },
 { id: 'transport', titre: ['Transports et voyage', 'النقل والسفر'], c: '#5cc7d6,#155e6b', ico: '<path d="M3 16v-3l2-5h14l2 5v3zM3 13h18"/><circle cx="7.500" cy="17" r="2"/><circle cx="16.500" cy="17" r="2"/>',
  m: [['car','voiture','سيارة'],['bus','bus','حافلة'],['plane','avion','طائرة'],['road','route','طريق'],['ticket','billet','تذكرة'],['luggage','bagages','أمتعة'],['driver','chauffeur','سائق'],['airport','aéroport','مطار'],['traffic jam','embouteillage','ازدحام مروري'],['fast','rapide','سريع'],['slow','lent','بطيء'],['far','loin','بعيد']],
  p: [['Where is the bus stop?','Où est l’arrêt de bus ?','أين موقف الحافلة؟'],['I missed my bus.','J’ai raté mon bus.','فاتتني الحافلة.'],['How far is it?','C’est à quelle distance ?','كم تبعد؟'],['Have a safe trip!','Bon voyage !','رحلة آمنة!']] },
 { id: 'ecole', titre: ['École et études', 'المدرسة والدراسة'], c: '#cbb9f7,#5a3aa8', ico: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.500V17c3 2.500 9 2.500 12 0v-5.500"/>',
  m: [['school','école','مدرسة'],['student','élève, étudiant','طالب'],['teacher','professeur','معلم'],['lesson','leçon','درس'],['homework','devoirs','واجب منزلي'],['exam','examen','امتحان'],['book','livre','كتاب'],['pen','stylo','قلم'],['library','bibliothèque','مكتبة عامة'],['mistake','erreur','خطأ'],['easy','facile','سهل'],['difficult','difficile','صعب']],
  p: [['I don’t understand.','Je ne comprends pas.','لا أفهم.'],['Can you explain it again?','Pouvez-vous réexpliquer ?','هل يمكنك الشرح مرة أخرى؟'],['I passed my exam!','J’ai réussi mon examen !','نجحت في الامتحان!'],['What does this word mean?','Que veut dire ce mot ?','ما معنى هذه الكلمة؟']] },
 { id: 'sport', titre: ['Sport', 'الرياضة'], c: '#74c4b1,#0b6b50', ico: '<circle cx="12" cy="12" r="9"/><path d="M12 7.500l4 3-1.500 5h-5L8 10.500zM12 3v4.500M20.500 9.500L16 10.500M17.500 19l-3-3.500M6.500 19l3-3.500M3.500 9.500L8 10.500"/>',
  m: [['team','équipe','فريق'],['player','joueur','لاعب'],['match','match','مباراة'],['goal','but','هدف'],['referee','arbitre','حكم'],['coach','entraîneur','مدرب'],['training','entraînement','تدريب'],['to win','gagner','يفوز'],['to lose','perdre','يخسر'],['draw','match nul','تعادل'],['strong','fort','قوي'],['fast runner','coureur rapide','عدّاء سريع']],
  p: [['Who won the match?','Qui a gagné le match ?','من فاز في المباراة؟'],['What’s the score?','Quel est le score ?','ما النتيجة؟'],['Let’s play!','Jouons !','هيا نلعب!'],['Pass me the ball!','Passe-moi le ballon !','مرّر لي الكرة!']] },
 { id: 'religion', titre: ['Religion et fêtes', 'الدين والأعياد'], c: '#ffd083,#8a4519', ico: '<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/><path d="M17 3v4M15 5h4"/>',
  m: [['prayer','prière','صلاة'],['to pray','prier','يصلي'],['to fast','jeûner','يصوم'],['mosque','mosquée','مسجد'],['church','église','كنيسة'],['faith','foi','إيمان'],['peace','paix','سلام'],['charity','charité, aumône','صدقة'],['pilgrimage','pèlerinage','حج'],['feast','fête religieuse, festin','عيد، وليمة'],['guest','invité','ضيف'],['gift','cadeau','هدية']],
  p: [['Happy holidays!','Bonnes fêtes !','أعياد سعيدة!'],['I’m fasting today.','Je jeûne aujourd’hui.','أنا صائم اليوم.'],['It’s time to pray.','C’est l’heure de prier.','حان وقت الصلاة.'],['Peace be upon you.','Que la paix soit sur vous.','السلام عليكم.']] },
 { id: 'meteo', titre: ['Temps et nature', 'الطقس والطبيعة'], c: '#9accff,#1a56b0', ico: '<circle cx="8" cy="8" r="3.500"/><path d="M8 1.500v1M2.500 8h-1M4 4l-.7-.7M12 4l.7-.7M9 20h8a4 4 0 0 0 .5-8 5.500 5.500 0 0 0-10.500 2A3 3 0 0 0 9 20z"/>',
  m: [['sun','soleil','شمس'],['rain','pluie','مطر'],['wind','vent','ريح'],['dust','poussière','غبار'],['heat','chaleur','حرارة'],['cold','froid','بارد'],['cloud','nuage','سحابة'],['river','fleuve, rivière','نهر'],['desert','désert','صحراء'],['tree','arbre','شجرة'],['animal','animal','حيوان'],['season','saison','فصل من السنة']],
  p: [['It’s very hot today.','Il fait très chaud aujourd’hui.','الجو حار جدًا اليوم.'],['What’s the weather like?','Quel temps fait-il ?','كيف الطقس؟'],['It’s going to rain.','Il va pleuvoir.','ستمطر.'],['Drink plenty of water.','Buvez beaucoup d’eau.','اشرب كثيرًا من الماء.']] },
 { id: 'internet', titre: ['Téléphone et internet', 'الهاتف والإنترنت'], c: '#b9c6ff,#3a4164', ico: '<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/>',
  m: [['phone','téléphone','هاتف'],['screen','écran','شاشة'],['battery','batterie','بطارية'],['charger','chargeur','شاحن'],['password','mot de passe','كلمة سر'],['message','message','رسالة'],['network','réseau','شبكة'],['link','lien','رابط'],['picture','photo, image','صورة'],['to download','télécharger','ينزّل'],['to send','envoyer','يرسل'],['to delete','supprimer','يحذف']],
  p: [['My battery is dead.','Ma batterie est vide.','نفدت بطاريتي.'],['What’s the Wi-Fi password?','Quel est le mot de passe du Wi-Fi ?','ما كلمة سر الواي فاي؟'],['I can’t hear you.','Je ne vous entends pas.','لا أسمعك.'],['Send me the link.','Envoyez-moi le lien.','أرسل لي الرابط.']] },
 { id: 'emotions', titre: ['Émotions et caractère', 'المشاعر والطباع'], c: '#ffbccb,#a82c52', ico: '<circle cx="12" cy="12" r="9"/><path d="M8 14.500c2 3 6 3 8 0M8.500 9.500v.5M15.500 9.500v.5"/>',
  m: [['happy','heureux','سعيد'],['sad','triste','حزين'],['angry','en colère','غاضب'],['afraid','effrayé','خائف'],['proud','fier','فخور'],['worried','inquiet','قلق'],['surprised','surpris','متفاجئ'],['kind','gentil','لطيف'],['shy','timide','خجول'],['honest','honnête','صادق'],['funny','drôle','مضحك'],['patient','patient','صبور']],
  p: [['I’m so proud of you.','Je suis si fier de vous.','أنا فخور بك جدًا.'],['Don’t worry.','Ne vous inquiétez pas.','لا تقلق.'],['Are you upset?','Êtes-vous contrarié ?','هل أنت منزعج؟'],['That’s very kind of you.','C’est très gentil de votre part.','هذا لطف كبير منك.']] },
 { id: 'temps', titre: ['Jours, mois et heures', 'الأيام والشهور والساعات'], c: '#e3a578,#8a4519', ico: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
  m: [['Monday','lundi','الاثنين'],['Tuesday','mardi','الثلاثاء'],['Wednesday','mercredi','الأربعاء'],['Thursday','jeudi','الخميس'],['Friday','vendredi','الجمعة'],['Saturday','samedi','السبت'],['Sunday','dimanche','الأحد'],['today','aujourd’hui','اليوم'],['tomorrow','demain','غدًا'],['week','semaine','أسبوع'],['month','mois','شهر'],['year','année','سنة']],
  p: [['What day is it today?','Quel jour sommes-nous ?','ما اليوم؟'],['See you on Monday.','À lundi.','أراك يوم الاثنين.'],['It’s half past ten.','Il est dix heures et demie.','الساعة العاشرة والنصف.'],['I’m free this weekend.','Je suis libre ce week-end.','أنا متفرغ في نهاية هذا الأسبوع.']] }
];
// Mots courants, pour le dictionnaire seulement : anglais|français|arabe
window.LEXIQUE = `family|famille|عائلة
man|homme|رجل
woman|femme|امرأة
boy|garçon|ولد
girl|fille|بنت
father|père|أب
mother|mère|أم
brother|frère|أخ
sister|sœur|أخت
son|fils|ابن
daughter|fille (de ses parents)|ابنة
husband|mari|زوج
wife|épouse, femme|زوجة
uncle|oncle|عم، خال
aunt|tante|عمة، خالة
grandfather|grand-père|جد
grandmother|grand-mère|جدة
name|nom|اسم
age|âge|عمر
person|personne|شخص
people|gens|ناس
life|vie|حياة
death|mort|موت
love|amour|حب
house|maison|منزل
room|pièce, chambre|غرفة
table|table|طاولة
water|eau|ماء
fire|feu|نار
earth|terre|أرض
sky|ciel|سماء
sea|mer|بحر
mountain|montagne|جبل
moon|lune|قمر
star|étoile|نجمة
flower|fleur|زهرة
grass|herbe|عشب
dog|chien|كلب
cat|chat|قط
cow|vache|بقرة
sheep|mouton|خروف
goat|chèvre|ماعز
horse|cheval|حصان
camel|chameau|جمل
bird|oiseau|طائر
chicken|poulet|دجاج
lion|lion|أسد
tea|thé|شاي
coffee|café|قهوة
juice|jus|عصير
oil|huile|زيت
soup|soupe|حساء
onion|oignon|بصل
tomato|tomate|طماطم
potato|pomme de terre|بطاطس
apple|pomme|تفاحة
banana|banane|موز
orange|orange|برتقال
date|datte ; date|تمر ؛ تاريخ
honey|miel|عسل
breakfast|petit-déjeuner|فطور
lunch|déjeuner|غداء
dinner|dîner|عشاء
head|tête|رأس
face|visage|وجه
hair|cheveux|شعر
nose|nez|أنف
mouth|bouche|فم
tooth|dent|سن
arm|bras|ذراع
leg|jambe|ساق
foot|pied|قدم
back|dos|ظهر
stomach|ventre, estomac|معدة
skin|peau|جلد
pain|douleur|ألم
disease|maladie|مرض
hospital|hôpital|مستشفى
doctor|médecin, docteur|طبيب
nurse|infirmier, infirmière|ممرض
engineer|ingénieur|مهندس
farmer|agriculteur|مزارع
trader|commerçant|تاجر
lawyer|avocat (juriste)|محامٍ
police|police|شرطة
soldier|soldat|جندي
work|travail|عمل
company|entreprise|شركة
customer|client|زبون
market|marché|سوق
city|ville|مدينة
village|village|قرية
country|pays|بلد
world|monde|عالم
street|rue|شارع
station|gare, station|محطة
hotel|hôtel|فندق
restaurant|restaurant|مطعم
bridge|pont|جسر
border|frontière|حدود
bag|sac|حقيبة
clothes|vêtements|ملابس
shirt|chemise|قميص
trousers|pantalon|بنطال
dress|robe|فستان
shoes|chaussures|أحذية
hat|chapeau|قبعة
watch|montre|ساعة يد
glasses|lunettes|نظارات
computer|ordinateur|حاسوب
paper|papier|ورق
letter|lettre|رسالة، حرف
word|mot|كلمة
sentence|phrase|جملة
language|langue|لغة
English|anglais|الإنجليزية
French|français|الفرنسية
Arabic|arabe|العربية
question|question|سؤال
answer|réponse|جواب
idea|idée|فكرة
problem|problème|مشكلة
solution|solution|حل
truth|vérité|حقيقة
news|nouvelles, actualités|أخبار
story|histoire|قصة
music|musique|موسيقى
song|chanson|أغنية
film|film|فيلم
game|jeu|لعبة
morning|matin|صباح
afternoon|après-midi|بعد الظهر
evening|soir|مساء
night|nuit|ليل
hour|heure|ساعة
minute|minute|دقيقة
yesterday|hier|أمس
now|maintenant|الآن
always|toujours|دائمًا
never|jamais|أبدًا
often|souvent|غالبًا
sometimes|parfois|أحيانًا
soon|bientôt|قريبًا
here|ici|هنا
there|là-bas|هناك
left|gauche|يسار
right|droite ; juste|يمين ؛ صحيح
near|près de|قرب
inside|à l’intérieur|في الداخل
outside|dehors|في الخارج
big|grand, gros|كبير
small|petit|صغير
tall|grand (taille)|طويل القامة
long|long|طويل
short|court|قصير
new|nouveau, neuf|جديد
old|vieux, ancien|قديم، مسنّ
young|jeune|شاب
good|bon, bien|جيد
bad|mauvais|سيئ
beautiful|beau, belle|جميل
ugly|laid|قبيح
rich|riche|غني
poor|pauvre|فقير
hot|chaud|حار
open|ouvert|مفتوح
closed|fermé|مغلق
full|plein|ممتلئ
empty|vide|فارغ
free|libre ; gratuit|حر ؛ مجاني
important|important|مهم
true|vrai|صحيح
false|faux|خاطئ
ready|prêt|جاهز
sick|malade|مريض
hungry|qui a faim|جائع
thirsty|qui a soif|عطشان
white|blanc|أبيض
black|noir|أسود
red|rouge|أحمر
green|vert|أخضر
blue|bleu|أزرق
yellow|jaune|أصفر
brown|marron|بني
to be|être|يكون
to have|avoir|يملك
to go|aller|يذهب
to come|venir|يأتي
to see|voir|يرى
to hear|entendre|يسمع
to listen|écouter|يستمع
to speak|parler|يتكلم
to say|dire|يقول
to ask|demander|يسأل
to answer|répondre|يجيب
to read|lire|يقرأ
to write|écrire|يكتب
to learn|apprendre|يتعلم
to teach|enseigner|يعلّم
to understand|comprendre|يفهم
to know|savoir, connaître|يعرف
to think|penser|يفكر
to believe|croire|يؤمن، يصدّق
to forget|oublier|ينسى
to remember|se souvenir|يتذكر
to want|vouloir|يريد
to need|avoir besoin de|يحتاج
to like|aimer bien|يعجبه
to love|aimer|يحب
to give|donner|يعطي
to take|prendre|يأخذ
to buy|acheter|يشتري
to sell|vendre|يبيع
to eat|manger|يأكل
to drink|boire|يشرب
to cook|cuisiner|يطبخ
to sleep|dormir|ينام
to wake up|se réveiller|يستيقظ
to walk|marcher|يمشي
to run|courir|يركض
to sit|s’asseoir|يجلس
to stand|être debout|يقف
to open|ouvrir|يفتح
to close|fermer|يغلق
to start|commencer|يبدأ
to finish|finir|ينهي
to wait|attendre|ينتظر
to help|aider|يساعد
to look for|chercher|يبحث عن
to find|trouver|يجد
to work|travailler|يعمل
to play|jouer|يلعب
to travel|voyager|يسافر
to drive|conduire|يقود
to call|appeler|يتصل
to live|vivre, habiter|يعيش، يسكن
to die|mourir|يموت
to wash|laver|يغسل
to choose|choisir|يختار
to change|changer|يغيّر
to try|essayer|يحاول
to laugh|rire|يضحك
to cry|pleurer|يبكي
hello|bonjour|مرحبًا
goodbye|au revoir|مع السلامة
thank you|merci|شكرًا
please|s’il vous plaît|من فضلك
sorry|désolé, pardon|آسف
yes|oui|نعم
no|non|لا
and|et|و
or|ou|أو
but|mais|لكن
because|parce que|لأن
if|si|إذا
with|avec|مع
without|sans|بدون
for|pour|لأجل
before|avant|قبل
after|après|بعد
very|très|جدًا
too|trop ; aussi|أكثر من اللازم ؛ أيضًا
who|qui|من
what|quoi, que|ماذا
where|où|أين
when|quand|متى
why|pourquoi|لماذا
how|comment|كيف
one|un|واحد
two|deux|اثنان
three|trois|ثلاثة
ten|dix|عشرة
hundred|cent|مئة
thousand|mille|ألف`.split('\n').map(l => l.split('|'));

;
// Deux textes par sujet (simple, puis intermédiaire) et une aide pour écrire. Lignes : anglais|français|arabe
window.TEXTES = {};
`# famille
My family|A2
My name is Amina and I live with my family.|Je m’appelle Amina et je vis avec ma famille.|اسمي أمينة وأعيش مع عائلتي.
I have two brothers and one sister.|J’ai deux frères et une sœur.|لدي أخوان وأخت واحدة.
My father is a teacher and my mother has a small shop.|Mon père est professeur et ma mère a une petite boutique.|أبي معلم وأمي لديها متجر صغير.
My grandmother lives with us too.|Ma grand-mère vit aussi avec nous.|جدتي تعيش معنا أيضًا.
Every evening, she tells us old stories.|Chaque soir, elle nous raconte de vieilles histoires.|كل مساء تحكي لنا قصصًا قديمة.
We are not rich, but we are happy together.|Nous ne sommes pas riches, mais nous sommes heureux ensemble.|لسنا أغنياء، لكننا سعداء معًا.
A friend for life|B1
I met my best friend, Issa, when we were seven years old.|J’ai rencontré mon meilleur ami, Issa, quand nous avions sept ans.|التقيت بأفضل صديق لي، عيسى، عندما كنا في السابعة من العمر.
We used to walk to school together every morning.|Nous allions à l’école ensemble à pied tous les matins.|كنا نمشي إلى المدرسة معًا كل صباح.
After secondary school, he moved to another country to find work.|Après le lycée, il est parti dans un autre pays pour trouver du travail.|بعد الثانوية، انتقل إلى بلد آخر بحثًا عن عمل.
At first, I was afraid that we would lose touch.|Au début, j’avais peur que nous perdions contact.|في البداية، خفت أن ينقطع التواصل بيننا.
However, we have called each other every Friday since he left.|Pourtant, nous nous appelons chaque vendredi depuis son départ.|لكننا نتصل ببعضنا كل يوم جمعة منذ رحيله.
Distance can’t end a true friendship.|La distance ne peut pas mettre fin à une vraie amitié.|المسافة لا يمكن أن تنهي صداقة حقيقية.
? Qui sont les membres de votre famille ? Que font-ils ? Qu’aimez-vous faire ensemble ?|من هم أفراد عائلتك؟ ماذا يعملون؟ ماذا تحبون أن تفعلوا معًا؟
> There are … people in my family.|My best friend is …|We like to …
# nourriture
My favourite meal|A2
My favourite meal is rice with fish.|Mon plat préféré est le riz au poisson.|وجبتي المفضلة هي الأرز بالسمك.
My mother cooks it every Sunday.|Ma mère le prépare tous les dimanches.|أمي تطبخه كل يوم أحد.
First, she washes the vegetables.|D’abord, elle lave les légumes.|أولًا، تغسل الخضروات.
Then she cooks the fish with onions and tomatoes.|Ensuite, elle cuit le poisson avec des oignons et des tomates.|ثم تطبخ السمك مع البصل والطماطم.
The house smells very good.|La maison sent très bon.|رائحة البيت طيبة جدًا.
We eat together and drink tea after the meal.|Nous mangeons ensemble et buvons du thé après le repas.|نأكل معًا ونشرب الشاي بعد الوجبة.
Eating well on a small budget|B1
Many people think that healthy food is always expensive.|Beaucoup de gens pensent que la nourriture saine est toujours chère.|يعتقد كثير من الناس أن الطعام الصحي غالٍ دائمًا.
In fact, beans, vegetables and local fruit often cost less than imported snacks.|En fait, les haricots, les légumes et les fruits locaux coûtent souvent moins cher que les en-cas importés.|في الواقع، الفاصوليا والخضروات والفواكه المحلية غالبًا أرخص من الوجبات الخفيفة المستوردة.
I go to the market early, when everything is fresh.|Je vais au marché tôt, quand tout est frais.|أذهب إلى السوق مبكرًا حين يكون كل شيء طازجًا.
I always write a list so that I don’t buy too much.|J’écris toujours une liste pour ne pas trop acheter.|أكتب دائمًا قائمة حتى لا أشتري أكثر من اللازم.
If I cook enough for two days, I save time and money.|Si je cuisine assez pour deux jours, je gagne du temps et de l’argent.|إذا طبخت ما يكفي ليومين، أوفر الوقت والمال.
Good food doesn’t have to be complicated.|Bien manger n’est pas forcément compliqué.|الطعام الجيد ليس بالضرورة معقدًا.
? Quel est votre plat préféré ? Qui le prépare ? Comment le prépare-t-on ?|ما طبقك المفضل؟ من يحضّره؟ كيف يُحضَّر؟
> My favourite dish is …|First, you …|I usually eat it with …
# maison
My house|A2
I live in a small house near the river.|J’habite une petite maison près du fleuve.|أعيش في منزل صغير قرب النهر.
There are three rooms and a kitchen.|Il y a trois pièces et une cuisine.|فيه ثلاث غرف ومطبخ.
My room is blue and white.|Ma chambre est bleue et blanche.|غرفتي زرقاء وبيضاء.
There is a big tree in front of the house.|Il y a un grand arbre devant la maison.|توجد شجرة كبيرة أمام المنزل.
In the evening, we sit under the tree and talk.|Le soir, nous nous asseyons sous l’arbre et nous discutons.|في المساء نجلس تحت الشجرة ونتحدث.
I love my home.|J’adore ma maison.|أحب بيتي.
Moving to a new flat|B1
Last month, my wife and I moved to a new flat.|Le mois dernier, ma femme et moi avons emménagé dans un nouvel appartement.|في الشهر الماضي، انتقلت أنا وزوجتي إلى شقة جديدة.
Our old place was too small and the roof was leaking.|Notre ancien logement était trop petit et le toit fuyait.|كان مسكننا القديم صغيرًا جدًا وكان السقف يسرّب الماء.
We visited six flats before we found the right one.|Nous avons visité six appartements avant de trouver le bon.|زرنا ست شقق قبل أن نجد الشقة المناسبة.
The rent is a little higher, but the neighbours are friendly.|Le loyer est un peu plus élevé, mais les voisins sont sympathiques.|الإيجار أعلى قليلًا، لكن الجيران ودودون.
We still have to paint the living room.|Nous devons encore peindre le salon.|ما زال علينا طلاء غرفة الجلوس.
When everything is ready, we will invite our friends for dinner.|Quand tout sera prêt, nous inviterons nos amis à dîner.|عندما يصبح كل شيء جاهزًا، سندعو أصدقاءنا إلى العشاء.
? Où habitez-vous ? Combien de pièces y a-t-il ? Quel endroit préférez-vous et pourquoi ?|أين تسكن؟ كم غرفة في بيتك؟ ما مكانك المفضل فيه ولماذا؟
> I live in …|There is a … / There are …|My favourite room is … because …
# sante
A visit to the doctor|A2
Today, Moussa doesn’t feel well.|Aujourd’hui, Moussa ne se sent pas bien.|اليوم لا يشعر موسى أنه بخير.
He has a fever and a headache.|Il a de la fièvre et mal à la tête.|لديه حمى وصداع.
He goes to the health centre with his brother.|Il va au centre de santé avec son frère.|يذهب إلى المركز الصحي مع أخيه.
The doctor asks some questions and does a test.|La médecin pose quelques questions et fait un test.|تطرح الطبيبة بعض الأسئلة وتجري فحصًا.
She gives him some medicine and tells him to rest.|Elle lui donne des médicaments et lui dit de se reposer.|تعطيه دواءً وتطلب منه أن يرتاح.
After a few days, Moussa feels better.|Après quelques jours, Moussa se sent mieux.|بعد أيام قليلة، يشعر موسى بتحسن.
Small habits, better health|B1
A year ago, I was always tired and I slept badly.|Il y a un an, j’étais toujours fatigué et je dormais mal.|قبل سنة، كنت متعبًا دائمًا وأنام بشكل سيئ.
I decided to change a few simple things.|J’ai décidé de changer quelques choses simples.|قررت أن أغيّر بعض الأشياء البسيطة.
Now I walk to work instead of taking a taxi.|Maintenant, je vais au travail à pied au lieu de prendre un taxi.|الآن أذهب إلى العمل مشيًا بدلًا من سيارة أجرة.
I drink water with my meals and I go to bed earlier.|Je bois de l’eau pendant les repas et je me couche plus tôt.|أشرب الماء مع الوجبات وأنام أبكر.
These changes were difficult at first, but they have become habits.|Ces changements étaient difficiles au début, mais ils sont devenus des habitudes.|كانت هذه التغييرات صعبة في البداية، لكنها أصبحت عادات.
I have more energy than I did before.|J’ai plus d’énergie qu’avant.|لدي طاقة أكثر من قبل.
? Que faites-vous pour rester en bonne santé ? Racontez une visite chez le médecin.|ماذا تفعل لتبقى بصحة جيدة؟ احكِ عن زيارة للطبيب.
> To stay healthy, I …|Last year, I went to the doctor because …|I should …
# travail
My working day|A2
I work in an office in the city centre.|Je travaille dans un bureau au centre-ville.|أعمل في مكتب في وسط المدينة.
I start at eight o’clock and finish at five.|Je commence à huit heures et je finis à dix-sept heures.|أبدأ في الثامنة وأنتهي في الخامسة.
In the morning, I read my messages and answer them.|Le matin, je lis mes messages et j’y réponds.|في الصباح أقرأ رسائلي وأرد عليها.
At noon, I have lunch with my colleagues.|À midi, je déjeune avec mes collègues.|في الظهر أتغدى مع زملائي.
In the afternoon, we often have a meeting.|L’après-midi, nous avons souvent une réunion.|بعد الظهر غالبًا ما يكون لدينا اجتماع.
I like my job because my team is kind.|J’aime mon travail parce que mon équipe est gentille.|أحب عملي لأن فريقي لطيف.
My first job interview|B1
I still remember my first job interview.|Je me souviens encore de mon premier entretien d’embauche.|ما زلت أتذكر أول مقابلة عمل لي.
I had prepared my answers, but I was very nervous.|J’avais préparé mes réponses, mais j’étais très nerveux.|كنت قد حضّرت إجاباتي، لكنني كنت متوترًا جدًا.
The manager asked me why I wanted to work for the company.|La responsable m’a demandé pourquoi je voulais travailler pour l’entreprise.|سألتني المديرة لماذا أريد العمل في الشركة.
I explained that I learned quickly and enjoyed solving problems.|J’ai expliqué que j’apprenais vite et que j’aimais résoudre des problèmes.|شرحت أنني أتعلم بسرعة وأحب حل المشكلات.
Two days later, she called me to offer me the position.|Deux jours plus tard, elle m’a appelé pour me proposer le poste.|بعد يومين، اتصلت بي لتعرض عليّ الوظيفة.
I was so happy that I called my parents immediately.|J’étais si heureux que j’ai appelé mes parents immédiatement.|كنت سعيدًا لدرجة أنني اتصلت بوالديّ فورًا.
? Quel est votre métier, ou celui que vous voulez faire ? Décrivez une journée de travail.|ما مهنتك أو المهنة التي تريدها؟ صف يوم عمل.
> I work as a …|Every morning, I …|I would like to become a …
# argent
At the market|A2
On Saturday, Fatou goes to the market.|Le samedi, Fatou va au marché.|يوم السبت تذهب فاتو إلى السوق.
She wants to buy a dress for a wedding.|Elle veut acheter une robe pour un mariage.|تريد شراء فستان لحفل زفاف.
She sees a beautiful green dress.|Elle voit une belle robe verte.|ترى فستانًا أخضر جميلًا.
“How much is it?” she asks.|« Combien coûte-t-elle ? » demande-t-elle.|«كم ثمنه؟» تسأل.
The dress is too expensive, so she asks for a lower price.|La robe est trop chère, alors elle demande un prix plus bas.|الفستان غالٍ جدًا، لذلك تطلب سعرًا أقل.
The seller smiles and accepts.|Le vendeur sourit et accepte.|يبتسم البائع ويوافق.
Learning to save money|B1
When I got my first salary, I spent it in two weeks.|Quand j’ai reçu mon premier salaire, je l’ai dépensé en deux semaines.|عندما حصلت على أول راتب، أنفقته في أسبوعين.
I bought clothes and a new phone that I didn’t really need.|J’ai acheté des vêtements et un nouveau téléphone dont je n’avais pas vraiment besoin.|اشتريت ملابس وهاتفًا جديدًا لم أكن بحاجة إليه فعلًا.
My aunt advised me to write down everything I spent.|Ma tante m’a conseillé de noter tout ce que je dépensais.|نصحتني عمتي بتدوين كل ما أنفقه.
I was surprised by the total at the end of the month.|J’ai été surpris par le total à la fin du mois.|تفاجأت بالمجموع في نهاية الشهر.
Since then, I have put a little money aside every month.|Depuis, je mets un peu d’argent de côté chaque mois.|منذ ذلك الحين، أدّخر القليل من المال كل شهر.
Next year, I will be able to buy a motorbike.|L’année prochaine, je pourrai acheter une moto.|في السنة القادمة، سأتمكن من شراء دراجة نارية.
? Où faites-vous vos achats ? Qu’avez-vous acheté récemment ? Aimeriez-vous économiser pour un projet ?|أين تتسوق؟ ماذا اشتريت مؤخرًا؟ هل تريد الادخار لمشروع ما؟
> Last week, I bought …|It cost …|I am saving money to …
# transport
A long bus trip|A2
Ali is going to visit his uncle in another city.|Ali va rendre visite à son oncle dans une autre ville.|سيزور علي عمه في مدينة أخرى.
He buys a ticket at the bus station.|Il achète un billet à la gare routière.|يشتري تذكرة من محطة الحافلات.
The bus leaves at six in the morning.|Le bus part à six heures du matin.|تنطلق الحافلة في السادسة صباحًا.
Ali sits near the window and looks at the villages.|Ali s’assoit près de la fenêtre et regarde les villages.|يجلس علي قرب النافذة وينظر إلى القرى.
The trip takes nine hours.|Le trajet dure neuf heures.|تستغرق الرحلة تسع ساعات.
His uncle is waiting for him at the station.|Son oncle l’attend à la gare.|عمه ينتظره في المحطة.
My first flight|B1
I was twenty-five when I took a plane for the first time.|J’avais vingt-cinq ans quand j’ai pris l’avion pour la première fois.|كان عمري خمسة وعشرين عامًا عندما ركبت الطائرة لأول مرة.
I arrived at the airport four hours early because I was afraid of being late.|Je suis arrivé à l’aéroport avec quatre heures d’avance car j’avais peur d’être en retard.|وصلت إلى المطار قبل أربع ساعات لأنني كنت أخشى أن أتأخر.
A woman at the desk weighed my luggage and gave me my boarding pass.|Au comptoir, une femme a pesé mes bagages et m’a donné ma carte d’embarquement.|وزنت موظفة في المكتب أمتعتي وأعطتني بطاقة الصعود.
When the plane took off, I held my seat with both hands.|Quand l’avion a décollé, je me suis accroché à mon siège à deux mains.|عندما أقلعت الطائرة، تمسكت بمقعدي بكلتا يديّ.
A few minutes later, I saw the river from above and forgot my fear.|Quelques minutes plus tard, j’ai vu le fleuve d’en haut et j’ai oublié ma peur.|بعد دقائق، رأيت النهر من الأعلى ونسيت خوفي.
I have never seen anything so beautiful.|Je n’ai jamais rien vu d’aussi beau.|لم أر في حياتي شيئًا بهذا الجمال.
? Racontez un voyage : où êtes-vous allé, comment, avec qui ? Où aimeriez-vous aller ?|احكِ عن رحلة: إلى أين ذهبت، كيف، ومع من؟ إلى أين تود السفر؟
> Last year, I travelled to …|I went there by …|I would like to visit …
# ecole
My English class|A2
I learn English three times a week.|J’apprends l’anglais trois fois par semaine.|أتعلم الإنجليزية ثلاث مرات في الأسبوع.
Our teacher is patient and funny.|Notre professeur est patient et drôle.|معلمنا صبور ومضحك.
We read short texts and learn new words.|Nous lisons de petits textes et apprenons de nouveaux mots.|نقرأ نصوصًا قصيرة ونتعلم كلمات جديدة.
Speaking is difficult for me, but I try every day.|Parler est difficile pour moi, mais j’essaie tous les jours.|التحدث صعب عليّ، لكنني أحاول كل يوم.
When I make a mistake, I write it in my notebook.|Quand je fais une erreur, je la note dans mon cahier.|عندما أرتكب خطأً، أكتبه في دفتري.
Next year, I want to speak well.|L’année prochaine, je veux bien parler.|في السنة القادمة، أريد أن أتحدث جيدًا.
Back to school at forty|B1
My mother left school at fifteen to look after her brothers.|Ma mère a quitté l’école à quinze ans pour s’occuper de ses frères.|تركت أمي المدرسة في الخامسة عشرة لتعتني بإخوتها.
She had always wanted to finish her studies.|Elle avait toujours voulu terminer ses études.|كانت تريد دائمًا أن تكمل دراستها.
At the age of forty, she signed up for evening classes.|À quarante ans, elle s’est inscrite à des cours du soir.|في سن الأربعين، سجّلت في دروس مسائية.
She worked during the day and studied at night.|Elle travaillait le jour et étudiait la nuit.|كانت تعمل في النهار وتدرس في الليل.
We were all very proud when she passed her exam.|Nous étions tous très fiers quand elle a réussi son examen.|كنا جميعًا فخورين جدًا عندما نجحت في امتحانها.
She taught me that it is never too late to learn.|Elle m’a appris qu’il n’est jamais trop tard pour apprendre.|علّمتني أنه لا يفوت الأوان أبدًا على التعلم.
? Qu’apprenez-vous en ce moment ? Quelle matière aimez-vous ? Parlez d’un professeur important pour vous.|ماذا تتعلم حاليًا؟ ما مادتك المفضلة؟ تحدث عن معلم مهم في حياتك.
> I am learning … because …|My favourite subject is …|The best teacher I had was …
# sport
Football on Sunday|A2
Every Sunday, I play football with my friends.|Tous les dimanches, je joue au football avec mes amis.|كل يوم أحد ألعب كرة القدم مع أصدقائي.
We meet at four o’clock because it is not too hot.|Nous nous retrouvons à seize heures car il ne fait pas trop chaud.|نلتقي في الرابعة عصرًا لأن الجو لا يكون حارًا جدًا.
I am the goalkeeper.|Je suis gardien de but.|أنا حارس المرمى.
Last week, we won three to one.|La semaine dernière, nous avons gagné trois à un.|في الأسبوع الماضي فزنا ثلاثة لواحد.
After the match, we drank cold water and laughed.|Après le match, nous avons bu de l’eau fraîche et nous avons ri.|بعد المباراة شربنا ماءً باردًا وضحكنا.
Sport brings us together.|Le sport nous rassemble.|الرياضة تجمعنا.
The runner who didn’t give up|B1
Mariama started running when she was twelve.|Mariama a commencé à courir à douze ans.|بدأت مريما الجري عندما كانت في الثانية عشرة.
She had no running shoes, so she trained in old sandals.|Elle n’avait pas de chaussures de course, alors elle s’entraînait avec de vieilles sandales.|لم يكن لديها حذاء جري، فكانت تتدرب بصندل قديم.
In her first race, she finished last.|À sa première course, elle est arrivée dernière.|في أول سباق لها، وصلت في المركز الأخير.
Instead of giving up, she asked a coach to help her.|Au lieu d’abandonner, elle a demandé de l’aide à un entraîneur.|بدلًا من الاستسلام، طلبت المساعدة من مدرب.
She trained before school every day for two years.|Elle s’est entraînée tous les jours avant l’école pendant deux ans.|تدربت كل يوم قبل المدرسة لمدة عامين.
This year, she won the city championship.|Cette année, elle a gagné le championnat de la ville.|هذه السنة، فازت ببطولة المدينة.
? Quel sport aimez-vous pratiquer ou regarder ? Avec qui ? Racontez un match ou une course.|ما الرياضة التي تحب ممارستها أو مشاهدتها؟ مع من؟ احكِ عن مباراة أو سباق.
> I like playing … / I like watching …|We won / lost …|My favourite team is …
# religion
A feast day|A2
Today is a feast day.|Aujourd’hui, c’est jour de fête.|اليوم يوم عيد.
The children wear new clothes.|Les enfants portent des vêtements neufs.|يرتدي الأطفال ملابس جديدة.
In the morning, the family goes to pray.|Le matin, la famille va prier.|في الصباح تذهب العائلة للصلاة.
Then we visit our neighbours and our grandparents.|Ensuite, nous rendons visite à nos voisins et à nos grands-parents.|ثم نزور جيراننا وأجدادنا.
We share the meal with people in need.|Nous partageons le repas avec les personnes dans le besoin.|نتقاسم الطعام مع المحتاجين.
Everyone says: “Happy feast!”|Tout le monde dit : « Bonne fête ! »|الجميع يقول: «عيد سعيد!»
Neighbours of different faiths|B1
In my street, there is a mosque and a small church.|Dans ma rue, il y a une mosquée et une petite église.|في شارعي مسجد وكنيسة صغيرة.
We don’t all share the same religion, but we respect each other.|Nous n’avons pas tous la même religion, mais nous nous respectons.|لا نتشارك جميعًا الدين نفسه، لكننا نحترم بعضنا.
During Ramadan, our Christian neighbours bring us fruit in the evening.|Pendant le ramadan, nos voisins chrétiens nous apportent des fruits le soir.|خلال رمضان، يحضر لنا جيراننا المسيحيون الفواكه في المساء.
At Christmas, we visit them and wish them a happy holiday.|À Noël, nous leur rendons visite et leur souhaitons une bonne fête.|في عيد الميلاد نزورهم ونتمنى لهم عيدًا سعيدًا.
When someone is ill, the whole street helps.|Quand quelqu’un est malade, toute la rue aide.|عندما يمرض أحد، يساعده الشارع كله.
Kindness doesn’t need a translation.|La gentillesse n’a pas besoin de traduction.|اللطف لا يحتاج إلى ترجمة.
? Quelle fête est importante pour vous ? Que faites-vous ce jour-là ? Avec qui ?|ما العيد المهم بالنسبة لك؟ ماذا تفعل في ذلك اليوم؟ مع من؟
> The most important holiday for me is …|On that day, we …|We visit …
# meteo
Hot season, rainy season|A2
In my country, it is very hot in April.|Dans mon pays, il fait très chaud en avril.|في بلدي الجو حار جدًا في أبريل.
People stay in the shade and drink a lot of water.|Les gens restent à l’ombre et boivent beaucoup d’eau.|يبقى الناس في الظل ويشربون كثيرًا من الماء.
In June, the first rain arrives.|En juin, la première pluie arrive.|في يونيو يأتي أول مطر.
The children play outside in the rain.|Les enfants jouent dehors sous la pluie.|يلعب الأطفال في الخارج تحت المطر.
The farmers go back to their fields.|Les agriculteurs retournent dans leurs champs.|يعود المزارعون إلى حقولهم.
The land becomes green again.|La terre redevient verte.|تعود الأرض خضراء.
The trees that saved a village|B1
Twenty years ago, sand was slowly covering our village.|Il y a vingt ans, le sable recouvrait lentement notre village.|قبل عشرين عامًا، كان الرمل يغطي قريتنا ببطء.
The wind was so strong that nothing could grow.|Le vent était si fort que rien ne pouvait pousser.|كانت الرياح قوية لدرجة أن لا شيء كان ينمو.
The villagers decided to plant a line of trees.|Les villageois ont décidé de planter une ligne d’arbres.|قرر أهل القرية زراعة صف من الأشجار.
Everyone, including the children, watered them every day.|Tout le monde, y compris les enfants, les arrosait chaque jour.|كان الجميع، بمن فيهم الأطفال، يسقونها كل يوم.
Today, the trees protect the fields from the wind.|Aujourd’hui, les arbres protègent les champs du vent.|اليوم تحمي الأشجار الحقول من الرياح.
If we take care of nature, it will take care of us.|Si nous prenons soin de la nature, elle prendra soin de nous.|إذا اعتنينا بالطبيعة، فستعتني بنا.
? Quel temps fait-il chez vous ? Quelle saison préférez-vous et pourquoi ?|كيف الطقس عندكم؟ أي فصل تفضل ولماذا؟
> Today, the weather is …|My favourite season is … because …|When it rains, I …
# internet
My phone and me|A2
I use my phone every day.|J’utilise mon téléphone tous les jours.|أستخدم هاتفي كل يوم.
In the morning, I read my messages.|Le matin, je lis mes messages.|في الصباح أقرأ رسائلي.
I send pictures to my sister, who lives far away.|J’envoie des photos à ma sœur, qui vit loin.|أرسل صورًا إلى أختي التي تعيش بعيدًا.
I also learn English with an app.|J’apprends aussi l’anglais avec une application.|أتعلم الإنجليزية أيضًا بتطبيق.
At night, I turn off my phone.|Le soir, j’éteins mon téléphone.|في الليل أطفئ هاتفي.
I sleep better without it.|Je dors mieux sans lui.|أنام أفضل بدونه.
A message that was too good to be true|B1
Last week, I received a message saying that I had won a car.|La semaine dernière, j’ai reçu un message disant que j’avais gagné une voiture.|في الأسبوع الماضي، تلقيت رسالة تقول إنني ربحت سيارة.
To get the prize, I had to send my password and some money.|Pour recevoir le prix, je devais envoyer mon mot de passe et de l’argent.|للحصول على الجائزة، كان عليّ إرسال كلمة السر وبعض المال.
I was excited, but something seemed wrong.|J’étais enthousiaste, mais quelque chose semblait louche.|كنت متحمسًا، لكن شيئًا ما بدا غير طبيعي.
I showed the message to my cousin, who works with computers.|J’ai montré le message à mon cousin, qui travaille dans l’informatique.|أريت الرسالة لابن عمي الذي يعمل في مجال الحاسوب.
He told me that no real company asks for a password.|Il m’a dit qu’aucune vraie entreprise ne demande un mot de passe.|قال لي إنه لا توجد شركة حقيقية تطلب كلمة السر.
I deleted the message and warned my friends.|J’ai supprimé le message et prévenu mes amis.|حذفت الرسالة وحذّرت أصدقائي.
? Que faites-vous avec votre téléphone ? Quels sont les avantages et les dangers d’internet ?|ماذا تفعل بهاتفك؟ ما فوائد الإنترنت ومخاطره؟
> I use my phone to …|The internet is useful because …|We should be careful with …
# emotions
A good day|A2
Today, I am very happy.|Aujourd’hui, je suis très heureux.|اليوم أنا سعيد جدًا.
This morning, I passed my driving test.|Ce matin, j’ai réussi mon examen de conduite.|هذا الصباح نجحت في اختبار القيادة.
I was nervous, but the teacher was kind.|J’étais nerveux, mais le moniteur était gentil.|كنت متوترًا، لكن المدرب كان لطيفًا.
I called my mother and she cried with joy.|J’ai appelé ma mère et elle a pleuré de joie.|اتصلت بأمي فبكت من الفرح.
My friends came to my house in the evening.|Mes amis sont venus chez moi le soir.|جاء أصدقائي إلى بيتي في المساء.
I will never forget this day.|Je n’oublierai jamais ce jour.|لن أنسى هذا اليوم أبدًا.
Saying sorry|B1
Yesterday, I got angry with my younger brother.|Hier, je me suis mis en colère contre mon petit frère.|أمس غضبت من أخي الأصغر.
I thought that he had broken my radio.|Je pensais qu’il avait cassé ma radio.|ظننت أنه كسر مذياعي.
I shouted at him and he left the room without a word.|Je lui ai crié dessus et il a quitté la pièce sans un mot.|صرخت في وجهه فغادر الغرفة دون كلمة.
Later, I discovered that the battery was simply dead.|Plus tard, j’ai découvert que la pile était simplement vide.|لاحقًا اكتشفت أن البطارية كانت فارغة فقط.
I felt ashamed, so I went to apologise.|J’ai eu honte, alors je suis allé m’excuser.|شعرت بالخجل، فذهبت لأعتذر.
He smiled and said, “Next time, ask me first.”|Il a souri et a dit : « La prochaine fois, demande-moi d’abord. »|ابتسم وقال: «في المرة القادمة، اسألني أولًا.»
? Racontez un moment où vous étiez heureux, fier ou en colère. Que s’est-il passé ?|احكِ عن لحظة كنت فيها سعيدًا أو فخورًا أو غاضبًا. ماذا حدث؟
> I felt … when …|I was proud because …|In the end, …
# temps
My week|A2
On Monday, I start work early.|Le lundi, je commence le travail tôt.|يوم الاثنين أبدأ العمل مبكرًا.
On Tuesday and Thursday, I study English.|Le mardi et le jeudi, j’étudie l’anglais.|يومي الثلاثاء والخميس أدرس الإنجليزية.
On Wednesday evening, I visit my parents.|Le mercredi soir, je rends visite à mes parents.|مساء الأربعاء أزور والديّ.
On Friday, I finish work at noon.|Le vendredi, je finis le travail à midi.|يوم الجمعة أنهي العمل ظهرًا.
On Saturday, I clean the house and wash my clothes.|Le samedi, je nettoie la maison et je lave mes vêtements.|يوم السبت أنظف البيت وأغسل ملابسي.
On Sunday, I rest.|Le dimanche, je me repose.|يوم الأحد أرتاح.
How I stopped being late|B1
I used to be late for everything, even for my own birthday.|Avant, j’étais en retard partout, même à mon propre anniversaire.|كنت أتأخر عن كل شيء، حتى عن عيد ميلادي.
My friends always told me that dinner was one hour earlier.|Mes amis me disaient toujours que le dîner était une heure plus tôt.|كان أصدقائي يخبرونني دائمًا أن العشاء قبل موعده بساعة.
One day, I missed an important interview by ten minutes.|Un jour, j’ai raté un entretien important à dix minutes près.|ذات يوم، فاتتني مقابلة مهمة بفارق عشر دقائق.
That evening, I decided to change.|Ce soir-là, j’ai décidé de changer.|في ذلك المساء قررت أن أتغير.
Now I prepare my clothes and my bag the night before.|Maintenant, je prépare mes vêtements et mon sac la veille.|الآن أجهّز ملابسي وحقيبتي في الليلة السابقة.
I also leave fifteen minutes earlier than I need to.|Je pars aussi quinze minutes plus tôt que nécessaire.|كما أغادر قبل الوقت اللازم بخمس عشرة دقيقة.
? Décrivez votre semaine. Que faites-vous le matin, le soir, le week-end ?|صف أسبوعك. ماذا تفعل في الصباح والمساء ونهاية الأسبوع؟
> I usually get up at …|On Friday, I …|At the weekend, I …
`.trim().split('# ').filter(Boolean).forEach(b => {
  const [id, ...L] = b.trim().split('\n'), o = { l: [], q: ['', ''], d: [] };
  for (const x of L) { const c = x.split('|'); if (x[0] === '?') o.q = [c[0].slice(2), c[1]]; else if (x[0] === '>') o.d = [c[0].slice(2), ...c.slice(1)]; else if (c.length === 2) o.l.push({ t: c[0], n: c[1], p: [] }); else o.l[o.l.length - 1].p.push(c); }
  window.TEXTES[id] = o;
});

;
// Six sujets de plus : mots, phrases, textes à lire et sujet à écrire.
// S id|titre|ar|couleurs  I dessin  m mot|fr|ar  p phrase|fr|ar  T titre|niveau  x phrase|fr|ar  ? consigne|ar  d début de phrase
((texte) => {
  let s, x;
  for (const l of texte.trim().split('\n')) {
    const k = l[0], p = l.slice(2).split('|');
    if (k === 'S') { SUJETS.push(s = { id: p[0], titre: [p[1], p[2]], c: p[3], ico: '', m: [], p: [] }); TEXTES[p[0]] = { l: [], q: null, d: [] }; }
    else if (k === 'I') s.ico = l.slice(2); else if (k === 'm') s.m.push(p); else if (k === 'p') s.p.push(p);
    else if (k === 'T') TEXTES[s.id].l.push(x = { t: p[0], n: p[1], p: [] }); else if (k === 'x') x.p.push(p); else if (k === '?') TEXTES[s.id].q = p; else TEXTES[s.id].d.push(l.slice(2));
  }
})(`S vetements|Vêtements et mode|الملابس والموضة|#ff9468,#8c3a28
I <path d="M8 3l-5 3 2 5 3-1v11h8V10l3 1 2-5-5-3a4 4 0 0 1-8 0z"/>
m skirt|jupe|تنورة
m jacket|veste|سترة
m belt|ceinture|حزام
m sleeve|manche|كمّ
m pocket|poche|جيب
m button|bouton|زر
m cotton|coton|قطن
m fabric|tissu|قماش
m tailor|tailleur, couturier|خياط
m size|taille|مقاس
m jewellery|bijoux|مجوهرات
m scarf|foulard, écharpe|وشاح
p It suits you.|Ça vous va bien.|يليق بك.
p It’s too tight.|C’est trop serré.|ضيق جدًا.
p Can I try it on?|Puis-je l’essayer ?|هل يمكنني تجربته؟
p What are you wearing tonight?|Que portez-vous ce soir ?|ماذا سترتدي الليلة؟
T At the tailor’s|A2
x Fatima wants a new dress for her cousin’s wedding.|Fatima veut une nouvelle robe pour le mariage de sa cousine.|تريد فاطمة فستانًا جديدًا لزفاف ابنة عمها.
x She goes to the tailor with a beautiful blue fabric.|Elle va chez le couturier avec un beau tissu bleu.|تذهب إلى الخياط بقماش أزرق جميل.
x The tailor measures her arms and her waist.|Le couturier mesure ses bras et sa taille.|يقيس الخياط ذراعيها وخصرها.
x “I need it on Friday,” she says.|« Il me la faut vendredi », dit-elle.|تقول: «أحتاجه يوم الجمعة».
x On Friday, the dress is ready, but it is too long.|Vendredi, la robe est prête, mais elle est trop longue.|يوم الجمعة الفستان جاهز لكنه طويل جدًا.
x The tailor laughs and fixes it in ten minutes.|Le couturier rit et l’arrange en dix minutes.|يضحك الخياط ويصلحه في عشر دقائق.
T Second-hand clothes|B1
x Every Sunday, I go to the second-hand market near the bridge.|Chaque dimanche, je vais au marché de l’occasion près du pont.|كل يوم أحد أذهب إلى سوق الملابس المستعملة قرب الجسر.
x You have to arrive early if you want the best pieces.|Il faut arriver tôt si l’on veut les meilleures pièces.|يجب الوصول مبكرًا للحصول على أفضل القطع.
x Last week, I found a leather jacket that looked almost new.|La semaine dernière, j’ai trouvé une veste en cuir presque neuve.|الأسبوع الماضي وجدت سترة جلدية تبدو شبه جديدة.
x The seller asked for ten thousand, but we agreed on six.|Le vendeur en demandait dix mille, mais nous nous sommes entendus sur six.|طلب البائع عشرة آلاف واتفقنا على ستة.
x Buying used clothes saves money and reduces waste.|Acheter d’occasion fait économiser et réduit les déchets.|شراء الملابس المستعملة يوفر المال ويقلل النفايات.
x Besides, nobody else in my street has the same jacket.|En plus, personne d’autre dans ma rue n’a la même veste.|كما أن لا أحد غيري في شارعي لديه السترة نفسها.
? Que portez-vous au travail, à la maison et pour une fête ? Où achetez-vous vos vêtements ?|ماذا ترتدي في العمل وفي البيت وفي الحفلات؟ أين تشتري ملابسك؟
d At work, I usually wear …
d For a wedding, I like to wear …
d I buy my clothes …
S ville|En ville|في المدينة|#5cc7d6,#155e6b
I <path d="M3 21V9h6v12M9 21V4h7v17M16 21v-9h5v9M12 8h1M12 12h1M12 16h1"/>
m crossroads|carrefour|تقاطع طرق
m traffic lights|feux de circulation|إشارات المرور
m pavement|trottoir|رصيف المشاة
m roundabout|rond-point|دوّار
m building|immeuble, bâtiment|مبنى
m neighbourhood|quartier|حي
m town hall|mairie|البلدية
m library|bibliothèque|مكتبة عامة
m bookshop|librairie|مكتبة لبيع الكتب
m crowd|foule|حشد
m noise|bruit|ضجيج
m rubbish|ordures|قمامة
p Where is the nearest bank?|Où est la banque la plus proche ?|أين أقرب بنك؟
p It’s across the road.|C’est de l’autre côté de la rue.|إنه في الجهة المقابلة من الشارع.
p The streets are crowded.|Les rues sont bondées.|الشوارع مزدحمة.
p I live in a quiet area.|J’habite un quartier calme.|أسكن في حي هادئ.
T My street|A2
x My street is small, but it is never quiet.|Ma rue est petite, mais elle n’est jamais calme.|شارعي صغير لكنه لا يهدأ أبدًا.
x There is a bakery on the corner and a mosque opposite.|Il y a une boulangerie au coin et une mosquée en face.|يوجد مخبز في الزاوية ومسجد في الجهة المقابلة.
x In the morning, children walk to school in groups.|Le matin, les enfants vont à l’école en groupes.|في الصباح يمشي الأطفال إلى المدرسة في مجموعات.
x At noon, it is too hot, and nobody goes out.|À midi, il fait trop chaud et personne ne sort.|عند الظهر الجو حار جدًا ولا يخرج أحد.
x In the evening, the neighbours sit outside and drink tea.|Le soir, les voisins s’assoient dehors et boivent le thé.|في المساء يجلس الجيران في الخارج ويشربون الشاي.
x I love this street because I know everyone.|J’aime cette rue parce que je connais tout le monde.|أحب هذا الشارع لأنني أعرف الجميع.
T A city that grows too fast|B2
x When my father was a boy, there were fields where the airport road now stands.|Quand mon père était enfant, il y avait des champs là où passe aujourd’hui la route de l’aéroport.|عندما كان أبي صغيرًا كانت هناك حقول حيث يمر اليوم طريق المطار.
x The population has doubled in twenty years, and new neighbourhoods appear every month.|La population a doublé en vingt ans et de nouveaux quartiers apparaissent chaque mois.|تضاعف عدد السكان خلال عشرين سنة وتظهر أحياء جديدة كل شهر.
x However, roads, schools and water pipes have not kept up.|Cependant, les routes, les écoles et les conduites d’eau n’ont pas suivi.|لكن الطرق والمدارس وأنابيب المياه لم تواكب ذلك.
x Some people argue that growth brings jobs, which is true.|Certains soutiennent que la croissance apporte des emplois, ce qui est vrai.|يرى البعض أن النمو يجلب فرص العمل، وهذا صحيح.
x Yet a city without planning becomes expensive and tiring to live in.|Pourtant, une ville sans plan devient chère et fatigante à vivre.|ومع ذلك فإن مدينة دون تخطيط تصبح مكلفة ومتعبة.
x If we planted trees and built pavements first, everyone would benefit.|Si l’on plantait des arbres et construisait d’abord des trottoirs, tout le monde y gagnerait.|لو زرعنا الأشجار وبنينا الأرصفة أولًا لاستفاد الجميع.
? Décrivez votre quartier. Qu’aimez-vous ? Que changeriez-vous ?|صف حيّك. ماذا تحب فيه؟ وماذا تودّ أن تغيّر؟
d I live in …
d There is … and there are …
d If I could change one thing, I would …
S agriculture|Agriculture et élevage|الزراعة وتربية المواشي|#8fe9dc,#1f7f80
I <path d="M12 21V9M12 12c-4 0-6-2-6-6 4 0 6 2 6 6zM12 15c4 0 6-2 6-6-4 0-6 2-6 6zM5 21h14"/>
m field|champ|حقل
m seed|graine|بذرة
m harvest|récolte|حصاد
m millet|mil|دخن
m rice|riz|أرز
m peanut|arachide|فول سوداني
m plough|charrue|محراث
m soil|sol, terre cultivée|تربة
m drought|sécheresse|جفاف
m well|puits|بئر
m herd|troupeau|قطيع
m fertiliser|engrais|سماد
p The rains are late this year.|Les pluies sont en retard cette année.|الأمطار متأخرة هذا العام.
p We grow millet and beans.|Nous cultivons du mil et du niébé.|نزرع الدخن واللوبيا.
p The harvest was good.|La récolte a été bonne.|كان المحصول جيدًا.
p He has fifty sheep.|Il a cinquante moutons.|لديه خمسون خروفًا.
T A day on the farm|A2
x Harouna gets up before the sun.|Harouna se lève avant le soleil.|يستيقظ هارون قبل شروق الشمس.
x First, he gives water to the animals.|D’abord, il donne de l’eau aux animaux.|أولًا يسقي الحيوانات.
x Then he works in the field with his two sons.|Ensuite, il travaille au champ avec ses deux fils.|ثم يعمل في الحقل مع ولديه.
x His wife sells vegetables at the market.|Sa femme vend des légumes au marché.|تبيع زوجته الخضار في السوق.
x When the rains come, the whole family plants millet.|Quand les pluies arrivent, toute la famille sème le mil.|عندما تأتي الأمطار تزرع العائلة كلها الدخن.
x It is hard work, but the land is their life.|C’est un travail dur, mais la terre est leur vie.|إنه عمل شاق لكن الأرض حياتهم.
T Waiting for the rain|B1
x In the Sahel, farmers look at the sky more often than at their phones.|Au Sahel, les agriculteurs regardent le ciel plus souvent que leur téléphone.|في الساحل ينظر المزارعون إلى السماء أكثر من هواتفهم.
x If the rain comes too late, the plants don’t have time to grow.|Si la pluie vient trop tard, les plantes n’ont pas le temps de pousser.|إذا تأخر المطر فلن يكون للنباتات وقت لتنمو.
x That is why some villages have started to use seeds that grow faster.|C’est pourquoi certains villages utilisent maintenant des semences plus rapides.|لذلك بدأت بعض القرى تستعمل بذورًا أسرع نموًا.
x Others dig small holes that keep the water near the roots.|D’autres creusent de petits trous qui gardent l’eau près des racines.|ويحفر آخرون حفرًا صغيرة تحفظ الماء قرب الجذور.
x These methods are simple, but they need time and many hands.|Ces méthodes sont simples, mais elles demandent du temps et beaucoup de bras.|هذه الطرق بسيطة لكنها تحتاج إلى وقت وأيدٍ كثيرة.
x Farmers have learned that patience is also a tool.|Les agriculteurs ont appris que la patience est aussi un outil.|تعلم المزارعون أن الصبر أداة أيضًا.
? Que cultive-t-on ou qu’élève-t-on dans votre région ? Quelles sont les difficultés ?|ماذا يزرع الناس أو يربون في منطقتك؟ وما الصعوبات؟
d In my region, people grow …
d The biggest problem is …
d When the rain comes, …
S bureau|Bureau et documents|المكتب والوثائق|#ffb457,#b5611c
I <path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>
m folder|dossier, chemise|ملف
m shelf|étagère|رف
m stamp|tampon, timbre|ختم، طابع
m signature|signature|توقيع
m printer|imprimante|طابعة
m copy|copie|نسخة
m receipt|reçu|إيصال
m contract|contrat|عقد
m records|archives, registres|سجلات
m deadline|date limite|موعد نهائي
m drawer|tiroir|درج
m label|étiquette|ملصق
p Please sign at the bottom.|Signez en bas, s’il vous plaît.|وقّع في الأسفل من فضلك.
p I can’t find the file.|Je ne trouve pas le dossier.|لا أجد الملف.
p Could you make two copies?|Pourriez-vous faire deux copies ?|هل يمكنك عمل نسختين؟
p Put it back in its place.|Remettez-le à sa place.|أعده إلى مكانه.
T Everything in its place|A2
x Mariama works in the records office of a big company.|Mariama travaille au service des archives d’une grande entreprise.|تعمل مريم في قسم الأرشيف بشركة كبيرة.
x Every folder has a number and a label.|Chaque dossier a un numéro et une étiquette.|لكل ملف رقم وملصق.
x When someone needs a contract, she finds it in two minutes.|Quand quelqu’un a besoin d’un contrat, elle le trouve en deux minutes.|عندما يحتاج أحد إلى عقد تجده في دقيقتين.
x One day, the director asked for a paper from 1998.|Un jour, le directeur a demandé un papier de 1998.|ذات يوم طلب المدير ورقة من عام 1998.
x “Shelf twelve, box four,” she said, and there it was.|« Étagère douze, carton quatre », a-t-elle dit, et il y était.|قالت: «الرف اثنا عشر، الصندوق أربعة»، وكانت هناك.
x Good order saves time for everyone.|Le bon ordre fait gagner du temps à tous.|الترتيب الجيد يوفر الوقت للجميع.
T Paper or digital?|B2
x Many offices are replacing paper with digital files.|Beaucoup de bureaux remplacent le papier par des fichiers numériques.|تستبدل مكاتب كثيرة الورق بملفات رقمية.
x A document can now be found in seconds, whereas it used to take hours.|Un document se trouve maintenant en quelques secondes, alors qu’il fallait autrefois des heures.|يمكن الآن العثور على وثيقة في ثوانٍ بينما كان ذلك يستغرق ساعات.
x Nevertheless, going digital does not solve everything.|Néanmoins, passer au numérique ne règle pas tout.|ومع ذلك فإن الرقمنة لا تحل كل شيء.
x Files must be named clearly, backed up and protected from unauthorised access.|Les fichiers doivent être nommés clairement, sauvegardés et protégés des accès non autorisés.|يجب تسمية الملفات بوضوح ونسخها احتياطيًا وحمايتها من الوصول غير المصرح به.
x Some originals, such as signed contracts, may still have to be kept on paper.|Certains originaux, comme les contrats signés, doivent parfois être gardés sur papier.|قد يلزم الاحتفاظ ببعض الأصول الورقية مثل العقود الموقعة.
x In the end, a clear method matters more than the tool.|Au bout du compte, une méthode claire compte plus que l’outil.|في النهاية الطريقة الواضحة أهم من الأداة.
? Comment rangez-vous vos papiers ? Avez-vous déjà perdu un document important ?|كيف ترتب أوراقك؟ هل سبق أن فقدت وثيقة مهمة؟
d I keep my papers in …
d Once, I lost …
d To stay organised, I …
S loisirs|Musique, films et loisirs|الموسيقى والأفلام والهوايات|#ff5a36,#4d2528
I <path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>
m singer|chanteur, chanteuse|مغنٍّ
m drum|tambour|طبل
m guitar|guitare|غيتار
m band|groupe de musique|فرقة موسيقية
m actor|acteur|ممثل
m screen|écran|شاشة
m stage|scène de théâtre|خشبة المسرح
m audience|public|جمهور
m dance|danse|رقصة
m painting|peinture, tableau|لوحة
m hobby|passe-temps|هواية
m ticket|billet, ticket|تذكرة
p What do you do in your free time?|Que faites-vous de votre temps libre ?|ماذا تفعل في وقت فراغك؟
p I’m a big fan of this singer.|Je suis un grand fan de ce chanteur.|أنا معجب كبير بهذا المغني.
p The film was boring.|Le film était ennuyeux.|كان الفيلم مملًا.
p I prefer reading.|Je préfère lire.|أفضّل القراءة.
T My free time|A2
x I don’t have much free time, but I use it well.|Je n’ai pas beaucoup de temps libre, mais je l’utilise bien.|ليس لدي وقت فراغ كثير لكنني أستغله جيدًا.
x On Saturday morning, I play football with my friends.|Le samedi matin, je joue au football avec mes amis.|صباح السبت ألعب كرة القدم مع أصدقائي.
x In the afternoon, I listen to music and I draw.|L’après-midi, j’écoute de la musique et je dessine.|بعد الظهر أستمع إلى الموسيقى وأرسم.
x My sister plays the guitar, and she sings very well.|Ma sœur joue de la guitare et chante très bien.|أختي تعزف على الغيتار وتغني جيدًا جدًا.
x Sometimes we watch a film in English.|Parfois, nous regardons un film en anglais.|أحيانًا نشاهد فيلمًا بالإنجليزية.
x I don’t understand everything, but I learn new words.|Je ne comprends pas tout, mais j’apprends de nouveaux mots.|لا أفهم كل شيء لكنني أتعلم كلمات جديدة.
T Learning English with films|B1
x When I started watching films in English, I understood almost nothing.|Quand j’ai commencé à regarder des films en anglais, je ne comprenais presque rien.|عندما بدأت مشاهدة الأفلام بالإنجليزية لم أكن أفهم شيئًا تقريبًا.
x The actors spoke fast, and I gave up after ten minutes.|Les acteurs parlaient vite, et j’abandonnais après dix minutes.|كان الممثلون يتكلمون بسرعة فكنت أستسلم بعد عشر دقائق.
x Then a friend gave me some good advice.|Puis un ami m’a donné un bon conseil.|ثم قدّم لي صديق نصيحة جيدة.
x “Choose a film you already know, and watch only five minutes a day.”|« Choisis un film que tu connais déjà et regarde seulement cinq minutes par jour. »|«اختر فيلمًا تعرفه وشاهد خمس دقائق فقط في اليوم.»
x I listened once, read the subtitles, then listened again.|J’écoutais une fois, je lisais les sous-titres, puis j’écoutais encore.|كنت أستمع مرة ثم أقرأ الترجمة ثم أستمع مجددًا.
x After three months, I was laughing at the jokes before my friends.|Après trois mois, je riais aux blagues avant mes amis.|بعد ثلاثة أشهر صرت أضحك على النكات قبل أصدقائي.
? Que faites-vous de votre temps libre ? Parlez d’un film, d’une musique ou d’un passe-temps.|ماذا تفعل في وقت فراغك؟ تحدث عن فيلم أو موسيقى أو هواية.
d In my free time, I …
d My favourite film is … because …
d I would like to learn …
S environnement|Eau, énergie et environnement|الماء والطاقة والبيئة|#8fe9dc,#0a6b55
I <path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/><path d="M9.500 14a2.500 2.500 0 0 0 2.500 2.500"/>
m electricity|électricité|كهرباء
m power cut|coupure de courant|انقطاع الكهرباء
m solar panel|panneau solaire|لوح شمسي
m battery|batterie, pile|بطارية
m waste|déchets, gaspillage|نفايات، هدر
m plastic|plastique|بلاستيك
m pollution|pollution|تلوث
m climate|climat|مناخ
m desert|désert|صحراء
m forest|forêt|غابة
m to recycle|recycler|يعيد التدوير
m to protect|protéger|يحمي
p Turn off the light when you leave.|Éteignez la lumière en partant.|أطفئ الضوء عند خروجك.
p Don’t waste water.|Ne gaspillez pas l’eau.|لا تهدر الماء.
p The power is back.|Le courant est revenu.|عادت الكهرباء.
p We should plant more trees.|Nous devrions planter plus d’arbres.|ينبغي أن نزرع المزيد من الأشجار.
T No light tonight|A2
x It is eight o’clock, and there is a power cut.|Il est huit heures et il y a une coupure de courant.|إنها الثامنة والكهرباء مقطوعة.
x The television stops, and the children are sad.|La télévision s’arrête et les enfants sont tristes.|يتوقف التلفاز ويحزن الأطفال.
x Their grandfather lights a lamp and sits outside.|Leur grand-père allume une lampe et s’assoit dehors.|يشعل جدهم مصباحًا ويجلس في الخارج.
x “Look at the stars,” he says.|« Regardez les étoiles », dit-il.|يقول: «انظروا إلى النجوم».
x He tells them a story about a clever rabbit.|Il leur raconte l’histoire d’un lapin malin.|يحكي لهم قصة عن أرنب ذكي.
x When the power comes back, nobody wants to go inside.|Quand le courant revient, personne ne veut rentrer.|عندما تعود الكهرباء لا يريد أحد الدخول.
T The sun as a power station|B1
x Our clinic used to close every time the power went out.|Notre centre de santé fermait à chaque coupure de courant.|كانت عيادتنا تغلق كلما انقطعت الكهرباء.
x Two years ago, the village bought six solar panels.|Il y a deux ans, le village a acheté six panneaux solaires.|قبل سنتين اشترت القرية ستة ألواح شمسية.
x Since then, the fridge has never stopped, so the vaccines stay cold.|Depuis, le réfrigérateur ne s’est jamais arrêté, donc les vaccins restent au froid.|منذ ذلك الحين لم تتوقف الثلاجة، لذا تبقى اللقاحات باردة.
x The nurse can also work at night, which used to be impossible.|L’infirmière peut aussi travailler la nuit, ce qui était impossible avant.|يمكن للممرضة أيضًا العمل ليلًا، وكان ذلك مستحيلًا.
x The panels were expensive, but sunlight is free.|Les panneaux étaient chers, mais la lumière du soleil est gratuite.|كانت الألواح غالية لكن ضوء الشمس مجاني.
x Now the school next door wants to do the same.|Maintenant, l’école voisine veut faire la même chose.|والآن تريد المدرسة المجاورة فعل الشيء نفسه.
? Que faites-vous pour économiser l’eau ou l’électricité ? Que devrait-on changer ?|ماذا تفعل لتوفير الماء أو الكهرباء؟ وماذا يجب أن يتغير؟
d At home, we save …
d When there is a power cut, …
d I think we should …`);

