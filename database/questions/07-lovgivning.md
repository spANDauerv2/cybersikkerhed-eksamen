# Modul 7 – Introduktion til sikkerhedslovgivning

Kilder: Modul 7 (LOV, 01-10-2026), bogen kap. 3, Datatilsynets "Det skal du vide om databeskyttelse", SAMSIK-vejledning til implementering af NIS 2-lovens cybersikkerhedsforanstaltninger (juni 2025).

@area: lovgivning

### lov-001
type: single
level: 1
topic: Forordning og direktiv
Q: Hvad er forskellen på en EU-forordning og et EU-direktiv?
- [x] En forordning gælder direkte, et direktiv skal omsættes til national lov
- [ ] Et direktiv gælder direkte, en forordning skal først implementeres i national lov
- [ ] En forordning er en anbefaling, mens et direktiv er juridisk bindende
- [ ] Et direktiv gælder kun offentlige myndigheder, en forordning også private
E: En forordning (fx GDPR, DORA og AI Act) gælder direkte i alle medlemslande. Et direktiv (fx NIS2) sætter krav og rammer, som hvert land skal omsætte til national lovgivning – i Danmark NIS2-loven.

### lov-002
type: match
level: 1
topic: Forordning og direktiv
Q: Par EU-reguleringen med den type retsakt, den er.
- GDPR => Forordning om beskyttelse af personoplysninger
- NIS2 => Direktiv om cybersikkerhed i samfundskritiske sektorer
- DORA => Forordning om digital operationel modstandsdygtighed i finanssektoren
E: GDPR og DORA er forordninger og gælder direkte. NIS2 er et direktiv, som Danmark har implementeret gennem NIS2-loven.

### lov-003
type: single
level: 2
topic: Forordning og direktiv
Q: Hvorfor gjaldt NIS2 først i Danmark, når Folketinget havde vedtaget en lov?
- [x] Fordi NIS2 er et direktiv, som skal implementeres i national lovgivning
- [ ] Fordi NIS2 gælder lande, der har tilsluttet sig ved en folkeafstemning
- [ ] Fordi NIS2 er en forordning, som Folketinget skal godkende hvert år
- [ ] Fordi NIS2 er en frivillig standard, indtil den bliver lov
E: Et direktiv skal omsættes til national lov. Bogen beskriver, at implementeringen i Danmark blev forsinket; NIS2-loven er fra 1. juli 2025.

### lov-004
scope: module
type: sort
level: 2
topic: Anvendelighedsvurdering
Q: Sortér de fire trin i en anvendelighedsvurdering (om organisationen er omfattet af en lov).
1. Identificér omfang og kontekst
2. Indsaml oplysninger om det juridiske landskab
3. Forstå virksomheden – forretningsmodel, drift og aktiviteter
4. Vurdér, om lovgivningen finder anvendelse
E: Først afgrænses scopet, så indsamles viden om reglerne, derefter forstås virksomhedens aktiviteter, og til sidst vurderes for hvert regelområde, om det gælder. Det sidste trin kræver ofte juridisk ekspertise.

### lov-005
type: single
level: 2
topic: Anvendelighedsvurdering
Q: Hvorfor er det en god idé at dokumentere det, hvis en lov vurderes IKKE at være relevant for organisationen?
- [x] Så analysen ikke skal laves igen, når spørgsmålet dukker op
- [ ] Fordi Datatilsynet kræver en liste over love, man ikke er omfattet af
- [ ] Fordi et dokumenteret fravalg fritager virksomheden for fremtidige krav
- [ ] Så revisoren kan godkende fravalget, før regnskabet aflægges
E: Et veldokumenteret fravalg sparer tid, når spørgsmålet kommer igen, og viden går ikke tabt, når medarbejdere skifter. Det fritager ikke for krav, hvis forholdene ændrer sig.

### lov-006
type: single
level: 2
topic: Anvendelighedsvurdering
Q: Hvem bør man typisk samarbejde med for at finde ud af, hvilken lovgivning virksomheden er omfattet af?
- [x] Jura – den juridiske afdeling eller rådgiver
- [ ] SOC'en, som overvåger netværket døgnet rundt
- [ ] Marketing, som kender kundernes forventninger
- [ ] Den eksterne IT-leverandør, som driver systemerne
E: Modul 7: identificer omfang og kontekst "(tag fat i juridisk afdeling eller rådgiver)" og indsaml oplysninger "(typisk et samarbejde med Jura)".

### lov-007
type: single
level: 2
topic: Anvendelighedsvurdering
Q: Hvorfor er overholdelse af lovgivning en løbende proces og ikke en engangsøvelse?
- [x] Reglerne og organisationens aktiviteter ændrer sig
- [ ] Lovgivningen kræver en ny anvendelighedsvurdering hver måned
- [ ] Juridiske vurderinger udløber automatisk efter et år
- [ ] Revisoren skal godkende den hvert kvartal
E: Regler ændrer sig, og det gør organisationens aktiviteter også (fx opkøb i andre lande). Derfor kan det være relevant at lægge opdatering af de lovgivningsmæssige forpligtelser ind i årshjulet.

### lov-008
type: single
level: 1
topic: NIS2
Q: Hvad er formålet med NIS2?
- [x] At styrke og ensarte cybersikkerheden i samfundskritiske funktioner i EU
- [ ] At beskytte EU-borgernes personoplysninger og styrke deres rettigheder
- [ ] At regulere udvikling og brug af kunstig intelligens på tværs af EU
- [ ] At sikre den digitale modstandsdygtighed i finansielle virksomheder
E: NIS2 skal styrke og ensarte cybersikkerheden ved at fastsætte strengere krav til håndtering af cyberrisici og rapportering af hændelser for enheder med samfundskritiske funktioner. De andre er formålene med GDPR, AI Act og DORA.

### lov-009
type: single
level: 2
topic: NIS2
Q: Hvilke virksomheder er som hovedregel IKKE omfattet af NIS2?
- [x] Virksomheder med under 50 ansatte og under 10 mio. EUR i omsætning
- [ ] Virksomheder med under 250 ansatte og under 50 mio. EUR i omsætning
- [ ] Virksomheder med under 10 ansatte og under 2 mio. EUR i omsætning
- [ ] Virksomheder med under 100 ansatte og under 20 mio. EUR i omsætning
E: Hovedreglen er, at små virksomheder (under 50 ansatte og under 10 mio. EUR i årlig omsætning) ikke er omfattet. Balancen indgår også, partner- og tilknyttede virksomheder kan tælle med, og visse enheder er omfattet uanset størrelse.

