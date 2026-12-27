// SCENA — catalogul serialelor (sursa unică de date)
// Pentru a adăuga un serial nou, adaugă o intrare în lista de mai jos.
// Câmpuri: id (folosit în URL), title, genre (pentru filtre), genreLabel,
// meta, description, status, poster (URL imagine sau null), gradient
// (folosit când poster e null), posterSub,
// episodes: [titlu, descriere, video (opțional), poster video (opțional)].

const SCENA_CATALOG = [
  {
    id: "regatul-umbrelor",
    title: "Regatul Umbrelor",
    genre: "Fantasy",
    genreLabel: "FANTASY",
    meta: "Fantasy · Mister · Romantic",
    description: "O iubire interzisă. Un regat blestemat. Un secret care poate schimba destinele tuturor.",
    status: "Sezonul 1 · 48 de episoade · 6 disponibile",
    label: "EPISOADE GRATUITE",
    poster: "images/regatul-poster.jpg",
    gradient: "linear-gradient(160deg,#39243e,#111019)",
    posterSub: "FANTASY • MISTER",
    episodes: [
      ["Moștenitoarea", "Tatăl ei a fost ucis. Kael o avertizează că ea este următoarea.", "videos/regatul-umbrelor-ep1.mp4", "videos/regatul-umbrelor-ep1.jpg"],
      ["Cupa ceremoniei", "Darian îi oferă cupa. Elira se oprește înainte să bea.", "videos/regatul-umbrelor-ep2.mp4", "videos/regatul-umbrelor-ep2.jpg"],
      ["Bea tu primul, frate", "Elira întoarce cupa spre Darian și varsă vinul în fața curții.", "videos/regatul-umbrelor-ep3.mp4", "videos/regatul-umbrelor-ep3.jpg"],
      ["Jurământul", "Kael îi arată sigiliul rupt și jură că nu o va minți niciodată.", "videos/regatul-umbrelor-ep4.mp4", "videos/regatul-umbrelor-ep4.jpg"],
      ["Umbrele se trezesc", "Un asasin atacă în grădină. Medalionul lui aparține gărzii regale.", "videos/regatul-umbrelor-ep5.mp4", "videos/regatul-umbrelor-ep5.jpg"],
      ["Scrisoarea regelui", "Elira găsește ultimele cuvinte ale tatălui ei: „Nu te încrede în Kael.”", "videos/regatul-umbrelor-ep6.mp4", "videos/regatul-umbrelor-ep6.jpg"],
      ["Confruntarea", "Elira îl întreabă pe Kael ce i-a ascuns."],
      ["Pagina lipsă", "Sigiliul rupt dezvăluie că scrisoarea nu este întreagă."],
      ["Consiliul", "Vespera forțează votul pentru regență."],
      ["Legea sigiliului", "Elira câștigă timp cu jumătatea ei de sigiliu rupt."],
      ["Martorul", "Paharnicul bătrân al regelui iese din ascunzătoare."],
      ["Cupa din noaptea morții", "Toma își amintește cine a adus cupa regelui."],
      ["Capcana", "Martorul dispare înainte să vorbească."],
      ["Ultima zi", "Vespera o acuză pe Elira că și-a inventat martorul."],
      ["Alianța", "Kael dezvăluie ce a fost cu adevărat Coroana Ruptă."],
      ["Pactul secret", "Elira și Kael își unesc forțele. Darian începe să se îndoiască."],
      ["Balul", "Elira anunță public că știe cine a adus cupa."],
      ["Lama de la bal", "Un atentat public o vizează pe Elira."],
      ["Masca", "Atacatorul purta masca și invitația unui nobil."],
      ["Accesul din interior", "Cineva din palat a ajutat asasinul să intre."],
      ["Secretul lui Kael", "Kael mărturisește că a fost trimis în palat ca spion."],
      ["A doua viață", "Regele i-a dat lui Kael o șansă în loc să-l execute."],
      ["Exilul", "Kael este alungat din gardă în fața curții."],
      ["Poarta se închide", "Elira rămâne singură, iar Vespera își anunță încoronarea."],
      ["Fratele", "Darian află adevărul despre otravă."],
      ["Mama și fiul", "Darian își înfruntă mama pentru prima dată."],
      ["Coroana de fier", "Vespera se autoproclamă regină."],
      ["Regina uzurpatoare", "Palatul trebuie să aleagă cui i se supune."],
      ["Temnița", "Elira este închisă pentru trădare."],
      ["Calea secretă", "Pandantivul Elirei dezvăluie o ieșire ascunsă."],
      ["Evadarea", "Kael se întoarce în secret după Elira."],
      ["Jurământul reînnoit", "Elira scapă, dar vânătoarea abia începe."],
      ["Armata umbrelor", "Coroana Ruptă își arată forța."],
      ["Regatul împărțit", "Nobilii aleg tabere, iar războiul se apropie."],
      ["Adevărul Coroanei Rupte", "Elira descoperă cine conduce conspirația."],
      ["Chipul din umbră", "Cel mai periculos dușman a fost mereu aproape."],
      ["Sacrificiul", "Un personaj iubit plătește prețul războiului."],
      ["Prețul adevărului", "Victoria începe să coste mai mult decât tronul."],
      ["Ultima scrisoare", "Restul mesajului regelui iese la iveală."],
      ["Adevărul întreg", "Ultimele cuvinte ale regelui schimbă tot."],
      ["Asediul", "Bătălia pentru castel începe."],
      ["Porțile cad", "Apărătorii palatului sunt copleșiți."],
      ["Duelul", "Elira ajunge față în față cu conducătorul Coroanei Rupte."],
      ["Ultima lovitură", "Kael își ține jurământul în momentul decisiv."],
      ["Căderea Vesperei", "Regina își primește soarta."],
      ["Alegerea lui Darian", "Darian decide de partea cui rămâne."],
      ["Încoronarea", "Elira urcă pe tronul regatului."],
      ["Umbra nouă", "O amenințare necunoscută anunță sezonul 2."]
    ]
  },
  {
    id: "jocul-iubirii",
    title: "Jocul Iubirii",
    genre: "Romantic",
    genreLabel: "ROMANTIC",
    meta: "Romantic · Dramă",
    description: "Două inimi, un joc periculos și o alegere care poate schimba totul.",
    status: "În curând",
    label: "ROMANTIC",
    poster: "images/jocul-iubirii-poster.jpg",
    gradient: "linear-gradient(160deg,#5b2a3d,#171016)",
    posterSub: "IUBIRE • ALEGERI",
    episodes: [
      ["Prima întâlnire", "O întâlnire neașteptată dă peste cap planurile."],
      ["Reguli nescrise", "Atracția crește, dar apar primele secrete."],
      ["Aproape de adevăr", "O mărturisire schimbă regulile jocului."]
    ]
  },
  {
    id: "tradarea",
    title: "Trădarea",
    genre: "Drama",
    genreLabel: "DRAMĂ",
    meta: "Dramă · Suspans",
    description: "În spatele unei familii aparent perfecte se ascunde o trădare care amenință să distrugă totul.",
    status: "În curând",
    label: "DRAMĂ",
    poster: "images/tradarea-poster.jpg",
    gradient: "linear-gradient(160deg,#26303d,#0e1016)",
    posterSub: "SECRETE • DESTINE",
    episodes: [
      ["Masca perfectă", "O veste neașteptată tulbură liniștea familiei."],
      ["Dovada", "Un indiciu scoate la iveală o minciună."],
      ["Ruptura", "Adevărul începe să iasă la suprafață."]
    ]
  },
  {
    id: "ultimul-secret",
    title: "Ultimul Secret",
    genre: "Thriller",
    genreLabel: "THRILLER",
    meta: "Thriller · Mister",
    description: "Un mesaj anonim deschide o anchetă în care nimeni nu pare nevinovat.",
    status: "În curând",
    label: "THRILLER",
    poster: "images/ultimul-secret-poster.jpg",
    gradient: "linear-gradient(165deg,#12333a 0%,#0b1c22 55%,#06090d 100%)",
    posterSub: "NIMIC NU E CEEA CE PARE",
    episodes: [
      ["Mesajul", "Un mesaj primit la miezul nopții schimbă totul."],
      ["Urme", "Fiecare răspuns deschide o nouă întrebare."],
      ["Martorul", "Cineva știe mai mult decât recunoaște."]
    ]
  },
  {
    id: "dincolo-de-noi",
    title: "Dincolo de Noi",
    genre: "Romantic",
    genreLabel: "ROMANTIC",
    meta: "Romantic · Dramă",
    description: "O poveste despre a doua șansă, distanță și curajul de a iubi din nou.",
    status: "În curând",
    label: "ROMANTIC",
    poster: "images/dincolo-de-noi-poster.jpg",
    gradient: "linear-gradient(160deg,#4d3421,#171008)",
    posterSub: "DOUĂ INIMI • UN SECRET",
    episodes: [
      ["Revederea", "După ani de tăcere, drumurile lor se intersectează."],
      ["Ce n-am spus", "Trecutul revine cu întrebări dureroase."],
      ["A doua șansă", "O decizie poate apropia sau despărți două destine."]
    ]
  },
  {
    id: "lumea-de-dincolo",
    title: "Lumea de Dincolo",
    genre: "SF",
    genreLabel: "SCI-FI",
    meta: "SF · Aventură",
    description: "O descoperire imposibilă deschide poarta către un univers necunoscut.",
    status: "În curând",
    label: "SCI-FI",
    poster: "images/lumea-de-dincolo-poster.jpg",
    gradient: "linear-gradient(160deg,#1d2440,#080a16)",
    posterSub: "UNIVERSURI PARALELE",
    episodes: [
      ["Semnalul", "Un semnal misterios este detectat din spațiu."],
      ["Poarta", "Echipa descoperă o trecere spre altă lume."],
      ["Ecoul", "O prezență necunoscută le urmărește fiecare pas."]
    ]
  },
  {
    id: "fara-scapare",
    title: "Fără Scăpare",
    genre: "Acțiune",
    genreLabel: "ACȚIUNE",
    meta: "Acțiune · Thriller",
    description: "O cursă contra cronometru începe după ce un om obișnuit devine ținta unei conspirații.",
    status: "În curând",
    label: "ACȚIUNE",
    poster: "images/fara-scapare-poster.jpg",
    gradient: "linear-gradient(165deg,#571f1f 0%,#2a0f12 55%,#0d0608 100%)",
    posterSub: "CURSA A ÎNCEPUT",
    episodes: [
      ["Ținta", "O zi obișnuită se transformă într-o fugă."],
      ["Urmărirea", "Niciun loc nu mai pare sigur."],
      ["Capcana", "Singura ieșire poate fi chiar o capcană."]
    ]
  },
  {
    id: "masca-adevarului",
    title: "Masca Adevărului",
    genre: "Drama",
    genreLabel: "DRAMĂ",
    meta: "Dramă · Mister",
    description: "Într-o lume a aparențelor, fiecare ascunde ceva. Dar cine va spune primul adevărul?",
    status: "În curând",
    label: "DRAMĂ",
    poster: "images/masca-adevarului-poster.jpg",
    gradient: "linear-gradient(160deg,#33402a,#0f140c)",
    posterSub: "CINE ASCUNDE ADEVĂRUL?",
    episodes: [
      ["Invitația", "O invitație misterioasă adună oameni cu trecut comun."],
      ["Sub aparențe", "O conversație dezvăluie o legătură neașteptată."],
      ["Demascarea", "O mască cade, iar consecințele sunt ireversibile."]
    ]
  }
];

function scenaFindShow(id) {
  return SCENA_CATALOG.find((show) => show.id === id) || null;
}
