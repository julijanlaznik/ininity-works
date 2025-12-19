
import { Service, ServiceCategory } from './types';

export const SERVICES: Service[] = [
  {
    id: 'ppf',
    title: 'PPF Ochranné Fólie',
    category: ServiceCategory.PPF,
    description: 'Ultimátní neviditelná ochrana laku s funkcí samo-regenerace.',
    benefits: [
      'Absolutní ochrana proti kamínkům a štěrku',
      'Samo-regenerační schopnost (škrábance zmizí teplem)',
      'Extrémní hydrofobita a snadná údržba',
      'Zvýšení tržní hodnoty vozu',
      'Záruka na materiál 10 let'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200',
    fullDescription: 'PPF (Paint Protection Film) je nejvyspělejší způsob ochrany karoserie. Používáme výhradně prémiové polyuretanové fólie XPEL a STEK s keramickou vrstvou. Naše instalace definuje standard – fólii zahýbáme pod hrany všude, kde je to technicky možné, aby byla ochrana skutečně neviditelná.',
    process: [
      { title: 'Chemická dekontaminace', description: 'Odstranění polétavé rzi, asfaltu a hloubkových nečistot z laku.' },
      { title: 'Strojní leštění', description: 'Korekce laku pod fólií pro maximální lesk a přilnavost.' },
      { title: 'Precizní instalace', description: 'Aplikace v bezprašném prostředí s důrazem na skryté spoje.' },
      { title: 'Tepelná fixace', description: 'Zajištění stability fólie v kritických prolisech a na hranách.' }
    ],
    technicalSpecs: ['Tloušťka: 200 mikronů', 'UV blokace: 100%', 'Povrch: Vysoký lesk / Satén']
  },
  {
    id: 'wrapping',
    title: 'Designový Wrapping',
    category: ServiceCategory.WRAPPING,
    description: 'Kompletní změna identity vašeho vozu pomocí prémiových vinylů.',
    benefits: [
      'Neomezený výběr barev a textur',
      'Možnost navrácení do původního stavu',
      'Ochrana původního laku před UV zářením',
      'Unikátní design, který vás odliší',
      'Rychlejší a levnější než lakování'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200',
    fullDescription: 'Wrapping u nás není jen o barvě. Je to o precizním řemesle. Při celopolepu provádíme nezbytnou demontáž klik, zrcátek a lišt, abychom fólii dostali hluboko do spár. Výsledek je k nerozeznání od kvalitního laku.',
    process: [
      { title: 'Konzultace a vzorník', description: 'Výběr z tisíců odstínů značek Avery Dennison, 3M či Inozetek.' },
      { title: 'Příprava karoserie', description: 'Odborná demontáž komponentů a hloubkové odmaštění.' },
      { title: 'Instalace fólie', description: 'Aplikace panel po panelu s důrazem na směr léta a pnutí.' },
      { title: 'Dokončení', description: 'Zpětná montáž a kontrola lícování všech dílů.' }
    ]
  },
  {
    id: 'detailing',
    title: 'Elite Detailing',
    category: ServiceCategory.DETAILING,
    description: 'Vícekroková korekce laku a špičková keramická ochrana 9H.',
    benefits: [
      'Zrcadlový lesk a prohloubení barvy',
      'Dlouhodobá ochrana až na 5 let',
      'Minimalizace usazování nečistot',
      'Snadné mytí bez agresivní chemie',
      'Ochrana před trusem a oxidací'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&q=80&w=1200',
    fullDescription: 'Detailing je v našem podání věda o čistotě a lesku. Odstraníme škrábance, které jiní považují za trvalé, a povrch zakonzervujeme keramickou vrstvou, která vytvoří sklovitý krunýř s extrémní tvrdostí.',
    process: [
      { title: 'Vícefázové mytí', description: 'Šetrné mytí metodou dvou kbelíků a čištění podběhů.' },
      { title: 'Korekce laku', description: 'Vícekrokové strojní leštění do absolutního zrcadla.' },
      { title: 'Keramická ochrana', description: 'Aplikace povlaku v laboratorních podmínkách.' },
      { title: 'Infrazářič', description: 'Urychlené vytvrzení vrstvy pro okamžitou odolnost.' }
    ]
  },
  {
    id: 'accessories',
    title: 'Exteriérové Doplňky',
    category: ServiceCategory.ACCESSORIES,
    description: 'Karbonové díly a úpravy pro dokonalý vizuální postoj.',
    benefits: [
      'Originální karbonové komponenty',
      'Zlepšení aerodynamiky a vzhledu',
      'Profesionální montáž s garancí lícování',
      'Individuální přístup ke každému projektu',
      'Exkluzivní autokosmetika pro údržbu'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1200',
    fullDescription: 'Doplňujeme charakter vašeho vozu. Instalujeme spoilery, difuzory a splittery s maximální péčí. Každý díl musí sedět na milimetr přesně.',
    process: [
      { title: 'Výběr dílů', description: 'Spolupráce s předními výrobci jako Akrapovič či Vorsteiner.' },
      { title: 'Pasování', description: 'Suchá zkouška lícování před finální montáží.' },
      { title: 'Instalace', description: 'Odborné lepení či šroubování dle OEM standardů.' }
    ]
  }
];
