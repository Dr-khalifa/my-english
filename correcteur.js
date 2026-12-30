// Fautes fréquentes des francophones et des arabophones. Marche sans connexion.
// Chaque règle : [expression, remplacement (null = ne rien changer), explication fr, explication ar]
(() => {
  const maj = (m, r) => /^[A-Z]/.test(m) ? r[0].toUpperCase() + r.slice(1) : r;
  const AUX = /^(do|does|did|don't|doesn't|didn't|will|would|can|could|should|shall|may|might|must|to|let|lets|make|makes|made|help|and|or|that|if|than|won't|can't|have|has)$/i;
  const PLUR = 'child:children man:men woman:women person:people tooth:teeth foot:feet'.split(' ').map(x => x.split(':'));
  const NOM = 'years|months|weeks|days|hours|minutes|an hour|a week|a month|a year|a long time';
  const R = [
    [/\bi\b(?!\.[a-z])/g, 'I', 'Le pronom *I* (je) s’écrit toujours en majuscule.', 'الضمير *I* (أنا) يُكتب دائمًا بحرف كبير.'],
    [/\b(I|you|we|they) (?:am|are) agree\b/gi, (m, a) => a + ' agree', 'On dit *I agree* : *agree* est déjà un verbe.', 'نقول *I agree* لأن *agree* فعل.'],
    [/\b(he|she) is agree\b/gi, (m, a) => a + ' agrees', '*agree* est déjà un verbe : pas de *is*.', '*agree* فعل، فلا نضع *is* قبله.'],
    [/\bI have (\d{1,2}|[a-z]+(?:-[a-z]+)?) years(?: old)?(?= *(?:[.,;!?\n]|and\b|but\b|$))/gi, (m, n) => /^(many|some|several|few|two|three|more)$/i.test(n) ? null : 'I am ' + n + ' years old', 'Pour l’âge, l’anglais utilise *to be* : *I am 25 years old*.', 'للعمر نستعمل *to be*: ‏*I am 25 years old*.'],
    [/\b(he|she) (?:has|have) (\d{1,2}) years(?: old)?(?= *(?:[.,;!?\n]|and\b|but\b|$))/gi, (m, a, n) => a + ' is ' + n + ' years old', 'Pour l’âge, l’anglais utilise *to be* : *she is 10 years old*.', 'للعمر نستعمل *to be*: ‏*she is 10 years old*.'],
    [/\b((?:my|his|her|our|your|their|the) \w+) (?:has|have) (\d{1,2}|[a-z]+(?:-[a-z]+)?) years(?: old)?(?= *(?:[.,;!?\n]|and\b|but\b|$))/gi, (m, a, n) => /^(many|some|several|few|two|three|more)$/i.test(n) || !/ (brother|sister|father|mother|friend|wife|husband|son|daughter|uncle|aunt|teacher|boss|cousin|baby|grandmother|grandfather|child|boy|girl)$/i.test(a) ? null : a + ' is ' + n + ' years old', 'Pour l’âge, l’anglais utilise *to be* : *my brother is 25 years old*.', 'للعمر نستعمل *to be*: ‏*my brother is 25 years old*.'],
    [/\bI have (hungry|thirsty|cold|hot|afraid|sleepy)\b(?! \w*(?:water|food|drink|tea|coffee|milk|meal|weather))/gi, (m, a) => 'I am ' + a, 'On dit *I am hungry*, avec *to be*, pas *have*.', 'نقول *I am hungry* مع *to be* وليس *have*.'],
    [/(^|[\w']+ |[.!?\n] *)(he|she|it) have\b/gi, (m, p, a) => AUX.test(p.trim()) ? null : p + a + ' has', 'Avec *he*, *she*, *it*, *have* devient *has*.', 'مع *he* و*she* و*it* يصبح *have* ‏*has*.'],
    [/(^|[\w']+ |[.!?\n] *)(he|she|it) (go|want|like|live|work|eat|play|speak|need|love|know|come|make|take|say|do)\b/gi, (m, p, a, v) => AUX.test(p.trim()) ? null : p + a + ' ' + (/^(go|do)$/i.test(v) ? v + 'es' : v + 's'), 'Au présent, avec *he*, *she*, *it*, le verbe prend un *-s*.', 'في المضارع مع *he* و*she* و*it* نضيف *-s* للفعل.'],
    [/(^|[\w']+ |[.!?\n] *)((?:my|his|her|our|your|their|the) (?:brother|sister|father|mother|friend|wife|husband|son|daughter|uncle|aunt|teacher|boss|cousin)) (have|go|want|like|live|work|eat|play|speak|need|love|know)\b/gi, (m, p, a, v) => AUX.test(p.trim()) ? null : p + a + ' ' + (/^have$/i.test(v) ? 'has' : /^go$/i.test(v) ? 'goes' : v + 's'), 'Au présent, avec une seule personne, le verbe prend un *-s* (*have* → *has*).', 'في المضارع مع شخص واحد نضيف *-s* للفعل (*have* ← *has*).'],
    [/\b(he|she|it) don['’]t\b/gi, (m, a) => a + ' doesn’t', 'Avec *he*, *she*, *it*, on dit *doesn’t*.', 'مع *he* و*she* و*it* نقول *doesn’t*.'],
    [/\b(I|we|you|they) doesn['’]t\b/gi, (m, a) => a + ' don’t', 'Avec *I*, *you*, *we*, *they*, on dit *don’t*.', 'مع *I* و*you* و*we* و*they* نقول *don’t*.'],
    [/\b(didn['’]t) (went|saw|ate|came|took|bought|had|was|made|got|gave|said|knew)\b/gi, (m, a, v) => { const b = { went: 'go', saw: 'see', ate: 'eat', came: 'come', took: 'take', bought: 'buy', had: 'have', was: null, made: 'make', got: 'get', gave: 'give', said: 'say', knew: 'know' }[v.toLowerCase()]; return b ? a + ' ' + b : null; }, 'Après *didn’t*, le verbe reste à la forme de base.', 'بعد *didn’t* يبقى الفعل في صيغته الأصلية.'],
    [/\b(I|you|we|they|he|she|people) (?:am|is|are) (go|work|live|want|like|eat|play|speak|need|have)\b/gi, (m, a, v) => /^(he|she)$/i.test(a) ? null : a + ' ' + v, 'Pas de *am/is/are* devant un verbe à la forme de base.', 'لا نضع *am/is/are* قبل الفعل في صيغته الأصلية.'],
    [/\b(people|children|men|women) is\b/gi, (m, a) => a + ' are', 'Ce nom est au pluriel : on utilise *are*.', 'هذا الاسم جمع، لذلك نستعمل *are*.'],
    [/\b(informations|advices|furnitures|homeworks|equipments|luggages|baggages)\b/gi, m => m.slice(0, -1), 'Ce nom est indénombrable en anglais : jamais de *-s*.', 'هذا الاسم غير معدود في الإنجليزية، فلا نضيف *-s*.'],
    ...PLUR.map(([s, p]) => [new RegExp('\\b(' + { child: 'childs|childrens', man: 'mans', woman: 'womans', person: 'peoples', tooth: 'tooths|teeths', foot: 'foots|feets' }[s] + ')\\b(?![\'’])', 'gi'), m => maj(m, p), `Pluriel irrégulier : *${s}* → *${p}*.`, `جمع شاذ: ‏*${s}* ← *${p}*.`]),
    [/\ba (?=(?:apple|orange|egg|animal|engineer|office|airport|old|easy|important|interesting|english|umbrella|elephant|idea|uncle|aunt|email|exam|example|hour|honest)\b)/gi, m => maj(m, 'an '), 'Devant un son de voyelle, *a* devient *an*.', 'قبل صوت متحرك يصبح *a* ‏*an*.'],
    [/\ban (?=(?:car|house|book|doctor|teacher|friend|big|small|good|new|phone|university|dog|cat|man|woman|shop|job)\b)/gi, m => maj(m, 'a '), 'Devant un son de consonne, on utilise *a*.', 'قبل صوت ساكن نستعمل *a*.'],
    [new RegExp('\\bsince ((?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten|many|several|some) (?:' + NOM + ')|a long time)\\b(?! ago)', 'gi'), (m, a) => maj(m, 'for ' + a), 'Pour une durée, on utilise *for* ; *since* donne le point de départ.', 'للمدة نستعمل *for*، أما *since* فلنقطة البداية.'],
    [/\bmore (better|bigger|smaller|easier|cheaper|faster|older|younger|taller|worse|happier)\b/gi, (m, a) => maj(m, a), 'Ce mot est déjà un comparatif : pas de *more*.', 'هذه الكلمة صيغة مقارنة أصلًا، فلا نضيف *more*.'],
    [/\bexplain (me|him|her|us|them)\b/gi, (m, a) => maj(m, 'explain to ' + a), 'On dit *explain to me*.', 'نقول *explain to me*.'],
    [/\b(listen|listens|listened|listening) (?=(?:music|the|my|a|him|her|me|them|english)\b)/gi, (m, a) => a + ' to ', 'On dit *listen to*.', 'نقول *listen to*.'],
    [/\b(depend|depends|depended) of\b/gi, (m, a) => a + ' on', 'On dit *depend on*.', 'نقول *depend on*.'],
    [/\bmarried with\b/gi, 'married to', 'On dit *married to*.', 'نقول *married to*.'],
    [/\b(interested) (?:by|for)\b/gi, (m, a) => a + ' in', 'On dit *interested in*.', 'نقول *interested in*.'],
    [/\b(want|wants|wanted|need|needs|would like|hope|decide|decided) (?=(?:go|learn|speak|buy|see|eat|work|travel|become|help|visit|have|be|study|make)\b)/gi, (m, a) => a + ' to ', 'Après ce verbe, on ajoute *to*.', 'بعد هذا الفعل نضيف *to*.'],
    [/\b(can|must|should|will|could|would) to (?=[a-z]+\b)/gi, (m, a) => a + ' ', 'Pas de *to* après *can*, *must*, *should*, *will*.', 'لا نضع *to* بعد *can* و*must* و*should* و*will*.'],
    [/\b(go|goes|went|going) (at|in) (school|work)\b/gi, (m, a, b, c) => a + ' to ' + c, 'Pour aller quelque part, on utilise *to*.', 'للذهاب إلى مكان نستعمل *to*.'],
    [/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|september|october|november|december|english|french|arabic|african|ramadan)\b/g, m => m[0].toUpperCase() + m.slice(1), 'Les jours, les mois, les langues et les nationalités prennent une majuscule.', 'الأيام والشهور واللغات والجنسيات تبدأ بحرف كبير.'],
    [/ +([,.!?;:])(?=\s|$)/g, (m, a) => a, 'En anglais, pas d’espace avant la ponctuation.', 'لا مسافة قبل علامات الترقيم في الإنجليزية.'],
    [/([a-z]),(?=[a-z])/gi, (m, a) => a + ', ', 'On met une espace après la virgule.', 'نضع مسافة بعد الفاصلة.'],
    [/\b(\w+) \1\b/gi, (m, a) => /^(that|had|very|bye|no|yes|ha)$/i.test(a) || /\d/.test(a) ? null : a, 'Mot répété.', 'كلمة مكررة.'],
    [/(^|[.!?]\s+|\n\s*)([a-z][\w'’]*)/g, (m, a, b) => a + b[0].toUpperCase() + b.slice(1), 'Une phrase commence par une majuscule.', 'تبدأ الجملة بحرف كبير.'],
    [/(\S*[a-z0-9])\s*$/i, (m, a) => a + '.', 'Une phrase se termine par un point.', 'تنتهي الجملة بنقطة.']
  ];
  window.regles = txt => {
    const f = []; let s = txt.replace(/[ \t]+/g, ' ').trim();
    for (const [r, p, fr, ar] of R) {
      let vu = null; s = s.replace(r, (m, ...a) => { const n = typeof p === 'string' ? p : p(m, ...a); if (n == null || n === m) return m; const q = x => x.replace(/^[.!?\s]+(?=\w)/, '').trim(); vu ||= [q(m), q(n)]; return n; });
      if (vu) f.push({ a: vu[0], b: vu[1], w: [fr, ar] });
    }
    return { c: s, f };
  };
  // Différence mot à mot : [0 gardé | -1 supprimé | 1 ajouté, texte]
  window.differences = (x, y) => {
    const A = x.match(/\S+|\n/g) || [], B = y.match(/\S+|\n/g) || [], n = A.length, m = B.length, L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1)), o = [];
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    let i = 0, j = 0; const add = (k, w) => { const d = o[o.length - 1]; if (d && d[0] === k) d[1] += ' ' + w; else o.push([k, w]); };
    while (i < n || j < m) if (i < n && j < m && A[i] === B[j]) { add(0, A[i]); i++; j++; } else if (i < n && (j >= m || L[i + 1][j] >= L[i][j + 1])) add(-1, A[i++]); else add(1, B[j++]);
    return o;
  };
  // LanguageTool (site public uniquement) : appelé seulement quand la personne appuie sur « Corriger »
  const CAT = { TYPOS: ['Orthographe : ce mot est mal écrit.', 'إملاء: هذه الكلمة مكتوبة بشكل خاطئ.'], GRAMMAR: ['Faute de grammaire.', 'خطأ نحوي.'], CASING: ['Majuscule ou minuscule à corriger.', 'خطأ في الحرف الكبير أو الصغير.'], PUNCTUATION: ['Ponctuation à corriger.', 'خطأ في علامات الترقيم.'], CONFUSED_WORDS: ['Deux mots qui se ressemblent ont été confondus.', 'خلط بين كلمتين متشابهتين.'], COLLOCATIONS: ['Ces mots ne vont pas ensemble en anglais.', 'هذه الكلمات لا تُستعمل معًا في الإنجليزية.'] };
  const us = w => w.toLowerCase().replace(/our/g, 'or').replace(/is(e|ed|es|ing|ation)\b/g, 'iz$1').replace(/re\b/g, 'er').replace(/ll(ed|ing|er|ers)\b/g, 'l$1').replace(/ence\b/g, 'ense').replace(/ogue\b/g, 'og').replace(/mme\b/g, 'm');
  window.enLigne = async (txt, signal) => {
    const r = await fetch('https://api.languagetool.org/v2/check', { method: 'POST', body: new URLSearchParams({ text: txt, language: 'en-US' }), signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
    if (!r.ok) throw Object.assign(new Error('lt'), { code: r.status === 429 ? 'rate_limited' : 'lt' });
    const d = await r.json(), f = []; let c = '', p = 0;
    for (const m of (Array.isArray(d.matches) ? d.matches : []).sort((a, b) => a.offset - b.offset)) {
      const a = txt.slice(m.offset, m.offset + m.length), b = m.replacements?.[0]?.value; if (m.offset < p || /style|locale-violation|register/.test(m.rule?.issueType) || (typeof b === 'string' && us(a) === us(b) && a.toLowerCase() !== b.toLowerCase())) continue;
      if (typeof b === 'string') { c += txt.slice(p, m.offset) + b; p = m.offset + m.length; }
      f.push({ a, b: typeof b === 'string' ? b : '', w: CAT[m.rule?.category?.id] || ['À revoir.', 'يحتاج إلى مراجعة.'], e: String(m.message || '').slice(0, 200) });
    }
    return { c: c + txt.slice(p), f };
  };
})();
