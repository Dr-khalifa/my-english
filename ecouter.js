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