### lov-010
type: single
level: 2
topic: NIS2
Q: Hvad gælder for NIS2's størrelsesgrænse?
- [x] Nogle enheder er omfattet uanset størrelse, og tilknyttede tæller med
- [ ] Størrelsesgrænsen gælder uden nogen undtagelser i hele EU
- [ ] Det er antallet af ansatte, der tæller – omsætning og balance er uden betydning
- [ ] Små virksomheder kan selv vælge at stå uden for loven
E: Størrelsesgrænsen er en hovedregel. Balancen indgår, partner- og tilknyttede virksomheder kan tælle med, og visse enheder er omfattet uanset størrelse.

### lov-011
type: single
level: 1
topic: NIS2
Q: Hvilke to typer enheder skelner NIS2 mellem?
- [x] Væsentlige og vigtige enheder
- [ ] Offentlige og private enheder
- [ ] Kritiske og ikke-kritiske enheder
- [ ] Store og mellemstore enheder
E: NIS2 skelner mellem væsentlige og vigtige enheder. De skal leve op til de samme krav, men der er forskel på tilsyn og bødestørrelser.

### lov-012
type: single
level: 2
topic: NIS2
Q: Hvad er forskellen på væsentlige og vigtige enheder i NIS2?
- [x] Samme krav, men forskel på tilsyn og bødestørrelser
- [ ] Væsentlige enheder skal opfylde flere tekniske krav
- [ ] Vigtige enheder er fritaget for at rapportere hændelser
- [ ] Kun væsentlige enheder skal have en risikovurdering
E: Bogen: "Væsentlige og vigtige enheder skal leve op til de samme krav, men der er forskel på tilsyn og bødestørrelser."

### lov-013
type: multi
level: 2
topic: NIS2
Q: Hvilke sektorer er nye i NIS2 i forhold til det oprindelige NIS-direktiv? (Vælg alle rigtige)
- [x] Fødevarer
- [x] Offentlig administration
- [x] Post- og pakkeservice
- [ ] Energiforsyning
- [ ] Bank og finansmarked
E: Energi, transport, vand, sundhed, digital infrastruktur, digitale serviceudbydere samt bank og finans var allerede med i NIS. NIS2 tilføjer bl.a. fødevarer, offentlig administration, post- og pakkeservice, spildevand og affald, rummet og fremstilling af kritiske produkter.

### lov-014
type: single
level: 2
topic: NIS2
Q: Hvor hurtigt skal en væsentlig hændelse første gang rapporteres under NIS2?
- [x] Inden for 24 timer – indledende analyse inden for 72 timer
- [ ] Inden for 72 timer, med en indledende analyse inden for en uge
- [ ] Inden for en uge, med en indledende analyse inden for en måned
- [ ] Inden for 1 time, med en indledende analyse inden for 24 timer
E: NIS2 kræver en tidlig varsling inden for 24 timer og en hændelsesunderretning med indledende vurdering inden for 72 timer (og en endelig rapport senest en måned efter). GDPR's 72 timer gælder brud på persondatasikkerheden.

### lov-015
type: multi
level: 2
topic: NIS2
Q: Hvad skal direktion og bestyrelse gøre under NIS2? (Vælg alle rigtige)
- [x] Godkende foranstaltningerne til styring af cybersikkerhedsrisici
- [x] Føre tilsyn med, at foranstaltningerne gennemføres
- [x] Følge cybersikkerhedskurser – og få medarbejderne til det samme
- [ ] Selv udføre de tekniske tests af virksomhedens systemer
- [ ] Udpege en DPO, som overtager ledelsens ansvar
E: Ledelsen skal godkende foranstaltningerne, føre tilsyn med gennemførelsen og kan gøres ansvarlig for overtrædelser. Den skal også følge kurser. Ansvaret kan ikke overdrages til en DPO.

### lov-016
type: single
level: 2
topic: NIS2
Q: Hvad betyder ledelsesansvaret i NIS2 for direktion og bestyrelse?
- [x] De kan gøres ansvarlige for overtrædelser
- [ ] De kan overdrage ansvaret til CISO'en med en skriftlig fuldmagt
- [ ] De er ansvarlige, hvis der ikke er udpeget en DPO
- [ ] De skal godkende hver teknisk ændring i IT-systemerne
E: NIS2 placerer cybersikkerhed som ledelsens ansvar: direktion og bestyrelse kan gøres ansvarlige for manglende overholdelse af minimumsforanstaltningerne.

### lov-017
scope: module
type: match
level: 2
topic: NIS2
Q: Par elementerne i ledelsens cyberansvar under NIS2 (Modul 7) med deres indhold.
- Risikovurdering => Vide, hvad der er digitalt kritisk, og hvilke risici aktiverne er udsat for
- Risikotolerance => Fastlægge, hvilke risici der kan accepteres, og hvilke der skal reduceres
- Rapportering => Modtage regelmæssig og retvisende rapportering om cybersikkerheden
- Governance => Fastlægge, hvem der gør hvad, og hvem der ejer de digitale risici
E: Modul 7 lister også implementering (følge op på politikker, procedurer og testede planer) og kompetencer (kurser og træning).

### lov-018
type: single
level: 2
topic: NIS2 i Danmark
Q: Hvem fører tilsyn med NIS2 i Danmark?
- [x] De sektoransvarlige myndigheder for hver sektor
- [ ] Datatilsynet for sektorerne under ét
- [ ] Finanstilsynet for de omfattede enheder
- [ ] Rigsrevisionen for offentlige og private enheder
E: Tilsynet føres af sektoransvarlige myndigheder – fx Styrelsen for Samfundssikkerhed (bl.a. dele af fremstillingssektoren), Digitaliseringsstyrelsen (digitale udbydere) og Sundhedsdatastyrelsen (sundhed).

### lov-019
type: match
level: 2
topic: NIS2 i Danmark
Q: Par sektoren med den sektoransvarlige NIS2-myndighed i Danmark.
- Dele af fremstillingssektoren => Styrelsen for Samfundssikkerhed
- Digitale udbydere => Digitaliseringsstyrelsen
- Sundhed => Sundhedsdatastyrelsen
E: Hver sektor har sin egen myndighed. En oversigt findes på samsik.dk, og NIS2-tjekket på sikkerdigital.dk kan hjælpe med at vurdere, om man er omfattet.

### lov-020
type: single
level: 1
topic: NIS2 i Danmark
Q: Hvilket ministerium var ansvarligt for implementeringen af NIS2-direktivet i Danmark?
- [x] Forsvarsministeriet
- [ ] Justitsministeriet
- [ ] Erhvervsministeriet
- [ ] Digitaliseringsministeriet
E: Bogen: "Forsvarsministeriet er ansvarlig for implementering af NIS2-direktivet i Danmark."

