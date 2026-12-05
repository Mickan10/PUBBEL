export type Question = {
  q: string
  options: [string, string, string, string]
  answer: number
}

export type Difficulty = 'lätt' | 'mellan' | 'svårt'

export const difficultyMeta: Record<Difficulty, { label: string }> = {
  'lätt':   { label: 'Uppvärmning' },
  'mellan': { label: 'Pubnivå' },
  'svårt':  { label: 'Quizmästare' },
}

export type JeopardyClue = {
  answer: string   // shown to players — de svarar med en fråga
  question: string // rätt formulering (visas för quizmaster)
}

export type JeopardyCategory = {
  name: string
  clues: JeopardyClue[] // index 0 = 100p, 1 = 200p, 2 = 300p, 3 = 400p, 4 = 500p
}

export type QuizPack = {
  id: string
  title: string
  desc: string
  type: 'quiz'
  difficulty?: Difficulty
  questions: Question[]
}

export type JeopardyPack = {
  id: string
  title: string
  desc: string
  type: 'jeopardy'
  points: [number, number, number, number, number]
  categories: JeopardyCategory[]
}

export type SongMystery = {
  line: string
  song: string
  artist: string
  hints: string[]
}

export type SongPack = {
  id: string
  title: string
  desc: string
  type: 'sangfallan'
  difficulty?: Difficulty
  songs: SongMystery[]
}

export type Pack = QuizPack | JeopardyPack | SongPack

// ─────────────────────────────────────────────────────────────
// CATEGORY META
// ─────────────────────────────────────────────────────────────
export type CategoryMeta = { label: string; color: string; bg?: string; textColor: string }

export const categoryMeta: Record<string, CategoryMeta> = {
  christmas: { label: 'Christmas',   color: '#E4002B', bg: '#0f3d2e', textColor: '#fff' },
  schlatta:  { label: 'Schlätta',    color: '#5c8a3c', textColor: '#fff' },
  genz:      { label: 'Gen Z vs Mil', color: '#8B5CF6', textColor: '#fff' },
  disney:    { label: 'Disney',      color: '#FF006E', textColor: '#fff' },
  rock:      { label: 'Rock',        color: '#FFD60A', bg: '#111', textColor: '#fff' },
  country:   { label: 'Country',     color: '#FFD60A', textColor: '#111' },
  varlden:   { label: 'Världen',     color: '#0055FF', textColor: '#fff' },
  film:      { label: 'Film & TV',   color: '#6B21A8', textColor: '#fff' },
  sport:     { label: 'Sport',       color: '#00C49A', textColor: '#111' },
  historia:  { label: 'Historia',    color: '#FF6B35', textColor: '#fff' },
  musik:     { label: 'Musik',       color: '#E60026', textColor: '#fff' },
  mat:       { label: 'Mat & Dryck', color: '#FF9500', textColor: '#111' },
  vetenskap: { label: 'Vetenskap',   color: '#00CCDD', textColor: '#111' },
  natur:     { label: 'Natur',       color: '#00C49A', textColor: '#111' },
  teknik:    { label: 'Teknik',      color: '#a855f7', textColor: '#fff' },
  retro:     { label: '80- & 90-tal', color: '#FF00E5', bg: '#4a0035', textColor: '#fff' },
  damer_gubbar: { label: 'Damer vs Gubbar',   color: '#FF5A5F', bg: '#2b0a12', textColor: '#fff' },
  dejt:         { label: 'Dejt & Dating',     color: '#FF477E', textColor: '#fff' },
  livskunskap:  { label: 'Detta bör du veta', color: '#0EA5E9', textColor: '#111' },
  citat:        { label: 'Vem sa det?',       color: '#FFB800', bg: '#0f1b3d', textColor: '#fff' },
}

