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
    status: "Sezonul 1 · 24 de episoade · 2 disponibile",
    label: "EPISOADE GRATUITE",
    poster: "images/regatul-poster.jpg",
    gradient: "linear-gradient(160deg,#39243e,#111019)",
    posterSub: "FANTASY • MISTER",
    episodes: [
      ["Moștenitoarea", "Un secret vechi amenință tronul.", "videos/regatul-umbrelor-ep1.mp4", "videos/regatul-umbrelor-ep1.jpg"],
      ["Jurământul", "O promisiune poate schimba destine.", "videos/regatul-umbrelor-ep2.mp4", "videos/regatul-umbrelor-ep2.jpg"],
      ["Umbrele se trezesc", "Pericolul se apropie de regat."],
      ["Scrisoarea", "Elira îl confruntă pe Kael cu ultimele cuvinte ale regelui."],
      ["Consiliul", "Vespera forțează votul pentru regență. Elira câștigă timp."],
      ["Martorul", "Un servitor bătrân știe cine a adus cupa în noaptea morții regelui."],
      ["Capcana", "Martorul dispare înainte să vorbească."],
      ["Alianța", "Elira și Kael fac un pact secret. Darian începe să se îndoiască."],
      ["Balul", "La balul regal, un atentat public o vizează pe Elira."],
      ["Masca", "Asasinul purta masca unui nobil. Cineva din interior îl ajută."],
      ["Secretul lui Kael", "Iese la iveală legătura lui Kael cu Coroana Ruptă."],
      ["Exilul", "Kael e alungat din gardă. Elira rămâne singură."],
      ["Fratele", "Darian află adevărul despre otravă și își înfruntă mama."],
      ["Coroana de fier", "Vespera se autoproclamă regină."],
      ["Temnița", "Elira e închisă. Pendantul ei dezvăluie o cale secretă."],
      ["Evadarea", "Kael se întoarce în secret și o eliberează."],
      ["Armata umbrelor", "Coroana Ruptă își arată forța. Regatul se împarte în două."],
      ["Adevărul Coroanei Rupte", "Cine conduce cu adevărat conspirația."],
      ["Sacrificiul", "Un personaj iubit plătește prețul războiului."],
      ["Ultima scrisoare", "Restul mesajului regelui schimbă tot ce știa Elira."],
      ["Asediul", "Bătălia pentru castel începe."],
      ["Duelul", "Elira față în față cu conducătorul Coroanei Rupte."],
      ["Căderea Vesperei", "Regina își primește soarta. Darian alege partea."],
      ["Încoronarea", "Elira urcă pe tron. O umbră nouă anunță sezonul 2."]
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
    poster: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=700&q=85",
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
    poster: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85",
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
    poster: null,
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
    poster: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=700&q=85",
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
    poster: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=700&q=85",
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
    poster: null,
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
    poster: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=85",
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