### lov-021
scope: book
ref: K3
type: single
level: 2
topic: NIS2 i Danmark
Q: Hvor mange danske virksomheder vurderer en analyse fra DI og Industriens Fond (gengivet i bogen) bliver direkte berørt af NIS2?
- [x] Op imod ca. 1.100 virksomheder i 12 sektorer
- [ ] Omkring 100 virksomheder i 3 sektorer
- [ ] Omkring 25.000 virksomheder i alle sektorer
- [ ] Omkring 5.000 virksomheder i 20 sektorer
E: Analysen peger på 1.079 – op imod ca. 1.100 – danske virksomheder fordelt på 12 sektorer.

### lov-022
type: single
level: 2
topic: NIS2 og standarder
Q: Opfylder en virksomhed automatisk alle NIS2-krav, hvis den bruger ISO 27001?
- [x] Nej – standarden hjælper, men alle NIS2-krav skal tjekkes
- [ ] Ja – ISO 27001 er den officielle måde at efterleve NIS2 på i hele EU
- [ ] Ja – hvis virksomheden er certificeret, er den fritaget for NIS2-tilsyn
- [ ] Nej – ISO 27001 og NIS2 handler om helt forskellige emner
E: Bogen og SAMSIK-vejledningen: en standard giver værktøjer og processer til at leve op til kravene, men er ikke i sig selv en garanti for, at alle krav er opfyldt.