// ─────────────────────────────────────────────────────────────
// PACKS
// ─────────────────────────────────────────────────────────────
export const packs: Record<string, Pack[]> = {

  christmas: [
    {
      id: 'uppvarmning',
      title: 'Julklassiker',
      desc: 'Tomtar, renar och julbord — det alla borde kunna',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vilket datum firas julafton i Sverige?', options: ['24 december', '25 december', '23 december', '26 december'], answer: 0 },
        { q: 'Vad heter programmet som visas i SVT klockan 15 på julafton?', options: ['Kalle Anka och hans vänner önskar god jul', 'Kalle Ankas jul', 'Disneys julkalender', 'Musse Piggs julshow'], answer: 0 },
        { q: 'Vilka djur drar tomtens släde enligt traditionen?', options: ['Renar', 'Hästar', 'Getter', 'Hundar'], answer: 0 },
        { q: 'Vad heter renen med den röda näsan?', options: ['Rudolf', 'Blixten', 'Komet', 'Dansaren'], answer: 0 },
        { q: 'Vilket datum firas Lucia?', options: ['13 december', '6 december', '1 december', '20 december'], answer: 0 },
        { q: 'Vad kallas den varma, kryddade drycken som serveras med russin och mandel?', options: ['Glögg', 'Must', 'Punsch', 'Mjöd'], answer: 0 },
        { q: 'Vad är julmust?', options: ['En kolsyrad läskedryck', 'Ett julöl', 'En varm saft', 'Ett kryddvin'], answer: 0 },
        { q: 'Vilken fisk serveras traditionellt inlagd i många smaker på julbordet?', options: ['Sill', 'Lax', 'Torsk', 'Makrill'], answer: 0 },
        { q: 'Vad heter den stora halmbocken som byggs i en svensk stad varje jul?', options: ['Gävlebocken', 'Halmbocken', 'Uppsalabocken', 'Norrlandsbocken'], answer: 0 },
        { q: 'Vad gömmer man traditionellt i risgrynsgröten?', options: ['En mandel', 'Ett mynt', 'Ett russin', 'En hasselnöt'], answer: 0 },
      ],
    },
    {
      id: 'pubniva',
      title: 'Jul runt världen',
      desc: 'Julfilmer, jullåtar och traditioner från när och fjärran',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vem skrev romanen En julsaga (A Christmas Carol)?', options: ['Charles Dickens', 'Mark Twain', 'Oscar Wilde', 'H.C. Andersen'], answer: 0 },
        { q: 'Vad heter Ebenezer Scrooges döde kompanjon i En julsaga?', options: ['Jacob Marley', 'Bob Cratchit', 'Fezziwig', 'Tiny Tim'], answer: 0 },
        { q: 'Vilket land skänker varje år en julgran till Trafalgar Square i London?', options: ['Norge', 'Sverige', 'Danmark', 'Finland'], answer: 0 },
        { q: 'Vem sjöng originalet av All I Want for Christmas Is You från 1994?', options: ['Mariah Carey', 'Whitney Houston', 'Celine Dion', 'Christina Aguilera'], answer: 0 },
        { q: 'Vart reser familjen när Kevin blir lämnad hemma i den första Ensam hemma-filmen?', options: ['Paris', 'London', 'Rom', 'Florida'], answer: 0 },
        { q: 'Vad heter Grinchens hund?', options: ['Max', 'Buddy', 'Rex', 'Fido'], answer: 0 },
        { q: 'Vad blötläggs lutfisk i innan den tillagas?', options: ['Lut', 'Ättika', 'Saltlake', 'Mjölk'], answer: 0 },
        { q: 'Vad kallas dagen den 13 januari då julen dansas ut i Sverige?', options: ['Tjugondag Knut', 'Trettondagen', 'Kyndelsmäss', 'Annandag jul'], answer: 0 },
        { q: 'Vilket år visades Kalle Anka för första gången på julafton i svensk tv?', options: ['1959', '1965', '1972', '1955'], answer: 0 },
        { q: 'I vilket land är det tradition att äta friterad kyckling från KFC på jul?', options: ['Japan', 'Sydkorea', 'Filippinerna', 'Thailand'], answer: 0 },
      ],
    },
    {
      id: 'quizmastare',
      title: 'Julnördarna',
      desc: 'Årtal, upphovspersoner och detaljer för den som redan kan allt om jul',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vilket år framfördes julsången Stilla natt för första gången?', options: ['1818', '1762', '1845', '1901'], answer: 0 },
        { q: 'Vem skrev dikten Tomten, som börjar "Midvinternattens köld är hård"?', options: ['Viktor Rydberg', 'Esaias Tegnér', 'Gustaf Fröding', 'Erik Axel Karlfeldt'], answer: 0 },
        { q: 'Vilken kompositör skrev baletten Nötknäpparen?', options: ['Pjotr Tjajkovskij', 'Sergej Prokofjev', 'Igor Stravinskij', 'Sergej Rachmaninov'], answer: 0 },
        { q: 'Den historiske Sankt Nikolaus var biskop i vilken stad?', options: ['Myra', 'Antiokia', 'Alexandria', 'Konstantinopel'], answer: 0 },
        { q: 'Vilken svensk konstnär är mest känd för sina klassiska tomtebilder från sent 1800-tal?', options: ['Jenny Nyström', 'Carl Larsson', 'Elsa Beskow', 'John Bauer'], answer: 0 },
        { q: 'Vilket år byggdes den första Gävlebocken?', options: ['1966', '1975', '1958', '1983'], answer: 0 },
        { q: 'Vilket år hade filmen Ensam hemma premiär?', options: ['1990', '1987', '1993', '1995'], answer: 0 },
        { q: 'Vilket av dessa namn hör inte till tomtens åtta renar i dikten A Visit from St. Nicholas?', options: ['Rudolph', 'Comet', 'Cupid', 'Blitzen'], answer: 0 },
        { q: 'I vilken film från 1942 sjöng Bing Crosby för första gången White Christmas?', options: ['Holiday Inn', 'White Christmas', 'Going My Way', 'Road to Morocco'], answer: 0 },
        { q: 'Vilken tysk stad är känd för en av världens äldsta julmarknader, Christkindlesmarkt?', options: ['Nürnberg', 'Hamburg', 'Bremen', 'Düsseldorf'], answer: 0 },
      ],
    },
    {
      id: 'svaret-ar',
      title: 'Svaret är!',
      desc: 'Kategorier: Julmat · Julfilmer · Jullåtar · Traditioner · Jul i världen',
      type: 'jeopardy',
      points: [100, 200, 300, 400, 500],
      categories: [
        {
          name: 'Julmat',
          clues: [
            { answer: 'Inlagd fisk som serveras i flera smaker på julbordet', question: 'Vad är sill?' },
            { answer: 'Saltat och kokt griskött som griljeras i ugnen', question: 'Vad är julskinka?' },
            { answer: 'Små korvar som steks och serveras på julbordet', question: 'Vad är prinskorv?' },
            { answer: 'Potatisgratäng med ansjovis, lök och grädde', question: 'Vad är Janssons frestelse?' },
            { answer: 'Torkad fisk som blötläggs i lut innan den tillagas', question: 'Vad är lutfisk?' },
          ],
        },
        {
          name: 'Julfilmer',
          clues: [
            { answer: 'Pojken som blir lämnad hemma när familjen åker till Paris', question: 'Vad är Ensam hemma?' },
            { answer: 'Grön figur som stjäl julen från Whoville', question: 'Vem är Grinchen?' },
            { answer: 'Will Ferrell spelar en människa som vuxit upp bland tomtens nissar', question: 'Vad är Elf?' },
            { answer: 'Flera kärlekshistorier i London, med Hugh Grant som premiärminister', question: 'Vad är Love Actually?' },
            { answer: 'Bruce Willis kämpar mot terrorister i en skyskrapa på julafton', question: 'Vad är Die Hard?' },
          ],
        },
        {
          name: 'Jullåtar',
          clues: [
            { answer: 'Mariah Carey vill inte ha några klappar, bara dig', question: 'Vad är All I Want for Christmas Is You?' },
            { answer: 'Wham! gav bort sitt hjärta förra julen', question: 'Vad är Last Christmas?' },
            { answer: 'Bing Crosby drömmer om snö på jul', question: 'Vad är White Christmas?' },
            { answer: 'Julsången från Österrike som framfördes första gången 1818', question: 'Vad är Stilla natt?' },
            { answer: 'Snapsvisan där tomtegubbarna uppmanas att slå i glasen', question: 'Vad är Hej tomtegubbar?' },
          ],
        },
        {
          name: 'Traditioner',
          clues: [
            { answer: 'Kalendern där man öppnar en lucka varje dag i december', question: 'Vad är adventskalender?' },
            { answer: 'Hon bär en krona av ljus den 13 december', question: 'Vem är Lucia?' },
            { answer: 'Halmbocken som byggs i en norrländsk stad och ofta brinner upp', question: 'Vad är Gävlebocken?' },
            { answer: 'Dagen den 13 januari då julen dansas ut', question: 'Vad är Tjugondag Knut?' },
            { answer: 'Den som hittar den i gröten sägs bli gift inom ett år', question: 'Vad är mandeln?' },
          ],
        },
        {
          name: 'Jul i världen',
          clues: [
            { answer: 'Landet som skänker granen till Trafalgar Square varje år', question: 'Vad är Norge?' },
            { answer: 'Här firar man jul mitt i sommaren, gärna med grill på stranden', question: 'Vad är Australien?' },
            { answer: 'Staden i finska Lappland med tomtens egen by', question: 'Vad är Rovaniemi?' },
            { answer: 'Landet där många firar jul med friterad kyckling från KFC', question: 'Vad är Japan?' },
            { answer: 'Tysk stad med den kända julmarknaden Christkindlesmarkt', question: 'Vad är Nürnberg?' },
          ],
        },
      ],
    },
    {
      id: 'sangfallan',
      title: 'Sångfällan',
      desc: 'Rutor döljer en textrad ord för ord — gissa jullåten innan raden avslöjas helt!',
      type: 'sangfallan',
      songs: [
        { line: 'All I want for Christmas is you', song: 'All I Want for Christmas Is You', artist: 'Mariah Carey', hints: [
          'Låten är en av världens mest spelade jullåtar',
          'Den släpptes på 1990-talet',
          'Artisten är en amerikansk sångerska känd för sitt enorma röstomfång',
          'Låten klättrar upp på topplistorna varje december, decennier efter släppet',
          'Sångerskan kallas ibland för julens drottning',
          'I musikvideon leker sångerskan i snön i tomteluva',
          'Låten handlar om att man inte vill ha några julklappar, bara en person',
        ] },
        { line: 'Last Christmas I gave you my heart', song: 'Last Christmas', artist: 'Wham!', hints: [
          'Låten är en brittisk pophit från 1980-talet',
          'Den framförs av en duo',
          'Ena halvan av duon hette George Michael',
          'Låten handlar om ett krossat hjärta',
          'Musikvideon utspelar sig i en stuga i fjällen',
          'Många tävlar om att undvika att höra den under hela december',
          'Duon slog igenom med Wake Me Up Before You Go-Go',
        ] },
        { line: "I'm dreaming of a white Christmas", song: 'White Christmas', artist: 'Bing Crosby', hints: [
          'Låten är en av de mest sålda singlarna genom tiderna',
          'Den sjöngs först av en amerikansk crooner på 1940-talet',
          'Låten skrevs av Irving Berlin',
          'Den handlar om längtan efter snö på jul',
          'Låten hördes först i filmen Holiday Inn',
          'Den vann en Oscar för bästa sång',
        ] },
        { line: 'Jingle bells, jingle bells, jingle all the way', song: 'Jingle Bells', artist: 'Traditionell', hints: [
          'Låten är en av världens mest kända julsånger',
          'Den kommer ursprungligen från USA',
          'Den skrevs på 1850-talet',
          'Låten handlar om en slädtur',
          'På svenska heter den Bjällerklang',
          'Texten nämner inte julen en enda gång',
          'Den var en av de första låtarna som spelades i rymden',
          'Det hörs bjällror i nästan varje version',
        ] },
        { line: "Rockin' around the Christmas tree", song: "Rockin' Around the Christmas Tree", artist: 'Brenda Lee', hints: [
          'Låten är en amerikansk rock\'n\'roll-jullåt',
          'Den spelades in 1958',
          'Sångerskan var bara 13 år gammal när hon spelade in den',
          'Låten hörs i filmen Ensam hemma',
          'Den handlar om att dansa kring granen',
        ] },
        { line: 'Feliz Navidad, próspero año y felicidad', song: 'Feliz Navidad', artist: 'José Feliciano', hints: [
          'Låten sjungs på både spanska och engelska',
          'Den släpptes 1970',
          'Artisten kommer från Puerto Rico',
          'Artisten är blind och en skicklig gitarrist',
          'Texten består nästan bara av två korta fraser som upprepas',
          'Den är en av de mest spelade jullåtarna i USA',
        ] },
        { line: "Do they know it's Christmas time at all", song: "Do They Know It's Christmas?", artist: 'Band Aid', hints: [
          'Låten är en välgörenhetssingel',
          'Den spelades in 1984',
          'Pengarna gick till svältkatastrofen i Etiopien',
          'Bob Geldof och Midge Ure skrev den',
          'Ett stort gäng brittiska och irländska stjärnor sjunger på den',
          'Bono sjunger en av de mest kända raderna',
          'Den har spelats in i nya versioner flera gånger, bland annat 2004 och 2014',
          'Den inspirerade den amerikanska motsvarigheten We Are the World',
        ] },
        { line: 'Nu tändas tusen juleljus', song: 'Nu tändas tusen juleljus', artist: 'Traditionell', hints: [
          'Det är en svensk julsång',
          'Texten skrevs av Emmy Köhler på 1890-talet',
          'Den sjungs ofta av barn i luciatåg och på skolavslutningar',
          'Den handlar om alla ljus som tänds på jorden och på himlen',
        ] },
      ],
    },
  ],


  // ══════════════════════════════════════════════════════════
  // DISNEY
  // ══════════════════════════════════════════════════════════
  disney: [
    {
      id: 'klassiker',
      title: 'Klassiker',
      desc: 'Disneyklassiker från Snövit till Frozen',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vilket år kom Disneys första långfilm "Snövit och de sju dvärgarna"?', options: ['1937','1941','1934','1945'], answer: 0 },
        { q: 'Vad heter Ariels far i Den lilla sjöjungfrun?', options: ['Poseidon','Triton','Neptune','Oceanus'], answer: 1 },
        { q: 'I vilken film sjunger man "Hakuna Matata"?', options: ['Aladdin','Lejonkungen','Djungelboken','Bambi'], answer: 1 },
        { q: 'Vad heter prinsessan i Törnrosa?', options: ['Aurora','Cinderella','Ariel','Bella'], answer: 0 },
        { q: 'Vilket land utspelar sig Mulan i?', options: ['Japan','Korea','Kina','Thailand'], answer: 2 },
        { q: 'Vad heter de två systrarna i Frozen?', options: ['Anna och Elsa','Elsa och Emma','Anna och Emma','Maja och Elsa'], answer: 0 },
        { q: 'Vilket djur är Dumbo?', options: ['Giraff','Häst','Elefant','Noshörning'], answer: 2 },
        { q: 'Vad heter Musse Piggs hund?', options: ['Pluto','Långben','Snobben','Fido'], answer: 0 },
        { q: 'I vilken stad utspelar sig Ratatouille?', options: ['Rom','Madrid','Paris','London'], answer: 2 },
        { q: 'Vad är Simba i Lejonkungen?', options: ['Gepard','Tiger','Lejon','Panter'], answer: 2 },
      ],
    },
    {
      id: 'nyare',
      title: 'Nyare filmer',
      desc: 'Frozen, Moana, Coco och moderna hits',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vilket år kom Frozen?', options: ['2012','2013','2014','2015'], answer: 1 },
        { q: 'Vad heter Rapunzels kameleont i Trassel?', options: ['Max','Pascal','Flynn','Eugene'], answer: 1 },
        { q: 'I Coco, vad är Miguels stora dröm?', options: ['Dansa','Måla','Spela musik','Laga mat'], answer: 2 },
        { q: 'Vilket djur är Nick Wilde i Zootopia?', options: ['Kanin','Björn','Räv','Varg'], answer: 2 },
        { q: 'I Insidan ut, vad heter flickan vars känslor filmen utspelar sig i?', options: ['Riley','Abby','Lily','Maya'], answer: 0 },
        { q: 'Vad heter den gamle mannen i Upp?', options: ['Kevin','Russell','Carl','Doug'], answer: 2 },
        { q: 'Vad heter häxan i Trassel?', options: ['Gothel','Ursula','Maleficent','Gaston'], answer: 0 },
        { q: 'I Encanto, vilken gåva har Luisa?', options: ['Se framtiden','Prata med djur','Superstyrka','Hela sjuka'], answer: 2 },
        { q: 'Vad heter renen i Frozen?', options: ['Sven','Olaf','Hans','Kristoff'], answer: 0 },
        { q: 'I filmen Upp, vad heter pojkscouten?', options: ['Kevin','Russell','Carl','Doug'], answer: 1 },
      ],
    },
    {
      id: 'experter',
      title: 'Disney-experten',
      desc: 'För dig som kan repliker, kompositörer och bortglömda detaljer',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vem komponerade musiken till "Lejonkungen" (score, ej sånger)?', options: ['Alan Menken','Hans Zimmer','John Williams','Randy Newman'], answer: 1 },
        { q: 'Vilken Disneyfilm från 1940 var först med stereoljud på bio, genom systemet Fantasound?', options: ['Fantasia','Pinocchio','Dumbo','Bambi'], answer: 0 },
        { q: 'Vilken film blev 2004 den första Disney/Pixar-filmen att vinna Oscar för bästa animerade film?', options: ['Hitta Nemo','Monsters, Inc.','Superhjältarna','Toy Story 2'], answer: 0 },
        { q: 'Vilken var världens första långfilm som gjordes helt med datoranimation?', options: ['Shrek','Toy Story','Antz','Monsters, Inc.'], answer: 1 },
        { q: 'Vad heter kungariket i "Frozen"?', options: ['Corona','Arendelle','Agrabah','DunBroch'], answer: 1 },
        { q: 'Vem gav rösten åt Woody i originalversionen av Toy Story?', options: ['Tim Allen','Billy Crystal','Tom Hanks','John Ratzenberger'], answer: 2 },
        { q: 'Vad hette Walt Disneys tecknade kanin från 1927, som kom före Musse Pigg?', options: ['Oswald','Bugs','Peter','Roger'], answer: 0 },
        { q: 'Vilket år köpte Disney upp Pixar?', options: ['2003','2006','2009','2012'], answer: 1 },
        { q: 'Vad heter kungariket i "Modig" (Brave)?', options: ['DunBroch','Arendelle','Corona','Agrabah'], answer: 0 },
        { q: 'Vem regisserade originalfilmen "Lejonkungen" (1994)?', options: ['John Lasseter','Roger Allers och Rob Minkoff','Ron Clements','Chris Buck'], answer: 1 },
      ],
    },
    {
      id: 'svaret-ar',
      title: 'Svaret är!',
      desc: 'Kategorier: Prinsessor · Skurkar · Låtar · Djur · Filmer',
      type: 'jeopardy',
      points: [100, 200, 300, 400, 500],
      categories: [
        {
          name: 'Prinsessor',
          clues: [
            { answer: 'Hon sjunger "Del av din värld" under havsytan', question: 'Vem är Ariel?' },
            { answer: 'Hon föll i sömn av ett förgiftat äpple', question: 'Vem är Snövit?' },
            { answer: 'Hon klädde ut sig till man för att rädda Kina', question: 'Vem är Mulan?' },
            { answer: 'Hennes klänning försvann när klockan slog tolv', question: 'Vem är Askungen?' },
            { answer: 'Prinsessa av Corona med magiskt hår i Trassel', question: 'Vem är Rapunzel?' },
          ],
        },
        {
          name: 'Skurkar',
          clues: [
            { answer: 'Hon ville ha 101 hundar för en päls', question: 'Vem är Cruella de Vil?' },
            { answer: 'Han är Mufasas bror och vill ha Prideland', question: 'Vem är Scar?' },
            { answer: 'Hon förvandlade Ariel till människa i utbyte mot hennes röst', question: 'Vem är Ursula?' },
            { answer: 'Han ville ha Aladins magiska lampa för att bli sultan', question: 'Vem är Jafar?' },
            { answer: 'Den onda fén som förbannade Aurora att sticka sig på en slända', question: 'Vem är Maleficent?' },
          ],
        },
        {
          name: 'Låtar',
          clues: [
            { answer: 'Timon och Pumba sjunger detta om inga bekymmer', question: 'Vad är Hakuna Matata?' },
            { answer: 'Elsa sjunger detta när hon bygger sitt isslott', question: 'Vad är Släpp det fritt / Let It Go?' },
            { answer: 'Ariel sjunger om att vilja tillhöra den mänskliga världen', question: 'Vad är Del av din värld?' },
            { answer: 'Aladdin och Jasmine flyger på en matta till denna sång', question: 'Vad är En hel ny värld?' },
            { answer: 'Phil Collins skrev låtarna till denna film om en pojke som växer upp bland gorillor', question: 'Vad är Tarzan?' },
          ],
        },
        {
          name: 'Djur',
          clues: [
            { answer: 'Simbas djurart', question: 'Vad är lejon?' },
            { answer: 'Flounders djurart i Den lilla sjöjungfrun', question: 'Vad är fisk (tropisk fisk)?' },
            { answer: 'Timons djurart i Lejonkungen', question: 'Vad är surikat?' },
            { answer: 'Meridas häst i Modig heter detta', question: 'Vad är Angus?' },
            { answer: 'Pascals djurart i Trassel', question: 'Vad är kameleont?' },
          ],
        },
        {
          name: 'Filmer',
          clues: [
            { answer: 'Disneys allra första animerade långfilm', question: 'Vad är Snövit och de sju dvärgarna?' },
            { answer: 'Pixars första film om leksaker som lever', question: 'Vad är Toy Story?' },
            { answer: 'Filmen om en råtta som vill bli kock i Paris', question: 'Vad är Ratatouille?' },
            { answer: 'Filmen om ett hus som lyfter med ballonger', question: 'Vad är Upp?' },
            { answer: 'Brad Birds film om superhjältar som gömmer sina krafter', question: 'Vad är Superhjältarna / The Incredibles?' },
          ],
        },
      ],
    },
    {
      id: 'sangfallan',
      title: 'Sångfällan',
      desc: 'Rutor döljer en textrad ord för ord — gissa Disneylåten innan raden avslöjas helt!',
      type: 'sangfallan',
      songs: [
        { line: 'Hakuna Matata, what a wonderful phrase', song: 'Hakuna Matata', artist: 'Lejonkungen', hints: [
          'Låten är från en Disney-film om djur i Afrika',
          "Titeln är en swahili-fras som betyder 'inga bekymmer'",
          'Filmen kom ut på 1990-talet',
          'Karaktärerna som sjunger den är en surikat och ett vårtsvin',
          'Disney registrerade frasen som varumärke',
          'Filmen har en av Disneys mest kända öppningsscener med ett soluppgångstema',
        ] },
        { line: 'Let it go, let it go', song: 'Let It Go', artist: 'Frozen', hints: [
          'Låten är från en animerad film om två systrar',
          'Huvudkaraktären bygger ett isslott medan hon sjunger',
          'Filmen kom ut på 2010-talet',
          "Den svenska titeln är 'Släpp det fritt'",
          'Låten vann en Oscar för bästa sång',
          'Den sjöngs in på dussintals olika språk för filmens internationella lansering',
        ] },
        { line: "You've got a friend in me", song: "You've Got a Friend in Me", artist: 'Toy Story', hints: [
          'Låten är från en animerad film om leksaker som lever',
          'Filmen var Pixars första långfilm',
          'Filmen kom ut på 1990-talet',
          'Huvudkaraktären är en cowboydocka',
          'Låten sjungs av låtskrivaren själv, inte av en filmkaraktär',
          'Den återanvänds i alla uppföljarna till filmen',
        ] },
        { line: 'A whole new world', song: 'A Whole New World', artist: 'Aladdin', hints: [
          'Låten är en duett från en film om en gatpojke i Agrabah',
          'Karaktärerna sjunger den under en flygtur på en matta',
          'Filmen kom ut på 1990-talet',
          'Huvudkaraktären har en tam apa som bästa vän',
        ] },
        { line: 'Tale as old as time', song: 'Beauty and the Beast', artist: 'Skönheten och Odjuret', hints: [
          'Låten är från en film om en prinsessa och ett förtrollat odjur',
          'En kandelaber vid namn Lumière medverkar i filmen',
          'Filmen kom ut på 1990-talet',
          'Filmen var den första animerade filmen som nominerades till Oscar för bästa film',
          'Låten sjungs medan huvudpersonerna dansar i en balsal',
        ] },
        { line: 'When you wish upon a star', song: 'When You Wish Upon a Star', artist: 'Pinocchio', hints: [
          'Låten är från en av Disneys allra tidigaste långfilmer',
          'Filmen handlar om en trädocka som vill bli en riktig pojke',
          'Filmen kom ut på 1940-talet',
          'Huvudkaraktärens samvete är en syrsa',
          'Melodin används fortfarande som Walt Disney-bolagets signaturmelodi',
          'Låten vann en Oscar redan då den kom ut',
        ] },
        { line: "How far I'll go", song: "How Far I'll Go", artist: 'Moana', hints: [
          'Låten är från en film om en flicka som seglar ut på havet',
          'Huvudkaraktären är dotter till en hövding på en ö i Stilla havet',
          'Filmen kom ut på 2010-talet',
          'Halvguden Maui reser tillsammans med henne',
        ] },
        { line: "It's the circle of life", song: 'Circle of Life', artist: 'Lejonkungen', hints: [
          'Låten öppnar en av Disneys mest kända filmer',
          'Filmen handlar om ett lejon som blir kung',
          'Filmen kom ut på 1990-talet',
          'Låten sjungs i filmens allra första scen, när djuren samlas',
          'Den sjungs delvis på zulu, ett sydafrikanskt språk',
        ] },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // ROCK
  // ══════════════════════════════════════════════════════════
  rock: [
    {
      id: 'legender',
      title: 'Legender',
      desc: 'De stora banden som formade rockhistorien',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vilket band sjunger "Bohemian Rhapsody"?', options: ['The Beatles','Led Zeppelin','Queen','Bon Jovi'], answer: 2 },
        { q: 'Vem skrev de flesta av Rolling Stones låtar tillsammans med Mick Jagger?', options: ['Keith Richards','Ronnie Wood','Charlie Watts','Bill Wyman'], answer: 0 },
        { q: 'Vilket år bildades Led Zeppelin?', options: ['1965','1968','1972','1970'], answer: 1 },
        { q: 'Vad heter Kurt Cobains band?', options: ['Pearl Jam','Soundgarden','Nirvana','Alice in Chains'], answer: 2 },
        { q: 'Från vilket land kommer AC/DC?', options: ['England','USA','Australien','Kanada'], answer: 2 },
        { q: 'Vad heter sångaren i Metallica?', options: ['Lars Ulrich','Kirk Hammett','Jason Newsted','James Hetfield'], answer: 3 },
        { q: 'Vilket band sjunger "Smells Like Teen Spirit"?', options: ['Pearl Jam','Nirvana','Foo Fighters','Soundgarden'], answer: 1 },
        { q: 'Vilket år upplöstes The Beatles?', options: ['1968','1970','1972','1975'], answer: 1 },
        { q: 'Vilket band har albumet "Back in Black"?', options: ["Guns N' Roses",'AC/DC','Aerosmith','Kiss'], answer: 1 },
        { q: 'Vilket band sjunger "Sweet Home Alabama"?', options: ['The Eagles','Lynyrd Skynyrd','ZZ Top','Creedence'], answer: 1 },
      ],
    },
    {
      id: 'modern',
      title: 'Modern Rock',
      desc: '80-tal till idag — Foo Fighters, U2, Guns N\' Roses och mer',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vad heter sångaren i U2?', options: ['Bono','The Edge','Adam Clayton','Larry Mullen Jr.'], answer: 0 },
        { q: 'Vilket år kom Guns N\' Roses "Appetite for Destruction"?', options: ['1985','1987','1989','1991'], answer: 1 },
        { q: 'Vad heter gitarristen i Guns N\' Roses?', options: ['Axl Rose','Duff McKagan','Slash','Izzy Stradlin'], answer: 2 },
        { q: 'Vem kallas "The Boss" inom rock?', options: ['Bob Dylan','Bruce Springsteen','Tom Petty','John Mellencamp'], answer: 1 },
        { q: 'Vilket band sjunger "Don\'t Stop Believin\'"?', options: ['Bon Jovi','Journey','Foreigner','REO Speedwagon'], answer: 1 },
        { q: 'Från vilket land kommer Iron Maiden?', options: ['USA','Australien','England','Kanada'], answer: 2 },
        { q: 'Vilket år bildades Metallica?', options: ['1979','1981','1983','1985'], answer: 1 },
        { q: 'Vad heter Dave Grohls band efter Nirvana?', options: ['Pearl Jam','Stone Temple Pilots','Foo Fighters','Audioslave'], answer: 2 },
        { q: 'Vilket band sjunger "With or Without You"?', options: ['Coldplay','U2','R.E.M.','The Police'], answer: 1 },
        { q: 'Från vilket land kommer Rammstein?', options: ['Österrike','Schweiz','Tyskland','Holland'], answer: 2 },
      ],
    },
    {
      id: 'expert',
      title: 'Rock-experten',
      desc: 'Djupa cuts, bandmedlemmar och rockhistoriens finstilta',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vad hette Black Sabbaths originalsångare innan Ronnie James Dio?', options: ['Ian Gillan','Ozzy Osbourne','David Coverdale','Glenn Hughes'], answer: 1 },
        { q: 'Vilket Pink Floyd-album från 1973 låg kvar på Billboards albumlista i över 900 veckor?', options: ['The Wall','Wish You Were Here','The Dark Side of the Moon','Animals'], answer: 2 },
        { q: 'Vem var trummis i Led Zeppelin?', options: ['Jason Bonham','John Bonham','Cozy Powell','Ian Paice'], answer: 1 },
        { q: 'Vilket band släppte albumet "Machine Head" 1972, med låten "Smoke on the Water"?', options: ['Deep Purple','Black Sabbath','Judas Priest','Motörhead'], answer: 0 },
        { q: 'Vad hette Guns N\' Roses originaltrummis?', options: ['Matt Sorum','Steven Adler','Frank Ferrer','Josh Freese'], answer: 1 },
        { q: 'I vilken stad bildades Metallica 1981?', options: ['Los Angeles','San Francisco','Seattle','New York'], answer: 0 },
        { q: 'Vem skrev basgången till "Money" av Pink Floyd?', options: ['David Gilmour','Roger Waters','Nick Mason','Richard Wright'], answer: 1 },
        { q: 'Vilket år släppte Nirvana albumet "In Utero"?', options: ['1991','1992','1993','1994'], answer: 2 },
        { q: 'Vad hette Queens basist?', options: ['Brian May','John Deacon','Roger Taylor','Freddie Mercury'], answer: 1 },
        { q: 'Vilket band spelade in "Paranoid" 1970?', options: ['Deep Purple','Led Zeppelin','Black Sabbath','Uriah Heep'], answer: 2 },
      ],
    },
    {
      id: 'svaret-ar',
      title: 'Svaret är!',
      desc: 'Kategorier: Band · Sångare · Album · Gitarrister · Länder',
      type: 'jeopardy',
      points: [100, 200, 300, 400, 500],
      categories: [
        {
          name: 'Band',
          clues: [
            { answer: 'Bandet bakom "Bohemian Rhapsody"', question: 'Vad är Queen?' },
            { answer: 'Bandet bakom "Smells Like Teen Spirit"', question: 'Vad är Nirvana?' },
            { answer: 'Australienskt hårdrocksband — "Highway to Hell"', question: 'Vad är AC/DC?' },
            { answer: 'Bandet bakom "Master of Puppets" och "Enter Sandman"', question: 'Vad är Metallica?' },
            { answer: 'Dave Grohls band efter Nirvana', question: 'Vad är Foo Fighters?' },
          ],
        },
        {
          name: 'Sångare',
          clues: [
            { answer: 'Sångaren i Rolling Stones', question: 'Vem är Mick Jagger?' },
            { answer: 'Sångaren i Metallica', question: 'Vem är James Hetfield?' },
            { answer: 'Sångare i U2, känd för sina solglasögon', question: 'Vem är Bono?' },
            { answer: 'Sångaren i Queen, född på Zanzibar', question: 'Vem är Freddie Mercury?' },
            { answer: 'Sångaren i Led Zeppelin', question: 'Vem är Robert Plant?' },
          ],
        },
        {
          name: 'Album',
          clues: [
            { answer: 'AC/DCs album med låten "Hells Bells"', question: 'Vad är Back in Black?' },
            { answer: 'Nirvanas genombrottsalbum 1991', question: 'Vad är Nevermind?' },
            { answer: 'The Beatles sista inspelade album', question: 'Vad är Abbey Road?' },
            { answer: "Guns N' Roses debutalbum 1987", question: "Vad är Appetite for Destruction?" },
            { answer: 'Pink Floyds konceptalbum om väggar och isolering', question: 'Vad är The Wall?' },
          ],
        },
        {
          name: 'Gitarrister',
          clues: [
            { answer: 'Rolling Stones-gitarristen bakom riffet i "(I Can\'t Get No) Satisfaction"', question: 'Vem är Keith Richards?' },
            { answer: 'Känd för sin cylinderhatt — gitarrist i Guns N\' Roses', question: 'Vem är Slash?' },
            { answer: 'U2:s gitarrist som nästan alltid bär mössa', question: 'Vem är The Edge?' },
            { answer: 'Jimmy Page spelade i detta band', question: 'Vad är Led Zeppelin?' },
            { answer: 'Döde 1970 — känd för att tända sin gitarr i brand', question: 'Vem är Jimi Hendrix?' },
          ],
        },
        {
          name: 'Länder',
          clues: [
            { answer: 'AC/DCs hemland', question: 'Vad är Australien?' },
            { answer: 'U2:s hemland', question: 'Vad är Irland?' },
            { answer: 'Iron Maidens hemland', question: 'Vad är England?' },
            { answer: 'Rammsteins hemland', question: 'Vad är Tyskland?' },
            { answer: 'Rush hemland', question: 'Vad är Kanada?' },
          ],
        },
      ],
    },
    {
      id: 'sangfallan',
      title: 'Sångfällan',
      desc: 'Rutor döljer en textrad ord för ord — gissa rocklåten innan raden avslöjas helt!',
      type: 'sangfallan',
      songs: [
        { line: 'We will, we will rock you', song: 'We Will Rock You', artist: 'Queen', hints: [
          'Låten kom ut på 1970-talet',
          'Den har inget vanligt trumset — bara stamp och klapp',
          'Bandet kommer från Storbritannien',
          'Låten är en av rockhistoriens mest använda stadion-sånger',
          'Bandets sångare hette Freddie',
          'Låten skrevs för att publiken skulle kunna vara med utan instrument',
        ] },
        { line: "It's the eye of the tiger", song: 'Eye of the Tiger', artist: 'Survivor', hints: [
          'Låten kom ut på 1980-talet',
          'Den skrevs på beställning för en boxningsfilm efter att en annan låt inte fick användas',
          'Bandet kommer från USA',
          'Låten är mest känd som träningsmontage-tema i filmen',
          'Filmen handlar om en boxare vid namn Rocky',
          'Titeln handlar om ett rovdjur',
        ] },
        { line: "Oh, we're halfway there", song: "Livin' on a Prayer", artist: 'Bon Jovi', hints: [
          'Låten kom ut på 1980-talet',
          'Det är en power ballad om ett par som kämpar ekonomiskt',
          'Bandet kommer från New Jersey, USA',
          'Sångaren delar förnamn med bandet',
        ] },
        { line: "Don't stop believin'", song: "Don't Stop Believin'", artist: 'Journey', hints: [
          'Låten kom ut i början av 1980-talet',
          'Den blev ett viralt fenomen igen decennier senare tack vare en TV-serie',
          'Bandet kommer från San Francisco, USA',
        ] },
        { line: "I'm on the highway to hell", song: 'Highway to Hell', artist: 'AC/DC', hints: [
          'Låten kom ut på 1970-talet',
          'Det är en av hårdrockens mest kända titlar någonsin',
          'Bandet kommer från Australien',
          'Sångaren på albumet dog bara några månader senare',
          'Bandets namn är en elektrisk term',
          'Låten är ofta bandets allra sista låt på konserter',
        ] },
        { line: "We're not gonna take it", song: "We're Not Gonna Take It", artist: 'Twisted Sister', hints: [
          'Låten kom ut på 1980-talet',
          'Bandet är känt för sin flamboyanta glam metal-stil',
          'Bandet kommer från USA',
          'Låten blev en trotsig hymn för tonåringar',
          'Musikvideon är känd för sin överdrivna, tecknad-serie-aktiga stil',
        ] },
        { line: 'Here we are now, entertain us', song: 'Smells Like Teen Spirit', artist: 'Nirvana', hints: [
          'Låten kom ut i början av 1990-talet',
          'Den räknas som grunge-genrens stora genombrott',
          'Bandet kommer från Seattle, USA',
          'Titeln kommer från en deodorant-referens en vän skrev på en vägg',
          'Sångaren hette Kurt',
          'Låten gjorde bandets album till en oväntad succé över en natt',
        ] },
        { line: "Sweet child o' mine", song: "Sweet Child O' Mine", artist: "Guns N' Roses", hints: [
          'Låten kom ut på 1980-talet',
          'Den inleds med ett av rockhistoriens mest kända gitarriff',
          'Bandet kommer från Los Angeles, USA',
          'Gitarristen är känd för sin cylinderhatt',
        ] },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // COUNTRY
  // ══════════════════════════════════════════════════════════
  country: [
    {
      id: 'klassiker',
      title: 'Country-klassiker',
      desc: 'Dolly, Johnny Cash, Garth Brooks och countryns rötter',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vem sjunger originalversionen av "I Will Always Love You"?', options: ['Whitney Houston','Dolly Parton','Shania Twain','Carrie Underwood'], answer: 1 },
        { q: 'Vem kallas "The Man in Black"?', options: ['Merle Haggard','Waylon Jennings','Willie Nelson','Johnny Cash'], answer: 3 },
        { q: 'Vad heter Shania Twains mest kända album?', options: ['Come On Over','The Woman in Me','Up!','Now'], answer: 0 },
        { q: 'Vilket av dessa instrument hör mest hemma i bluegrass och country?', options: ['Banjo','Saxofon','Trummor','Piano'], answer: 0 },
        { q: 'Vem sjunger "Friends in Low Places"?', options: ['Alan Jackson','Tim McGraw','Garth Brooks','Kenny Rogers'], answer: 2 },
        { q: 'Vem sjunger "Jolene"?', options: ['Tammy Wynette','Loretta Lynn','Dolly Parton','June Carter'], answer: 2 },
        { q: 'I vilken delstat ligger Nashville, countrymusikens huvudstad?', options: ['Texas','California','Tennessee','Florida'], answer: 2 },
        { q: 'Vem sjunger "Take Me Home, Country Roads"?', options: ['Glen Campbell','John Denver','Kenny Rogers','Hank Williams'], answer: 1 },
        { q: 'Vad heter den berömda scenen i Nashville?', options: ['The Forum','Grand Ole Opry','Country Palace','The Barn'], answer: 1 },
        { q: 'Vem sjunger "Crazy"?', options: ['Tammy Wynette','Patsy Cline','Loretta Lynn','June Carter Cash'], answer: 1 },
      ],
    },
    {
      id: 'modern',
      title: 'Modern Country',
      desc: 'Taylor Swift, Carrie Underwood, Luke Bryan och nutida hits',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vad heter Dolly Partons nöjespark?', options: ['Dollyworld','Dollywood','Country World','Parton Park'], answer: 1 },
        { q: 'Vem sjunger "Man! I Feel Like a Woman!"?', options: ['Faith Hill','Martina McBride','Shania Twain','Reba McEntire'], answer: 2 },
        { q: 'Från vilket land kommer Keith Urban?', options: ['USA','Kanada','England','Australien'], answer: 3 },
        { q: 'Vem sjunger "The Gambler"?', options: ['Willie Nelson','Merle Haggard','Kenny Rogers','Glen Campbell'], answer: 2 },
        { q: 'Vad heter Taylor Swifts debutalbum?', options: ['Fearless','Speak Now','Taylor Swift','1989'], answer: 2 },
        { q: 'Vilket år vann Carrie Underwood American Idol?', options: ['2003','2004','2005','2006'], answer: 2 },
        { q: 'Vilket år dog Patsy Cline i en flygolycka?', options: ['1959','1961','1963','1965'], answer: 2 },
        { q: 'Vem sjunger "Before He Cheats"?', options: ['Miranda Lambert','Kelly Clarkson','Carrie Underwood','Taylor Swift'], answer: 2 },
        { q: 'Vad heter Brad Paisleys komiska hitlåt om internet?', options: ['Mud on the Tires','Whiskey Lullaby','She\'s Everything','Online'], answer: 3 },
        { q: 'Vilket år låg Lil Nas X "Old Town Road" etta på Billboard-listan i rekordlånga 19 veckor?', options: ['2017','2018','2019','2020'], answer: 2 },
      ],
    },
    {
      id: 'expert',
      title: 'Country-experten',
      desc: 'För riktiga kännare — outlaws, songwriters och Nashville-historia',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vilka två artister bildade supergruppen The Highwaymen tillsammans med Johnny Cash och Willie Nelson?', options: ['Kris Kristofferson och Waylon Jennings','George Strait och Merle Haggard','Kenny Rogers och Glen Campbell','Randy Travis och Alan Jackson'], answer: 0 },
        { q: 'Vilken countrylegend hade smeknamnet "The Possum"?', options: ['George Jones','Merle Haggard','Conway Twitty','Hank Williams'], answer: 0 },
        { q: 'Vilket år grundades Grand Ole Opry i Nashville?', options: ['1905','1925','1945','1955'], answer: 1 },
        { q: 'Vad kallas countrymusikens hedersgalleri i Nashville?', options: ['Country Music Hall of Fame','Nashville Legends Hall','The Opry House','Music Row Museum'], answer: 0 },
        { q: 'Vem kallas "The First Lady of Country Music"?', options: ['Loretta Lynn','Tammy Wynette','Patsy Cline','Reba McEntire'], answer: 1 },
        { q: 'Vilken countrystjärna dog 1953, bara 29 år gammal, och skrev bland annat "Your Cheatin\' Heart"?', options: ['Hank Williams','Jimmie Rodgers','Ernest Tubb','Lefty Frizzell'], answer: 0 },
        { q: 'Vem skrev klassikern "He Stopped Loving Her Today"?', options: ['George Jones själv','Bobby Braddock och Curly Putman','Merle Haggard','Willie Nelson'], answer: 1 },
        { q: 'Vilken kalifornisk stad gav namn åt en countrystil förknippad med Buck Owens och Merle Haggard?', options: ['Bakersfield','Fresno','Sacramento','San Diego'], answer: 0 },
        { q: 'Var spelades Johnny Cashs klassiska fängelsekonsert 1968 in?', options: ['San Quentin','Folsom Prison','Sing Sing','Alcatraz'], answer: 1 },
        { q: 'Vilket band slog igenom med countryrocklåten "Take It Easy" 1972?', options: ['Eagles','The Byrds','Poco','The Flying Burrito Brothers'], answer: 0 },
      ],
    },
    {
      id: 'sangfallan',
      title: 'Sångfällan',
      desc: 'Rutor döljer en textrad ord för ord — gissa countrylåten innan raden avslöjas helt!',
      type: 'sangfallan',
      songs: [
        { line: 'Country roads, take me home', song: 'Take Me Home, Country Roads', artist: 'John Denver', hints: [
          'Låten kom ut på 1970-talet',
          'Den hyllar delstaten West Virginia',
          'Artisten kommer från USA',
          'Artistens efternamn är samma som huvudstaden i Colorado',
          'Delstaten den handlar om har gjort den till en officiell delstatssång',
        ] },
        { line: 'Jolene, Jolene, Jolene, Jolene', song: 'Jolene', artist: 'Dolly Parton', hints: [
          'Låten kom ut på 1970-talet',
          'Den handlar om att be en annan kvinna att inte ta ens man',
          'Artisten kommer från Tennessee, USA',
          'Artisten driver även en nöjespark med liknande namn',
        ] },
        { line: 'I fell into a burning ring of fire', song: 'Ring of Fire', artist: 'Johnny Cash', hints: [
          'Låten kom ut på 1960-talet',
          'Den har ett distinkt mariachi-trumpetinslag',
          'Artisten kommer från USA',
          "Artisten kallades ofta 'The Man in Black'",
          'Låten skrevs egentligen av en kvinna i artistens liv, inte av honom själv',
          'Trumpetljudet sägs ha kommit till artisten i en dröm',
          'Titeln syftar bildligt på att vara förälskad',
          'Låten har spelats in av oräkneliga andra artister genom åren',
        ] },
        { line: "I've got friends in low places", song: 'Friends in Low Places', artist: 'Garth Brooks', hints: [
          'Låten kom ut på 1990-talet',
          'Den handlar om att trösta sig med vänner efter ett brustet hjärta',
          'Artisten kommer från Oklahoma, USA',
          'Artisten är en av countryns mest sålda artister genom tiderna',
          'Refrängen handlar om en bar, inte om pengar eller status',
          'Låten blev en av countryns mest sjungna karaoke-klassiker',
        ] },
        { line: "You've got to know when to hold 'em", song: 'The Gambler', artist: 'Kenny Rogers', hints: [
          'Låten kom ut på 1970-talet',
          'Den handlar om ett råd från en främling på ett tåg',
          'Artisten kommer från Texas, USA',
          'Låten inspirerade en hel filmserie med samma artist i huvudrollen',
          'Rådet i låten handlar om att veta när man ska sluta spela',
          'Låten vann ett Grammy-pris',
          'Den anses vara artistens signaturlåt framför alla andra',
          'Texten liknar mer en kort berättelse än en vanlig låt',
        ] },
        { line: 'Man, I feel like a woman', song: 'Man! I Feel Like a Woman!', artist: 'Shania Twain', hints: [
          'Låten kom ut på 1990-talet',
          'Den blandar country med poprock',
          'Artisten kommer från Kanada',
          'Artisten är en av de mest sålda kvinnliga countryartisterna genom tiderna',
          'Titelns utropstecken finns med i låtens riktiga titel',
          'Musikvideon visar artisten i en svart frackliknande outfit',
        ] },
        { line: 'On the road again', song: 'On the Road Again', artist: 'Willie Nelson', hints: [
          'Låten kom ut på 1980-talet',
          'Den skrevs till en film om ett countryband på turné',
          'Artisten kommer från Texas, USA',
          'Artisten är känd för sina flätor och sin gitarr vid namn Trigger',
        ] },
        { line: "Crazy, I'm crazy for feeling so lonely", song: 'Crazy', artist: 'Patsy Cline', hints: [
          'Låten kom ut på 1960-talet',
          'Den skrevs av en då okänd låtskrivare som senare blev stjärna själv',
          'Artisten kommer från Virginia, USA',
          'Artisten dog i en flygolycka 1963',
          'Låtskrivaren bakom den är mest känd för sina egna countrylåtar idag',
          'Låten räknas som en av jukebox-historiens mest spelade låtar',
          'Den spelades ursprungligen in på bara en enda tagning',
        ] },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // VÄRLDEN
  // ══════════════════════════════════════════════════════════
  varlden: [
    {
      id: 'geografi',
      title: 'Geografi',
      desc: 'Huvudstäder, berg, hav och länder',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vad är huvudstaden i Australien?', options: ['Sydney','Melbourne','Perth','Canberra'], answer: 3 },
        { q: 'Vilket land har flest invånare?', options: ['Indien','USA','Kina','Indonesien'], answer: 0 },
        { q: 'I vilket land finns Machu Picchu?', options: ['Mexico','Peru','Brasilien','Colombia'], answer: 1 },
        { q: 'Vilket land är störst till ytan?', options: ['Kanada','USA','Kina','Ryssland'], answer: 3 },
        { q: 'Hur många länder finns det i Afrika?', options: ['42','54','67','38'], answer: 1 },
        { q: 'Vad heter Japans högsta berg?', options: ['Mount Fuji','Mount Aso','Mount Kita','Mount Tate'], answer: 0 },
        { q: 'Vilket hav är störst?', options: ['Atlanten','Indiska oceanen','Norra ishavet','Stilla havet'], answer: 3 },
        { q: 'Vad är huvudstaden i Kanada?', options: ['Toronto','Vancouver','Ottawa','Montreal'], answer: 2 },
        { q: 'I vilket land finns Galapagosöarna?', options: ['Peru','Colombia','Ecuador','Venezuela'], answer: 2 },
        { q: 'Vilket land har störst befolkning i Afrika?', options: ['Etiopien','Egypten','Nigeria','Kongo-Kinshasa'], answer: 2 },
      ],
    },
    {
      id: 'kulturer',
      title: 'Kulturer & fakta',
      desc: 'Valutor, språk, rekord och kuriosa från hela världen',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vad är valutan i Japan?', options: ['Won','Yen','Yuan','Baht'], answer: 1 },
        { q: 'Hur många officiella språk har Sydafrika sedan 2023, då teckenspråk lades till?', options: ['9','11','12','14'], answer: 2 },
        { q: 'I vilket land ligger Angkor Wat?', options: ['Thailand','Kambodja','Vietnam','Myanmar'], answer: 1 },
        { q: 'Vilken är Europas längsta flod?', options: ['Rhen','Donau','Volga','Themsen'], answer: 2 },
        { q: 'Vad heter världens minsta stat?', options: ['Monaco','San Marino','Vatikanstaten','Liechtenstein'], answer: 2 },
        { q: 'I vilket land finns Kilimanjaro?', options: ['Kenya','Uganda','Etiopien','Tanzania'], answer: 3 },
        { q: 'Vad kallas invånarna i Nya Zeeland vardagligt?', options: ['Kiwis','Aussies','Maoris','Islanders'], answer: 0 },
        { q: 'I vilket land ligger den historiska handelsstaden Timbuktu?', options: ['Mali','Niger','Senegal','Marocko'], answer: 0 },
        { q: 'Vilket land har flest öar i världen, över 260 000 stycken?', options: ['Norge','Sverige','Finland','Indonesien'], answer: 1 },
        { q: 'Hur många procent av jordens yta täcks av vatten?', options: ['51%','61%','71%','81%'], answer: 2 },
      ],
    },
    {
      id: 'expert',
      title: 'Världsexperten',
      desc: 'Obskyra huvudstäder, gränser och geopolitik för riktiga nördar',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vad är huvudstaden i Kazakstan?', options: ['Almaty','Astana','Bisjkek','Tasjkent'], answer: 1 },
        { q: 'Vilket land gränsar till flest andra länder?', options: ['Ryssland','Kina','Brasilien','Ryssland och Kina delar förstaplatsen'], answer: 3 },
        { q: 'Vad heter världens minsta land till ytan efter Vatikanstaten?', options: ['Monaco','San Marino','Liechtenstein','Nauru'], answer: 0 },
        { q: 'Vilket lands officiella huvudstad är Yamoussoukro, trots att Abidjan är landets största stad?', options: ['Ghana','Elfenbenskusten','Senegal','Nigeria'], answer: 1 },
        { q: 'Vilka två länder delar den längsta landgränsen i världen?', options: ['USA och Kanada','Ryssland och Kina','Kazakstan och Ryssland','Chile och Argentina'], answer: 0 },
        { q: 'Vad heter huvudstaden i Myanmar (sedan 2006)?', options: ['Yangon','Naypyidaw','Mandalay','Bagan'], answer: 1 },
        { q: 'Vilket afrikanskt land har flest grannländer (flest landgränser)?', options: ['Egypten','Sudan','Demokratiska republiken Kongo','Algeriet'], answer: 2 },
        { q: 'Hur många tidszoner har Ryssland?', options: ['7','9','11','13'], answer: 2 },
        { q: 'Vilket land omges helt av Sydafrika?', options: ['Eswatini','Lesotho','Botswana','Zimbabwe'], answer: 1 },
        { q: 'Vilken flod räknas traditionellt som världens längsta, även om Amazonfloden ibland mäts som längre?', options: ['Nilen','Amazonfloden','Yangtze','Mississippi'], answer: 0 },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // FILM & TV
  // ══════════════════════════════════════════════════════════
  film: [
    {
      id: 'klassiker',
      title: 'Film-klassiker',
      desc: 'Titanic, Terminator, James Bond och odödliga repliker',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vem spelar James Bond i "Casino Royale" (2006)?', options: ['Pierce Brosnan','Roger Moore','Daniel Craig','Timothy Dalton'], answer: 2 },
        { q: 'I vilken TV-serie medverkar Walter White?', options: ['Breaking Bad','Dexter','The Wire','Better Call Saul'], answer: 0 },
        { q: 'Vem regisserade "Inception"?', options: ['Steven Spielberg','Christopher Nolan','James Cameron','Ridley Scott'], answer: 1 },
        { q: 'Vilken skådespelerska spelar Katniss i "The Hunger Games"?', options: ['Emma Watson','Jennifer Lawrence','Shailene Woodley','Anna Kendrick'], answer: 1 },
        { q: 'Vilket år kom "Titanic"?', options: ['1995','1996','1997','1998'], answer: 2 },
        { q: 'Vad heter draken i GoT som Daenerys rider?', options: ['Rhaegal','Drogon','Viserion','Balerion'], answer: 1 },
        { q: 'Vilken film innehåller repliken "I\'ll be back"?', options: ['Die Hard','Lethal Weapon','The Terminator','RoboCop'], answer: 2 },
        { q: 'Vem spelar Iron Man i MCU?', options: ['Chris Evans','Chris Hemsworth','Robert Downey Jr.','Mark Ruffalo'], answer: 2 },
        { q: 'Vem regisserade Schindler\'s List?', options: ['Francis Ford Coppola','Steven Spielberg','Martin Scorsese','Ridley Scott'], answer: 1 },
        { q: 'Vilket år kom "The Dark Knight"?', options: ['2006','2007','2008','2009'], answer: 2 },
      ],
    },
    {
      id: 'modern',
      title: 'Modern Film & TV',
      desc: 'MCU, HBO-serier och 2000-talets hits',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vem spelar Joker i filmen från 2019?', options: ['Heath Ledger','Jack Nicholson','Joaquin Phoenix','Jared Leto'], answer: 2 },
        { q: 'Vilket år kom Avengers: Endgame?', options: ['2017','2018','2019','2020'], answer: 2 },
        { q: 'Vem regisserade Pulp Fiction?', options: ['Martin Scorsese','Quentin Tarantino','Bröderna Coen','David Fincher'], answer: 1 },
        { q: 'Vilken skådespelare spelar Forrest Gump?', options: ['Tom Hanks','Kevin Costner','Matt Damon','John Travolta'], answer: 0 },
        { q: 'Vem spelar Batman i "The Dark Knight"?', options: ['Ben Affleck','Christian Bale','Michael Keaton','Val Kilmer'], answer: 1 },
        { q: 'Vem spelar Hermione i Harry Potter?', options: ['Emma Stone','Emma Roberts','Emma Watson','Emma Thompson'], answer: 2 },
        { q: 'I vilken delstat bor familjen i The Sopranos?', options: ['New York','New Jersey','Chicago','Boston'], answer: 1 },
        { q: 'Vilket år kom Netflix-serien Stranger Things?', options: ['2014','2015','2016','2017'], answer: 2 },
        { q: 'Vilken film vann Oscar för Bästa Film 2020?', options: ['1917','Joker','Parasite','Marriage Story'], answer: 2 },
        { q: 'Vad heter karaktären Ryan Reynolds spelar i Deadpool?', options: ['Logan','Wade Wilson','Scott Summers','Tony Stark'], answer: 1 },
      ],
    },
    {
      id: 'expert',
      title: 'Film-experten',
      desc: 'Oscars, regissörer och detaljer bara nördar kan',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vilken av dessa filmer har rekordet 11 Oscars?', options: ['Titanic','Ben-Hur','Sagan om konungens återkomst','Alla tre delar rekordet med 11 Oscars'], answer: 3 },
        { q: 'Vem regisserade "2001: A Space Odyssey"?', options: ['Stanley Kubrick','Ridley Scott','Steven Spielberg','George Lucas'], answer: 0 },
        { q: 'Vilken skådespelare har flest Oscar-nomineringar för Bästa Skådespelare/Skådespelerska genom tiderna?', options: ['Jack Nicholson','Meryl Streep','Katharine Hepburn','Daniel Day-Lewis'], answer: 1 },
        { q: 'Vad heter produktionsbolaget som Steven Spielberg grundade tillsammans med Jeffrey Katzenberg och David Geffen?', options: ['Amblin Entertainment','DreamWorks','Legendary Pictures','Lucasfilm'], answer: 1 },
        { q: 'Vilken var den första animerade filmen att nomineras till Oscar för Bästa Film?', options: ['Toy Story','Skönheten och Odjuret','Shrek','Upp'], answer: 1 },
        { q: 'Vem spelade huvudrollen i originalfilmen "Psycho" (1960) som Norman Bates?', options: ['Alfred Hitchcock','Anthony Perkins','James Stewart','Cary Grant'], answer: 1 },
        { q: 'Vilket år grundades filmbolaget Warner Bros.?', options: ['1903','1918','1923','1935'], answer: 2 },
        { q: 'Vad heter Quentin Tarantinos debutfilm som regissör?', options: ['Pulp Fiction','Reservoir Dogs','Kill Bill','Jackie Brown'], answer: 1 },
        { q: 'Vilken skådespelare har vunnit flest Oscars för Bästa Manliga Huvudroll?', options: ['Jack Nicholson','Daniel Day-Lewis','Marlon Brando','Tom Hanks'], answer: 1 },
        { q: 'Vilken film från 1927 räknas som den första långfilmen med synkroniserat tal?', options: ['The Jazz Singer','Metropolis','Wings','Sunrise'], answer: 0 },
      ],
    },
    {
      id: 'svaret-ar',
      title: 'Svaret är!',
      desc: 'Kategorier: Regissörer · Skådespelare · Serier · Repliker · År',
      type: 'jeopardy',
      points: [100, 200, 300, 400, 500],
      categories: [
        {
          name: 'Regissörer',
          clues: [
            { answer: 'Han regisserade Jurassic Park och Jaws', question: 'Vem är Steven Spielberg?' },
            { answer: 'Han regisserade The Dark Knight-trilogin och Inception', question: 'Vem är Christopher Nolan?' },
            { answer: 'Han regisserade Pulp Fiction och Kill Bill', question: 'Vem är Quentin Tarantino?' },
            { answer: 'Han regisserade Titanic och Avatar', question: 'Vem är James Cameron?' },
            { answer: 'Han regisserade Alien, Gladiator och Blade Runner', question: 'Vem är Ridley Scott?' },
          ],
        },
        {
          name: 'Skådespelare',
          clues: [
            { answer: 'Spelar Iron Man i MCU', question: 'Vem är Robert Downey Jr.?' },
            { answer: 'Spelade Joker i The Dark Knight (vann postumt Oscar)', question: 'Vem är Heath Ledger?' },
            { answer: 'Spelar Forrest Gump', question: 'Vem är Tom Hanks?' },
            { answer: 'Spelar Hermione Granger', question: 'Vem är Emma Watson?' },
            { answer: 'Spelar Katniss Everdeen i Hunger Games', question: 'Vem är Jennifer Lawrence?' },
          ],
        },
        {
          name: 'TV-Serier',
          clues: [
            { answer: 'Serien om Walter White som lagar metamfetamin', question: 'Vad är Breaking Bad?' },
            { answer: 'HBO-serien om kampen om järntronen i Westeros', question: 'Vad är Game of Thrones?' },
            { answer: 'Netflix-serie om barn i Hawkins med övernaturliga krafter', question: 'Vad är Stranger Things?' },
            { answer: 'HBO-serie om en maffiafamilj i New Jersey', question: 'Vad är The Sopranos?' },
            { answer: 'Spinoff till Breaking Bad om advokaten Jimmy McGill', question: 'Vad är Better Call Saul?' },
          ],
        },
        {
          name: 'Repliker',
          clues: [
            { answer: '"I\'ll be back"', question: 'Vad är repliken från The Terminator?' },
            { answer: '"May the Force be with you"', question: 'Vad är repliken från Star Wars?' },
            { answer: '"You can\'t handle the truth!"', question: 'Vad är repliken från A Few Good Men?' },
            { answer: '"Why so serious?"', question: 'Vad är repliken från The Dark Knight (Joker)?' },
            { answer: '"I am your father"', question: 'Vad är repliken från Star Wars: The Empire Strikes Back?' },
          ],
        },
        {
          name: 'Vilket år?',
          clues: [
            { answer: 'Titanic kom ut detta år', question: 'Vad är 1997?' },
            { answer: 'The Dark Knight kom ut detta år', question: 'Vad är 2008?' },
            { answer: 'Avengers: Endgame kom ut detta år', question: 'Vad är 2019?' },
            { answer: 'Pulp Fiction kom ut detta år', question: 'Vad är 1994?' },
            { answer: 'The Godfather kom ut detta år', question: 'Vad är 1972?' },
          ],
        },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // SPORT
  // ══════════════════════════════════════════════════════════
  sport: [
    {
      id: 'klassiker',
      title: 'Sport-klassiker',
      desc: 'Fotboll, OS, tennis och de stora rekorden',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Hur många spelare har ett fotbollslag på planen samtidigt?', options: ['10','11','12','9'], answer: 1 },
        { q: 'Vilket land har vunnit flest fotbolls-VM?', options: ['Argentina','Tyskland','Brasilien','Italien'], answer: 2 },
        { q: 'I vilken stad hölls de första moderna OS 1896?', options: ['Paris','London','Aten','Rom'], answer: 2 },
        { q: 'Hur lång är ett maraton?', options: ['38 km','40 km','42,195 km','44 km'], answer: 2 },
        { q: 'Vilket land har vunnit flest OS-guld totalt?', options: ['Sovjetunionen','Kina','USA','Tyskland'], answer: 2 },
        { q: 'Vilken tennisturnering spelas på gräs i London?', options: ['Roland Garros','US Open','Australian Open','Wimbledon'], answer: 3 },
        { q: 'Vilket land arrangerade fotbolls-VM 2018?', options: ['Brasilien','Frankrike','Ryssland','Qatar'], answer: 2 },
        { q: 'I vilken sport används termen "birdie"?', options: ['Tennis','Golf','Bowling','Cricket'], answer: 1 },
        { q: 'Vilket land kommer Usain Bolt från?', options: ['Nigeria','Jamaica','USA','Trinidad och Tobago'], answer: 1 },
        { q: 'Vilken golfare kallas "The Golden Bear"?', options: ['Tiger Woods','Jack Nicklaus','Arnold Palmer','Phil Mickelson'], answer: 1 },
      ],
    },
    {
      id: 'regler',
      title: 'Regler & rekord',
      desc: 'Poängsystem, rekord och sportkuriosa',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Hur många poäng ger en "three-pointer" i basket?', options: ['2','3','4','1'], answer: 1 },
        { q: 'Hur många lag tävlar i Premier League?', options: ['16','18','20','22'], answer: 2 },
        { q: 'I vilket land grundades rugby?', options: ['Australien','Nya Zeeland','England','Wales'], answer: 2 },
        { q: 'Hur många spelare har ett lag i rugby union på planen?', options: ['11','13','15','18'], answer: 2 },
        { q: 'Hur ofta spelas Fotbolls-VM?', options: ['Vart 2:a år','Vart 3:e år','Vart 4:e år','Vart 5:e år'], answer: 2 },
        { q: 'Hur många set kan en herrsingelmatch i en Grand Slam-turnering som mest bli?', options: ['3','4','5','6'], answer: 2 },
        { q: 'Vilket lag har vunnit flest World Series i baseball?', options: ['Boston Red Sox','New York Yankees','LA Dodgers','Chicago Cubs'], answer: 1 },
        { q: 'Vilken är den kortaste simdistansen i OS?', options: ['25 m','50 m','100 m','200 m'], answer: 1 },
        { q: 'I vilken sport ger ett "try" 5 poäng?', options: ['Amerikansk fotboll','Rugby','Australisk fotboll','Gaelic football'], answer: 1 },
        { q: 'Hur många minuter är en period i ishockey?', options: ['15','20','25','30'], answer: 1 },
      ],
    },
    {
      id: 'expert',
      title: 'Sport-experten',
      desc: 'Rekord, historia och detaljer för de riktiga sportnördarna',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vem har flest Ballon d\'Or-priser genom tiderna?', options: ['Cristiano Ronaldo','Lionel Messi','Michel Platini','Johan Cruyff'], answer: 1 },
        { q: 'Vilket land vann den allra första fotbolls-VM 1930?', options: ['Brasilien','Argentina','Uruguay','Italien'], answer: 2 },
        { q: 'Hur många Grand Slam-titlar i singel har Serena Williams vunnit?', options: ['19','21','23','25'], answer: 2 },
        { q: 'Vilket lag har flest Champions League-titlar?', options: ['AC Milan','Bayern München','Liverpool','Real Madrid'], answer: 3 },
        { q: 'Vem innehar världsrekordet på 100 meter herrar?', options: ['Tyson Gay','Yohan Blake','Usain Bolt','Justin Gatlin'], answer: 2 },
        { q: 'Vilken stad blev 2012 den första att arrangera sommar-OS för tredje gången?', options: ['Paris','London','Los Angeles','Aten'], answer: 1 },
        { q: 'Vilket år spelade Sverige VM-final i fotboll (herrar) senast?', options: ['1958','1974','1994','2006'], answer: 0 },
        { q: 'Vem blev 1976 den förste svensk att vinna Wimbledon i herrsingel?', options: ['Björn Borg','Stefan Edberg','Mats Wilander','Thomas Enqvist'], answer: 0 },
        { q: 'Vem har flest Formel 1-VM-titlar genom tiderna (delar rekordet)?', options: ['Ayrton Senna','Michael Schumacher och Lewis Hamilton','Sebastian Vettel','Alain Prost'], answer: 1 },
        { q: 'Vilket land vann den första ishockeyturneringen i OS 1920, som också räknades som VM?', options: ['Kanada','USA','Sverige','Tjeckoslovakien'], answer: 0 },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // HISTORIA
  // ══════════════════════════════════════════════════════════
  historia: [
    {
      id: 'varldshistoria',
      title: 'Världshistoria',
      desc: 'Krig, revolutioner, uppfinnare och stora händelser',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vilket år föll Berlinmuren?', options: ['1987','1989','1991','1985'], answer: 1 },
        { q: 'Vem var den första presidenten i USA?', options: ['Abraham Lincoln','Thomas Jefferson','Benjamin Franklin','George Washington'], answer: 3 },
        { q: 'Vilket år startade andra världskriget?', options: ['1936','1938','1939','1941'], answer: 2 },
        { q: 'Vem målade Mona Lisa?', options: ['Michelangelo','Raphael','Leonardo da Vinci','Caravaggio'], answer: 2 },
        { q: 'Vilket år landade människan på månen?', options: ['1967','1968','1969','1970'], answer: 2 },
        { q: 'Under vilket krig stred Jeanne d\'Arc?', options: ['Hundraårskriget','Trettioåriga kriget','Napoleonkrigen','Nordiska kriget'], answer: 0 },
        { q: 'Vilket imperium var störst i historien (sammanhängande)?', options: ['Romarriket','Brittiska imperiet','Mongoliska imperiet','Osmanska imperiet'], answer: 2 },
        { q: 'Vem ledde den ryska revolutionen 1917?', options: ['Stalin','Trotskij','Lenin','Rasputin'], answer: 2 },
        { q: 'Vilket år byggdes Berlinmuren?', options: ['1956','1959','1961','1963'], answer: 2 },
        { q: 'Vem uppfann telefonen?', options: ['Thomas Edison','Nikola Tesla','Alexander Graham Bell','Guglielmo Marconi'], answer: 2 },
      ],
    },
    {
      id: 'modern',
      title: 'Modern Historia',
      desc: 'Från 1700-talet till idag — krig, politik och upptäckter',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vilket år grundades USA?', options: ['1774','1776','1778','1780'], answer: 1 },
        { q: 'Vad heter det skepp som sjönk på sin jungfrufärd 1912?', options: ['Lusitania','Britannic','Titanic','Olympic'], answer: 2 },
        { q: 'Vilket krig kallas "Det stora kriget"?', options: ['Första världskriget','Andra världskriget','Napoleonkrigen','Trettioåriga kriget'], answer: 0 },
        { q: 'Vilket år avskaffades slaveriet i USA?', options: ['1855','1863','1865','1870'], answer: 2 },
        { q: 'Vilket år blev Sverige medlem i EU?', options: ['1991','1993','1995','1997'], answer: 2 },
        { q: 'Vilket år avslutades Koreakriget?', options: ['1950','1951','1953','1955'], answer: 2 },
        { q: 'Vad startade den franska revolutionen symboliskt?', options: ['Stormningen av Versailles','Stormningen av Bastiljen','Girondisternas revolt','Jakobinernas revolt'], answer: 1 },
        { q: 'Vilket år grundades Förenta Nationerna?', options: ['1943','1945','1947','1950'], answer: 1 },
        { q: 'Vem var Sydafrikas förste demokratiskt valda president?', options: ['Desmond Tutu','Steve Biko','F.W. de Klerk','Nelson Mandela'], answer: 3 },
        { q: 'Vilket år hölls de omstridda olympiska spelen i Berlin?', options: ['1932','1934','1936','1938'], answer: 2 },
      ],
    },
    {
      id: 'expert',
      title: 'Historie-experten',
      desc: 'Årtal, fördrag och detaljer för de riktigt historieintresserade',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vilket år undertecknades Westfaliska freden som avslutade Trettioåriga kriget?', options: ['1618','1648','1678','1715'], answer: 1 },
        { q: 'Vilket år förlorade Sverige Finland till Ryssland?', options: ['1721','1809','1814','1917'], answer: 1 },
        { q: 'Vilket år delades Tyskland i Öst- och Västtyskland?', options: ['1945','1949','1955','1961'], answer: 1 },
        { q: 'Vem var Sveriges regent under stormaktstiden och slaget vid Poltava?', options: ['Gustav II Adolf','Karl X Gustav','Karl XII','Karl XI'], answer: 2 },
        { q: 'Vilket rike erövrade Konstantinopel 1453?', options: ['Osmanska riket','Mongoliska riket','Persiska riket','Ryska riket'], answer: 0 },
        { q: 'Vilket år skickade USA sina första stridstrupper till Vietnam, marinkåren i Da Nang?', options: ['1955','1961','1965','1968'], answer: 2 },
        { q: 'Vem myrdades i Sarajevo 1914 och utlöste första världskriget?', options: ['Tsar Nikolaj II','Ärkehertig Franz Ferdinand','Kejsar Wilhelm II','Kung Peter I'], answer: 1 },
        { q: 'Vilket forntida underverk stod i Alexandria?', options: ['Hängande trädgårdarna','Colossus av Rhodos','Fyrtornet i Alexandria','Zeusstatyn i Olympia'], answer: 2 },
        { q: 'Vilket år föll Romarriket (västra delen)?', options: ['376 e.Kr.','410 e.Kr.','476 e.Kr.','527 e.Kr.'], answer: 2 },
        { q: 'Vem ledde Sovjetunionen under Kubakrisen 1962?', options: ['Josef Stalin','Nikita Chrusjtjov','Leonid Brezjnev','Michail Gorbatjov'], answer: 1 },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // MUSIK
  // ══════════════════════════════════════════════════════════
  musik: [
    {
      id: 'klassiker',
      title: 'Musik-klassiker',
      desc: 'ABBA, Michael Jackson, Beatles och odödliga artister',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vem kallas "The King of Pop"?', options: ['Prince','Michael Jackson','Elvis Presley','David Bowie'], answer: 1 },
        { q: 'Vilket år kom Beatles till USA för första gången?', options: ['1962','1963','1964','1965'], answer: 2 },
        { q: 'Från vilket land kommer ABBA?', options: ['Norge','Finland','Danmark','Sverige'], answer: 3 },
        { q: 'Vilket instrument är Elton John mest känd för?', options: ['Gitarr','Trummor','Piano','Saxofon'], answer: 2 },
        { q: 'Vem sjunger "Rolling in the Deep"?', options: ['Taylor Swift','Rihanna','Adele','Lady Gaga'], answer: 2 },
        { q: 'Vad heter Beyoncés verkliga efternamn?', options: ['Carter','Knowles','Johnson','Williams'], answer: 1 },
        { q: 'Vilket år vann ABBA Eurovision?', options: ['1972','1974','1976','1978'], answer: 1 },
        { q: 'Vem sjunger "Shape of You"?', options: ['Justin Bieber','Sam Smith','Ed Sheeran','Harry Styles'], answer: 2 },
        { q: 'Vad kallas en grupp på fyra musiker?', options: ['Trio','Kvartett','Kvintett','Duett'], answer: 1 },
        { q: 'Hur många strängar har en vanlig fiol?', options: ['3','4','5','6'], answer: 1 },
      ],
    },
    {
      id: 'modern',
      title: 'Modern Musik',
      desc: 'Från 80-talets synth till dagens hits',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vilket år kom Michael Jacksons album "Thriller"?', options: ['1980','1982','1984','1986'], answer: 1 },
        { q: 'Vem sjunger "Someone Like You"?', options: ['Amy Winehouse','Duffy','Adele','Lana Del Rey'], answer: 2 },
        { q: 'Vad heter Lady Gagas verkliga namn?', options: ['Stefani Germanotta','Cynthia Lauper','Alecia Moore','Robyn Fenty'], answer: 0 },
        { q: 'Vilket land kommer Coldplay från?', options: ['Australien','Irland','England','Kanada'], answer: 2 },
        { q: 'Vem sjunger "Purple Rain"?', options: ['David Bowie','Prince','Jimi Hendrix','Stevie Wonder'], answer: 1 },
        { q: 'Från vilket land kommer Bob Marley?', options: ['Trinidad','Barbados','Jamaica','Haiti'], answer: 2 },
        { q: 'Vilket instrument spelar Billy Joel?', options: ['Gitarr','Trummor','Piano','Bas'], answer: 2 },
        { q: 'Vilket år upplöstes Daft Punk?', options: ['2019','2020','2021','2022'], answer: 2 },
        { q: 'Vad heter Daft Punks sista album?', options: ['Discovery','Homework','Human After All','Random Access Memories'], answer: 3 },
        { q: 'Vem sjunger "Blinding Lights"?', options: ['Drake','The Weeknd','Post Malone','Khalid'], answer: 1 },
      ],
    },
    {
      id: 'expert',
      title: 'Musik-experten',
      desc: 'Skivbolag, årtal och musikhistoriens finstilta',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vilket skivbolag grundade Berry Gordy 1959 i Detroit?', options: ['Atlantic Records','Motown','Stax Records','Columbia Records'], answer: 1 },
        { q: 'Vem producerade merparten av Michael Jacksons album "Thriller"?', options: ['Berry Gordy','Quincy Jones','Rick Rubin','Nile Rodgers'], answer: 1 },
        { q: 'Vilket år bildades Spotify?', options: ['2004','2006','2008','2010'], answer: 1 },
        { q: 'Vem skrev de flesta av ABBAs låtar tillsammans?', options: ['Agnetha och Frida','Benny och Björn','Stikkan Anderson ensam','Björn och Agnetha'], answer: 1 },
        { q: 'Vilken artist eller grupp har sålt flest skivor genom tiderna enligt de flesta uppskattningar?', options: ['Michael Jackson','The Beatles','Elvis Presley','Madonna'], answer: 1 },
        { q: 'Vad hette Freddie Mercury i verkliga livet?', options: ['Farrokh Bulsara','Fredrik Mercurius','Frederick Bulsara','Farokh Mercury'], answer: 0 },
        { q: 'Vilket år dog Elvis Presley?', options: ['1975','1977','1979','1981'], answer: 1 },
        { q: 'Jimi Hendrix var vänsterhänt. Vilken gitarrmodell vände han oftast upp och ner och spelade på?', options: ['Fender Stratocaster','Gibson Les Paul','Gibson SG','Rickenbacker 360'], answer: 0 },
        { q: 'Vem grundade skivbolaget Def Jam Recordings?', options: ['Dr. Dre och Snoop Dogg','Rick Rubin och Russell Simmons','Jay-Z och Kanye West','Puff Daddy'], answer: 1 },
        { q: 'Vilket år uppträdde Beatles för sista gången offentligt tillsammans (takkonserten)?', options: ['1966','1967','1969','1970'], answer: 2 },
      ],
    },
    {
      id: 'svaret-ar',
      title: 'Svaret är!',
      desc: 'Kategorier: ABBA · Popkungar · Hitlåtar · Instrument · Länder',
      type: 'jeopardy',
      points: [100, 200, 300, 400, 500],
      categories: [
        {
          name: 'ABBA',
          clues: [
            { answer: 'ABBA-låten som vann Eurovision 1974', question: 'Vad är Waterloo?' },
            { answer: 'Männens namn i ABBA', question: 'Vad är Benny och Björn?' },
            { answer: 'Filmen baserad på ABBAs musik', question: 'Vad är Mamma Mia?' },
            { answer: 'Året då ABBA gjorde comeback med albumet Voyage', question: 'Vad är 2021?' },
            { answer: 'ABBAs sista studioalbum innan uppehållet 1982', question: 'Vad är The Visitors?' },
          ],
        },
        {
          name: 'Popkungar',
          clues: [
            { answer: 'Musikern kallad "The King of Pop"', question: 'Vem är Michael Jackson?' },
            { answer: 'Hans mest sålda album genom tiderna', question: 'Vad är Thriller?' },
            { answer: 'Dansrörelse MJ var känd för', question: 'Vad är Moonwalken?' },
            { answer: 'Hans nöjesgods hette detta', question: 'Vad är Neverland?' },
            { answer: 'Året då Michael Jackson dog', question: 'Vad är 2009?' },
          ],
        },
        {
          name: 'Hitlåtar',
          clues: [
            { answer: 'Adeles hitlåt om att rulla i djupet', question: 'Vad är Rolling in the Deep?' },
            { answer: 'Elsas låt i Frozen', question: 'Vad är Let It Go / Släpp det fritt?' },
            { answer: 'Ed Sheerans form-låt', question: 'Vad är Shape of You?' },
            { answer: 'The Weeknds blinda ljus', question: 'Vad är Blinding Lights?' },
            { answer: 'Dolly Partons låt om en kvinna med ett oemotståndligt namn', question: 'Vad är Jolene?' },
          ],
        },
        {
          name: 'Instrument',
          clues: [
            { answer: 'Ringo Starr spelade detta i The Beatles', question: 'Vad är trummor?' },
            { answer: 'Antal strängar på en fiol', question: 'Vad är fyra?' },
            { answer: 'Instrument typiskt för country', question: 'Vad är banjo?' },
            { answer: 'Jimi Hendrix spelade detta instrument vänsterhänt', question: 'Vad är gitarr?' },
            { answer: 'Instrument med 88 tangenter', question: 'Vad är piano?' },
          ],
        },
        {
          name: 'Länder',
          clues: [
            { answer: 'ABBAs hemland', question: 'Vad är Sverige?' },
            { answer: 'Bob Marleys hemland', question: 'Vad är Jamaica?' },
            { answer: 'The Beatles hemland', question: 'Vad är England?' },
            { answer: 'Shakiras hemland', question: 'Vad är Colombia?' },
            { answer: 'BTS hemland', question: 'Vad är Sydkorea?' },
          ],
        },
      ],
    },
    {
      id: 'sangfallan',
      title: 'Sångfällan',
      desc: 'Rutor döljer en textrad ord för ord — gissa poplåten innan raden avslöjas helt!',
      type: 'sangfallan',
      songs: [
        { line: 'You are the dancing queen', song: 'Dancing Queen', artist: 'ABBA', hints: [
          'Låten kom ut på 1970-talet',
          'Bandet kommer från Sverige',
          'Den handlar om en 17-åring på dansgolvet',
          'Bandet består av två par som senare skilde sig',
          'Låten spelades först upp live inför ett kungligt bröllop',
        ] },
        { line: 'Is this the real life', song: 'Bohemian Rhapsody', artist: 'Queen', hints: [
          'Låten kom ut på 1970-talet',
          'Den är nästan sex minuter lång och har ingen vanlig refräng',
          'Bandet kommer från Storbritannien',
          'Den blandar ballad, operasektion och hårdrock i samma spår',
          'Låten låg långt över radions normala längdgräns när den släpptes',
        ] },
        { line: 'Billie Jean is not my lover', song: 'Billie Jean', artist: 'Michael Jackson', hints: [
          'Låten kom ut på 1980-talet',
          'Den har en av poppens mest ikoniska basgångar',
          'Artisten kommer från USA',
          "Artisten kallades 'The King of Pop'",
          'Låten handlar om en kvinna som påstår sig ha fått artistens barn',
          'Musikvideon var en av de första av en svart artist som fick tung rotation på en stor musikkanal',
        ] },
        { line: "Hey Jude, don't make it bad", song: 'Hey Jude', artist: 'The Beatles', hints: [
          'Låten kom ut på 1960-talet',
          "Den avslutas med en lång 'na na na'-refräng",
          'Bandet kommer från Storbritannien',
          'Den skrevs för att trösta ett barn vars föräldrar skilde sig',
          'Låten är över sju minuter lång, ovanligt för sin tid',
          'Barnet låten skrevs till var son till en av bandmedlemmarna',
        ] },
        { line: 'And I will always love you', song: 'I Will Always Love You', artist: 'Whitney Houston', hints: [
          'Låten kom ut på 1990-talet',
          'Den är en cover av en countrylåt, ursprungligen skriven av Dolly Parton',
          'Artisten kommer från USA',
          "Versionen är från soundtracket till filmen 'The Bodyguard'",
          'Artisten sjunger a cappella, utan musik, i låtens allra första sekunder',
          'Låten låg etta på topplistorna i många veckor i rad',
        ] },
        { line: 'You can stand under my umbrella', song: 'Umbrella', artist: 'Rihanna', hints: [
          'Låten kom ut på 2000-talet',
          "Den har ett upprepat 'ella ella' i refrängen",
          'Artisten kommer från Barbados',
          'Låten hade en gästrappare i originalversionen',
          'Låten handlar om att stå kvar vid någons sida, inte om väder',
          'Den vann flera stora musikpriser samma år som den släpptes',
        ] },
        { line: 'We could have had it all', song: 'Rolling in the Deep', artist: 'Adele', hints: [
          'Låten kom ut på 2010-talet',
          'Den handlar om ett bittert uppbrott',
          'Artisten kommer från Storbritannien',
          "Låten är från albumet '21', uppkallat efter artistens ålder",
          'Låten blandar soul med bluesinfluerade trummor',
          'Den blev artistens första stora internationella genombrottslåt i USA',
        ] },
        { line: "I'm in love with the shape of you", song: 'Shape of You', artist: 'Ed Sheeran', hints: [
          'Låten kom ut på 2010-talet',
          'Den var en av de mest streamade låtarna någonsin vid releasen',
          'Artisten kommer från Storbritannien',
          'Artisten är känd för att bygga låtar med enbart loop-pedal live',
          'Låten skrevs ursprungligen med tanken att en annan stor artist skulle sjunga den',
          'Refrängen bygger på en marimba-liknande melodislinga',
          'Låten låg etta i över ett dussin länder samtidigt',
          'Den var artistens mest streamade låt under flera år i rad',
        ] },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // MAT & DRYCK
  // ══════════════════════════════════════════════════════════
  mat: [
    {
      id: 'klassiker',
      title: 'Mat-klassiker',
      desc: 'Ursprung, råvaror och kökshemligheter',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vilket land är ursprungslandet för pizza?', options: ['Frankrike','Spanien','Grekland','Italien'], answer: 3 },
        { q: 'Vad rullas maki-sushi oftast in i?', options: ['Salladsblad','Nori (tång)','Rispapper','Bambublad'], answer: 1 },
        { q: 'Vilket land producerar mest kaffe?', options: ['Colombia','Etiopien','Vietnam','Brasilien'], answer: 3 },
        { q: 'Vad är huvudingrediensen i hummus?', options: ['Linser','Kikärtor','Bönor','Ärtor'], answer: 1 },
        { q: 'Från vilket land kommer Camembert-osten?', options: ['Schweiz','Holland','Frankrike','Italien'], answer: 2 },
        { q: 'Vad heter den japanska alkoholdrycken gjord på ris?', options: ['Soju','Sake','Baijiu','Mirin'], answer: 1 },
        { q: 'Vilken av dessa innehåller mest C-vitamin per 100 g?', options: ['Citron','Apelsin','Paprika','Jordgubbe'], answer: 2 },
        { q: 'Från vilket land kommer tacos ursprungligen?', options: ['Mexiko','Spanien','USA','Peru'], answer: 0 },
        { q: 'Vilken ost är känd för sina hål?', options: ['Cheddar','Brie','Emmentaler','Gouda'], answer: 2 },
        { q: 'Vad är äkta wasabi gjort av?', options: ['Peppar','Wasabiplantans rot','Ingefära','Chili'], answer: 1 },
      ],
    },
    {
      id: 'varldsmat',
      title: 'Världens kök',
      desc: 'Rätter och drycker från hela världen',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Från vilket land kommer champagne?', options: ['Italien','Spanien','Frankrike','Portugal'], answer: 2 },
        { q: 'Vad heter den spanska risrätten med skaldjur?', options: ['Paella','Risotto','Pilaf','Biriyani'], answer: 0 },
        { q: 'Från vilket land kommer Feta-osten?', options: ['Turkiet','Bulgarien','Grekland','Cypern'], answer: 2 },
        { q: 'Vad heter den mexikanska dippsåsen gjord på avokado?', options: ['Salsa','Guacamole','Queso','Pico de gallo'], answer: 1 },
        { q: 'Vilken pasta är formad som fjärilar?', options: ['Penne','Rigatoni','Farfalle','Fusilli'], answer: 2 },
        { q: 'Vad heter den tunisiska heta chilipastan?', options: ['Harissa','Sambal','Sriracha','Gochujang'], answer: 0 },
        { q: 'Från vilket land kommer Pad Thai?', options: ['Vietnam','Kina','Thailand','Indonesien'], answer: 2 },
        { q: 'Vad heter den indiska rätten gjord på linser?', options: ['Tikka Masala','Dal','Biryani','Saag'], answer: 1 },
        { q: 'I vilket land utvecklades sushi som vi känner den idag?', options: ['Korea','Kina','Japan','Thailand'], answer: 2 },
        { q: 'Vad heter den portugisiska äggkräm-tarteletten?', options: ['Churros','Pastel de nata','Flan','Crème brûlée'], answer: 1 },
      ],
    },
    {
      id: 'expert',
      title: 'Mat-experten',
      desc: 'Michelin, tekniker och råvaror för de riktiga matnördarna',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vilket land gav ut den första Michelin-guiden?', options: ['Italien','Frankrike','Spanien','Belgien'], answer: 1 },
        { q: 'Vad kallas tekniken att laga mat i vakuumförpackning i lågt och jämnt vattenbad?', options: ['Confit','Sous vide','Braisering','Blanchering'], answer: 1 },
        { q: 'Vilken svamp är en av världens dyraste råvaror och skördas ofta i Piemonte?', options: ['Kantarell','Vit tryffel','Karljohansvamp','Shiitake'], answer: 1 },
        { q: 'Vad heter processen där kött mörnas genom att hänga i kylt, kontrollerat klimat?', options: ['Dry aging','Curing','Brining','Smoking'], answer: 0 },
        { q: 'Vilket land är ursprungslandet för sojasås?', options: ['Japan','Thailand','Kina','Korea'], answer: 2 },
        { q: 'Vad kallas den femte grundsmaken utöver sött, salt, surt och beskt?', options: ['Umami','Metallisk','Fett','Astringent'], answer: 0 },
        { q: 'Vilken stad räknas som champagnedistriktets huvudort i Frankrike?', options: ['Bordeaux','Reims','Lyon','Dijon'], answer: 1 },
        { q: 'Vad är "roux" gjort av i klassiskt förhållande?', options: ['Lika delar smör och mjöl','Mest mjöl, lite smör','Mest smör, lite mjöl','Smör, mjöl och grädde'], answer: 0 },
        { q: 'Vilket land anses vara currygrytans (curry) ursprung?', options: ['Thailand','Indien','Pakistan','Bangladesh'], answer: 1 },
        { q: 'Vad kallas japansk rå fisk som skivas tunt och serveras utan ris?', options: ['Sashimi','Nigiri','Tempura','Teriyaki'], answer: 0 },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // VETENSKAP
  // ══════════════════════════════════════════════════════════
  vetenskap: [
    {
      id: 'klassiker',
      title: 'Vetenskap-klassiker',
      desc: 'Kemi, fysik, biologi och de stora upptäckterna',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vad är det kemiska tecknet för guld?', options: ['Gu','Go','Au','Ag'], answer: 2 },
        { q: 'Hur många ben har en spindel?', options: ['6','8','10','12'], answer: 1 },
        { q: 'Vilket är det hårdaste naturliga materialet?', options: ['Granit','Rubin','Diamant','Safir'], answer: 2 },
        { q: 'Vad kallas processen där växter omvandlar solljus?', options: ['Fotosyntes','Respiration','Metabolism','Osmos'], answer: 0 },
        { q: 'Hur lång tid tar ljuset från solen till jordens yta?', options: ['1 sekund','8 minuter','1 timme','24 timmar'], answer: 1 },
        { q: 'Vilket element har atomnummer 1?', options: ['Helium','Litium','Väte','Syre'], answer: 2 },
        { q: 'Vad kallas det när ett ben bryts?', options: ['Luxation','Fraktur','Stukning','Ruptur'], answer: 1 },
        { q: 'Hur många kromosompar har en människa?', options: ['21 par','23 par','25 par','46 par'], answer: 1 },
        { q: 'Vem formulerade relativitetsteorin?', options: ['Newton','Bohr','Einstein','Curie'], answer: 2 },
        { q: 'Vad är vattnets kemiska formel?', options: ['CO2','H2O2','H2O','HO'], answer: 2 },
      ],
    },
    {
      id: 'avancerat',
      title: 'Avancerad vetenskap',
      desc: 'Astronomi, kemi och biologins hemligheter',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vad är det tyngsta elementet som finns naturligt?', options: ['Bly','Uran','Guld','Kvicksilver'], answer: 1 },
        { q: 'Hur många planeter finns i solsystemet?', options: ['7','8','9','10'], answer: 1 },
        { q: 'Vad är DNA förkortning för?', options: ['Deoxyribonucleic Acid','Dynamic Nucleic Anatomy','Digital Nucleus Array','Double Nucleic Acid'], answer: 0 },
        { q: 'Vilket grundämne är flytande vid rumstemperatur (förutom kvicksilver)?', options: ['Gallium','Brom','Cesium','Francium'], answer: 1 },
        { q: 'Hur snabb är ljusets hastighet (ungefär)?', options: ['100 000 km/s','200 000 km/s','300 000 km/s','400 000 km/s'], answer: 2 },
        { q: 'Vad kallas processen när ett ämne går direkt från fast till gas?', options: ['Kondensation','Sublimering','Smältning','Avdunstning'], answer: 1 },
        { q: 'Vilken gas är vanligast i jordens atmosfär?', options: ['Syre','Koldioxid','Argon','Kväve'], answer: 3 },
        { q: 'Vilken är solsystemets största planet?', options: ['Saturnus','Jupiter','Neptunus','Uranus'], answer: 1 },
        { q: 'Vilket är människokroppens största organ?', options: ['Levern','Huden','Lungorna','Hjärnan'], answer: 1 },
        { q: 'Vilket organ producerar insulin?', options: ['Lever','Njure','Bukspottkörtel','Mjälte'], answer: 2 },
      ],
    },
    {
      id: 'expert',
      title: 'Vetenskaps-experten',
      desc: 'Kvantfysik, kemi och biologi på riktigt nördnivå',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vad heter partikeln som ger andra partiklar massa, bekräftad 2012 av CERN?', options: ['Foton','Higgsbosonen','Neutrino','Kvark'], answer: 1 },
        { q: 'Vilket grundämne har det kemiska tecknet "Fe"?', options: ['Fluor','Fosfor','Järn','Francium'], answer: 2 },
        { q: 'Vad kallas teorin om att universum expanderat från en extremt het och tät punkt?', options: ['Stringteorin','Big Bang-teorin','Multiversumteorin','Inflationsteorin'], answer: 1 },
        { q: 'Vem upptäckte penicillinet 1928?', options: ['Alexander Fleming','Louis Pasteur','Robert Koch','Joseph Lister'], answer: 0 },
        { q: 'Vad kallas processen där celler delar sig till identiska dotterceller?', options: ['Meios','Mitos','Fotosyntes','Osmos'], answer: 1 },
        { q: 'Vilken forskare formulerade evolutionsteorin genom naturligt urval?', options: ['Gregor Mendel','Charles Darwin','Louis Pasteur','Isaac Newton'], answer: 1 },
        { q: 'Vad är pH-värdet för rent vatten vid 25°C?', options: ['5','6','7','8'], answer: 2 },
        { q: 'Vilket grundämne har det kemiska tecknet "W"?', options: ['Volfram','Vanadin','Xenon','Vismut'], answer: 0 },
        { q: 'Vad kallas avståndet som motsvarar den sträcka ljus färdas på ett år?', options: ['Ljuskilometer','Ljusår','Parsek','Astronomisk enhet'], answer: 1 },
        { q: 'Vilket element har flest protoner av alla naturligt förekommande grundämnen?', options: ['Guld','Uran','Bly','Radium'], answer: 1 },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // NATUR
  // ══════════════════════════════════════════════════════════
  natur: [
    {
      id: 'djur',
      title: 'Djurens värld',
      desc: 'Rekord, beteenden och märkliga fakta från djurriket',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vilket är det största djuret på land?', options: ['Noshörning','Flodhäst','Elefant','Giraff'], answer: 2 },
        { q: 'Vilket är det snabbaste landdjuret?', options: ['Lejon','Gepard','Antilop','Häst'], answer: 1 },
        { q: 'Hur många hjärtan har en bläckfisk?', options: ['1','2','3','4'], answer: 2 },
        { q: 'Vad äter en koala för det mesta?', options: ['Bambu','Eukalyptus','Akacia','Gräs'], answer: 1 },
        { q: 'Hur länge kan en Grönlandshaj leva?', options: ['50 år','100 år','200 år','Över 400 år'], answer: 3 },
        { q: 'Vilket träd är känt för att leva längst?', options: ['Ek','Baobab','Sekvoja','Borsttall'], answer: 3 },
        { q: 'Vad kallas en grupp vargar på svenska?', options: ['Flock','Hjord','Svärm','Stim'], answer: 0 },
        { q: 'Hur många ben har en insekt?', options: ['4','6','8','10'], answer: 1 },
        { q: 'Vilket av dessa djur kan sova stående?', options: ['Häst','Katt','Hund','Gris'], answer: 0 },
        { q: 'Vilket nu levande landdjur är valarnas närmaste släkting?', options: ['Flodhäst','Elefant','Noshörning','Tapir'], answer: 0 },
      ],
    },
    {
      id: 'natur',
      title: 'Naturen & klimatet',
      desc: 'Växter, ekosystem, hav och jordens krafter',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vilken är världens största öken?', options: ['Sahara','Antarktis','Gobi','Arabiska öknen'], answer: 1 },
        { q: 'Vad kallas det triangelformade området där en flod mynnar ut?', options: ['Estuarium','Fjord','Delta','Sund'], answer: 2 },
        { q: 'Vilken fågel är den enda som kan flyga baklänges?', options: ['Kolibri','Svala','Hackspett','Tornseglare'], answer: 0 },
        { q: 'Vilket land producerar mest lönnsirap i världen?', options: ['Kanada','USA','Norge','Japan'], answer: 0 },
        { q: 'Vilket är det giftigaste landdjuret?', options: ['Kobra','Giftpilgroda','Mamba','Spindel'], answer: 1 },
        { q: 'Ungefär hur lång tid tar en plastpåse att brytas ner, enligt vanliga uppskattningar?', options: ['50 år','200 år','500 år','1000 år'], answer: 2 },
        { q: 'Vilket av dessa djur har störst hjärna i förhållande till kroppen?', options: ['Delfin','Människa','Kaskelot','Schimpans'], answer: 1 },
        { q: 'Hur många arter bin finns det ungefär i världen?', options: ['500','2 000','20 000','100 000'], answer: 2 },
        { q: 'Vad är jordens varmaste kontinent i genomsnitt?', options: ['Sydamerika','Asien','Afrika','Australien'], answer: 2 },
        { q: 'Hur djupt är Marianergraven (ungefär)?', options: ['6 km','9 km','11 km','14 km'], answer: 2 },
      ],
    },
    {
      id: 'expert',
      title: 'Natur-experten',
      desc: 'Ekosystem, arter och naturfenomen för de riktiga naturnördarna',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vad kallas en art som bara finns naturligt på en enda plats i världen?', options: ['Endemisk','Invasiv','Symbiotisk','Migrerande'], answer: 0 },
        { q: 'Vilket är det största regnskogsområdet i världen till ytan?', options: ['Kongoregnskogen','Amazonas regnskog','Sydostasiens regnskogar','Daintree'], answer: 1 },
        { q: 'Vad kallas processen där ett ekosystem gradvis förändras över tid, t.ex. en sjö som blir till skog?', options: ['Succession','Symbios','Predation','Adaption'], answer: 0 },
        { q: 'Vilket hav är det saltaste i världen?', options: ['Döda havet','Röda havet','Medelhavet','Persiska viken'], answer: 0 },
        { q: 'Vad heter världens största korallrev?', options: ['Stora barriärrevet','Mesoamerikanska barriärrevet','Ningaloorevet','Raja Ampat'], answer: 0 },
        { q: 'Vilket land har världens största regnskogsområde inom sina gränser?', options: ['Brasilien','Peru','Indonesien','Colombia'], answer: 0 },
        { q: 'Vad kallas det naturliga fenomenet norrsken vetenskapligt?', options: ['Aurora Borealis','Aurora Australis','Aurora Lumen','Aurora Nordis'], answer: 0 },
        { q: 'Vilken av dessa är inte en av jordens klimatzoner?', options: ['Tropisk','Tempererad','Polär','Vulkanisk'], answer: 3 },
        { q: 'Vad kallas relationen där båda arter gynnas av varandra, t.ex. bin och blommor?', options: ['Parasitism','Mutualism','Kommensalism','Konkurrens'], answer: 1 },
        { q: 'Vilket träd är känt för att vara jordens högsta trädart?', options: ['Douglasgran','Kustsekvoja','Eukalyptus','Mammutträd'], answer: 1 },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // GEN Z VS MILLENNIALS
  // ══════════════════════════════════════════════════════════
  genz: [
    {
      id: 'slang',
      title: 'Slang & vibes',
      desc: 'Gen Z möter Millennials — vem förstår vad?',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vad betyder "no cap"?', options: ['Man har keps på sig', 'Utan lögn / på riktigt', 'Ingen aning', 'Stoppa det där'], answer: 1 },
        { q: 'Vilket av dessa är klassisk millennial-slang?', options: ['Rizz', 'Slay', 'On fleek', 'Bussin'], answer: 2 },
        { q: 'Vad betyder "rizz"?', options: ['Att vara arg', 'Charm — förmågan att imponera på någon', 'Att vara trött', 'Att festa hårt'], answer: 1 },
        { q: '"YOLO" stod för?', options: ['You Only Live Once', 'You Obviously Love Others', 'Your Old Life Over', 'Yo Our Life\'s Okay'], answer: 0 },
        { q: 'Vad menar Gen Z när de säger att något är "bussin"?', options: ['Att det luktar illa', 'Att det är sjukt bra / gott', 'Att det är tråkigt', 'Att det är konstigt'], answer: 1 },
        { q: 'Vilket är ett Gen Z-uttryck?', options: ['Swag', 'On fleek', 'Totes adorbs', 'It\'s giving'], answer: 3 },
        { q: 'Vad betyder millennial-ordet "bae"?', options: ['Barn', 'Kille/tjej man gillar', 'Bästa kompis', 'Fiende'], answer: 1 },
        { q: 'Gen Z säger "understood the assignment" — vad menar de?', options: ['Att man förstår sin läxa', 'Att man levde upp till förväntningarna perfekt', 'Att man är skoltrött', 'Att man kopierat någon'], answer: 1 },
        { q: 'Vilket uttryck är INTE Gen Z?', options: ['Slay', 'Rizz', 'No cap', 'YOLO'], answer: 3 },
        { q: 'Vad betyder "on fleek"?', options: ['På flykt', 'Perfekt / felfritt', 'Helt slut / trött', 'Förvirrad'], answer: 1 },
      ],
    },
    {
      id: 'kultur',
      title: 'Kultur & referenser',
      desc: 'Vem minns vad — TikTok, MSN, Vine och mer',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vilken app är mest associerad med Gen Z?', options: ['MSN Messenger', 'MySpace', 'TikTok', 'Facebook'], answer: 2 },
        { q: 'Vad är "Vine"?', options: ['En Gen Z-app som finns idag', 'En kortvideoapp som lades ner 2017', 'En Spotify-funktion', 'En typ av filter på Instagram'], answer: 1 },
        { q: 'Vad betyder "lowkey"?', options: ['Lågt i volym', 'Lite grand / i hemlighet', 'Helt lugnt', 'Väldigt högt'], answer: 1 },
        { q: 'Vad är "side-eye Chloe"?', options: ['En TikTok-dansare', 'En känd meme med ett skeptiskt barn', 'En influencer', 'En Netflix-serie'], answer: 1 },
        { q: 'Millennial-kod: Vad var "MSN" för något?', options: ['Ett TV-program', 'En chattapp för datorer', 'En musiksida', 'En spelplattform'], answer: 1 },
        { q: 'Vad betyder Gen Z:s "rent free"?', options: ['Gratis hyra', 'Något man inte kan sluta tänka på', 'Att man är hemlös', 'Att man inte betalar för streamingtjänster'], answer: 1 },
        { q: 'Vad menar en millennial med "I can\'t even"?', options: ['Jag kan inte räkna jämna tal', 'Jag är så överväldigad att jag inte vet vad jag ska säga', 'Jag kan inte vara med', 'Jag förstår inte matte'], answer: 1 },
        { q: 'Vad är "NPC behaviour" enligt Gen Z?', options: ['Att spela TV-spel', 'Att bete sig robotaktigt / utan personlighet', 'Att vara sjukt bra på något', 'Att vara en influencer'], answer: 1 },
        { q: 'Vilket av dessa var en millennial-grej?', options: ['BeReal', 'Low-rise jeans på 00-talet', 'TikTok transitions', 'E-girl makeup'], answer: 1 },
        { q: 'Vad betyder "slay" enligt Gen Z?', options: ['Att döda något', 'Att prestera fantastiskt / se grym ut', 'Att vara trött', 'Att ligga och sova'], answer: 1 },
      ],
    },
    {
      id: 'expert',
      title: 'Djupdykaren',
      desc: 'Riktigt nischade referenser — bara för de mest uppkopplade',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vad betyder "gyat" i Gen Alpha/Z-slang?', options: ['Ett utrop om en stor bakdel', 'En hälsning', 'Ett avsked', 'En typ av dans'], answer: 0 },
        { q: 'Vad står förkortningen "IYKYK" för?', options: ['If You Know You Know', 'It\'s Your Kall, You Keep it', 'I Yield, Katie, You Know', 'In Your Keeping, You Know'], answer: 0 },
        { q: 'Vad betyder "delulu" i internetslang?', options: ['Väldigt glad', 'Att leva i en fantasivärld / vara i förnekelse', 'Extremt trött', 'Att vara sen till något'], answer: 1 },
        { q: 'Millennial-referens: vad var "Tamagotchi"?', options: ['En handhållen digital husdjursleksak', 'Ett tidigt MMO-spel', 'En chattapp', 'En musikspelare'], answer: 0 },
        { q: 'Vad betyder "mid" i Gen Z-slang?', options: ['Medelmåttigt / inte imponerande', 'Fantastiskt', 'Halvvägs klar', 'Mitt på dagen'], answer: 0 },
        { q: 'Vad var "MySpace Tom"?', options: ['En musikartist', 'MySpace-grundarens profil som blev allas första "vän"', 'En meme-katt', 'En tidig influencer'], answer: 1 },
        { q: 'Vad betyder "based" i internetslang?', options: ['Att stå för sina åsikter utan att bry sig om andras gillande', 'Att vara osäker', 'Att kopiera någon annan', 'Att vara ny på internet'], answer: 0 },
        { q: 'Hur långa var videoklippen på appen Vine som mest?', options: ['3 sekunder', '6 sekunder', '15 sekunder', '30 sekunder'], answer: 1 },
        { q: 'Vad betyder "npc" som slangterm om en person?', options: ['En person som agerar utan egen personlighet, som en spelfigur', 'En expert på TV-spel', 'En influencer', 'En ny medlem i en grupp'], answer: 0 },
        { q: 'Vad var poängen med appen "Yik Yak" som var populär bland millennials/tidig Gen Z?', options: ['Anonyma inlägg baserat på plats', 'Bildredigering', 'Videosamtal', 'Musikdelning'], answer: 0 },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // SCHLÄTTA
  // ══════════════════════════════════════════════════════════
  schlatta: [
    {
      id: 'lokalquiz',
      title: 'Schlätta — lokalquizet',
      desc: 'För dig som vet var Schlätta är. Och för alla andra som snart får reda på det.',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'I vilket landskap ligger Schlätta?', options: ['Småland', 'Östergötland', 'Västergötland', 'Bohuslän'], answer: 2 },
        { q: 'Vad brukar hela Västgötaslätten kallas?', options: ['Göta-Dalslätten', 'Skara-Varaslätten', 'Kinnekulleslätten', 'Mellanslätten'], answer: 1 },
        { q: 'Varför heter det egentligen "Schlätta"?', options: ['Dialektuttal av "Slätten" (Västgötaslätten)', 'Uppkallat efter en gammal lantbrukare', 'Ett danskt lånord från medeltiden', 'Efter en fabrik som låg där förr'], answer: 0 },
        { q: 'Vilken stad brukar kallas "Huvudstaden på Schlätta"?', options: ['Skövde', 'Skara', 'Falköping', 'Lidköping'], answer: 1 },
        { q: 'Vad är det som faktiskt bryter av den annars platta horisonten på Schlätta?', options: ['Höga skyskrapor', 'Vindkraftsparker', 'Platåbergen (t.ex. Billingen, Kinnekulle)', 'Gamla vattentorn'], answer: 2 },
        { q: 'Ungefär hur många invånare bor det i själva Schlätta?', options: ['Några hundra', 'Ca 15 000', 'Ca 36 000', 'Över 100 000'], answer: 0 },
        { q: 'Vad är Schlätta troligen mest känt för?', options: ['Nattlivet', 'Pariserhjulet', 'Lugnet och lantlivet', 'Internationella flygplatsen'], answer: 2 },
        { q: 'Vad räknas som Schlättas "centrum"?', options: ['Ett köpcentrum med biograf', 'Vägkorsningen med macken och bygdegården', 'Ett torg med fontän', 'Tunnelbanestationen'], answer: 1 },
        { q: 'Vad finns det troligen fler av än människor i Schlätta?', options: ['Köpcentrum', 'Kor', 'Kryssningsfartyg', 'Trebeddsvillor med pool'], answer: 1 },
      ],
    },
    {
      id: 'akta-schlattabo',
      title: 'Äkta Schlättabo',
      desc: 'Bara för de som faktiskt växt upp på Schlätta-nivå av lantlighet',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Varför stavas Schlätta med "sch" när det uttalas "Slätta"?', options: ['Ingen vet säkert — det bara blev så', 'Det är en tysk stavningsregel', 'Det är felstavat av misstag', 'Det är uppkallat efter en person som hette Sch'], answer: 0 },
        { q: 'Hur många byggnader ingår ungefär i det som kallas "Schlättas centrum"?', options: ['Över 50', '10–20', 'Under 5', 'Över 200'], answer: 2 },
        { q: 'Vad dominerar Schlättas "skyline"?', options: ['Skyskrapor', 'Silor och ett kyrktorn', 'Pariserhjul', 'Broar'], answer: 1 },
        { q: 'Vilken typ av väg är vanligast när man kör runt Schlätta?', options: ['Asfalterad motorväg', 'Grusväg', 'Gångbro', 'Cykelbana'], answer: 1 },
        { q: 'Om du säger att något är "en bit ut på landet", hur långt menar en äkta Schlättabo troligen?', options: ['Under 5 minuter', '10-20 minuter', 'En hel dagsresa', 'Utomlands'], answer: 1 },
        { q: 'Vad är troligast att man möter fler av på en landsväg vid Schlätta en vardagskväll?', options: ['Taxibilar', 'Rådjur', 'Elsparkcyklar', 'Turistbussar'], answer: 1 },
        { q: 'Vilket väder är mest "typiskt västgötskt" enligt lokal klyscha?', options: ['Ihållande snö', 'Ombytligt — sol och regn samma dag', 'Ökenvärme', 'Orkanvindar'], answer: 1 },
        { q: 'Vilket klassiskt fordon är nästan ett måste för att kalla sig en äkta Schlättabo i tonåren?', options: ['Moped', 'EPA-traktor (A-traktor)', 'Vespa', 'Fyrhjuling'], answer: 1 },
        { q: 'Vad heter platåberget som reser sig vid Skövde?', options: ['Billingen','Kinnekulle','Mösseberg','Ålleberg'], answer: 0 },
        { q: 'Vad krävs troligen mest av allt för att överleva en vinter på Schlätta?', options: ['Tålamod och bra vinterdäck', 'Palmer', 'Ett gym-kort', 'Ett pass'], answer: 0 },
        { q: 'I vilken Skaraborgsstad ligger en av Sveriges äldsta domkyrkor?', options: ['Skara','Lidköping','Falköping','Mariestad'], answer: 0 },
        { q: 'Om någon ber dig stänga "glugga", vad ska du stänga?', options: ['Dörren', 'Grinden', 'Fönstret', 'Ladan'], answer: 2 },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // TEKNIK
  // ══════════════════════════════════════════════════════════
  teknik: [
    {
      id: 'klassiker',
      title: 'Teknik-klassiker',
      desc: 'Apple, Google, Windows och teknikhistoriens milstolpar',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vilket år grundades Apple?', options: ['1974','1976','1980','1984'], answer: 1 },
        { q: 'Vad står "HTML" för?', options: ['HyperText Markup Language','HighText Machine Language','HyperText Media Language','HyperTransfer Markup Language'], answer: 0 },
        { q: 'Vilket år lanserades den första iPhone?', options: ['2005','2006','2007','2008'], answer: 2 },
        { q: 'Vad heter Elon Musks rymdbolag?', options: ['Blue Origin','Virgin Galactic','Boeing','SpaceX'], answer: 3 },
        { q: 'Vad är en "bug" i datorsammanhang?', options: ['Ett virus','Ett programmeringsfel','En hårdvaruskada','En lösenordsstöld'], answer: 1 },
        { q: 'Vilket programmeringsspråk uppfanns av Guido van Rossum?', options: ['Java','C++','Python','Ruby'], answer: 2 },
        { q: 'Vilket år lanserades Google?', options: ['1996','1998','2000','2002'], answer: 1 },
        { q: 'Vilket företag skapade Windows?', options: ['Apple','IBM','Microsoft','Intel'], answer: 2 },
        { q: 'Vad är ett LAN?', options: ['Lokalt nätverk','Globalt nätverk','Trådlöst nätverk','Molnnätverk'], answer: 0 },
        { q: 'Vad kallas ett program som skriver sig självt in i andra program?', options: ['Trojan','Mask','Virus','Spyware'], answer: 2 },
      ],
    },
    {
      id: 'modern',
      title: 'Modern Teknik',
      desc: 'AI, sociala medier och framtidens teknologi',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vad är det binära talsystemets bas?', options: ['2','8','10','16'], answer: 0 },
        { q: 'Vilket år lanserades Twitter?', options: ['2004','2006','2008','2010'], answer: 1 },
        { q: 'Vilket år grundades Facebook?', options: ['2002','2003','2004','2005'], answer: 2 },
        { q: 'Vad säger Moores lag?', options: ['Processorer blir dubbelt så snabba varje år','Antalet transistorer på ett chip fördubblas ungefär vartannat år','Minnespriser halveras varje år','Internettrafiken fördubblas var tredje år'], answer: 1 },
        { q: 'Vilket programmeringsspråk används mest på klientsidan av webben?', options: ['Python','Java','JavaScript','PHP'], answer: 2 },
        { q: 'Vad står "AI" för?', options: ['Automatic Intelligence','Artificial Intelligence','Advanced Interface','Algorithmic Input'], answer: 1 },
        { q: 'Från vilket land kommer TikTok?', options: ['Japan','Sydkorea','USA','Kina'], answer: 3 },
        { q: 'Vad kallas en miljarddels sekund inom datorer?', options: ['Mikrosekund','Millisekund','Nanosekund','Pikosekund'], answer: 2 },
        { q: 'Vem grundade Tesla?', options: ['Enbart Elon Musk','Martin Eberhard och Marc Tarpenning','Jeff Bezos','Bill Gates'], answer: 1 },
        { q: 'Vilket år kom ChatGPT?', options: ['2020','2021','2022','2023'], answer: 2 },
      ],
    },
    {
      id: 'expert',
      title: 'Teknik-experten',
      desc: 'Grundare, protokoll och detaljer för de riktiga tech-nördarna',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vad står förkortningen "HTTP" för?', options: ['HyperText Transfer Protocol', 'High Transfer Text Protocol', 'HyperText Transmission Process', 'Home Tool Transfer Protocol'], answer: 0 },
        { q: 'Vem grundade Linux-kärnan?', options: ['Bill Gates', 'Linus Torvalds', 'Dennis Ritchie', 'Richard Stallman'], answer: 1 },
        { q: 'Vilket år grundades Amazon?', options: ['1993', '1994', '1995', '1996'], answer: 1 },
        { q: 'Vad kallas den första allmänt kända datorn som räknas som en av de första elektroniska datorerna (1940-talet)?', options: ['UNIVAC', 'ENIAC', 'Colossus', 'Z3'], answer: 1 },
        { q: 'Vem räknas som världens första programmerare, för sitt arbete med Charles Babbages analytiska maskin?', options: ['Ada Lovelace','Grace Hopper','Alan Turing','Charles Babbage'], answer: 0 },
        { q: 'Vem grundade Microsoft tillsammans med Bill Gates?', options: ['Steve Jobs', 'Paul Allen', 'Steve Ballmer', 'Larry Ellison'], answer: 1 },
        { q: 'Vilket år lanserade Apple den första Macintosh-datorn?', options: ['1981', '1984', '1987', '1990'], answer: 1 },
        { q: 'Vad kallas praxisen att lura användare att lämna ut känslig information via falska mejl/sidor?', options: ['Spoofing', 'Phishing', 'Hacking', 'Cracking'], answer: 1 },
        { q: 'Vilket företag utvecklade programmeringsspråket Java?', options: ['Microsoft', 'IBM', 'Sun Microsystems', 'Oracle'], answer: 2 },
        { q: 'Vad betyder förkortningen "URL"?', options: ['Universal Resource Locator', 'Uniform Resource Locator', 'Unified Reference Link', 'Universal Reference Locator'], answer: 1 },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // 80- & 90-TAL
  // ══════════════════════════════════════════════════════════
  retro: [
    {
      id: 'klassiker',
      title: '80- och 90-talsklassiker',
      desc: 'Musik, filmer och prylar alla känner igen',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vilket företag lanserade spelkonsolen NES 1985?', options: ['Sega', 'Nintendo', 'Atari', 'Sony'], answer: 1 },
        { q: 'Vem gav ut albumet "Thriller"?', options: ['Prince', 'Michael Jackson', 'Stevie Wonder', 'Lionel Richie'], answer: 1 },
        { q: 'Vilken Spielberg-film om dinosaurier kom 1993?', options: ['Jurassic Park', 'King Kong', 'Godzilla', 'The Lost World'], answer: 0 },
        { q: 'Vilken sitcom om sex vänner i New York hade premiär 1994?', options: ['Seinfeld', 'Friends', 'Frasier', 'Cheers'], answer: 1 },
        { q: 'Vilket företag lanserade Game Boy 1989?', options: ['Sega', 'Sony', 'Nintendo', 'Atari'], answer: 2 },
        { q: 'Vilken filmserie om tidsresor med en DeLorean-bil startade 1985?', options: ['Tillbaka till framtiden', 'Terminator', 'Matrix', 'Men in Black'], answer: 0 },
        { q: 'Vilket svenskt band hade stora hits internationellt på 90-talet med bland annat "All That She Wants"?', options: ['Roxette', 'Ace of Base', 'Europe', 'The Cardigans'], answer: 1 },
        { q: 'Vilken tv-serie med Will Smith handlar om en kille från Philadelphia som flyttar till en rik familj?', options: ['The Fresh Prince of Bel-Air', 'Full House', 'Family Matters', 'Saved by the Bell'], answer: 0 },
        { q: 'Vilken tecknad TV-serie om familjen Simpson hade premiär 1989?', options: ['Familjen Flinta', 'Simpsons', 'South Park', 'King of the Hill'], answer: 1 },
        { q: 'Vilket pusselspel i kubform blev en stor trend på 80-talet?', options: ["Rubik's kub", 'Tetris', 'Jenga', 'Puzzle Ball'], answer: 0 },
      ],
    },
    {
      id: 'nostalgi',
      title: 'Nittiotalsnostalgi',
      desc: 'Prylar, artister och tv-serier från en svunnen tid',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vilken bärbar kassettspelare från Sony blev en symbol för 80-talet?', options: ['Discman', 'Walkman', 'Boombox', 'MiniDisc'], answer: 1 },
        { q: 'Vilket år vann Carola Eurovision med "Fångad av en stormvind"?', options: ['1988','1991','1993','1995'], answer: 1 },
        { q: 'Vilken Tom Cruise-film om jaktflygare kom 1986?', options: ['Top Gun', 'Days of Thunder', 'A Few Good Men', 'Rain Man'], answer: 0 },
        { q: 'Från vilket land kommer leksaken/appen Tamagotchi?', options: ['Kina', 'Sydkorea', 'Japan', 'USA'], answer: 2 },
        { q: 'Vem sjunger "Like a Virgin"?', options: ['Cyndi Lauper', 'Madonna', 'Whitney Houston', 'Tina Turner'], answer: 1 },
        { q: 'Vilket år kom filmen Titanic med Leonardo DiCaprio och Kate Winslet?', options: ['1995', '1996', '1997', '1998'], answer: 2 },
        { q: 'Vilken TV-serie handlar om FBI-agenterna Mulder och Scully som utreder övernaturliga fall?', options: ['Arkiv X', 'Twin Peaks', 'Millennium', 'The Outer Limits'], answer: 0 },
        { q: 'Vilket spelbolag skapade Super Mario?', options: ['Sega', 'Capcom', 'Nintendo', 'Konami'], answer: 2 },
        { q: 'Vilket år blev World Wide Web tillgängligt för allmänheten?', options: ['1989', '1991', '1993', '1995'], answer: 1 },
        { q: 'Vilket gäng pizzaälskande ninjasköldpaddor var enormt populärt på 90-talet?', options: ['Teenage Mutant Ninja Turtles', 'Biker Mice from Mars', 'Street Sharks', 'Extreme Dinosaurs'], answer: 0 },
      ],
    },
    {
      id: 'experten',
      title: 'Retro-experten',
      desc: 'Årtal, prylar och detaljer för de riktiga 80/90-talsnördarna',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vilket år grundades musikkanalen MTV?', options: ['1979', '1981', '1983', '1985'], answer: 1 },
        { q: 'Vilken var den första kommersiellt tillgängliga mobiltelefonen, lanserad 1983?', options: ['Nokia Cityman', 'Motorola DynaTAC', 'Ericsson Hotline', 'Motorola StarTAC'], answer: 1 },
        { q: 'Vilket arkadspel med en gul figur som äter prickar och undviker spöken lanserades 1980?', options: ['Donkey Kong', 'Pac-Man', 'Space Invaders', 'Frogger'], answer: 1 },
        { q: 'Vilket år upplöstes Sovjetunionen?', options: ['1989', '1990', '1991', '1992'], answer: 2 },
        { q: 'Vilket skomärke blev ikoniskt på 80-talet tack vare Michael Jordan?', options: ['Air Jordan (Nike)', 'Reebok Pump', 'Adidas Torsion', 'Puma Suede'], answer: 0 },
        { q: 'Vilket spel följde med i lådan när den första Game Boyn lanserades 1989?', options: ['Super Mario Land', 'Tetris', 'Pokémon Red', 'Dr. Mario'], answer: 1 },
        { q: 'Vilken webbläsare dominerade mitten av 90-talet innan Internet Explorer tog över?', options: ['Netscape Navigator','Firefox','Google Chrome','Safari'], answer: 0 },
        { q: 'Vilket år arrangerades de första "Extreme Games" (senare X Games)?', options: ['1993', '1995', '1997', '1999'], answer: 1 },
        { q: 'Vilket svenskt rockband låg bakom hitlåten "The Final Countdown" (1986)?', options: ['Roxette', 'Europe', 'Ace of Base', 'Yngwie Malmsteen'], answer: 1 },
        { q: 'Vad hette Nirvana-albumet från 1991 som blev grunge-genombrottet?', options: ['In Utero', 'Bleach', 'Nevermind', 'MTV Unplugged in New York'], answer: 2 },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // DAMER VS GUBBAR
  // ══════════════════════════════════════════════════════════
  damer_gubbar: [
    {
      id: 'uppvarmning',
      title: 'Verktyg & Skönhet',
      desc: 'Blandade frågor om bilar, verktyg, smink och mode — ingen kommer undan',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vilket verktyg använder man för att skruva i en skruv?', options: ['Skiftnyckel', 'Skruvmejsel', 'Hammare', 'Tång'], answer: 1 },
        { q: 'Vilket märke tillverkar bilmodellen "Golf"?', options: ['Volkswagen', 'Volvo', 'Ford', 'Opel'], answer: 0 },
        { q: 'Vilket smink används för att göra ögonfransarna mörkare och längre?', options: ['Mascara', 'Concealer', 'Highlighter', 'Primer'], answer: 0 },
        { q: 'Vilket modehus skapade den klassiska "little black dress"?', options: ['Chanel', 'Gucci', 'Prada', 'Versace'], answer: 0 },
        { q: 'Hur många hjul rullar en vanlig personbil på?', options: ['3', '4', '5', '6'], answer: 1 },
        { q: 'Vilket verktyg använder man för att se om något hänger rakt?', options: ['Vattenpass', 'Tumstock', 'Skruvdragare', 'Hammare'], answer: 0 },
        { q: 'Vilken doftfamilj beskrivs oftast som "blommig"?', options: ['Floral', 'Oriental', 'Citrus', 'Träig'], answer: 0 },
        { q: 'Vilken årlig biltävling körs på gatorna i Monaco?', options: ['Monaco Grand Prix', 'Monaco Rally', 'Monaco Cup', 'Monaco Marathon'], answer: 0 },
        { q: 'Vilken sport spelas med klubbor på en bana med 18 hål?', options: ['Golf', 'Krocket', 'Boule', 'Tennis'], answer: 0 },
        { q: 'Vad heter den klassiska handväskan från Hermès, uppkallad efter en brittisk skådespelerska?', options: ['Birkin', 'Kelly', 'Chanel 2.55', 'Lady Dior'], answer: 0 },
      ],
    },
    {
      id: 'pubniva',
      title: 'Motorer & Modehus',
      desc: 'Lite kluringare — teknik, bilmärken, skönhetsrutiner och designers',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vilket år lanserades den första iPhone?', options: ['2005', '2007', '2009', '2010'], answer: 1 },
        { q: 'Från vilket land kommer den populära "10-stegsrutinen" inom hudvård?', options: ['Sydkorea', 'Japan', 'Frankrike', 'USA'], answer: 0 },
        { q: 'Hur många hästkrafter har en vanlig bensindriven gräsklippare ungefär?', options: ['1-2 hk', '3-6 hk', '10-15 hk', '20-25 hk'], answer: 1 },
        { q: 'Vilket modehus har dubbla C som logotyp?', options: ['Chanel', 'Dior', 'YSL', 'Gucci'], answer: 0 },
        { q: 'Vilken biltillverkare gör modellen "Mustang"?', options: ['Ford', 'Chevrolet', 'Dodge', 'Chrysler'], answer: 0 },
        { q: 'Vad kallas sminktekniken som ger ansiktet en smalare, mer konturerad form?', options: ['Contouring', 'Baking', 'Strobing', 'Highlighting'], answer: 0 },
        { q: 'Vilket verktyg mäter elektrisk spänning?', options: ['Voltmeter', 'Amperemeter', 'Barometer', 'Termometer'], answer: 0 },
        { q: 'Vilken designer skapade "New Look" som förnyade kvinnomode efter andra världskriget?', options: ['Christian Dior', 'Coco Chanel', 'Yves Saint Laurent', 'Giorgio Armani'], answer: 0 },
        { q: 'Vad står förkortningen "SUV" för?', options: ['Sport Utility Vehicle', 'Super Utility Van', 'Standard Urban Vehicle', 'Sport Under Vehicle'], answer: 0 },
        { q: 'Vilket år grundades kosmetikmärket MAC?', options: ['1975', '1984', '1991', '1999'], answer: 1 },
      ],
    },
    {
      id: 'quizmastare',
      title: 'Experten på båda sidor',
      desc: 'För dig som kan både motorer och modehistoria på djupet',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vad står förkortningen "ABS" för i bilsammanhang?', options: ['Anti-lock Braking System', 'Automatic Brake Sensor', 'Advanced Body Structure', 'Automatic Balance System'], answer: 0 },
        { q: 'Vem grundade modehuset Chanel?', options: ['Coco Chanel', 'Elsa Schiaparelli', 'Madeleine Vionnet', 'Jeanne Lanvin'], answer: 0 },
        { q: 'Vilket år lanserade Dior parfymen "J\'adore"?', options: ['1985', '1999', '2005', '2010'], answer: 1 },
        { q: 'Vilken finsk förare vann F1-VM 1982?', options: ['Keke Rosberg', 'Alain Prost', 'Niki Lauda', 'Nelson Piquet'], answer: 0 },
        { q: 'Vilket år grundades kosmetikföretaget Estée Lauder?', options: ['1936', '1946', '1956', '1966'], answer: 1 },
        { q: 'Vilket instrument i en bil visar motorns varvtal?', options: ['Varvräknare', 'Hastighetsmätare', 'Bränslemätare', 'Oljetrycksmätare'], answer: 0 },
        { q: 'Vem designade den ikoniska klänningen Audrey Hepburn bar i "Breakfast at Tiffany\'s"?', options: ['Hubert de Givenchy', 'Coco Chanel', 'Christian Dior', 'Yves Saint Laurent'], answer: 0 },
        { q: 'Hur många cylindrar har en klassisk Volvo "fem-a"-motor?', options: ['4', '5', '6', '8'], answer: 1 },
        { q: 'Vilket år lanserade Chanel den klassiska parfymen "No. 5"?', options: ['1911', '1921', '1931', '1941'], answer: 1 },
        { q: 'Vad kallas det när man byter ut hjulen på en bil för att anpassa dem efter säsong?', options: ['Däckbyte', 'Boost', 'Tuning', 'Justering'], answer: 0 },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // DEJT & DATING
  // ══════════════════════════════════════════════════════════
  dejt: [
    {
      id: 'forsta-dejten',
      title: 'Första dejten',
      desc: 'Roliga frågor om vad man faktiskt pratar om (och borde undvika) på en första dejt',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vilken är en klassisk "säker" isbrytarfråga på en första dejt?', options: ['Vad gör du helst en ledig helg?', 'Vad var ditt värsta ex mest känt för?', 'Hur mycket tjänar du i månaden?', 'Vad väger du?'], answer: 0 },
        { q: 'Vad brukar dejtingexperter säga är det bästa sättet att öppna konversationen?', options: ['Prata om vädret i tio minuter', 'Ställa en öppen fråga om personen', 'Berätta hela din CV', 'Sitta tyst och vänta'], answer: 1 },
        { q: 'Vilken fråga räknas som en klassisk "red flag-detektor" på en dejt?', options: ['Hur är din relation med din familj?', 'Vilken är din favoritfärg?', 'Vad åt du till frukost?', 'Vilket väder gillar du bäst?'], answer: 0 },
        { q: 'Enligt gammal dejtetikett — vem brukar traditionellt föreslå var man ska ses på en första dejt?', options: ['Den som bjöd in', 'Google Maps', 'Restaurangen väljer själv', 'Man möts bara på gatan'], answer: 0 },
        { q: 'Vilken fråga är en klassisk "go-to" för att bryta pinsam tystnad på en dejt?', options: ['Vad är din bästa pinsamma historia?', 'Kan du periodiska systemet utantill?', 'Hur många ex har du haft?', 'Vad tycker du om deklarationsblanketter?'], answer: 0 },
        { q: 'Vilken fråga används ofta för att se om ni har samma humor?', options: ['Vad är det roligaste som hänt dig?', 'Vad har du i lön?', 'Hur gammal är din mamma?', 'Vad är ditt personnummer?'], answer: 0 },
        { q: 'Vilken aktivitet räknas som en klassisk "lågstress"-förstadejt?', options: ['Fika på ett kafé', 'Bungyjump', 'Skattedeklaration ihop', 'Springa ett maraton'], answer: 0 },
        { q: 'Vad avråder de flesta dejtingexperter från att prata för mycket om på en första dejt?', options: ['Sina exälskare', 'Sina hobbyer', 'Sin favoritmat', 'Sina husdjur'], answer: 0 },
        { q: 'Vilken fråga är en klassiker för att ta reda på någons framtidsplaner utan att låta för seriös?', options: ['Vad drömmer du om att göra om fem år?', 'Vill du gifta dig med mig?', 'Hur ser ditt testamente ut?', 'Vad är din kreditvärdighet?'], answer: 0 },
        { q: 'Vad säger dejtingexperter ofta är ett bra tecken på att en första dejt går bra?', options: ['Ni tappar tidsuppfattningen', 'Ni kollar klockan var femte minut', 'Ni pratar bara om jobbet', 'Ingen av er ler'], answer: 0 },
      ],
    },
    {
      id: 'andra-dejten',
      title: 'Dejtingjargong',
      desc: 'Begrepp och historia från dejtingens värld',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vilket svenskt TV-program handlar om en bonde som söker kärlek?', options: ['Bonde söker fru', 'Sommar med Ernst', 'Allsång på Skansen', 'Idol'], answer: 0 },
        { q: 'Vad kallas det när någon överöser dig med romantik och uppmärksamhet i början för att snabbt vinna ditt förtroende?', options: ['Love bombing', 'Ghosting', 'Benching', 'Breadcrumbing'], answer: 0 },
        { q: 'Vilket år lanserades appen Tinder?', options: ['2010', '2012', '2014', '2016'], answer: 1 },
        { q: 'Vad kallas det när någon låtsas vara en annan person online, ofta med stulna bilder?', options: ['Catfishing', 'Ghosting', 'Phishing', 'Trolling'], answer: 0 },
        { q: 'I vilket land uppfanns konceptet "speed dating" på 1990-talet?', options: ['USA', 'Storbritannien', 'Frankrike', 'Israel'], answer: 0 },
        { q: 'Vad kallas det att hålla kvar någon som "reserv" utan att vilja committa på riktigt?', options: ['Benching', 'Ghosting', 'Breadcrumbing', 'Orbiting'], answer: 0 },
        { q: 'Vad heter det klassiska konceptet "blind date" på svenska?', options: ['Blind dejt', 'Snabbträff', 'Hemlig träff', 'Mörk dejt'], answer: 0 },
        { q: 'Vilken dejtingapp är särskilt populär bland homosexuella män?', options: ['Grindr', 'Tinder', 'Bumble', 'Hinge'], answer: 0 },
        { q: 'Vad kallas det att gilla-markera någons inlägg utan att faktiskt prata med personen, för att hålla sig "top of mind"?', options: ['Orbiting', 'Benching', 'Ghosting', 'Zombieing'], answer: 0 },
        { q: 'Vilket år grundades en av de första stora dejtingsajterna online, Match.com?', options: ['1993', '1995', '1997', '1999'], answer: 1 },
      ],
    },
    {
      id: 'tredje-dejten',
      title: 'Kärlekens experter',
      desc: 'Forskning, psykologi och obskyr dejtinghistoria',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vad kallas det när en person som "ghostat" dig plötsligt dyker upp igen som om inget hänt?', options: ['Zombieing', 'Benching', 'Orbiting', 'Breadcrumbing'], answer: 0 },
        { q: 'Vem skrev boken om "de fem kärleksspråken"?', options: ['Gary Chapman', 'John Gottman', 'Esther Perel', 'Helen Fisher'], answer: 0 },
        { q: 'Enligt forskaren Helen Fisher, hur många grundläggande hjärnsystem är kopplade till kärlek och parbildning?', options: ['2', '3', '4', '5'], answer: 1 },
        { q: 'Vad kallas ett förhållande som inte är officiellt exklusivt, ofta innan man "sätter en etikett" på det?', options: ['Talking stage', 'Situationship', 'Friend zone', 'Soft launch'], answer: 1 },
        { q: 'Vad kallas det att diskret börja visa upp en ny partner på sociala medier utan att avslöja hela relationen på en gång?', options: ['Soft launch', 'Hard launch', 'Love bombing', 'Breadcrumbing'], answer: 0 },
        { q: 'Vilken forskare är känd för sitt arbete om "de fyra ryttarna" som förutsäger skilsmässa?', options: ['John Gottman', 'Gary Chapman', 'Esther Perel', 'Sue Johnson'], answer: 0 },
        { q: 'Vad kallas en trygg anknytningsstil i relationer, enligt bindningsteorin?', options: ['Secure attachment', 'Anxious attachment', 'Avoidant attachment', 'Disorganized attachment'], answer: 0 },
        { q: 'Vilket år lanserades appen Bumble, känd för att kvinnor måste skicka första meddelandet?', options: ['2012', '2014', '2016', '2018'], answer: 1 },
        { q: 'Vad kallas en relation som mest hålls igång via sms/meddelanden utan fysiska träffar?', options: ['Textationship', 'Situationship', 'Ghosting', 'Benching'], answer: 0 },
        { q: 'I vilken stad utspelar sig Shakespeares Romeo och Julia?', options: ['Verona','Venedig','Florens','Padua'], answer: 0 },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // DETTA BÖR DU VETA
  // ══════════════════════════════════════════════════════════
  livskunskap: [
    {
      id: 'grunder',
      title: 'Vardagskoll',
      desc: 'Sånt alla vuxna borde veta om vardagen i Sverige',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vilket nummer ringer man vid nödsituationer i Sverige?', options: ['112', '911', '110', '100'], answer: 0 },
        { q: 'Hur många procent moms är den vanligaste momssatsen i Sverige?', options: ['6%', '12%', '25%', '30%'], answer: 2 },
        { q: 'Vid vilken ålder får man rösta i svenska val?', options: ['16 år', '18 år', '20 år', '21 år'], answer: 1 },
        { q: 'Vad heter myndigheten som hanterar skatter i Sverige?', options: ['Skatteverket', 'Försäkringskassan', 'Kronofogden', 'Bolagsverket'], answer: 0 },
        { q: 'Hur lång är den lagstadgade minsta uppsägningstiden vid en tillsvidareanställning från start?', options: ['2 veckor', '1 månad', '2 månader', '3 månader'], answer: 1 },
        { q: 'Vad bör man alltid göra innan man kör iväg med bilen?', options: ['Sätta på bilbälte', 'Starta radion', 'Ringa ett samtal', 'Äta en smörgås'], answer: 0 },
        { q: 'Vilken myndighet ansvarar för sjukpenning och föräldrapenning i Sverige?', options: ['Försäkringskassan', 'Skatteverket', 'Arbetsförmedlingen', 'Kronofogden'], answer: 0 },
        { q: 'Hur länge gäller normalt ångerrätten vid köp online inom EU?', options: ['7 dagar', '14 dagar', '30 dagar', '60 dagar'], answer: 1 },
        { q: 'Vad heter det statliga bolag som har ensamrätt att sälja starksprit, vin och starköl i butik?', options: ['Systembolaget', 'ICA', 'Alkobolaget', 'Vinmonopolet'], answer: 0 },
        { q: 'Vilken är åldersgränsen för att köpa folköl i en vanlig livsmedelsbutik i Sverige?', options: ['16 år', '18 år', '20 år', '21 år'], answer: 1 },
      ],
    },
    {
      id: 'vuxenliv',
      title: 'Vuxenkunskap',
      desc: 'Lite kluringare — ekonomi, rättigheter och första hjälpen',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Hur stor kontantinsats krävs minst vid bostadsköp i Sverige sedan april 2026?', options: ['5%', '10%', '15%', '20%'], answer: 1 },
        { q: 'Vad heter den svenska lagen som skyddar konsumenter vid köp av varor och tjänster?', options: ['Konsumentköplagen', 'Avtalslagen', 'Skadeståndslagen', 'Marknadsföringslagen'], answer: 0 },
        { q: 'Hur många semesterdagar har man minst rätt till per år enligt svensk semesterlag?', options: ['20', '25', '28', '30'], answer: 1 },
        { q: 'Vilken myndighet driver in obetalda skulder i Sverige?', options: ['Kronofogden', 'Skatteverket', 'Inkasso AB', 'Konsumentverket'], answer: 0 },
        { q: 'Hur lång är den lagstadgade minsta uppsägningstiden från arbetsgivaren efter 10 års anställning?', options: ['3 månader', '4 månader', '5 månader', '6 månader'], answer: 3 },
        { q: 'Hur mycket statlig inkomstskatt betalar man ungefär utöver kommunalskatten, om man tjänar över brytpunkten?', options: ['20%', '25%', '30%', '35%'], answer: 0 },
        { q: 'Vad heter principen som ger dig rätt att vandra och plocka bär på annans mark i Sverige?', options: ['Allemansrätten', 'Strandskyddet', 'Naturvårdslagen', 'Friluftslagen'], answer: 0 },
        { q: 'Hur länge sparas normalt en betalningsanmärkning hos en privatperson i Sverige?', options: ['1 år', '3 år', '5 år', '10 år'], answer: 1 },
        { q: 'Vad bör man göra först vid ett misstänkt hjärtstopp, innan HLR påbörjas?', options: ['Ringa 112 och larma', 'Ge personen vatten', 'Vänta och se', 'Flytta personen långt bort'], answer: 0 },
        { q: 'Hur ofta rekommenderas det att man byter batterier i brandvarnaren?', options: ['Varje halvår', 'En gång om året', 'Vartannat år', 'Var femte år'], answer: 1 },
      ],
    },
    {
      id: 'expertliv',
      title: 'Livets finstilta',
      desc: 'För dig som vill kunna paragraferna också',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Hur många år är preskriptionstiden för en vanlig skuld mot en konsument i Sverige?', options: ['2 år', '3 år', '5 år', '10 år'], answer: 1 },
        { q: 'Vad kallas lagen som ger dig ångerrätt vid köp som gjorts utanför ordinarie affärslokal, t.ex. dörrknackning?', options: ['Distansavtalslagen', 'Konsumentköplagen', 'Hemförsäljningslagen', 'Avtalslagen'], answer: 0 },
        { q: 'Ungefär hur hög var brytpunkten för statlig skatt i Sverige (årsinkomst) 2024?', options: ['ca 400 000 kr', 'ca 615 000 kr', 'ca 800 000 kr', 'ca 1 000 000 kr'], answer: 1 },
        { q: 'Vad heter principen inom avtalsrätt som innebär att avtal ska hållas?', options: ['Pacta sunt servanda', 'Caveat emptor', 'Force majeure', 'Bona fide'], answer: 0 },
        { q: 'Hur många år tar det innan en skuld mellan två företag preskriberas, om inget avbryter preskriptionen?', options: ['3 år', '5 år', '10 år', '15 år'], answer: 2 },
        { q: 'Vilken balk i svensk lag innehåller reglerna om hyra av bostad, den så kallade "hyreslagen"?', options: ['Jordabalken', 'Skuldebrevslagen', 'Föräldrabalken', 'Brottsbalken'], answer: 0 },
        { q: 'Hur stor är insättningsgarantin per person och bank i Sverige sedan 2026?', options: ['500 000 kr', '950 000 kr', '1 150 000 kr', '2 000 000 kr'], answer: 2 },
        { q: 'Vilken myndighet utfärdar svenska pass?', options: ['Polisen', 'Skatteverket', 'Migrationsverket', 'Länsstyrelsen'], answer: 0 },
        { q: 'Hur många dagar med föräldrapenning har föräldrar rätt till sammanlagt per barn i Sverige?', options: ['390 dagar', '420 dagar', '480 dagar', '540 dagar'], answer: 2 },
        { q: 'Vad kallas rätten att använda våld för att avvärja ett pågående angrepp mot sig själv eller någon annan?', options: ['Nödvärn','Nödrätt','Envarsgripande','Laga befogenhet'], answer: 0 },
      ],
    },
  ],

  // ══════════════════════════════════════════════════════════
  // VEM SA DET?
  // ══════════════════════════════════════════════════════════
  citat: [
    {
      id: 'kanda-repliker',
      title: 'Kända repliker',
      desc: 'Klassiska citat från film och historia — vem sa det?',
      type: 'quiz',
      difficulty: 'lätt',
      questions: [
        { q: 'Vem sa "I have a dream"?', options: ['Martin Luther King Jr.', 'Nelson Mandela', 'Barack Obama', 'Malcolm X'], answer: 0 },
        { q: 'Vem sa (enligt legenden) "Houston, we have a problem"?', options: ['Jim Lovell', 'Neil Armstrong', 'Buzz Aldrin', 'John Glenn'], answer: 0 },
        { q: 'Vilken karaktär förknippas med repliken "Elementärt, min käre Watson"?', options: ['Sherlock Holmes', 'Hercule Poirot', 'Miss Marple', 'Dr. Watson'], answer: 0 },
        { q: 'Vem sa "I\'ll be back" i filmen Terminator?', options: ['Arnold Schwarzenegger', 'Sylvester Stallone', 'Bruce Willis', 'Jean-Claude Van Damme'], answer: 0 },
        { q: 'Vem sa "Ask not what your country can do for you"?', options: ['John F. Kennedy', 'Ronald Reagan', 'Richard Nixon', 'Bill Clinton'], answer: 0 },
        { q: 'Vem sa "That\'s one small step for man, one giant leap for mankind"?', options: ['Neil Armstrong', 'Buzz Aldrin', 'Michael Collins', 'Yuri Gagarin'], answer: 0 },
        { q: 'Vem säger repliken "Show me the money!" i filmen Jerry Maguire?', options: ['Tom Cruise (Jerry)', 'Cuba Gooding Jr. (Rod)', 'Renée Zellweger', 'Brad Pitt'], answer: 1 },
        { q: 'Vem säger "Jag är kungen på världen!" i Titanic?', options: ['Leonardo DiCaprio (Jack)', 'Kate Winslet (Rose)', 'Billy Zane', 'Kathy Bates'], answer: 0 },
        { q: 'Vilken karaktär säger "Life is like a box of chocolates"?', options: ['Forrest Gump', 'Rocky Balboa', 'Jack Sparrow', 'Marty McFly'], answer: 0 },
        { q: 'Vem skrev repliken "To be or not to be, that is the question"?', options: ['William Shakespeare', 'Christopher Marlowe', 'Charles Dickens', 'Oscar Wilde'], answer: 0 },
      ],
    },
    {
      id: 'historiska-citat',
      title: 'Historiska citat',
      desc: 'Ledare, boxare och gudfäder — kluringare attribueringar',
      type: 'quiz',
      difficulty: 'mellan',
      questions: [
        { q: 'Vem sa "Blood, toil, tears and sweat" som brittisk premiärminister under andra världskriget?', options: ['Winston Churchill', 'Neville Chamberlain', 'Margaret Thatcher', 'Tony Blair'], answer: 0 },
        { q: 'Vem sa "Float like a butterfly, sting like a bee"?', options: ['Muhammad Ali', 'Mike Tyson', 'George Foreman', 'Sugar Ray Robinson'], answer: 0 },
        { q: 'Vem säger "I\'m gonna make him an offer he can\'t refuse" i Gudfadern?', options: ['Vito Corleone', 'Michael Corleone', 'Sonny Corleone', 'Tom Hagen'], answer: 0 },
        { q: 'Vem sa "We shall fight on the beaches"?', options: ['Winston Churchill', 'Franklin D. Roosevelt', 'Charles de Gaulle', 'Dwight D. Eisenhower'], answer: 0 },
        { q: 'Vem tillskrivs citatet "Failing to prepare is preparing to fail"?', options: ['Benjamin Franklin', 'Winston Churchill', 'Abraham Lincoln', 'Thomas Edison'], answer: 0 },
        { q: 'Vem tillskrivs citatet "Var den förändring du vill se i världen"?', options: ['Mahatma Gandhi', 'Martin Luther King Jr.', 'Nelson Mandela', 'Dalai Lama'], answer: 0 },
        { q: 'Vem sa "Cogito, ergo sum" ("Jag tänker, alltså är jag")?', options: ['René Descartes', 'Aristoteles', 'Platon', 'Immanuel Kant'], answer: 0 },
        { q: 'Vem sa "Makt korrumperar, absolut makt korrumperar totalt"?', options: ['Lord Acton', 'Winston Churchill', 'Karl Marx', 'Machiavelli'], answer: 0 },
        { q: 'Vem sa "Ge mig frihet eller ge mig döden"?', options: ['Patrick Henry', 'Thomas Jefferson', 'George Washington', 'Benjamin Franklin'], answer: 0 },
        { q: 'Vem sa "Kunskap är makt"?', options: ['Francis Bacon', 'Isaac Newton', 'John Locke', 'Voltaire'], answer: 0 },
      ],
    },
    {
      id: 'filosofiska-citat',
      title: 'Filosofernas mästare',
      desc: 'För dig som citerar Nietzsche på en lördagskväll',
      type: 'quiz',
      difficulty: 'svårt',
      questions: [
        { q: 'Vem sa "Gud är död"?', options: ['Friedrich Nietzsche', 'Karl Marx', 'Sigmund Freud', 'Arthur Schopenhauer'], answer: 0 },
        { q: 'Vem sa "Jag vet bara att jag ingenting vet"?', options: ['Sokrates', 'Platon', 'Aristoteles', 'Pythagoras'], answer: 0 },
        { q: 'Vem sa "Historien upprepar sig, första gången som tragedi, andra gången som fars"?', options: ['Karl Marx', 'Georg Hegel', 'Friedrich Engels', 'Vladimir Lenin'], answer: 0 },
        { q: 'Vem sa "Att vara stor är att bli missförstådd"?', options: ['Ralph Waldo Emerson', 'Henry David Thoreau', 'Walt Whitman', 'Mark Twain'], answer: 0 },
        { q: 'Vem myntade tanken att "kriget är en fortsättning av politiken med andra medel"?', options: ['Carl von Clausewitz', 'Sun Tzu', 'Napoleon Bonaparte', 'Otto von Bismarck'], answer: 0 },
        { q: 'Vem tillskrivs citatet "Den som ger upp friheten för trygghet förtjänar varken"?', options: ['Benjamin Franklin', 'Thomas Jefferson', 'John Adams', 'Alexander Hamilton'], answer: 0 },
        { q: 'Vem sa "L\'État, c\'est moi" ("Staten, det är jag")?', options: ['Ludvig XIV', 'Napoleon Bonaparte', 'Ludvig XVI', 'Karl den store'], answer: 0 },
        { q: 'Vem sa "Var ditt eget ljus" ("Be a lamp unto yourself")?', options: ['Buddha', 'Konfucius', 'Lao Tzu', 'Dalai Lama'], answer: 0 },
        { q: 'Vem sa "Det enda konstanta i livet är förändring"?', options: ['Herakleitos', 'Sokrates', 'Platon', 'Aristoteles'], answer: 0 },
        { q: 'Vem sa "Jag tänker aldrig på framtiden, den kommer ändå snart nog"?', options: ['Albert Einstein', 'Isaac Newton', 'Nikola Tesla', 'Stephen Hawking'], answer: 0 },
      ],
    },
  ],
}
