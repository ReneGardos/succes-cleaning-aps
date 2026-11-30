export type ServiceContent = {
  slug: string
  title: string
  group: "Kerneydelse" | "Supplerende service"
  h1: string
  intro: string
  seoTitle: string
  metaDescription: string
  image: string
  imageAlt: string
  explanationHeading: string
  explanation: string[]
  areas: { title: string; text: string }[]
  benefits: { title: string; text: string }[]
  examples: string[]
  process: { title: string; text: string }[]
  faqs: { question: string; answer: string }[]
  related: string[]
}

export const serviceContent: Record<string, ServiceContent> = {
  erhvervsrengoering: {
    slug: "erhvervsrengoering",
    title: "Erhvervsrengøring",
    group: "Kerneydelse",
    h1: "Erhvervsrengøring med fast plan og én kontaktperson",
    intro:
      "Én samlet rengøringsaftale til virksomheder med flere typer lokaler – fra reception og kontorer til personalefaciliteter og fællesarealer.",
    seoTitle: "Erhvervsrengøring: kontor, butik og industri | Success Cleaning",
    metaDescription:
      "Erhvervsrengøring for virksomheder: hvad indgår, hvor ofte, og hvad påvirker prisen. Fast plan, aftalt kvalitet og én kontaktperson. Få et uforpligtende tilbud.",
    image: "/images/svc-office.png",
    imageAlt: "Rengøringsmedarbejder i marineblåt arbejdstøj gør rent i en lys erhvervsreception",
    explanationHeading: "Én aftale for hele virksomheden",
    explanation: [
      "Mange virksomheder har lokaler med vidt forskellige behov: en reception, der skal fremstå indbydende for gæster, kontorer med mange daglige brugere og personalefaciliteter med høj belastning. Erhvervsrengøring samler det hele i én plan, så I ikke skal koordinere flere leverandører.",
      "Vi kortlægger, hvilke områder der skal have daglig opmærksomhed, og hvilke der kan klares ugentligt eller periodisk. På den måde bruger I ressourcerne dér, hvor de gør en forskel.",
    ],
    areas: [
      { title: "Reception og indgangsparti", text: "Gulve, dørpartier, skranker og glas, så førstehåndsindtrykket er i orden fra morgenstunden." },
      { title: "Kontorer og mødelokaler", text: "Skriveborde efter aftale, overflader, affald og gulve i de rum, hvor arbejdet foregår." },
      { title: "Personalefaciliteter", text: "Køkken, kantine, toiletter og omklædning med faste rutiner for kontaktpunkter." },
      { title: "Gange og fællesarealer", text: "Trapper, elevatorer og gangarealer, der bliver slidt af den daglige trafik." },
    ],
    benefits: [
      { title: "Færre leverandører at styre", text: "Alle lokaletyper samles i én aftale med én kontaktvej, når noget skal justeres." },
      { title: "Prioritering efter belastning", text: "Frekvensen fordeles efter, hvor meget områderne bruges – ikke efter en standardskabelon." },
      { title: "Tider, der passer til driften", text: "Rengøringen planlægges før, under eller efter arbejdstid, så den ikke forstyrrer." },
    ],
    examples: ["Administrationsbygninger", "Erhvervsejendomme med flere lejere", "Virksomheder med kontor og lager", "Showrooms og kundecentre"],
    process: [
      { title: "Besigtigelse", text: "Vi går lokalerne igennem og noterer rumtyper, belastning, adgang og særlige ønsker." },
      { title: "Rengøringsplan", text: "I får et oplæg med områder, frekvens og tidspunkter, så omfanget er tydeligt." },
      { title: "Opstart", text: "Vi aftaler nøgler, adgang og kontaktperson og gennemgår de første besøg med jer." },
      { title: "Løbende opfølgning", text: "Vi følger op på kvaliteten og tilpasser planen, når jeres behov ændrer sig." },
    ],
    faqs: [
      { question: "Hvad er forskellen på erhvervsrengøring og kontorrengøring?", answer: "Kontorrengøring dækker kontormiljøer. Erhvervsrengøring er den samlede løsning, når virksomheden også har reception, personalefaciliteter, lager eller andre lokaletyper." },
      { question: "Kan vi få rengøring uden for arbejdstid?", answer: "Ja. Vi planlægger tidspunktet efter jeres åbningstider og adgangsforhold." },
      { question: "Hvordan fastsættes prisen?", answer: "Prisen afhænger af areal, lokaletyper, frekvens og tidspunkt. Efter en gennemgang får I et konkret tilbud." },
      { question: "Kan aftalen justeres undervejs?", answer: "Ja. Hvis I får flere medarbejdere, nye lokaler eller ændrede behov, tilpasser vi planen." },
      { question: "Får vi en fast kontaktperson?", answer: "Ja. I har én fast kontaktperson, der kender jeres aftale, følger op på kvaliteten og er den, I henvender jer til ved ændringer." },
    ],
    related: ["kontorrengoering", "vinduespolering", "hovedrengoering"],
  },
  kontorrengoering: {
    slug: "kontorrengoering",
    title: "Kontorrengøring",
    group: "Kerneydelse",
    h1: "Kontorrengøring, der giver en bedre arbejdsdag",
    intro:
      "Rene skriveborde, mødelokaler og køkkener, så medarbejdere møder ind til et kontor, der fungerer – og gæster møder et ordentligt indtryk.",
    seoTitle: "Kontorrengøring i Silkeborg & Midtjylland | Success Cleaning",
    metaDescription:
      "Kontorrengøring tilpasset jeres arbejdstider. Arbejdspladser, mødelokaler, køkken og toiletter med fast plan. Success Cleaning dækker Midtjylland.",
    image: "/images/svc-office.png",
    imageAlt: "Professionel rengøring af et moderne skandinavisk kontor med skriveborde og mødebord",
    explanationHeading: "Et kontor er mere end skriveborde",
    explanation: [
      "Det er ofte de små ting, medarbejderne lægger mærke til: fingeraftryk på glasdøre, en kaffemaskine, der trænger til en omgang, eller et mødelokale, der ikke er klar til næste møde. Kontorrengøring handler om at holde styr på netop de områder.",
      "Vi tilpasser rengøringen til jeres måde at arbejde på – faste pladser eller flexpladser, mange eller få møder, hjemmearbejdsdage og travle perioder.",
    ],
    areas: [
      { title: "Arbejdspladser", text: "Skriveborde efter aftale, stole, skærme udvendigt og gulve omkring arbejdszonerne." },
      { title: "Mødelokaler", text: "Borde, whiteboards, stole og glaspartier, så rummet er klar til næste møde." },
      { title: "Køkken og frokoststue", text: "Bordplader, vask, hvidevarer udvendigt og kontaktpunkter, der bruges hele dagen." },
      { title: "Toiletter", text: "Sanitet, spejle, gulve og opfyldning af forbrugsvarer efter aftale." },
    ],
    benefits: [
      { title: "Planlagt efter hjemmearbejdsdage", text: "Frekvensen kan lægges på de dage, hvor kontoret faktisk er fyldt." },
      { title: "Fokus på kontaktpunkter", text: "Håndtag, kontakter og fælles udstyr får fast opmærksomhed ved hvert besøg." },
      { title: "Diskret udførelse", text: "Vi arbejder roligt omkring medarbejdere og møder, når rengøring sker i arbejdstiden." },
    ],
    examples: ["Advokat- og revisionskontorer", "Kontorfællesskaber", "IT- og konsulentvirksomheder", "Administration i produktionsvirksomheder"],
    process: [
      { title: "Gennemgang af kontoret", text: "Vi ser på antal arbejdspladser, mødelokaler, køkken og toiletter." },
      { title: "Aftale om omfang", text: "Vi afstemmer, hvad der skal gøres ved hvert besøg, og hvad der sker periodisk." },
      { title: "Fast rytme", text: "Rengøringen kører efter den aftalte plan med samme faste rutiner." },
      { title: "Justering", text: "Vi følger op og ændrer planen, hvis kontorets brug ændrer sig." },
    ],
    faqs: [
      { question: "Gør I rent på skriveborde med papirer på?", answer: "Vi aftaler på forhånd, hvordan skriveborde håndteres. Typisk rengøres ryddede flader, mens papirer og personlige ting ikke flyttes." },
      { question: "Hvor ofte bør et kontor rengøres?", answer: "Det afhænger af antal medarbejdere og brug. Mange kontorer har rengøring 2–5 gange om ugen, men vi anbefaler en frekvens efter gennemgangen." },
      { question: "Kan I også sørge for forbrugsvarer?", answer: "Det kan aftales som en del af løsningen, så toiletpapir, sæbe og håndklæder fyldes op." },
      { question: "Hvad hvis vi flytter kontor?", answer: "Vi kan hjælpe med flytterengøring af det gamle lejemål og opstart i de nye lokaler." },
      { question: "Hvilke områder i Midtjylland dækker I?", answer: "Vi har base i Silkeborg og gør rent for kontorer i bl.a. Herning, Ikast, Aarhus, Viborg og resten af Midtjylland." },
    ],
    related: ["erhvervsrengoering", "vinduespolering", "flytterengoering"],
  },
  butiksrengoring: {
    slug: "butiksrengoring",
    title: "Butiksrengøring",
    group: "Kerneydelse",
    h1: "Butiksrengøring, der styrker kundens første indtryk",
    intro:
      "Rene indgangspartier, salgsgulve og prøverum, så butikken er klar, når dørene åbner – uden at rengøringen forstyrrer salget.",
    seoTitle: "Butiksrengøring og detailrengøring | Success Cleaning",
    metaDescription:
      "Butiksrengøring før eller efter åbningstid. Indgangsparti, salgsgulv, glas, inventar og personalerum. Professionel rengøring af butikker i Midtjylland.",
    image: "/images/svc-retail.png",
    imageAlt: "Rengøring af salgsgulv og glasvitrine i en lys skandinavisk butik før åbning",
    explanationHeading: "Rengøring, der arbejder for salget",
    explanation: [
      "I en butik er rengøring en del af kundeoplevelsen. Snavsede indgangsmåtter, fedtede glasdøre eller støv på hylder bliver bemærket med det samme – især i brancher, hvor produkterne skal præsenteres flot.",
      "Vi lægger rengøringen uden for åbningstiden eller i stille perioder og prioriterer de zoner, kunderne ser først. Personalefaciliteter og lager kan indgå i samme aftale.",
    ],
    areas: [
      { title: "Indgangsparti og facade", text: "Dørpartier, måtter og glas indvendigt, hvor snavs og fingeraftryk samles hurtigst." },
      { title: "Salgsgulv", text: "Gulvrengøring tilpasset belægningen og den daglige kundetrafik." },
      { title: "Inventar og diske", text: "Kassediske, hylder, vitriner og spejle efter aftale og produkttype." },
      { title: "Personalerum og lager", text: "Frokoststue, toilet og lagerområder, så baglandet også fungerer." },
    ],
    benefits: [
      { title: "Klar før kunderne kommer", text: "Rengøring lægges efter lukketid eller tidligt om morgenen." },
      { title: "Fokus på synlige zoner", text: "Indgang, kasse og prøverum prioriteres, fordi de påvirker oplevelsen mest." },
      { title: "Fleksibelt i højsæson", text: "Ekstra besøg kan aftales i travle perioder som jul og udsalg." },
    ],
    examples: ["Tøj- og skobutikker", "Specialbutikker og showrooms", "Butikker i centre og på gågader", "Optikere og frisørsaloner"],
    process: [
      { title: "Butiksgennemgang", text: "Vi ser på kundeflow, gulvtyper, glas og de områder, der slides mest." },
      { title: "Tidsplan", text: "Vi finder et tidspunkt, hvor vi ikke er i vejen for salg og varemodtagelse." },
      { title: "Udførelse", text: "Rengøringen sker efter faste rutiner med ekstra fokus på de synlige zoner." },
      { title: "Sæsontilpasning", text: "Vi justerer frekvensen i perioder med flere kunder eller dårligt vejr." },
    ],
    faqs: [
      { question: "Kan I gøre rent før åbningstid?", answer: "Ja. Butiksrengøring lægges typisk tidligt om morgenen eller efter lukketid." },
      { question: "Hvad med vinduer og facade?", answer: "Indvendigt glas kan indgå i den faste rengøring. Udvendig vinduespolering kan tilføjes som en separat aftale." },
      { question: "Kan I hjælpe ekstra i travle perioder?", answer: "Ja. Vi kan aftale ekstra besøg omkring højsæson, udsalg eller arrangementer." },
    ],
    related: ["vinduespolering", "erhvervsrengoering", "hovedrengoering"],
  },
  institutionsrengoring: {
    slug: "institutionsrengoring",
    title: "Institutionsrengøring",
    group: "Kerneydelse",
    h1: "Institutionsrengøring med fokus på hygiejne og tryghed",
    intro:
      "Grundig rengøring af institutioner, hvor børn, borgere og medarbejdere færdes hele dagen, og hvor kontaktpunkter og sanitet kræver faste rutiner.",
    seoTitle: "Institutionsrengøring i Midtjylland | Success Cleaning",
    metaDescription:
      "Institutionsrengøring med faste hygiejnerutiner for kontaktpunkter, toiletter og fællesrum. Planlagt omkring institutionens dagsrytme i Midtjylland.",
    image: "/images/svc-institution.png",
    imageAlt: "Rengøring af lyst fællesrum med borde og stole i en skandinavisk institution",
    explanationHeading: "Hygiejne, der passer til dagsrytmen",
    explanation: [
      "I institutioner er der mange brugere på kort tid, og hænder rører ved de samme håndtag, borde og legetøj. Derfor er det afgørende, at kontaktpunkter og sanitære områder rengøres grundigt og efter en fast plan.",
      "Vi planlægger arbejdet omkring institutionens rytme – efter lukketid, i middagsstunden eller i bestemte zoner, når de ikke er i brug – og bruger metoder og midler, der passer til miljøet.",
    ],
    areas: [
      { title: "Kontaktpunkter", text: "Dørhåndtag, kontakter, gelændere og bordflader med fast hygiejnerutine." },
      { title: "Toiletter og puslerum", text: "Grundig rengøring af sanitet, puslepladser og gulve." },
      { title: "Fælles- og aktivitetsrum", text: "Gulve, borde, stole og vindueskarme i rum med mange daglige brugere." },
      { title: "Køkken og personalerum", text: "Overflader og kontaktpunkter i de rum, hvor der tilberedes og spises mad." },
    ],
    benefits: [
      { title: "Faste hygiejnerutiner", text: "Kontaktpunkter og sanitet behandles på samme måde ved hvert besøg." },
      { title: "Omkring dagsrytmen", text: "Rengøringen planlægges, så den ikke forstyrrer børn, borgere eller personale." },
      { title: "Tydelig dialog", text: "Ledelsen har én kontaktvej, når der er særlige behov, fx i sygdomsperioder." },
    ],
    examples: ["Børnehaver og vuggestuer", "Skoler og SFO'er", "Fritidsklubber", "Botilbud og dagtilbud"],
    process: [
      { title: "Gennemgang med ledelsen", text: "Vi gennemgår rum, brugere, åbningstider og særlige hygiejnehensyn." },
      { title: "Zoneplan", text: "Lokalerne opdeles i zoner med hver deres frekvens og tidspunkt." },
      { title: "Udførelse", text: "Rengøringen udføres efter planen med fokus på kontaktpunkter og sanitet." },
      { title: "Opfølgning", text: "Vi følger op med institutionen og justerer ved fx sygdomsperioder." },
    ],
    faqs: [
      { question: "Kan rengøringen ske, mens institutionen er åben?", answer: "Ja, i aftalte zoner. Det meste planlægges dog efter lukketid eller i rum, der ikke er i brug." },
      { question: "Kan I øge rengøringen i sygdomsperioder?", answer: "Vi kan aftale ekstra fokus på kontaktpunkter og sanitet i perioder med meget sygdom." },
      { question: "Hvilke rengøringsmidler bruger I?", answer: "Vi vælger midler efter materialer og brugere og afstemmer valget med institutionen." },
      { question: "Gør I rent på legetøj?", answer: "Det kan aftales som en del af løsningen. Vi afklarer omfang og metode ved gennemgangen." },
      { question: "Kan opgaverne dokumenteres?", answer: "Ja. Opgaver og frekvenser beskrives i aftalen, så institutionen kan følge op på, hvad der gøres hvor og hvor ofte." },
    ],
    related: ["erhvervsrengoering", "hovedrengoering", "specialrengoering"],
  },
  industrirengoering: {
    slug: "industrirengoering",
    title: "Industrirengøring",
    group: "Kerneydelse",
    h1: "Industrirengøring med respekt for sikkerhed og produktion",
    intro:
      "Systematisk rengøring af produktionshaller, lagre og personalefaciliteter, planlagt omkring vagtskift, maskiner og sikkerhedsregler.",
    seoTitle: "Industri- og lagerrengøring i Midtjylland | Success Cleaning",
    metaDescription:
      "Industrirengøring af produktion, lager og personalefaciliteter. Planlagt efter vagtskift og sikkerhedskrav. Professionel rengøring i Midtjylland.",
    image: "/images/svc-industrial.png",
    imageAlt: "Rengøringsmedarbejder med sikkerhedsvest og gulvmaskine i en ren produktionshal",
    explanationHeading: "Rengøring, der ikke står i vejen for produktionen",
    explanation: [
      "I produktion og lager er rengøring både et spørgsmål om arbejdsmiljø, sikkerhed og effektivitet. Støv, spild og affald på gulve og gangarealer øger risikoen for uheld og slid på udstyr.",
      "Vi koordinerer med jeres driftsansvarlige, følger jeres sikkerhedsinstrukser og planlægger rengøringen omkring vagtskift og produktionsstop. Personalefaciliteterne får samme grundige behandling som i et kontor.",
    ],
    areas: [
      { title: "Produktionsgulve og gangarealer", text: "Fejning og vask af store gulvflader, eventuelt med maskiner." },
      { title: "Lager og logistik", text: "Gangarealer, ramper og pakkeområder, hvor støv og emballage samles." },
      { title: "Omklædning og bad", text: "Omklædningsrum, brusere og toiletter med høj daglig belastning." },
      { title: "Kantine og pauserum", text: "Borde, køkkenområder og kontaktpunkter, hvor medarbejderne holder pause." },
    ],
    benefits: [
      { title: "Planlagt efter vagtskift", text: "Rengøringen lægges, hvor den ikke stopper eller forsinker produktionen." },
      { title: "Følger jeres sikkerhedsregler", text: "Vi sætter os ind i adgang, værnemidler og lokale instrukser før opstart." },
      { title: "Bedre arbejdsmiljø", text: "Rene gangarealer og personalerum gør hverdagen bedre for medarbejderne." },
    ],
    examples: ["Produktionsvirksomheder", "Lager- og logistikcentre", "Værksteder", "Fødevare- og emballagevirksomheder (personaleområder)"],
    process: [
      { title: "Sikkerhedsgennemgang", text: "Vi gennemgår adgang, værnemidler, zoner og risici sammen med jer." },
      { title: "Koordinering", text: "Rengøringen planlægges efter produktionsplan og vagtskift." },
      { title: "Udførelse", text: "Vi arbejder zone for zone med passende metoder og udstyr." },
      { title: "Driftsmøder", text: "Vi følger op med den driftsansvarlige og justerer efter behov." },
    ],
    faqs: [
      { question: "Gør I rent på selve maskinerne?", answer: "Typisk dækker aftalen gulve, gangarealer og personalefaciliteter. Rengøring af maskiner afklares individuelt, da det kræver særlig instruktion." },
      { question: "Kan I arbejde i weekender eller om natten?", answer: "Ja, hvis det passer bedst med jeres produktion, kan rengøringen lægges uden for normal driftstid." },
      { question: "Følger I vores sikkerhedsregler?", answer: "Ja. Vi gennemgår jeres instrukser før opstart og bruger de påkrævede værnemidler." },
      { question: "Kan kontorer og produktion samles i én aftale?", answer: "Ja. Administration, produktion og personalefaciliteter kan samles i samme plan." },
      { question: "Gør I også rent på lageret og ved læsseramper?", answer: "Ja. Lagerområder, gange og områder ved porte kan indgå i aftalen. Vi aftaler zoner og tidspunkter, så det passer med trafik og drift." },
    ],
    related: ["erhvervsrengoering", "specialrengoering", "hovedrengoering"],
  },
  ejendomsservice: {
    slug: "ejendomsservice",
    title: "Ejendomsservice",
    group: "Kerneydelse",
    h1: "Ejendomsservice til boligforeninger, udlejere og erhvervsejendomme",
    intro:
      "Rene opgange, velholdte fællesarealer og styr på de praktiske opgaver, så beboere og lejere oplever en ejendom, der bliver passet.",
    seoTitle: "Ejendomsservice og trappevask i Midtjylland | Success Cleaning",
    metaDescription:
      "Ejendomsservice til boligforeninger, udlejere og erhvervsejendomme i Midtjylland. Trappevask, fællesarealer, affaldsrum og løbende tilsyn.",
    image: "/images/svc-property.png",
    imageAlt: "Medarbejder i marineblåt arbejdstøj passer fællesareal ved en skandinavisk boligejendom",
    explanationHeading: "En ejendom, der bliver passet",
    explanation: [
      "Beboere og lejere vurderer ejendommen ud fra opgangen, indgangen og affaldsrummet. Når de områder er velholdte, giver det færre klager og en bedre oplevelse af at bo eller arbejde der.",
      "Vi samler trappevask, rengøring af fællesarealer og praktiske opgaver i én fast plan, så administrator eller bestyrelse ikke skal følge op på flere forskellige leverandører.",
    ],
    areas: [
      { title: "Opgange og trapper", text: "Trappevask, gelændere, postkasser og indgangspartier efter fast plan." },
      { title: "Fællesarealer", text: "Vaskerum, kælder, cykelrum og fælleslokaler." },
      { title: "Affaldsområder", text: "Renholdelse af affaldsrum og containerpladser." },
      { title: "Tilsyn", text: "Løbende tilsyn med fællesarealer og besked, hvis noget kræver handling." },
    ],
    benefits: [
      { title: "Én kontakt for administratoren", text: "Bestyrelse eller administrator har én kontaktvej for alle opgaver." },
      { title: "Færre beboerklager", text: "Faste rutiner betyder, at fællesarealerne ikke forfalder mellem besøgene." },
      { title: "Overblik over opgaverne", text: "Aftalen beskriver tydeligt, hvad der udføres og hvor ofte." },
    ],
    examples: ["Andelsboligforeninger", "Ejerforeninger", "Private udlejningsejendomme", "Erhvervsejendomme med fællesarealer"],
    process: [
      { title: "Besigtigelse", text: "Vi gennemgår opgange, fællesarealer og affaldsforhold." },
      { title: "Opgavebeskrivelse", text: "Vi beskriver opgaver og frekvens, så bestyrelsen ved, hvad der leveres." },
      { title: "Fast drift", text: "Opgaverne udføres efter planen på faste dage." },
      { title: "Tilbagemelding", text: "Vi melder tilbage, hvis vi ser skader eller forhold, der kræver handling." },
    ],
    faqs: [
      { question: "Kan vi kun få trappevask?", answer: "Ja. Trappevask kan bestilles alene eller som en del af en samlet ejendomsservice." },
      { question: "Hvem kontakter beboerne, hvis der er problemer?", answer: "Vi aftaler en kontaktvej med bestyrelse eller administrator, så henvendelser samles ét sted." },
      { question: "Hjælper I også ved fraflytning af lejemål?", answer: "Ja. Flytterengøring af lejligheder kan bestilles separat." },
      { question: "Kan ejendomsservice og trappevask samles i én aftale?", answer: "Ja. Trappevask, fællesarealer og vinduespolering kan samles i én aftale med én kontaktperson for bestyrelse eller administrator." },
      { question: "Dækker I erhvervsejendomme og boligforeninger?", answer: "Ja. Vi tilbyder ejendomsservice til både boligforeninger, andelsforeninger og erhvervsejendomme med flere lejere." },
    ],
    related: ["trappevask", "vinduespolering", "flytterengoering"],
  },
  trappevask: {
    slug: "trappevask",
    title: "Trappevask",
    group: "Supplerende service",
    h1: "Trappevask, der holder opgangen pæn mellem hvert besøg",
    intro:
      "Fast trappevask af opgange, repos og indgangspartier i boligforeninger, udlejningsejendomme og erhvervsejendomme.",
    seoTitle: "Trappevask i Midtjylland | Success Cleaning",
    metaDescription:
      "Trappevask med fast plan for opgange, repos, gelændere og indgangspartier. For boligforeninger, udlejere og erhvervsejendomme i Midtjylland.",
    image: "/images/svc-staircase.png",
    imageAlt: "Trappevask i en lys skandinavisk opgang med rene trin og gelænder",
    explanationHeading: "Opgangen er ejendommens visitkort",
    explanation: [
      "Opgangen er det første, beboere og gæster ser. Grus, støv og fingeraftryk samles hurtigt – især i vinterhalvåret – og en fast trappevask holder området pænt mellem besøgene.",
      "Vi aftaler frekvens efter antal beboere og trafik og tilføjer gerne gelændere, postkasser og elevatorer i samme rutine.",
    ],
    areas: [
      { title: "Trin og repos", text: "Fejning og vask af trapper og reposer fra kælder til øverste etage." },
      { title: "Gelændere og håndlister", text: "Aftørring af de kontaktpunkter, alle beboere rører ved." },
      { title: "Indgangsparti", text: "Dørpartier, måtter og glas i hoveddøren." },
      { title: "Elevator og postkasser", text: "Kan tilføjes, så hele opgangen følger samme plan." },
    ],
    benefits: [
      { title: "Fast ugedag", text: "Beboerne ved, hvornår der gøres rent, og hvad de kan forvente." },
      { title: "Tilpasset årstiden", text: "Hyppigere besøg kan aftales i perioder med grus og sne." },
      { title: "Enkel aftale", text: "Én pris per opgang og en tydelig beskrivelse af opgaverne." },
    ],
    examples: ["Boligforeninger", "Ejer- og andelsforeninger", "Udlejningsejendomme", "Erhvervsejendomme med fælles opgang"],
    process: [
      { title: "Opgangsgennemgang", text: "Vi tæller etager, ser på belægning og aftaler omfang." },
      { title: "Fast plan", text: "Ugedag og frekvens fastlægges, så beboerne kan regne med det." },
      { title: "Udførelse", text: "Trappevasken udføres efter samme rutine ved hvert besøg." },
      { title: "Opfølgning", text: "Vi justerer frekvensen, hvis belastningen ændrer sig." },
    ],
    faqs: [
      { question: "Hvor ofte bør der vaskes trapper?", answer: "Mange ejendomme har trappevask hver eller hver anden uge. Det afhænger af antal beboere og trafik." },
      { question: "Skal beboerne fjerne sko og ting fra trappen?", answer: "Det gør arbejdet bedre. Vi kan levere en kort besked til opslag i opgangen." },
      { question: "Kan trappevask kombineres med vinduespolering?", answer: "Ja. Opgangsvinduer kan poleres efter en separat plan." },
      { question: "Hvad koster trappevask?", answer: "Prisen afhænger af antal opgange, etager og frekvens. Efter en gennemgang får I en fast pris pr. besøg eller pr. måned." },
      { question: "Kan vi få trappevask i hele Midtjylland?", answer: "Vi har base i Silkeborg og tager imod forespørgsler fra boligforeninger og ejendomme i hele Midtjylland." },
    ],
    related: ["ejendomsservice", "vinduespolering", "hovedrengoering"],
  },
  vinduespolering: {
    slug: "vinduespolering",
    title: "Vinduespolering",
    group: "Supplerende service",
    h1: "Vinduespolering til erhverv og ejendomme",
    intro:
      "Klare vinduer og glaspartier, der giver mere lys og et bedre indtryk – planlagt efter sæson, adgang og facade.",
    seoTitle: "Vinduespolering for erhverv | Success Cleaning",
    metaDescription:
      "Vinduespolering af kontorer, butikker og ejendomme. Indvendig og udvendig polering af vinduer og glaspartier efter fast interval i Midtjylland.",
    image: "/images/svc-window.png",
    imageAlt: "Vinduespudser i marineblåt arbejdstøj polerer store glaspartier på en kontorbygning",
    explanationHeading: "Mere lys og et skarpere indtryk",
    explanation: [
      "Snavsede vinduer tager lys fra lokalerne og trækker indtrykket ned – især i butikker og receptioner, hvor glaspartier er en stor del af facaden.",
      "Vi planlægger poleringen efter vinduernes placering, adgangsforhold og årstid og aftaler, om det gælder indvendige, udvendige eller begge sider.",
    ],
    areas: [
      { title: "Udvendige vinduer", text: "Polering af vinduer i den højde, der kan nås sikkert med vores udstyr." },
      { title: "Indvendige vinduer", text: "Indvendig polering, ofte kombineret med den faste rengøring." },
      { title: "Glaspartier og døre", text: "Indgangspartier, glasvægge og skillevægge i kontorer." },
      { title: "Rammer og karme", text: "Aftørring af rammer og vindueskarme efter aftale." },
    ],
    benefits: [
      { title: "Fast interval", text: "Polering efter en plan, så I ikke selv skal huske at bestille." },
      { title: "Sæsontilpasset", text: "Hyppigere i forår og efterår, hvor vinduerne bliver mest snavsede." },
      { title: "Kan kombineres", text: "Vinduespolering kan lægges sammen med jeres øvrige rengøringsaftale." },
    ],
    examples: ["Kontorbygninger", "Butiksfacader", "Opgangsvinduer i ejendomme", "Showrooms med store glaspartier"],
    process: [
      { title: "Gennemgang af facaden", text: "Vi ser på antal vinduer, højde, adgang og glastyper." },
      { title: "Plan og interval", text: "I får en plan med sider, frekvens og tidspunkter." },
      { title: "Polering", text: "Vinduerne poleres efter aftalen med passende udstyr." },
      { title: "Kontrol", text: "Vi gennemgår resultatet og følger op på eventuelle mangler." },
    ],
    faqs: [
      { question: "Polerer I vinduer i stor højde?", answer: "Vi vurderer adgangsforholdene ved gennemgangen. Opgaver, der kræver lift eller særligt udstyr, afklares individuelt." },
      { question: "Hvor ofte bør vinduer poleres?", answer: "Butikker har ofte brug for hyppig polering, mens kontorer typisk klarer sig med en til fire gange om året." },
      { question: "Kan I polere i regnvejr?", answer: "Let regn er sjældent et problem, men ved kraftigt vejr flytter vi besøget efter aftale." },
    ],
    related: ["butiksrengoring", "kontorrengoering", "ejendomsservice"],
  },
  hovedrengoering: {
    slug: "hovedrengoering",
    title: "Hovedrengøring",
    group: "Supplerende service",
    h1: "Hovedrengøring, der giver lokalerne en grundig nulstilling",
    intro:
      "En grundig rengøring fra gulv til loft, når den daglige rengøring ikke rækker – før en sæson, efter en travl periode eller inden et arrangement.",
    seoTitle: "Hovedrengøring af erhvervslokaler | Success Cleaning",
    metaDescription:
      "Hovedrengøring af kontorer, butikker og institutioner. Grundig rengøring af overflader, køkken, sanitet og gulve. Planlagt efter jeres drift.",
    image: "/images/svc-deep-cleaning.png",
    imageAlt: "Grundig hovedrengøring af overflader og inventar i et skandinavisk erhvervslokale",
    explanationHeading: "Det, den daglige rengøring ikke når",
    explanation: [
      "Selv med fast rengøring samler der sig snavs på steder, der ikke rengøres hver uge: lister, lamper, bag inventar, i skabe og på høje flader. En hovedrengøring tager fat i netop de områder.",
      "Vi aftaler omfanget på forhånd, så I ved præcis, hvad der indgår, og planlægger arbejdet, så det forstyrrer driften mindst muligt.",
    ],
    areas: [
      { title: "Høje og lave flader", text: "Lister, paneler, lamper, rør og flader over hovedhøjde." },
      { title: "Køkken og skabe", text: "Skabe ind- og udvendigt, hvidevarer og fliser efter aftale." },
      { title: "Sanitære områder", text: "Afkalkning og grundig rengøring af toiletter og bruserum." },
      { title: "Gulve og kanter", text: "Grundig gulvvask med fokus på hjørner, kanter og under inventar." },
    ],
    benefits: [
      { title: "Tydeligt omfang", text: "En tjekliste for opgaven, så I ved, hvad der leveres." },
      { title: "Godt supplement", text: "Fungerer som et årligt eller halvårligt løft oven i den faste aftale." },
      { title: "Planlagt omkring driften", text: "Kan udføres i weekender, ferier eller over flere dage." },
    ],
    examples: ["Kontorer før eller efter sommerferien", "Institutioner i ferieperioder", "Butikker før en ny sæson", "Lokaler før et arrangement"],
    process: [
      { title: "Gennemgang", text: "Vi gennemgår lokalerne og laver en liste over områder og opgaver." },
      { title: "Tidsplan", text: "Vi aftaler dato og varighed, så det passer med jeres drift." },
      { title: "Udførelse", text: "Rengøringen udføres systematisk rum for rum." },
      { title: "Aflevering", text: "Vi gennemgår resultatet med jer og retter eventuelle mangler." },
    ],
    faqs: [
      { question: "Hvor lang tid tager en hovedrengøring?", answer: "Det afhænger af areal og omfang. Ved gennemgangen får I et estimat på varighed." },
      { question: "Skal vi være kunde i forvejen?", answer: "Nej. Hovedrengøring kan bestilles som en enkeltstående opgave." },
      { question: "Hvad er forskellen på hovedrengøring og specialrengøring?", answer: "Hovedrengøring er en grundig rengøring af almindelige lokaler. Specialrengøring dækker opgaver, der kræver særlige metoder eller materialer." },
    ],
    related: ["erhvervsrengoering", "flytterengoering", "specialrengoering"],
  },
  flytterengoering: {
    slug: "flytterengoering",
    title: "Flytterengøring",
    group: "Supplerende service",
    h1: "Flytterengøring til lejemål og erhvervslokaler",
    intro:
      "Grundig rengøring ved fraflytning eller indflytning, så lokalerne kan afleveres eller tages i brug uden overraskelser.",
    seoTitle: "Flytterengøring af lejemål og erhverv | Success Cleaning",
    metaDescription:
      "Flytterengøring ved fraflytning og indflytning af erhvervslokaler og lejligheder. Køkken, skabe, sanitet og gulve. Koordineret med jeres flyttedato.",
    image: "/images/svc-moving.png",
    imageAlt: "Flytterengøring af et tomt, lyst lokale med rene gulve og vinduer",
    explanationHeading: "Klar til aflevering eller overtagelse",
    explanation: [
      "Ved fraflytning forventer udlejer typisk, at lokalerne afleveres rengjorte. En grundig flytterengøring mindsker risikoen for efterregninger og gør afleveringen enklere.",
      "Ved indflytning sørger vi for, at nye lokaler er rene, før medarbejdere, møbler og udstyr kommer ind. Vi koordinerer med flyttedato, nøgleoverdragelse og eventuelle håndværkere.",
    ],
    areas: [
      { title: "Køkken", text: "Skabe ind- og udvendigt, hvidevarer, emhætte og fliser." },
      { title: "Sanitære områder", text: "Toiletter, bruserum, afløb og afkalkning." },
      { title: "Vinduer og karme", text: "Indvendige vinduer, karme og vindueskarme." },
      { title: "Gulve, døre og paneler", text: "Gulvvask, døre, karme, kontakter og paneler." },
    ],
    benefits: [
      { title: "Koordineret med flyttedatoen", text: "Rengøringen placeres mellem tømning og aflevering." },
      { title: "Afstemt med udlejer", text: "Vi kan tage udgangspunkt i udlejers krav til afleveringen." },
      { title: "Én samlet opgave", text: "Hele lejemålet klares i ét forløb med en tydelig aftale." },
    ],
    examples: ["Kontorlejemål ved flytning", "Butikslokaler ved ophør", "Lejligheder ved fraflytning", "Nye lokaler før indflytning"],
    process: [
      { title: "Afklaring", text: "Vi afklarer areal, flyttedato, nøgler og eventuelle krav fra udlejer." },
      { title: "Tilbud", text: "I får en fast pris for opgaven ud fra omfanget." },
      { title: "Udførelse", text: "Rengøringen udføres i de tomme lokaler efter aftalt tjekliste." },
      { title: "Gennemgang", text: "Vi kan deltage i eller forberede afleveringen." },
    ],
    faqs: [
      { question: "Skal lokalerne være tomme?", answer: "Ja, flytterengøring udføres bedst i tømte lokaler, så alle flader kan nås." },
      { question: "Hvor hurtigt kan I komme?", answer: "Det afhænger af kalenderen. Kontakt os gerne i god tid før flyttedatoen." },
      { question: "Hvad hvis udlejer ikke godkender rengøringen?", answer: "Vi aftaler, at eventuelle mangler fra afleveringen gennemgås og udbedres efter aftale." },
    ],
    related: ["hovedrengoering", "kontorrengoering", "specialrengoering"],
  },
  specialrengoering: {
    slug: "specialrengoering",
    title: "Specialrengøring",
    group: "Supplerende service",
    h1: "Specialrengøring til opgaver, der kræver ekstra omtanke",
    intro:
      "Individuelt planlagt rengøring til særlige lokaler, materialer og situationer, hvor standardrengøring ikke er tilstrækkelig.",
    seoTitle: "Specialrengøring | Success Cleaning Midtjylland",
    metaDescription:
      "Specialrengøring vurderet ud fra opgaven: særlige materialer, kraftig tilsmudsning, dødsbo eller rengøring efter håndværkere. Kontakt Success Cleaning.",
    image: "/images/svc-specialist.png",
    imageAlt: "Rengøringsspecialist i marineblåt arbejdstøj udfører en grundig specialopgave",
    explanationHeading: "Når opgaven ikke passer ind i en skabelon",
    explanation: [
      "Nogle opgaver kræver en særlig tilgang – fordi materialerne er sarte, tilsmudsningen er kraftig, eller situationen kræver diskretion. Det kan være et dødsbo, lokaler efter håndværkere eller områder, der ikke har været rengjort længe.",
      "Vi vurderer hver opgave individuelt og fortæller ærligt, hvad vi kan løse. Hvis opgaven kræver kompetencer, vi ikke har, siger vi det fra starten.",
    ],
    areas: [
      { title: "Rengøring efter håndværkere", text: "Fjernelse af byggestøv og rester, så lokalerne kan tages i brug." },
      { title: "Dødsbo", text: "Respektfuld og diskret rengøring i dialog med de pårørende." },
      { title: "Kraftig tilsmudsning", text: "Lokaler, der har brug for mere end en almindelig hovedrengøring." },
      { title: "Særlige materialer", text: "Overflader, der kræver bestemte metoder og midler." },
    ],
    benefits: [
      { title: "Individuel vurdering", text: "Hver opgave besigtiges, før vi giver en pris." },
      { title: "Ærlig forventningsafstemning", text: "Vi fortæller tydeligt, hvad der kan opnås." },
      { title: "Diskret håndtering", text: "Følsomme opgaver udføres med respekt og ro." },
    ],
    examples: ["Dødsboer", "Lokaler efter renovering", "Lagre og kældre efter lang tids ophold", "Lokaler med særlige overflader"],
    process: [
      { title: "Besigtigelse", text: "Vi ser opgaven på stedet og afklarer omfang og forhold." },
      { title: "Metode og pris", text: "I får en beskrivelse af metode, tidsforbrug og pris." },
      { title: "Udførelse", text: "Opgaven udføres efter den aftalte plan." },
      { title: "Aflevering", text: "Vi gennemgår resultatet sammen med jer." },
    ],
    faqs: [
      { question: "Hvilke opgaver hører under specialrengøring?", answer: "Det er opgaver, der kræver særlige metoder, fx dødsbo, rengøring efter håndværkere eller kraftigt tilsmudsede lokaler." },
      { question: "Kan I give en pris uden at se opgaven?", answer: "Som regel ikke. Specialopgaver varierer meget, så vi foretrækker en besigtigelse først." },
      { question: "Siger I nej til opgaver?", answer: "Ja, hvis opgaven kræver kompetencer eller godkendelser, vi ikke har. Så siger vi det tydeligt." },
    ],
    related: ["hovedrengoering", "flytterengoering", "industrirengoering"],
  },
}

export const serviceAliases: Record<string, string> = {
  erhvervsrengoring: "erhvervsrengoering",
  kontorrengoring: "kontorrengoering",
  flytterengoring: "flytterengoering",
  industrirengoring: "industrirengoering",
  hovedrengoring: "hovedrengoering",
  specialrengoring: "specialrengoering",
}

export function getServiceContent(slug: string) {
  return serviceContent[serviceAliases[slug] ?? slug]
}
