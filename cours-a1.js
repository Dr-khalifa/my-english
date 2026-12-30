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