### lov-023
type: single
level: 2
topic: NIS2-loven og SAMSIK
Q: Hvor mange minimumskrav til foranstaltninger stiller NIS2-loven?
- [x] 10
- [ ] 6
- [ ] 18
- [ ] 93
E: NIS2-lovens § 6, stk. 1, nr. 1–10 indeholder ti minimumskrav – fra politikker for risikoanalyse til MFA og sikrede nødkommunikationssystemer. (18 er CIS-kontrollerne, og 93 er ISO 27001's Annex A-foranstaltninger.)

### lov-024
type: multi
level: 2
topic: NIS2-loven og SAMSIK
Q: Hvilke af følgende er blandt NIS2-lovens ti minimumskrav til foranstaltninger? (Vælg alle rigtige)
- [x] Håndtering af hændelser
- [x] Forsyningskædesikkerhed
- [x] Cyberhygiejne og cybersikkerhedsuddannelse
- [ ] Certificering efter ISO 27001
- [ ] Ansættelse af en fuldtids-CISO
E: De ti krav omfatter bl.a. politikker for risikoanalyse, hændelseshåndtering, driftskontinuitet, forsyningskædesikkerhed, sikker udvikling og sårbarhedshåndtering, effektivitetsvurdering, cyberhygiejne og uddannelse, kryptografi, personalesikkerhed/adgangskontrol/aktiver samt MFA og sikret kommunikation. Certificering og en bestemt titel kræves ikke.

### lov-025
type: single
level: 2
topic: NIS2-loven og SAMSIK
Q: Hvad betyder det, at NIS2-loven bygger på en "all hazards"-tilgang?
- [x] Risikostyringen skal omfatte alle farer – fejl, natur og angreb
- [ ] Alle virksomheder i EU skal følge loven uanset størrelse og sektor
- [ ] Alle risici skal elimineres, før systemerne må sættes i drift
- [ ] Alle hændelser skal rapporteres til myndighederne uanset størrelse
E: SAMSIK-vejledningen: enheden skal tage højde for alle trusler og sårbarheder – tekniske og menneskelige fejl, miljøpåvirkninger som skybrud og bevidste handlinger som cyberangreb.

### lov-026
scope: module
type: single
level: 2
topic: NIS2-loven og SAMSIK
Q: SAMSIK-vejledningen skelner mellem "skal", "bør" og "kan". Hvad gælder for de dele, der "bør" implementeres?
- [x] Enheden skal kunne forklare tilsynet, hvorfor de mangler
- [ ] De er frivillige og kan fravælges uden yderligere begrundelse
- [ ] De skal implementeres inden for et år efter lovens ikrafttræden
- [ ] De gælder kun for væsentlige enheder og ikke for vigtige enheder
E: "Skal" er krav, som skal kunne dokumenteres. "Bør" er anbefalinger – implementeres de ikke, skal enheden kunne forklare hvorfor ud fra teknologi, omkostninger og risici. "Kan" er forslag.

### lov-027
type: single
level: 2
topic: NIS2-loven og SAMSIK
Q: Hvem skal under NIS2 godkende enhedens politik for informationssystemsikkerhed?
- [x] Enhedens ledelsesorgan
- [ ] Den sektoransvarlige myndighed
- [ ] Den eksterne revisor
- [ ] Enhedens IT-chef
E: Politikken skal være godkendt af enhedens ledelsesorgan og bør ajourføres årligt og ved væsentlige ændringer i forretningsmål eller trusselsbillede.

### lov-028
type: single
level: 3
topic: NIS2-loven og SAMSIK
Q: En virksomhed har både en bestyrelse og en direktion. Hvem er "ledelsesorganet" i NIS2-lovens forstand?
- [x] Bestyrelsen
- [ ] Direktionen
- [ ] CISO'en
- [ ] Generalforsamlingen
E: For selskaber med både direktion og bestyrelse er ledelsesorganet bestyrelsen. Har selskabet kun en direktion, er det direktionen.

### lov-029
type: single
level: 2
topic: NIS2-loven og SAMSIK
Q: Hvad er et "single point of failure"?
- [x] En ikke-redundant del, der kan lægge hele systemet ned
- [ ] Det første system, der bliver ramt ved et angreb på netværket
- [ ] Den medarbejder, der har det endelige ansvar for en risiko
- [ ] Et enkelt fejlet loginforsøg, der skal logges og undersøges
E: En SPOF er en ikke-redundant komponent, som kan forårsage et totalt nedbrud, hvis den fejler. Risikopolitikken bør beskrive, hvordan sådanne identificeres.

### lov-030
type: single
level: 2
topic: NIS2-loven og SAMSIK
Q: Hvordan bør backup opbevares for at give god beskyttelse?
- [x] Et sikkert sted uden for netværket, fx air-gapped og på afstand
- [ ] På samme server som de data, der tages backup af, så den er hurtig
- [ ] Udelukkende i den samme cloudtjeneste, som systemet selv kører i
- [ ] Hos den medarbejder, der har ansvaret for at genskabe systemet
E: Backup bør ligge et sikkert sted, der ikke er på samme netværk som systemet (fx air-gapped), og i tilstrækkelig afstand til at undgå skade fra en hændelse på hovedstedet. Backuppen skal også testes regelmæssigt.

### lov-031
type: single
level: 2
topic: NIS2-loven og SAMSIK
Q: Hvad dækker begrebet cyberhygiejne?
- [x] Grundlæggende tiltag og daglige vaner mod almindelige trusler
- [ ] Rengøring af serverrum og udstyr for at undgå støv og overophedning
- [ ] Sletning af gamle data, så kun opdaterede oplysninger opbevares
- [ ] Avancerede forsvarsmetoder mod statssponsorerede angribere
E: Cyberhygiejne er de grundlæggende foranstaltninger og daglige sikkerhedsvaner, praksisser og procedurer, der beskytter netværk, systemer og data mod almindelige trusler (NIS2-lovens § 6, nr. 7).

### lov-032
type: single
level: 1
topic: GDPR
Q: Hvornår fik GDPR virkning?
- [x] 25. maj 2018
- [ ] 1. juli 2025
- [ ] 17. januar 2025
- [ ] 1. januar 2016
E: GDPR blev vedtaget i 2016 og fik virkning 25. maj 2018. 17. januar 2025 er DORA, og 1. juli 2025 er den danske NIS2-lov.

### lov-033
type: single
level: 2
topic: GDPR
Q: Hvem gælder GDPR for?
- [x] Alle, der behandler persondata om folk i EU – uanset placering
- [ ] Kun virksomheder med hovedsæde i EU, der har mere end 250 ansatte
- [ ] Kun offentlige myndigheder, der behandler oplysninger om borgere
- [ ] Kun virksomheder, der sælger varer og tjenester via internettet
E: GDPR gælder for alle organisationer – virksomheder, myndigheder, foreninger – der behandler personoplysninger om personer i EU, uanset hvor i verden organisationen er.

### lov-034
type: single
level: 1
topic: GDPR
Q: Hvilken myndighed fører kontrol med overholdelsen af GDPR i Danmark?
- [x] Datatilsynet
- [ ] Finanstilsynet
- [ ] Digitaliseringsstyrelsen
- [ ] Styrelsen for Samfundssikkerhed
E: Datatilsynet fører kontrol med GDPR i Danmark og er stedet, hvor borgere kan klage over behandling af deres oplysninger.

### lov-035
type: single
level: 1
topic: GDPR
Q: Hvad er en personoplysning?
- [x] Enhver information, der kan henføres til en bestemt person
- [ ] Kun følsomme oplysninger som helbred, religion og etnicitet
- [ ] Kun oplysninger, der står i offentlige registre som CPR
- [ ] Kun oplysninger, som personen selv har oplyst
E: Personoplysninger er enhver form for information, der kan henføres til en bestemt person – fx navn, CPR-nummer, e-mail, billede, fingeraftryk, stemme eller onlineaktivitet. Kan personen identificeres alene eller i kombination med andre oplysninger, er oplysningen personhenførbar.

### lov-036
type: match
level: 2
topic: GDPR
Q: Par oplysningen med den type personoplysning, den er.
- Etnisk oprindelse og religiøs overbevisning => Følsomme oplysninger
- Økonomiske forhold, bolig og bil => Almindelige (ikke-følsomme) oplysninger
- Oplysninger om en lovovertrædelse => Oplysninger om strafbare forhold
E: Datatilsynet skelner mellem almindelige, følsomme og strafbare oplysninger. Det er som udgangspunkt forbudt at behandle følsomme oplysninger – med en række undtagelser.

### lov-037
type: single
level: 2
topic: GDPR
Q: Hvad er udgangspunktet for behandling af følsomme personoplysninger?
- [x] Det er forbudt, men der findes en række undtagelser
- [ ] Det er tilladt, hvis oplysningerne krypteres korrekt
- [ ] Det er tilladt for virksomheder med en udpeget DPO
- [ ] Det kræver en tilladelse fra Datatilsynet i forvejen
E: Behandling af følsomme oplysninger (art. 9) er som udgangspunkt forbudt, men der er undtagelser – fx hvis personen tydeligvis selv har offentliggjort oplysningerne.

### lov-038
type: multi
level: 2
topic: GDPR
Q: Hvilke af følgende er grundlæggende principper for behandling af personoplysninger i GDPR? (Vælg alle rigtige)
- [x] Dataminimering
- [x] Formålsbegrænsning
- [x] Opbevaringsbegrænsning
- [ ] Dataportabilitet
- [ ] Profilering
E: Principperne er lovlighed/rimelighed/gennemsigtighed, formålsbegrænsning, dataminimering, rigtighed, opbevaringsbegrænsning samt integritet og fortrolighed. Dataportabilitet er en rettighed, og profilering er en type behandling.

### lov-039
type: match
level: 2
topic: GDPR
Q: Par GDPR-principperne med deres betydning.
- Formålsbegrænsning => Oplysninger må kun bruges til de saglige formål, de blev indsamlet til
- Dataminimering => Der må kun behandles de oplysninger, der er nødvendige
- Rigtighed => Oplysningerne skal være korrekte og ajourførte
- Opbevaringsbegrænsning => Oplysningerne slettes eller anonymiseres, når de ikke længere er nødvendige
E: Principperne fra GDPR art. 5 skal altid være opfyldt. De øvrige er lovlighed, rimelighed og gennemsigtighed samt integritet og fortrolighed.

### lov-040
type: single
level: 3
topic: GDPR
Q: En webshop beder om kundernes CPR-nummer for at kunne sende et nyhedsbrev. Hvilket GDPR-princip er især udfordret?
- [x] Dataminimering
- [ ] Rigtighed
- [ ] Dataportabilitet
- [ ] Opbevaringsbegrænsning
E: Et CPR-nummer er ikke nødvendigt for at sende et nyhedsbrev. Dataminimering betyder, at man kun må behandle de oplysninger, der er nødvendige for formålet.

### lov-041
type: single
level: 3
topic: GDPR
Q: En virksomhed gemmer CV'er fra afviste ansøgere i ti år "hvis nu". Hvilket princip er især brudt?
- [x] Opbevaringsbegrænsning
- [ ] Formålsbegrænsning
- [ ] Integritet og fortrolighed
- [ ] Dataportabilitet
E: Personoplysninger må kun opbevares, så længe det er nødvendigt for formålet. Når ansøgningsforløbet er slut, skal CV'erne som udgangspunkt slettes.

### lov-042
type: single
level: 2
topic: GDPR
Q: Hvor mange lovlige behandlingsgrundlag findes der i GDPR, hvoraf mindst ét skal være opfyldt?
- [x] Seks
- [ ] Fire
- [ ] Tre
- [ ] Otte
E: Art. 6 har seks grundlag: samtykke, kontrakt, retlig forpligtelse, vitale interesser, samfundets interesse/offentlig myndighedsudøvelse og legitim interesse.

### lov-043
type: multi
level: 2
topic: GDPR
Q: Hvilke af følgende er lovlige behandlingsgrundlag efter GDPR? (Vælg alle rigtige)
- [x] Samtykke fra den registrerede
- [x] Opfyldelse af en kontrakt med den registrerede
- [x] Overholdelse af en retlig forpligtelse
- [ ] At oplysningerne er offentligt tilgængelige på nettet
- [ ] At virksomheden har en udpeget DPO
E: De seks grundlag er samtykke, kontrakt, retlig forpligtelse, vitale interesser, samfundets interesse/myndighedsudøvelse og legitim interesse. At data findes online eller at der er en DPO, er ikke et behandlingsgrundlag.

### lov-044
type: single
level: 3
topic: GDPR
Q: En virksomhed skal bruge kundens adresse for at kunne levere den vare, kunden har købt. Hvilket behandlingsgrundlag passer bedst?
- [x] Opfyldelse af en kontrakt
- [ ] Samtykke fra kunden
- [ ] Kundens vitale interesser
- [ ] Virksomhedens legitime interesse
E: Behandlingen er nødvendig for at opfylde købsaftalen med kunden – det er kontrakt-grundlaget (art. 6, stk. 1, litra b). Samtykke er ikke nødvendigt her.

### lov-045
type: single
level: 1
topic: GDPR
Q: Hvilke fire krav skal et samtykke opfylde efter GDPR?
- [x] Frivilligt, specifikt, informeret og utvetydigt
- [ ] Skriftligt, underskrevet, dateret og arkiveret
- [ ] Mundtligt, frivilligt, generelt og tidsbegrænset
- [ ] Digitalt, krypteret, specifikt og tidsbegrænset
E: Et gyldigt samtykke skal være frivilligt, specifikt, informeret og utvetydigt. Organisationen skal kunne dokumentere det.

### lov-046
type: single
level: 2
topic: GDPR
Q: Hvad gælder for tilbagetrækning af et samtykke?
- [x] Det skal være lige så let som at give samtykket
- [ ] Samtykket kan først trækkes tilbage efter et år
- [ ] Tilbagetrækning kræver en skriftlig begrundelse
- [ ] Et samtykke kan kun trækkes tilbage via Datatilsynet
E: Man kan altid trække sit samtykke tilbage, borgeren skal oplyses om det, og det skal være lige så let at trække det tilbage som at give det.

### lov-047
type: match
level: 2
topic: GDPR
Q: Par den registreredes rettigheder med deres betydning.
- Ret til indsigt => Se, hvilke personoplysninger der behandles om én
- Ret til berigtigelse => Få rettet urigtige oplysninger
- Ret til sletning => Få sine data slettet under visse betingelser
- Ret til dataportabilitet => Få sine data overført til en anden udbyder
- Ret til indsigelse => Protestere mod visse behandlinger, fx direkte markedsføring
E: Rettighederne findes i GDPR art. 12–22. Retten til sletning kaldes også "retten til at blive glemt" (art. 17).

### lov-048
type: single
level: 1
topic: GDPR
Q: Hvad kaldes retten til sletning i GDPR også?
- [x] Retten til at blive glemt
- [ ] Retten til dataportabilitet
- [ ] Retten til begrænsning
- [ ] Retten til indsigelse
E: Art. 17 er retten til sletning – "retten til at blive glemt". Den gælder under visse betingelser, fx når oplysningerne ikke længere er nødvendige.

### lov-049
type: single
level: 3
topic: GDPR
Q: En kunde vil have sine data fra én streamingtjeneste flyttet direkte over til en konkurrent. Hvilken rettighed bruger kunden?
- [x] Retten til dataportabilitet
- [ ] Retten til indsigt
- [ ] Retten til berigtigelse
- [ ] Retten til begrænsning af behandling
E: Dataportabilitet (art. 20) giver ret til at få sine data udleveret i et struktureret format og overført til en anden dataansvarlig.

### lov-050
type: single
level: 3
topic: GDPR
Q: En borger ønsker ikke længere at modtage målrettet markedsføring fra en virksomhed. Hvilken rettighed er mest relevant?
- [x] Retten til indsigelse
- [ ] Retten til indsigt
- [ ] Retten til dataportabilitet
- [ ] Retten til berigtigelse
E: Retten til indsigelse (art. 21) giver mulighed for at protestere mod visse former for behandling – fx direkte markedsføring.

### lov-051
type: single
level: 2
topic: GDPR
Q: Hvad er forskellen på en dataansvarlig og en databehandler?
- [x] Den dataansvarlige bestemmer formålet, behandleren udfører
- [ ] Databehandleren bestemmer formålet, den dataansvarlige udfører behandlingen
- [ ] Den dataansvarlige er en myndighed, databehandleren er en privat virksomhed
- [ ] Den dataansvarlige er DPO'en, databehandleren er IT-afdelingen
E: Den dataansvarlige afgør, hvorfor og hvordan oplysninger behandles. Databehandleren (fx en cloud- eller lønleverandør) behandler data på vegne af den dataansvarlige.

### lov-052
type: single
level: 3
topic: GDPR
Q: En virksomhed lader et eksternt lønbureau håndtere medarbejdernes lønsedler. Hvad skal der ifølge GDPR være på plads?
- [x] En databehandleraftale med lønbureauet
- [ ] En DPIA godkendt af Datatilsynet
- [ ] Samtykke fra hver enkelt medarbejder
- [ ] En ISO 27001-certificering af bureauet
E: Lønbureauet er databehandler. Der skal indgås en databehandleraftale (art. 28), og den dataansvarlige skal føre tilsyn med behandleren.

### lov-053
type: single
level: 2
topic: GDPR
Q: Hvornår skal man udføre en konsekvensanalyse (DPIA)?
- [x] Når en behandling kan medføre høj risiko for personers privatliv
- [ ] Hver gang en ny medarbejder får adgang til personoplysninger
- [ ] Når virksomheden har mere end 250 ansatte i Danmark
- [ ] Når en databehandler flytter data til et nyt datacenter
E: DPIA (Data Protection Impact Assessment, art. 35) skal gennemføres, hvis behandlingen kan medføre høj risiko for de registreredes rettigheder og frihedsrettigheder.

### lov-054
type: single
level: 1
topic: GDPR
Q: Inden for hvor lang tid skal et brud på persondatasikkerheden som udgangspunkt anmeldes til Datatilsynet?
- [x] 72 timer
- [ ] 24 timer
- [ ] 14 dage
- [ ] 30 dage
E: Brud skal anmeldes til tilsynsmyndigheden uden unødig forsinkelse og så vidt muligt inden for 72 timer. I visse tilfælde skal de berørte personer også underrettes (art. 34).

### lov-055
type: single
level: 1
topic: GDPR
Q: Hvad er den maksimale bøde for de groveste overtrædelser af GDPR?
- [x] 20 mio. euro eller 4 % af den globale omsætning – det højeste
- [ ] 10 mio. euro eller 2 % af den globale omsætning – det laveste
- [ ] 35 mio. euro eller 7 % af den globale omsætning – det højeste
- [ ] 1 mio. euro eller 1 % af den danske omsætning – det højeste
E: GDPR's maksimum er 20 mio. euro eller 4 % af den globale årsomsætning, alt efter hvad der er højest (det lavere niveau er 10 mio./2 %). 35 mio./7 % er AI Act'ens maksimum for forbudt AI.

### lov-057
type: single
level: 2
topic: GDPR
Q: Hvad betyder "privacy by design" (databeskyttelse gennem design)?
- [x] Databeskyttelse tænkes ind fra start i systemer og processer
- [ ] Brugerne designer selv, hvilke oplysninger de vil dele med virksomheden
- [ ] Systemerne designes, så Datatilsynet kan tilgå dem ved et tilsyn
- [ ] Persondata må kun opbevares i systemer, der er designet i EU
E: Art. 25: beskyttelse af personoplysninger skal indbygges i systemer og processer fra start, og standardindstillinger skal være de mest privatlivsvenlige (privacy by default).

### lov-058
type: single
level: 2
topic: GDPR
Q: Hvad er en fortegnelse over behandlingsaktiviteter efter GDPR?
- [x] En opdateret liste over virksomhedens behandlinger af persondata
- [ ] En log over loginforsøg i systemer, der indeholder personoplysninger
- [ ] En oversigt over borgere, der har bedt om indsigt i deres data
- [ ] En rapport til Datatilsynet over årets brud på persondatasikkerheden
E: Bogen kalder fortegnelsen en nøglekomponent i GDPR: den lister virksomhedens aktiviteter med personoplysninger efter udvalgte kriterier og skal vedligeholdes løbende.

### lov-059
scope: module
type: multi
level: 2
topic: GDPR
Q: Hvilke af følgende er blandt de "5 vigtige GDPR-regler" i Modul 7? (Vælg alle rigtige)
- [x] Føre fortegnelse over processer, hvor der behandles personoplysninger
- [x] Oplyse de registrerede om, hvordan deres data behandles
- [x] Kunne bevise, at virksomheden efterlever lovgivningen
- [ ] Indhente samtykke, før personoplysninger må behandles af virksomheden
- [ ] Opbevare personoplysninger i mindst fem år af hensyn til kontrol
E: Modul 7's fem regler: fortegnelse, dokumentation af principperne, dokumentation af passende foranstaltninger, oplysning af de registrerede og bevis for efterlevelse (fx ved brug af databehandlere). Samtykke er kun ét af seks behandlingsgrundlag.

### lov-060
type: single
level: 2
topic: GDPR og DPO
Q: Hvem skal altid udpege en DPO?
- [x] Offentlige myndigheder
- [ ] Virksomheder med over 50 ansatte
- [ ] Virksomheder, der har en webshop
- [ ] Virksomheder, der har en CISO
E: Offentlige myndigheder er pålagt at udpege en DPO. Private organisationer skal kun i visse tilfælde – fx når kerneaktiviteten er omfattende behandling af følsomme oplysninger eller systematisk overvågning.

### lov-061
type: single
level: 2
topic: GDPR
Q: Hvordan hænger GDPR og cybersikkerhed sammen?
- [x] Cybersikkerhedsarbejdet beskytter også de data, GDPR handler om
- [ ] GDPR er et juridisk emne uden betydning for cybersikkerhedsarbejdet
- [ ] Cybersikkerhed handler om virksomhedens egne data, ikke om persondata
- [ ] GDPR erstatter behovet for en informationssikkerhedspolitik i EU
E: Bogen: "Når vi arbejder med cybersikkerhed, beskytter vi samtidig de oplysninger, som er vigtige i GDPR. Det er en fordel at gennemtænke og bruge de overlap, der findes."

### lov-062
type: single
level: 1
topic: DORA
Q: Hvem retter DORA sig mod?
- [x] Finansielle virksomheder i EU, fx banker og forsikringsselskaber
- [ ] Alle virksomheder, der behandler personoplysninger om EU-borgere
- [ ] Udbydere og brugere af AI-systemer på det europæiske marked
- [ ] Producenter af produkter med digitale elementer, fx IoT-udstyr
E: DORA (Digital Operational Resilience Act) er en EU-forordning for den finansielle sektor – fx kredit- og betalingsinstitutter, forsikrings- og pensionsselskaber og kryptoaktivvirksomheder.

### lov-063
type: single
level: 1
topic: DORA
Q: Hvem fører kontrol med DORA i Danmark?
- [x] Finanstilsynet
- [ ] Datatilsynet
- [ ] Nationalbanken
- [ ] Erhvervsstyrelsen
E: Finanstilsynet fører kontrol med DORA. Forordningen har virkning fra 17. januar 2025.

### lov-064
type: single
level: 1
topic: DORA
Q: Fra hvilken dato har DORA virkning?
- [x] 17. januar 2025
- [ ] 25. maj 2018
- [ ] 1. juli 2025
- [ ] 1. august 2024
E: DORA blev vedtaget i 2022 og har virkning fra 17. januar 2025. 25. maj 2018 er GDPR, 1. juli 2025 den danske NIS2-lov, og 1. august 2024 AI Act'ens ikrafttræden.

### lov-065
type: multi
level: 2
topic: DORA
Q: Hvilke områder stiller DORA krav til? (Vælg alle rigtige)
- [x] Styring af IKT-risici
- [x] Rapportering af større IT-hændelser
- [x] Test af digital modstandsdygtighed
- [x] Styring af risici hos tredjepartsleverandører
- [ ] Indhentning af samtykke fra bankkunder
- [ ] Certificering efter ISO 27001
E: DORA's søjler omfatter IKT-risikostyring, hændelsesrapportering, test af modstandsdygtighed (fx TLPT), tredjepartsrisici og informationsdeling om trusler. Samtykke er GDPR, og certificering kræves ikke.

### lov-066
type: single
level: 2
topic: DORA
Q: Hvad er TLPT i forbindelse med DORA?
- [x] Penetrationstest baseret på realistiske trusselsscenarier
- [ ] En standard for kryptering af finansielle transaktioner
- [ ] En rapporteringsblanket til større IT-hændelser
- [ ] En aftaleskabelon for outsourcing til cloudleverandører
E: TLPT står for Threat Led Penetration Testing – test af sikkerhedsforanstaltninger med realistiske trusselsscenarier.

### lov-067
type: single
level: 2
topic: DORA
Q: Hvad kræver DORA i forhold til tredjepartsleverandører, fx cloudtjenester?
- [x] Vurdering, klare kontrakter og løbende overvågning af leverandørerne
- [ ] At finansielle virksomheder ikke må bruge cloudtjenester overhovedet
- [ ] At leverandørerne selv indberetter deres risici direkte til Finanstilsynet
- [ ] At al outsourcing skal godkendes af Den Europæiske Centralbank
E: DORA kræver, at finansielle institutioner nøje vurderer og overvåger risiciene ved outsourcing, indgår klare kontrakter, der sikrer DORA-krav, og løbende overvåger og tester de outsourcede tjenester.

### lov-068
type: single
level: 2
topic: DORA
Q: Hvem er øverst ansvarlig for cybersikkerheden under DORA?
- [x] Ledelsen – bestyrelse og direktion
- [ ] Virksomhedens CISO, som rapporterer til ledelsen
- [ ] Finanstilsynet som myndighed
- [ ] Virksomhedens IT-leverandører
E: Med DORA er ledelsen (bestyrelse og direktion) – ligesom i NIS2 – øverst ansvarlig for cybersikkerheden.

### lov-069
type: single
level: 1
topic: AI Act
Q: Hvad er AI Act?
- [x] Det første bindende rammeværk for AI på det europæiske marked
- [ ] En frivillig standard for etisk brug af AI i offentlige myndigheder
- [ ] En del af GDPR, der handler om automatiske afgørelser og profilering
- [ ] Et amerikansk rammeværk for sikker udvikling af AI-systemer
E: AI Act er EU's lovgivning om kunstig intelligens – det første bindende rammeværk med fokus på etiske og sikre AI-systemer på det europæiske marked.

### lov-070
type: match
level: 2
topic: AI Act
Q: Par AI Act'ens risikoniveauer med et eksempel.
- Minimal eller ingen risiko => Spamfiltre
- Begrænset risiko (krav om gennemsigtighed) => Chatbots
- Høj risiko => AI i legetøj, fly eller medicinsk udstyr
- Uacceptabel risiko => Systemer, der skal tages ud af brug
E: AI Act er risikobaseret: kravene stiger med risikoen, og systemer med uacceptabel risiko bliver forbudt.

### lov-071
type: single
level: 2
topic: AI Act
Q: Hvad sker der med AI-systemer, der vurderes at have "uacceptabel risiko"?
- [x] De forbydes og skal være udfaset senest 6 måneder efter ikrafttræden
- [ ] De må bruges, hvis brugerne informeres tydeligt om risikoen
- [ ] De skal registreres hos Datatilsynet og revideres hvert år
- [ ] De må kun bruges af offentlige myndigheder med en særlig tilladelse
E: Systemer med uacceptabel risiko er ulovlige og skulle udfases senest seks måneder efter, at AI Act trådte i kraft.

### lov-072
type: multi
level: 2
topic: AI Act
Q: Hvilke af følgende er hjørnesten i AI Act? (Vælg alle rigtige)
- [x] Reglerne gælder hele værdikæden – fra udvikler til bruger
- [x] Den er "human-centric" og beskytter grundlæggende rettigheder
- [x] Den er risikobaseret, så kravene afhænger af systemets risiko
- [ ] Den gælder kun AI-systemer, der er udviklet og trænet i EU
- [ ] Den erstatter GDPR for de systemer, der bruger AI
E: Bogens fire hjørnesten: hele værdikæden, human-centric, risikobaseret og krav om, at de berørte informeres og undervises om AI-systemerne. AI Act gælder sammen med GDPR, NIS2 m.fl.

### lov-073
type: single
level: 2
topic: AI Act
Q: Hvad er den maksimale bøde i AI Act for brug af forbudte AI-systemer?
- [x] 35 mio. euro eller 7 % af den globale omsætning
- [ ] 20 mio. euro eller 4 % af den globale omsætning
- [ ] 10 mio. euro eller 2 % af den globale omsætning
- [ ] 50 mio. euro eller 10 % af den globale omsætning
E: AI Act har de højeste bøder: op til 35 mio. euro eller 7 % af den globale årsomsætning for forbudte AI-praksisser. 20 mio./4 % er GDPR's maksimum.

### lov-074
type: single
level: 3
topic: Lovgivning i praksis
Q: En dansk bank vil vide, hvilken EU-regulering der specifikt stiller krav til dens digitale operationelle modstandsdygtighed. Hvilken?
- [x] DORA
- [ ] AI Act
- [ ] CER
- [ ] GDPR
E: DORA er specifikt rettet mod den finansielle sektor. Finansielle enheder, der er udpeget under den sektorspecifikke implementering, er ifølge SAMSIK-vejledningen ikke omfattet af den danske NIS2-lov.

### lov-075
type: single
level: 3
topic: Lovgivning i praksis
scope: case
ref: hvedebro
Q: Hvad handler CER-direktivet om?
- [x] Kritiske enheders modstandsdygtighed – også over for fysiske hændelser
- [ ] Krav til sikkerheden i produkter med digitale elementer, fx IoT
- [ ] Beskyttelse af personoplysninger i forbindelse med kunstig intelligens
- [ ] Digital modstandsdygtighed i banker og forsikringsselskaber
E: CER (Critical Entities Resilience) handler om kritiske enheders robusthed over for fx naturkatastrofer, sabotage og terror – det fysiske supplement til NIS2's cyberfokus. Produktkrav er Cyber Resilience Act, og finanssektoren er DORA.

### lov-076
type: single
level: 3
topic: Lovgivning i praksis
Q: Hvorfor kan en virksomhed, der ikke selv er omfattet af NIS2, alligevel møde NIS2-krav fra sine kunder?
- [x] NIS2 lægger vægt på sikkerheden i hele forsyningskæden
- [ ] NIS2 kræver, at leverandører registrerer sig hos SAMSIK
- [ ] NIS2 gælder automatisk virksomheder med over 100 ansatte
- [ ] NIS2 forbyder at handle med leverandører uden ISO-certificering
E: Omfattede enheder skal styre risici i forsyningskæden og stille krav til deres direkte leverandører (NIS2-lovens § 6, nr. 4). Derfor sender kunderne kravene videre til deres leverandører.

### lov-077
type: single
level: 2
topic: Lovgivning i praksis
Q: Lovgivning fortæller ofte "hvad", men ikke "hvordan". Hvad er det derfor en god idé at gøre?
- [x] At tage udgangspunkt i anerkendte standarder som ISO 27001 eller NIST CSF
- [ ] At vente på, at myndighederne udsender en præcis tjekliste for hver sektor
- [ ] At udvikle sin egen metode fra bunden for at passe præcist til virksomheden
- [ ] At overlade valget af metode til den IT-leverandør, der driver systemerne
E: Der er ofte metodefrihed. Bogen anbefaler ikke at "opfinde den dybe tallerken", men at bruge en internationalt anerkendt standard eller et rammeværk som tjekliste og vejviser.

### lov-078
scope: book
ref: K3
type: single
level: 2
topic: Lovgivning i praksis
Q: Hvis man som ny medarbejder har grundlæggende forståelse for tre bestemte regelsæt, er man ifølge bogen godt dækket ind til at hjælpe de fleste organisationer. Hvilke?
- [x] NIS2, GDPR og DORA
- [ ] ISO 9001, ITIL og COBIT
- [ ] AI Act, Data Act og CER
- [ ] SOX, PCI DSS og HIPAA
E: Bogen udvælger NIS2, DORA og GDPR som de vigtigste at kende – og nævner AI Act som et nyt område. Modul 7 gennemgår de samme tre.

### lov-079
type: sort
level: 2
topic: NIS2
Q: Sortér de tre trin i rapporteringen af en væsentlig hændelse under NIS2.
1. Varsling om, at der er sket en væsentlig hændelse
2. Underretning med en vurdering af alvor og påvirkning
3. Rapport med årsag, påvirkning og iværksatte tiltag
E: NIS2 kræver en tidlig varsling inden for 24 timer, en hændelsesunderretning inden for 72 timer og en endelig rapport senest en måned efter underretningen.

### lov-080
type: sort
level: 3
topic: GDPR
Q: Sortér indholdet i en konsekvensanalyse (DPIA) i den rækkefølge, GDPR beskriver det.
1. Beskriv behandlingen og dens formål
2. Vurdér, om behandlingen er nødvendig og proportional
3. Vurdér risiciene for de registreredes rettigheder
4. Fastlæg foranstaltninger, der håndterer risiciene
E: GDPR art. 35, stk. 7 beskriver en systematisk beskrivelse, en vurdering af nødvendighed og proportionalitet, en vurdering af risiciene for de registrerede og de foranstaltninger, der skal håndtere dem. Er den høje risiko der stadig bagefter, skal Datatilsynet høres.

// ---------- Opdateret Modul 7 (december 2026) ----------

### lov-081
type: single
level: 2
topic: NIS2
Q: Hvornår er en virksomhed som hovedregel en væsentlig enhed under NIS2?
- [x] Den er i en højkritisk sektor og har mindst 250 ansatte eller stor omsætning og balance
- [ ] Den er i en anden kritisk sektor og har mindst 50 ansatte, uanset omsætning og balance
- [ ] Den har over 10 mio. euro i omsætning, uanset hvilken sektor den er i
- [ ] Den er børsnoteret og har aktiviteter i mere end ét EU-land
E: Som hovedregel er kun virksomheder i sektorerne med høj kritikalitet med mindst 250 ansatte – eller over 50 mio. euro i omsætning og over 43 mio. euro i balance – væsentlige enheder. Øvrige omfattede er vigtige enheder.

### lov-082
type: match
level: 2
topic: NIS2 minimumsforanstaltninger
Q: Par eksemplerne med det minimumskrav i NIS2-loven, de hører under.
- Backup efter en katastrofe og krisestyring => Driftskontinuitet
- Sikkerhedskrav til de direkte leverandører => Forsyningskædesikkerhed
- En politik for brug af kryptering => Kryptografi og kryptering
- Adgangskontrolpolitik og forvaltning af aktiver => Personalesikkerhed og adgangskontrol
E: NIS2-lovens § 6, stk. 1 rummer ti minimumsforanstaltninger, bl.a. risikoanalyse, hændelseshåndtering, driftskontinuitet, forsyningskædesikkerhed, cyberhygiejne og uddannelse, kryptografi, personalesikkerhed og adgangskontrol samt MFA.

### lov-083
type: single
level: 2
topic: GDPR
Q: Hvad gælder for GDPR's ikrafttræden?
- [x] Trådte i kraft i maj 2016 og har haft virkning siden maj 2018
- [ ] Trådte i kraft i maj 2018 og har haft virkning fra januar 2025
- [ ] Trådte i kraft i januar 2025 og gælder fra oktober 2024
- [ ] Trådte i kraft i maj 2016 og gælder for offentlige myndigheder
E: GDPR trådte i kraft den 24. maj 2016 og har haft virkning siden den 25. maj 2018. 17. januar 2025 er datoen for DORA.

### lov-084
type: single
level: 2
topic: GDPR
Q: En amerikansk webshop sælger varer til forbrugere i Danmark. Gælder GDPR for webshoppen?
- [x] Ja, fordi den tilbyder varer til personer i EU
- [ ] Nej, fordi den ikke er etableret i et EU-land
- [ ] Nej, fordi amerikansk lov går forud for EU-regler
- [ ] Ja, men kun hvis den har mere end 250 ansatte
E: GDPR gælder også organisationer uden for EU, når de tilbyder varer eller tjenester til personer i EU eller overvåger deres adfærd i EU (artikel 3, stk. 2).

### lov-085
type: single
level: 2
topic: Samtykke
Q: Hvad gælder for dokumentation af et samtykke efter GDPR?
- [x] Der er ingen formkrav, men den dataansvarlige skal kunne påvise samtykket
- [ ] Samtykket skal altid gives skriftligt og med en underskrift på papir
- [ ] Samtykket skal registreres hos Datatilsynet, før behandlingen starter
- [ ] Samtykket behøver ikke dokumenteres, hvis personen allerede er kunde
E: Der er ingen formkrav, men den dataansvarlige har bevisbyrden og skal kunne påvise, at samtykket er givet. Derfor bør det i praksis dokumenteres.

### lov-086
type: single
level: 1
topic: DORA
Q: Hvem skal finansielle virksomheder i Danmark indberette større IKT-relaterede hændelser til under DORA?
- [x] Finanstilsynet
- [ ] Datatilsynet
- [ ] Digitaliseringsstyrelsen
- [ ] Nationalbanken
E: Større IKT-relaterede hændelser indberettes til Finanstilsynet. Underretning om væsentlige cybertrusler er frivillig.

### lov-087
type: single
level: 2
topic: DORA
scope: module
ref: M7
Q: Hvad tilføjede det opdaterede modul om underretning om væsentlige cybertrusler under DORA?
- [x] Den er frivillig, mens større hændelser skal indberettes
- [ ] Den er obligatorisk inden for 24 timer for hver trussel
- [ ] Den foretages af Finanstilsynet på bankens vegne
- [ ] Den erstatter indberetningen af større hændelser
E: Modul 7 (v2.1) præciserer, at større IKT-relaterede hændelser skal indberettes til Finanstilsynet, mens underretning om væsentlige cybertrusler er frivillig.
