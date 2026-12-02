// Schede alimento: quali restano nell'indice di Google.
//
// Dicembre 2026. Con il core update del 10/11 le impressioni del sito sono crollate da ~1.000
// al giorno a quasi zero (dal 12/11). Il sito è giovane e aveva ~650 schede alimento costruite
// con lo stesso schema: per Google erano troppe pagine simili, molte senza nessuna ricerca dietro
// (varianti di cottura, prodotti industriali, voci tecniche delle tabelle CREA). Il primo taglio
// del 15/11 (75 varianti) non è bastato.
//
// Regola nuova, basata sui dati: restano indicizzate SOLO le schede che nella settimana di prova
// di Google (4–11/11) hanno avuto almeno 5 impressioni in Search Console, cioè quelle con una
// domanda reale. Tutte le altre vanno in noindex,follow e fuori dalla sitemap: restano
// visitabili, collegate dalle ricette e dall'indice /alimenti/, ma non diluiscono più il sito.
//
// Per rimettere una scheda su Google basta aggiungerne lo slug qui sotto.
export const ALIMENTI_INDICIZZATI = new Set([
 // ≥ 10 impressioni
 "pane-azzimo", "ricotta-di-pecora", "brodo-dado-vegetale", "merluzzo-o-nasello-bastoncini-di-pesce-surgelati",
 "merluzzo-o-nasello-surgelato", "ricotta-fresca", "pasta-integrale", "riso-basmati-integrale", "farina-di-mais",
 "pomodori-da-insalata", "carrube", "merluzzo-o-nasello-surgelato-cotto-in-forno-microonde", "loti-o-kaki",
 "orzo-perlato", "mele-fresche-granny-smith", "prugne", "calamari", "pomodori-pomodorini", "fave-secche-sgusciate-crude",
 "merluzzo-o-nasello-surgelato-cotto-in-forno", "ricotta-di-bufala", "melu-o-pesce-molo-fresco",
 "bovino-adulto-pancia-biancostato-punta-di-petto", "crusca-di-frumento", "bresaola", "mele-fresche-renette",
 "sgombro-al-naturale", "baba-al-rhum", "yogurt-di-soia-bianco", "mele-fresche-annurche", "noci-2", "gamberi",
 "prosciutto-cotto-alta-qualita", "patatine-fritte-in-busta", "farina-00-semolino", "petto-d-anatra", "coppa", "mele",
 "funghi-champignon", "noci", "castagne-secche", "riso-soffiato-da-prima-colazione", "funghi-porcini",
 "cacioricotta-di-capra", "farina-di-riso", "patate-bollite-senza-buccia-e-senza-sale", "groviera",
 "prosciutto-crudo-san-daniele-dop", "cannoli-alla-crema", "riso-parboiled-bollito-senza-sale", "farina-d-avena",
 "patate-cotte-in-forno-microonde", "rape-crude", "latte-di-vacca-in-polvere-scremato", "mozzarella", "farro-perlato",
 "mais", "cavolo-cappuccio-rosso", "fave-fresche-saltate-in-padella-senza-grassi", "lonza-di-maiale",
 "orecchiette-pasta-di-semola", "patate-cotte-arrosto", "kiwi", "melone", "piselli-freschi-crudi", "fave-fresche-crude",
 "crostata-con-marmellata-di-albicocche-industriale", "farina-di-ceci", "orata-fresca-d-allevamento-filetti",
 "peperoni-rossi-e-gialli", "pomodori-secchi", "cavolfiore-bollito-senza-sale", "patate-novelle-crude",
 "castagne-arrostite", "pere", "pane-integrale", "ravanelli",
 // 5–9 impressioni
 "pizza-con-pomodoro-e-mozzarella", "spumante", "piselli-freschi-saltati-in-padella-senza-grassi", "pomodori-san-marzano",
 "bovino-adulto-costata", "fave-secche-crude", "cime-di-rapa", "sogliola-fresca", "banane", "mele-fresche-deliziose",
 "crema-di-latte-12-di-lipidi", "crackers-alla-soia", "melu-o-pesce-molo-stoccafisso-secco", "farina-di-frumento-tipo-0",
 "fagioli-crudi", "latte-di-capra", "lenticchie-secche-crude", "prosciutto-crudo-nazionale", "marsala-all-uovo",
 "suro-o-sugarello", "cotechino-confezionato-precotto-bollito-20-min", "pane-al-malto", "mele-disidratate",
 "pancetta-tesa", "olive-verdi-in-salamoia", "cicoria-witloof-o-indivia-belga", "concentrato-di-pomodoro",
 "datterini-pomodoro-ramato", "pane-di-tipo-00", "funghi-coltivati-prataioli-saltati-in-padella", "trota", "patate",
 "miele", "uova-di-gallina-albume", "pollo-petto-saltato-in-padella-senza-grassi",
 "bovino-adulto-copertina-sottospalla-collo", "burro-di-mandorle", "fecola-di-patate",
 "peperoni-saltati-in-padella-senza-grassi", "maiale-pesante-lombo", "salame-milano", "olive-da-tavola-conservate",
 "latte-di-vacca-uht-intero", "salsiccia-di-suino-secca", "avocado", "pane-di-segale", "fagioli-borlotti-secchi-crudi",
]);
