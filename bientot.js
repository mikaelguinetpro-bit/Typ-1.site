// Page « Bientôt » de Typ-1. Le 29/11/2026, Ritukah a reporté l'ouverture :
// plus de décompte, seulement l'année de la prochaine ouverture.
// Si l'ouverture glisse encore, il suffit de changer OUVERTURE ci-dessous (2027 → 2028).
(function () {
  var OUVERTURE = "2027";
  var T = {
    fr: { kicker: "Typ-1 · L'élément Feu", title: "Le feu couve sous la cendre.", date: "Ouverture prochaine en {an}.", line: "Le tipi est dressé. Le feu s'allumera quand le temps sera venu. À bientôt, Créateur." },
    en: { kicker: "Typ-1 · The Fire element", title: "The fire smoulders under the ashes.", date: "Opening in {an}.", line: "The tipi is pitched. The fire will light up when the time has come. See you soon, Creator." },
    es: { kicker: "Typ-1 · El elemento Fuego", title: "El fuego arde bajo la ceniza.", date: "Apertura prevista en {an}.", line: "El tipi está levantado. El fuego se encenderá cuando llegue el momento. Hasta pronto, Creador." },
    pt: { kicker: "Typ-1 · O elemento Fogo", title: "O fogo arde sob as cinzas.", date: "Abertura prevista em {an}.", line: "O tipi está montado. O fogo se acenderá quando chegar a hora. Até breve, Criador." },
    ru: { kicker: "Typ-1 · Стихия Огня", title: "Огонь тлеет под пеплом.", date: "Открытие — в {an} году.", line: "Типи поставлен. Огонь зажжётся, когда придёт время. До скорой встречи, Создатель." },
    ar: { kicker: "Typ-1 · عنصر النار", title: "النار متّقدة تحت الرماد.", date: "الافتتاح في عام {an}.", line: "الخيمة منصوبة. ستشتعل النار حين يحين الوقت. إلى اللقاء قريبًا، أيها المبدع." },
    hi: { kicker: "Typ-1 · अग्नि तत्व", title: "आग राख के नीचे सुलग रही है।", date: "उद्घाटन {an} में।", line: "टीपी खड़ा है। समय आने पर आग जलेगी। जल्द मिलेंगे, सृजक।" },
    bn: { kicker: "Typ-1 · আগুনের উপাদান", title: "আগুন ছাইয়ের নিচে ধিকিধিকি জ্বলছে।", date: "উদ্বোধন {an} সালে।", line: "টিপি খাটানো হয়েছে। সময় হলে আগুন জ্বলবে। শিগগিরই দেখা হবে, স্রষ্টা।" },
    zh: { kicker: "Typ-1 · 火之元素", title: "火在灰烬下静静燃着。", date: "将于 {an} 年开启。", line: "帐篷已经搭好。时候到了，火就会点燃。很快见，创造者。" }
  };
  var choisie = null;
  try { choisie = localStorage.getItem("typ1_langue"); } catch (e) {}
  var lang = [choisie].concat((navigator.languages || [navigator.language || "fr"]).map(function (l) { return String(l).slice(0, 2).toLowerCase(); }))
    .filter(function (l) { return l && T[l]; })[0] || "fr";
  var dict = T[lang];
  document.documentElement.lang = lang;
  if (lang === "ar") document.documentElement.dir = "rtl";
  document.title = "Typ-1 — " + dict.date.replace("{an}", OUVERTURE);
  [].forEach.call(document.querySelectorAll("[data-t]"), function (el) { el.textContent = dict[el.getAttribute("data-t")].replace("{an}", OUVERTURE); });
})();
