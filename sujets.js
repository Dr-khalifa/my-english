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
