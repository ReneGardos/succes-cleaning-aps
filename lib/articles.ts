// Knowledge articles for /viden. Practical, general advice – no invented prices or statistics.

export type ArticleSection = { heading: string; paragraphs: string[]; list?: string[] }
export type Article = {
  slug: string
  title: string
  metaTitle: string
  description: string
  intro: string
  sections: ArticleSection[]
  faq: { q: string; a: string }[]
  services: string[]
  published: string
  readMinutes: number
}

export const articles: Article[] = [
  {
    slug: "hvad-koster-erhvervsrengoering",
    title: "Hvad koster erhvervsrengøring? Det afgør prisen",
    metaTitle: "Hvad koster erhvervsrengøring? 7 ting der afgør prisen",
    description: "Hvad koster erhvervsrengøring i Midtjylland? Se de faktorer, der afgør prisen – areal, frekvens, lokaletyper og tidspunkt – og hvordan du får en fast pris.",
    intro: "Prisen på erhvervsrengøring er sjældent et fast beløb pr. kvadratmeter. Den afhænger af, hvad der skal gøres, hvor ofte og hvornår. Her er de faktorer, der betyder mest – og hvordan I får et tilbud, der holder.",
    sections: [
      {
        heading: "De 7 faktorer, der påvirker prisen",
        paragraphs: ["Når vi beregner en pris, ser vi på den tid, opgaven reelt tager. Den tid afhænger især af:"],
        list: [
          "Areal – hvor mange kvadratmeter der skal gøres rent.",
          "Lokaletyper – toiletter, køkkener og produktion tager længere tid end kontorpladser og gange.",
          "Frekvens – daglig, flere gange om ugen, ugentlig eller hver 14. dag.",
          "Belastning – antal medarbejdere og gæster, og hvor meget lokalerne bruges.",
          "Gulve og overflader – fx tæpper, vinyl, fliser eller glas.",
          "Tidspunkt – rengøring tidligt om morgenen, om aftenen eller i weekenden.",
          "Tilvalg – vinduespolering, hovedrengøring, forbrugsvarer eller særlige opgaver.",
        ],
      },
      {
        heading: "Fast pris frem for overraskelser",
        paragraphs: [
          "En god rengøringsaftale har en fast månedspris, der bygger på en konkret gennemgang af lokalerne. Så ved I præcis, hvad I betaler for, og hvad der er inkluderet.",
          "Vær varsom med tilbud, der er givet uden at nogen har set lokalerne. De ender ofte med at blive justeret, når opgaven viser sig at være større end antaget.",
        ],
      },
      {
        heading: "Sådan holder I prisen nede uden at gå på kompromis",
        paragraphs: ["Der er flere måder at få mest muligt ud af budgettet på:"],
        list: [
          "Prioritér de områder, der bruges mest, og gør mindre brugte rum sjældnere.",
          "Saml flere opgaver – fx kontor, trappe og vinduer – hos samme leverandør.",
          "Ryd overflader og gulve inden rengøringen, så tiden bruges på at gøre rent.",
          "Aftal en fast opfølgning, så I kan justere planen, hvis behovet ændrer sig.",
        ],
      },
      {
        heading: "Få et konkret tal",
        paragraphs: [
          "Brug vores prisberegner til et første, vejledende overslag. Derefter aftaler vi en kort, gratis gennemgang og sender et skriftligt tilbud med fast pris.",
        ],
      },
    ],
    faq: [
      { q: "Er der opstartsgebyr?", a: "Det afhænger af opgaven. Alle omkostninger fremgår af det skriftlige tilbud, så der ikke kommer overraskelser." },
      { q: "Er rengøringsmidler inkluderet?", a: "Det skal fremgå af tilbuddet, om rengøringsmidler, udstyr og forbrugsvarer som toiletpapir og håndsæbe er inkluderet. Spørg, hvis det ikke står klart." },
      { q: "Kan prisen ændres undervejs?", a: "Prisen er fast, så længe omfang og frekvens er det samme. Ændrer behovet sig, justerer vi aftalen sammen med jer." },
    ],
    services: ["erhvervsrengoering", "kontorrengoering"],
    published: "2026-11-26",
    readMinutes: 4,
  },
  {
    slug: "hvad-skal-en-rengoeringsaftale-indeholde",
    title: "Hvad bør en rengøringsaftale indeholde?",
    metaTitle: "Rengøringsaftale: Hvad bør den indeholde? Tjekliste",
    description: "En god rengøringsaftale beskriver omfang, frekvens, kvalitet, kontakt og opsigelse. Brug tjeklisten, før I skriver under med et rengøringsfirma.",
    intro: "En rengøringsaftale skal gøre det tydeligt for begge parter, hvad der bliver gjort, hvornår og til hvilken pris. Jo mere præcis aftalen er, jo færre misforståelser.",
    sections: [
      {
        heading: "Tjekliste til rengøringsaftalen",
        paragraphs: ["Gennemgå disse punkter, før I skriver under:"],
        list: [
          "Opgavebeskrivelse pr. område: hvad der gøres i kontorer, køkken, toiletter, gange og mødelokaler.",
          "Frekvens for hver opgave – dagligt, ugentligt eller månedligt.",
          "Tidspunkt og adgang: hvornår der gøres rent, og hvordan nøgler og alarm håndteres.",
          "Kvalitet og opfølgning: hvordan kvaliteten kontrolleres, og hvordan afvigelser rettes.",
          "Fast kontaktperson hos rengøringsfirmaet.",
          "Pris, fakturering og hvad der er inkluderet (midler, udstyr, forbrugsvarer).",
          "Ekstraopgaver: hvordan vinduer, hovedrengøring og akutte opgaver bestilles og prissættes.",
          "Opsigelse og varsel.",
        ],
      },
      {
        heading: "Opgavebeskrivelsen er det vigtigste",
        paragraphs: [
          "Mange uenigheder om rengøring handler om forventninger. Står der blot \"rengøring af kontor\", kan det betyde vidt forskellige ting. Beskriv i stedet, at fx skriveborde aftørres, når de er ryddet, og at gulve støvsuges og vaskes på bestemte dage.",
        ],
      },
      {
        heading: "Opfølgning holder kvaliteten",
        paragraphs: [
          "Aftal faste opfølgninger – fx et kort kvalitetstjek og en snak med kontaktpersonen. Så bliver små ting rettet, før de bliver til irritationer.",
        ],
      },
    ],
    faq: [
      { q: "Hvor lang opsigelse er normalt?", a: "Det varierer mellem leverandører. Det vigtigste er, at varslet står tydeligt i aftalen. Hos os fremgår vilkår og opsigelse af tilbuddet, inden I siger ja." },
      { q: "Skal hovedrengøring stå i aftalen?", a: "Det er en fordel at aftale, hvordan hovedrengøring bestilles og prissættes, så det er nemt at bestille, når der er behov." },
    ],
    services: ["erhvervsrengoering", "hovedrengoering"],
    published: "2026-11-26",
    readMinutes: 4,
  },
  {
    slug: "hvor-ofte-skal-kontoret-goeres-rent",
    title: "Hvor ofte skal kontoret gøres rent?",
    metaTitle: "Hvor ofte skal kontoret gøres rent? Guide til frekvens",
    description: "Dagligt, ugentligt eller hver 14. dag? Se hvor ofte kontoret, køkkenet og toiletterne bør gøres rent – og hvordan I finder den rigtige frekvens.",
    intro: "Der findes ikke én rigtig frekvens for kontorrengøring. Det afhænger af, hvor mange der bruger lokalerne, og hvordan de bruges. Men nogle områder kræver mere end andre.",
    sections: [
      {
        heading: "En tommelfingerregel pr. område",
        paragraphs: ["Som udgangspunkt kan I tage afsæt i denne fordeling og justere efter jeres hverdag:"],
        list: [
          "Toiletter og køkken: dagligt eller flere gange om ugen – her er hygiejnen vigtigst.",
          "Indgang og reception: ofte, fordi det er det første, gæster ser, og her kommer mest snavs ind.",
          "Kontorpladser og mødelokaler: typisk 1–3 gange om ugen afhængigt af brug.",
          "Gulvvask, vinduer indvendigt og aftørring af højere flader: med faste intervaller.",
          "Hovedrengøring: efter behov, fx en eller to gange om året.",
        ],
      },
      {
        heading: "Tegn på, at frekvensen er for lav",
        paragraphs: ["Hvis I oplever et eller flere af disse, kan det betale sig at se på planen:"],
        list: ["Synligt støv og fingeraftryk mellem rengøringerne.", "Lugt fra toiletter eller affald.", "Medarbejdere, der selv begynder at gøre rent.", "Gæster, der kommenterer på lokalerne."],
      },
      {
        heading: "Fleksibel plan i stedet for alt eller intet",
        paragraphs: [
          "En god løsning er ofte en plan, hvor de mest brugte områder gøres hyppigt, og resten sjældnere. Det giver et rent indtryk hver dag uden at betale for unødig rengøring.",
        ],
      },
    ],
    faq: [
      { q: "Er rengøring hver 14. dag nok?", a: "For små kontorer med få medarbejdere kan det være nok til kontorpladserne, men toiletter og køkken har som regel brug for hyppigere rengøring." },
      { q: "Kan frekvensen ændres senere?", a: "Ja. En god aftale følges op, så frekvensen kan justeres, hvis jeres behov ændrer sig." },
    ],
    services: ["kontorrengoering", "erhvervsrengoering"],
    published: "2026-11-26",
    readMinutes: 3,
  },
  {
    slug: "saadan-vaelger-du-rengoeringsfirma",
    title: "Sådan vælger du rengøringsfirma – 8 spørgsmål at stille",
    metaTitle: "Sådan vælger du rengøringsfirma: 8 spørgsmål at stille",
    description: "Skal I vælge rengøringsfirma til virksomheden? Stil disse 8 spørgsmål om kontaktperson, kvalitet, forsikring, medarbejdere og aftale, før I skriver under.",
    intro: "Det rigtige rengøringsfirma kan mærkes hver dag – og det forkerte også. Her er de spørgsmål, der hurtigt viser, om en leverandør passer til jer.",
    sections: [
      {
        heading: "8 spørgsmål til rengøringsfirmaet",
        paragraphs: [],
        list: [
          "Får vi en fast kontaktperson – og hvordan kontakter vi vedkommende?",
          "Kommer det samme team hos os, eller skifter personalet ofte?",
          "Hvordan følger I op på kvaliteten, og hvad sker der, hvis noget ikke er i orden?",
          "Ser I lokalerne, før I giver en pris?",
          "Hvad er inkluderet i prisen, og hvad koster ekstra?",
          "Hvordan håndterer I nøgler, alarm og adgang?",
          "Hvilken forsikring har I?",
          "Hvad er opsigelsesvarslet?",
        ],
      },
      {
        heading: "Lokal leverandør eller landsdækkende kæde?",
        paragraphs: [
          "En lokal leverandør har ofte kortere afstand og kan reagere hurtigt, når der er behov for en ekstra indsats. En stor kæde kan være relevant, hvis I har lokationer i hele landet. Det vigtigste er, at I har en kontaktperson, der kender jeres lokaler.",
        ],
      },
      {
        heading: "Start med en gennemgang",
        paragraphs: ["Det seriøse rengøringsfirma vil se lokalerne og høre om jeres hverdag, før de giver en pris. Det er også den bedste måde at mærke, om samarbejdet vil fungere."],
      },
    ],
    faq: [{ q: "Hvor lang tid tager det at skifte rengøringsfirma?", a: "Når aftalen er på plads, kan opstarten ofte planlægges inden for kort tid. Husk at tjekke opsigelsesvarslet hos jeres nuværende leverandør." }],
    services: ["erhvervsrengoering"],
    published: "2026-11-26",
    readMinutes: 3,
  },
  {
    slug: "tjekliste-kontorrengoering",
    title: "Tjekliste til kontorrengøring – hvad skal gøres hvor?",
    metaTitle: "Tjekliste til kontorrengøring: rum for rum",
    description: "Tjekliste til kontorrengøring rum for rum: kontorpladser, mødelokaler, køkken, toiletter og indgang. Brug den som grundlag for jeres rengøringsplan.",
    intro: "En tjekliste gør det tydeligt, hvad der skal gøres – både for jer og for rengøringspersonalet. Brug denne som udgangspunkt og tilpas den til jeres lokaler.",
    sections: [
      { heading: "Kontorpladser", paragraphs: [], list: ["Tøm skraldespande.", "Aftør ryddede skriveborde.", "Aftør kontaktpunkter som håndtag og kontakter.", "Støvsug og vask gulve."] },
      { heading: "Mødelokaler", paragraphs: [], list: ["Aftør borde og stole.", "Fjern kopper og affald.", "Rengør whiteboards efter aftale.", "Støvsug og vask gulve."] },
      { heading: "Køkken og frokoststue", paragraphs: [], list: ["Aftør borde, køkkenbord og vask.", "Rengør fronter på køleskab, opvaskemaskine og kaffemaskine.", "Tøm affald og sorteret affald.", "Vask gulv."] },
      { heading: "Toiletter", paragraphs: ["Brug separate klude til toiletter, så bakterier ikke flyttes til andre områder."], list: ["Rengør toilet, håndvask og spejl.", "Aftør dørhåndtag og kontakter.", "Fyld papir og sæbe op efter aftale.", "Vask gulv."] },
      { heading: "Indgang og reception", paragraphs: [], list: ["Rengør måtter og gulv ved indgangen.", "Aftør glasdøre og skranke.", "Tøm affald."] },
      { heading: "Med faste intervaller", paragraphs: [], list: ["Aftørring af højere flader, lamper og karme.", "Indvendige vinduer.", "Afkalkning i køkken og toiletter.", "Hovedrengøring efter behov."] },
    ],
    faq: [{ q: "Kan tjeklisten bruges i en rengøringsaftale?", a: "Ja. En tjekliste pr. område er et godt grundlag for opgavebeskrivelsen i rengøringsaftalen." }],
    services: ["kontorrengoering", "hovedrengoering"],
    published: "2026-11-26",
    readMinutes: 3,
  },
  {
    slug: "trappevask-boligforening-ejendom",
    title: "Trappevask i boligforeninger og ejendomme – det skal I vide",
    metaTitle: "Trappevask i boligforeninger og ejendomme: guide",
    description: "Hvad indgår i trappevask, hvor ofte bør opgangen gøres ren, og hvad skal aftalen indeholde? Guide for boligforeninger, andelsforeninger og ejendomme.",
    intro: "En ren opgang er det første, beboere og gæster møder. Med en fast aftale om trappevask slipper bestyrelsen eller administrator for at koordinere rengøringen selv.",
    sections: [
      {
        heading: "Hvad indgår typisk i trappevask?",
        paragraphs: [],
        list: ["Fejning og vask af trapper og reposer.", "Aftørring af gelændere og håndlister.", "Rengøring af indgangsparti og måtter.", "Aftørring af postkasser, dørtelefoner og lyskontakter.", "Pudsning af glas i hoveddøre efter aftale."],
      },
      {
        heading: "Hvor ofte?",
        paragraphs: ["Mange opgange gøres rene hver uge eller hver 14. dag. Opgange med mange beboere, børnefamilier eller meget trafik kan have brug for hyppigere rengøring – især i vinterhalvåret, hvor der slæbes mere snavs ind."],
      },
      {
        heading: "Saml opgaverne",
        paragraphs: ["Trappevask kan med fordel kombineres med vinduespolering af fællesarealer og øvrig ejendomsservice, så foreningen har én aftale og én kontaktperson."],
      },
    ],
    faq: [
      { q: "Skal vi være hjemme, når der vaskes trapper?", a: "Nej. Med aftalt adgang til opgangen kan trappevasken foregå, uden at nogen behøver at være til stede." },
      { q: "Kan beboerne give besked om fejl?", a: "Ja. Vi aftaler en fast kontaktperson, som bestyrelse eller administrator kan henvende sig til." },
    ],
    services: ["trappevask", "ejendomsservice", "vinduespolering"],
    published: "2026-11-26",
    readMinutes: 3,
  },
  {
    slug: "vinduespolering-erhverv",
    title: "Vinduespolering for erhverv – hvor ofte og hvad skal aftalen dække?",
    metaTitle: "Vinduespolering for erhverv: interval, omfang og aftale",
    description: "Guide til vinduespolering for virksomheder: hvor ofte vinduerne bør poleres, ind- og udvendigt, adgang og sikkerhed, og hvordan det samles med den faste rengøring.",
    intro: "Rene vinduer giver mere lys og et bedre førstehåndsindtryk for kunder og medarbejdere. For de fleste virksomheder er det nemmest at lægge vinduespoleringen ind i en fast plan i stedet for at bestille den, når det er blevet tydeligt, at den mangler.",
    sections: [
      {
        heading: "Hvor ofte skal vinduerne poleres?",
        paragraphs: ["Der er ikke ét rigtigt interval. Butikker, showrooms og indgangspartier, hvor kunderne kommer, får ofte poleret udvendigt hyppigere end kontorvinduer på øverste etage. Vinduer ud mod trafikerede veje eller byggeri bliver hurtigere snavsede end vinduer ud mod en gård."],
        list: ["Indgangsparti og facade mod kunder: ofte hyppigst.", "Kontorvinduer udvendigt: typisk efter en fast plan hen over året.", "Indvendige vinduer og glasvægge: efter behov eller sammen med hovedrengøringen."],
      },
      {
        heading: "Det skal aftalen beskrive",
        paragraphs: ["En god aftale om vinduespolering gør det let at se, hvad I betaler for."],
        list: ["Hvilke vinduer, glasdøre og glasvægge der er med.", "Om der poleres udvendigt, indvendigt eller begge dele.", "Interval og ca. tidspunkt på året.", "Rammer og karme – om de tørres af.", "Adgang: lift, stige eller vinduer, der kan vippes."],
      },
      {
        heading: "Saml det med den faste rengøring",
        paragraphs: ["Når vinduespoleringen ligger i samme aftale som den daglige eller ugentlige rengøring, har I én kontaktperson og én plan. Det er også lettere at koordinere besøg, så det passer med jeres åbningstider."],
      },
    ],
    faq: [
      { q: "Skal vi være til stede, når vinduerne poleres?", a: "Ikke nødvendigvis. Udvendig polering kræver normalt kun adgang til facaden. Indvendig polering aftales, så den forstyrrer mindst muligt." },
      { q: "Kan vinduespolering bestilles som enkeltopgave?", a: "Ja. Den kan bestilles som enkeltopgave eller som fast del af rengøringsaftalen." },
    ],
    services: ["vinduespolering", "erhvervsrengoering", "butiksrengoring"],
    published: "2026-11-26",
    readMinutes: 3,
  },
  {
    slug: "daglig-erhvervsrengoering-fast-aftale",
    title: "Daglig erhvervsrengøring eller ugentlig? Sådan vælger I den rigtige faste aftale",
    metaTitle: "Daglig erhvervsrengøring eller ugentlig? Vælg den rette aftale",
    description: "Skal virksomheden have daglig rengøring, flere gange om ugen eller hver uge? Se hvad der afgør frekvensen, og hvordan en fast rengøringsaftale kan bygges op.",
    intro: "En fast rengøringsaftale handler om at få den rigtige frekvens de rigtige steder. Det er sjældent nødvendigt at gøre alle rum rent lige ofte. Køkken og toiletter kræver oftere rengøring end mødelokaler og arkiv.",
    sections: [
      {
        heading: "Hvad afgør, hvor ofte der skal gøres rent?",
        paragraphs: [],
        list: ["Antal medarbejdere og gæster pr. dag.", "Om der er kunder i lokalerne, fx butik, klinik eller showroom.", "Køkken, kantine og toiletter, der bruges af mange.", "Krav fra branchen, fx fødevarer eller sundhed.", "Årstid – i vinterhalvåret slæbes mere snavs ind."],
      },
      {
        heading: "Del lokalerne op i zoner",
        paragraphs: ["En praktisk model er at dele lokalerne op i zoner med hver sin frekvens. Toiletter, køkken og indgang kan fx gøres rent dagligt, mens kontorpladser og mødelokaler gøres rent et par gange om ugen. Det giver et rent indtryk uden at betale for rengøring, der ikke er brug for."],
      },
      {
        heading: "Hvad skal en fast aftale indeholde?",
        paragraphs: ["Aftalen skal beskrive opgaverne pr. zone, frekvens, tidspunkter, kontaktperson og hvordan der følges op. Ekstra opgaver som hovedrengøring og vinduespolering kan lægges ind med faste intervaller."],
      },
      {
        heading: "Justér efter de første måneder",
        paragraphs: ["Det er normalt at justere aftalen, når den har kørt et stykke tid. Er der rum, der bliver for snavsede mellem besøgene, eller rum, der er rene allerede, kan frekvensen tilpasses."],
      },
    ],
    faq: [
      { q: "Er daglig rengøring nødvendig for et lille kontor?", a: "Ofte ikke. Mange mindre kontorer klarer sig med rengøring en eller to gange om ugen, eventuelt med hyppigere rengøring af køkken og toilet." },
      { q: "Kan rengøringen foregå uden for arbejdstiden?", a: "Ja. Rengøringen kan planlægges tidligt om morgenen, om aftenen eller i weekenden." },
    ],
    services: ["erhvervsrengoering", "kontorrengoering", "hovedrengoering"],
    published: "2026-11-26",
    readMinutes: 4,
  },
  {
    slug: "rengoering-af-erhvervsejendomme",
    title: "Rengøring af erhvervsejendomme – fællesarealer, trapper og udearealer",
    metaTitle: "Rengøring af erhvervsejendomme og ejendomsservice: guide",
    description: "Hvad indgår i rengøring af erhvervsejendomme? Guide til ejere og administratorer om fællesarealer, trappevask, vinduer og samling af opgaverne i én aftale.",
    intro: "I erhvervsejendomme med flere lejere er det ofte ejer eller administrator, der har ansvaret for fællesarealerne. Når rengøringen af fællesarealer er planlagt og beskrevet, er det lettere at holde ejendommen præsentabel og undgå klager fra lejerne.",
    sections: [
      {
        heading: "Typiske områder i en erhvervsejendom",
        paragraphs: [],
        list: ["Indgangspartier, foyer og elevatorer.", "Trapper og gange.", "Fælles toiletter, køkkener og mødelokaler.", "Glasdøre, glaspartier og vinduer i fællesarealer.", "Affaldsrum og områder ved indgangen."],
      },
      {
        heading: "Hvem gør hvad?",
        paragraphs: ["Det skal være tydeligt, hvad ejendommen står for, og hvad den enkelte lejer selv har ansvaret for. En klar opdeling undgår, at opgaver falder mellem to stole, og gør det let at besvare spørgsmål fra lejerne."],
      },
      {
        heading: "Én aftale for hele ejendommen",
        paragraphs: ["Rengøring af fællesarealer, trappevask, vinduespolering og ejendomsservice kan samles i én aftale. Lejere, der ønsker rengøring af egne lokaler, kan eventuelt få en separat aftale med samme leverandør, så der er færre forskellige firmaer i huset."],
      },
    ],
    faq: [
      { q: "Kan lejerne få rengøring af egne lokaler gennem samme firma?", a: "Ja, det kan aftales separat med den enkelte lejer, så ejendom og lejere har hver deres aftale." },
      { q: "Hvem kontakter lejerne ved fejl i fællesarealerne?", a: "Det aftales typisk, at henvendelser går via ejer eller administrator til rengøringsfirmaets faste kontaktperson." },
    ],
    services: ["ejendomsservice", "trappevask", "vinduespolering"],
    published: "2026-11-26",
    readMinutes: 3,
  },
]

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug)
