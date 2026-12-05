import type { DynastyEra, HeritageSite } from '../types/heritage';

import heroImg from '../assets/images/hero.jpg';
import sanchiThenImg from '../assets/images/sanchi-then.jpg';
import sanchiNowImg from '../assets/images/sanchi-now.jpg';
import sanchiPanoImg from '../assets/images/sanchi-pano.jpg';
import nalandaThenImg from '../assets/images/nalanda-then.jpg';
import nalandaNowImg from '../assets/images/nalanda-now.jpg';
import nalandaPanoImg from '../assets/images/nalanda-pano.jpg';
import mahabalipuramThenImg from '../assets/images/mahabalipuram-then.jpg';
import mahabalipuramNowImg from '../assets/images/mahabalipuram-now.jpg';
import mahabalipuramPanoImg from '../assets/images/mahabalipuram-pano.jpg';
import khajurahoThenImg from '../assets/images/khajuraho-then.jpg';
import khajurahoNowImg from '../assets/images/khajuraho-now.jpg';
import chittorgarhThenImg from '../assets/images/chittorgarh-then.jpg';
import chittorgarhNowImg from '../assets/images/chittorgarh-now.jpg';
import fatehpurThenImg from '../assets/images/fatehpur-then.jpg';
import fatehpurNowImg from '../assets/images/fatehpur-now.jpg';
import fatehpurPanoImg from '../assets/images/fatehpur-pano.jpg';
import shantiniketanThenImg from '../assets/images/shantiniketan-then.png';
import shantiniketanNowImg from '../assets/images/shantiniketan-now.jpg';
import shantiniketanPanoImg from '../assets/images/shantiniketan-pano.jpg';

export const HERO_BACKDROP_URL = heroImg;

export const DYNASTY_FILTERS: DynastyEra[] = [
  'All',
  'Maurya',
  'Gupta',
  'Pallava',
  'Chandela',
  'Mewar',
  'Mughal',
  'Bengal Renaissance',
];

export const HERITAGE_SITES: HeritageSite[] = [
  {
    id: 'sanchi',
    catalogId: 'CS-ARC-001',
    name: 'Great Stupa at Sanchi',
    shortName: 'Sanchi Stupa',
    subtitle: 'Oldest Standing Buddhist Stone Sanctuary in India',
    dynasty: 'Maurya',
    dynastyFull: 'Maurya & Shunga Dynasties (Satavahana Gateways)',
    eraLabel: '3rd Century BCE · c. 260 BCE',
    yearNumeric: -260,
    yearRangeDisplay: '3rd Century BCE – 1st Century BCE',
    region: 'Raisen District, Madhya Pradesh',
    stateName: 'Madhya Pradesh',
    coordinatesLabel: '23.4793° N, 77.7399° E',
    mapPin: { x: 186, y: 257 },
    unescoStatus: 'UNESCO World Heritage Site (1989)',
    protectionBody: 'Archaeological Survey of India (ASI)',
    architecturalStyle: 'Mauryan Hemispherical Anda Stupa & Carved Toranas',
    summary:
      'Commissioned by Emperor Ashoka in the 3rd century BCE above Vidisha and later encased in sandstone with four monumental sculpted gateways (toranas), Sanchi traces the earliest monumental stone storytelling of Buddhism without anthropomorphic Buddha imagery.',
    historicalLore: [
      'Emperor Ashoka selected the hilltop of Sanchi—linked to his consort Devi of Vidisha—to house relics of the Buddha inside a brick stupa flanked by a mirror-polished Chunar sandstone Ashokan Pillar.',
      'During the Shunga period (2nd century BCE), the mound was enlarged to twice its diameter with stone masonry, a circumambulatory terrace (medhi), and a plain stone railing (vedika) echoing wooden joinery.',
      'In the 1st century BCE under Satavahana patronage, guild ivory carvers of Vidisha sculpted the four soaring Toranas using aniconic symbols—the Bodhi tree, empty throne, footprints, and Dharmachakra wheel—to narrate Jataka tales.',
    ],
    architecturalHighlights: [
      {
        title: 'Four Cardinal Toranas',
        description:
          'Triple-architraved sandstone gateways carved with Yakshis, winged lions, and crowded Jataka reliefs mimicking wooden ivory joinery.',
        tag: '1st Century BCE',
      },
      {
        title: 'Hemispherical Anda & Harmika',
        description:
          'A 16.4-meter high solid masonry dome symbolizing cosmic equilibrium, crowned by a sacred square railing and triple chhatri umbrella.',
        tag: 'Sacred Geometry',
      },
      {
        title: 'Ashokan Lion Capital Fragment',
        description:
          'Polished Chunar sandstone column beside the Southern Gateway bearing Ashoka’s schism edict warning against monastic division.',
        tag: 'Mauryan Polish',
      },
    ],
    thenRecord: {
      imageUrl: sanchiThenImg,
      caption:
        'Lala Deen Dayal’s 1885 northern plate showing rough scrubland, uneven earth terraces, and early clearing before Sir John Marshall’s restoration.',
      archiveSource: 'ASI / Lala Deen Dayal Plate',
      year: '1885',
      photographer: 'Raja Lala Deen Dayal',
      conservationNote:
        'Between 1912 and 1919, Sir John Marshall cleared dense jungle, reset fallen masonry, re-erected collapsed torana lintels, and landscaped the hilltop lawns.',
      applySepiaGrade: false,
    },
    nowRecord: {
      imageUrl: sanchiNowImg,
      caption:
        'Present-day conserved Great Stupa with stabilized dome stone facing, intact cardinal gateways, and manicured heritage gardens.',
      source: 'UNESCO Living Archive',
      year: 'Present',
      stateNote:
        'Protected hilltop complex featuring stabilized dry-stone masonry, museum-curated pillar capitals, and barrier-free heritage walkways.',
    },
    panorama: {
      imageUrl: sanchiPanoImg,
      fieldNotes:
        'Pan horizontally across the upper pradakshina path and Northern Torana approach to inspect sculptural narrative zones.',
      hotspots: [
        {
          id: 'sanchi-torana',
          xPercent: 28,
          yPercent: 48,
          title: 'Shalabhanjika Yakshi Bracket',
          detail:
            'A graceful tree-spirit bracket curving from the pillar to support the lower architrave—celebrated across Indian art history.',
        },
        {
          id: 'sanchi-dome',
          xPercent: 56,
          yPercent: 34,
          title: 'Stone-Clad Anda & Chhatri',
          detail:
            'Ashoka’s original burnt-brick core lies encased beneath Shunga-era hammer-dressed sandstone slabs crowned by the triple umbrella.',
        },
        {
          id: 'sanchi-vedika',
          xPercent: 78,
          yPercent: 68,
          title: 'Mortise-and-Tenon Vedika',
          detail:
            'Massive monolithic posts locked with lens-shaped crossbars (suchis), translating ancient timber carpentry permanently into stone.',
        },
      ],
    },
    visitorInfo: {
      bestTime: 'October to March (cool crisp mornings for golden relief shadows)',
      nearestHub: 'Bhopal (46 km) · Sanchi Railway Station (1.5 km)',
      heritageTip:
        'Visit Stupa No. 2 down the western slope and the ASI Archaeological Museum at the hill base to view the original polished Lion Capital.',
    },
    starterQuestions: [
      'Why does Sanchi depict the Buddha using symbols instead of human statues?',
      'How did Sir John Marshall restore Sanchi between 1912 and 1919?',
      'What is the best time to visit Sanchi and how do I explore the hill?',
    ],
    aiKnowledge: {
      overview:
        'The Great Stupa at Sanchi (c. 260 BCE) is India’s finest surviving monument of early Buddhist stone architecture, bridging Mauryan imperial craftsmanship, Shunga stonework, and Satavahana sculptural narrative.',
      architecture:
        'Built around Ashoka’s brick core, Stupa No. 1 rises 16.4 meters with a 36.5-meter diameter. Its four Toranas (North, South, East, West) stand 10.3 meters tall and feature stone crossbeams joined like carpentry, richly carved with Jataka stories, processions, and Yakshi brackets.',
      history:
        'Rediscovered in 1818 by British officer General Henry Taylor, Sanchi endured amateur treasure digging in 1822 before careful conservation began in 1881 and culminated in Sir John Marshall’s landmark 1912–1919 restoration.',
      conservation:
        'Compare the 1885 survey photograph—where rocky debris and scattered blocks crowd the perimeter—with today’s stabilized stone terraces, neatly reassembled gateway lintels, and protective green buffer.',
      visitorGuide:
        'Plan your visit between October and March, ideally arriving at sunrise (6:30 AM) when low warm light picks out the delicate reliefs of the Eastern and Northern Gateways. Combine the hilltop circuit with the ASI Sanchi Museum.',
      specificTopics: [
        {
          keywords: ['symbol', 'aniconic', 'statue', 'human', 'wheel', 'bodhi', 'footprints'],
          answer:
            'Early Hinayana/Theravada art at Sanchi revered the Awakened One as transcending physical form. Instead of carving a human figure, Vidisha guild sculptors represented key moments of his life through **aniconic emblems**: a riderless horse under a parasol (Great Departure), the Bodhi Tree and empty throne (Enlightenment), a Dharmachakra wheel (First Sermon), and a Stupa (Parinirvana).',
        },
        {
          keywords: ['marshall', 'restore', '1912', '1919', 'excavat', 'conservation'],
          answer:
            'After 19th-century treasure-hunting damaged Stupa 1’s western face and toppled gates, **Sir John Marshall** led an extraordinary seven-year conservation campaign (1912–1919). He cleared centuries of dense undergrowth, reinforced the subsiding dome core, reconstructed the South and West Toranas piece-by-piece, and laid out the terraced lawns visible today.',
        },
      ],
    },
  },
  {
    id: 'nalanda',
    catalogId: 'CS-ARC-002',
    name: 'Nalanda Mahavihara',
    shortName: 'Nalanda',
    subtitle: 'Great Monastic University of the Ancient World',
    dynasty: 'Gupta',
    dynastyFull: 'Gupta & Pala Empires',
    eraLabel: '5th Century CE · 427–1197 CE',
    yearNumeric: 427,
    yearRangeDisplay: '5th Century CE – 12th Century CE',
    region: 'Nalanda District, Bihar',
    stateName: 'Bihar',
    coordinatesLabel: '25.1357° N, 85.4439° E',
    mapPin: { x: 305, y: 228 },
    unescoStatus: 'UNESCO World Heritage Site (2016)',
    protectionBody: 'Archaeological Survey of India (ASI)',
    architecturalStyle: 'Terracotta-Brick Planned Viharas & Terraced Chaitya Stupas',
    summary:
      'Founded in the 5th century CE under Gupta Emperor Kumaragupta I, Nalanda flourished for nearly eight centuries as Asia’s premier residential seat of philosophy, astronomy, logic, and medicine, welcoming scholars from Tibet, China, Korea, and Central Asia.',
    historicalLore: [
      'Chinese pilgrim-scholars Xuanzang (7th century) and Yijing described a luminous campus housing over 10,000 monks and 2,000 teachers debating epistemology, grammar, and Ayurveda.',
      'Its grand library quarter, Dharmaganja ("Piety Mart"), held three monumental repositories—Ratnasagara, Ratnadadhi (nine stories tall), and Ratnaranjaka.',
      'Buried beneath agricultural mounds for centuries after raids around 1200 CE, the site was identified by Alexander Cunningham in 1861 using Xuanzang’s travelogue and excavated across 11 monasteries and 6 temples beginning in 1915.',
    ],
    architecturalHighlights: [
      {
        title: 'Temple No. 3 (Great Stupa of Sariputta)',
        description:
          'Built across seven successive brick encasements, rising in stepped terraces adorned with corner towers and Gupta-Pala stucco Bodhisattva niches.',
        tag: 'Seven Encasements',
      },
      {
        title: 'Chatushala Monastic Courtyards',
        description:
          'Standardized residential viharas featuring a central courtyard, brick veranda colonnade, student cells with stone beds, and sunken lecture podiums.',
        tag: 'Campus Planning',
      },
      {
        title: 'Votive Stupa Fields',
        description:
          'Hundreds of tightly clustered miniature brick and stone stupas erected around main sanctuaries as offerings by visiting monks and pilgrims.',
        tag: 'Sacred Grid',
      },
    ],
    thenRecord: {
      imageUrl: nalandaThenImg,
      caption:
        'Alexander E. Caddy’s 1895 British Library plate showing Nalanda’s vast grassy brick mounds prior to systematic 1915–1937 ASI excavations.',
      archiveSource: 'British Library / ASI Survey',
      year: '1895',
      photographer: 'Alexander E. Caddy',
      conservationNote:
        'Systematic excavations from 1915 onward peeled away 12 meters of earth mounds, uncovering eleven multi-story brick monasteries aligned along a central North–South axis.',
      applySepiaGrade: false,
    },
    nowRecord: {
      imageUrl: nalandaNowImg,
      caption:
        'Present-day conserved terracotta brickwork of Sariputta’s Great Stupa surrounded by votive shrines and heritage green corridors.',
      source: 'UNESCO Living Archive',
      year: 'Present',
      stateNote:
        'Over 23 hectares excavated and stabilized with lime-surkhi pointing, preserving deep drainage culverts and stucco niches.',
    },
    panorama: {
      imageUrl: nalandaPanoImg,
      fieldNotes:
        'Explore the excavated brick spine separating the western Chaitya temples from the eastern monastic residential blocks.',
      hotspots: [
        {
          id: 'nalanda-stucco',
          xPercent: 32,
          yPercent: 45,
          title: 'Stucco Buddha & Tara Niches',
          detail:
            'Corner towers of the fifth architectural phase retain exquisite 6th-century lime-plaster sculptures showing Gupta serenity.',
        },
        {
          id: 'nalanda-steps',
          xPercent: 55,
          yPercent: 58,
          title: 'Monumental Brick Stairway',
          detail:
            'Successive staircases reveal how later Pala builders enlarged the stupa while reverently enclosing earlier Gupta foundations inside.',
        },
        {
          id: 'nalanda-vihara',
          xPercent: 80,
          yPercent: 62,
          title: 'Monastery 1 Courtyard & Well',
          detail:
            'Features charred grain rooms, octagonal brick wells, and double-height monastic cells once capped by timber galleries.',
        },
      ],
    },
    visitorInfo: {
      bestTime: 'November to February (mild winter light across Bihar plains)',
      nearestHub: 'Rajgir (12 km) · Patna Airport & Railhead (90 km)',
      heritageTip:
        'Step across the road to the Nalanda Archaeological Museum to examine bronze Pala deities and the inscribed terracotta royal seals of Nalanda.',
    },
    starterQuestions: [
      'How was daily academic life organized for 10,000 scholars at Nalanda?',
      'What did excavations after 1915 reveal beneath the 1895 grassy mounds?',
      'Best time to visit Nalanda and what else is nearby?',
    ],
    aiKnowledge: {
      overview:
        'Nalanda Mahavihara (427–1197 CE) stands as the earliest surviving residential university complex in the world—an urban-scale monastic campus built in precisely fired terracotta brick.',
      architecture:
        'The layout separates a western row of towering stepped Chaitya temples (led by Temple No. 3, built in seven nested layers) from an eastern row of eleven square Chatushala monasteries connected by wide processional avenues and subterranean brick drains.',
      history:
        'Patrons spanned Kumaragupta I, Harshavardhana of Kannauj, and the Pala emperors Dharmapala and Devapala. Luminaries such as Nagarjuna, Aryadeva, Dharmapala, and Shantarakshita shaped Buddhist philosophy here before its abandonment around 1200 CE.',
      conservation:
        'In Caddy’s 1895 plate, Nalanda appears almost wholly buried beneath earthen hillocks. ASI excavations begun by Dr. D.B. Spooner in 1915–16 unveiled nine centuries of stratified brickwork, copperplate charters, and intact stucco reliefs.',
      visitorGuide:
        'Visit between November and February when temperatures are pleasant (12°C–24°C). Pair Nalanda with nearby Rajgir (Gridhakuta Hill, 12 km) and the Xuanzang Memorial Hall.',
      specificTopics: [
        {
          keywords: ['life', 'scholar', 'library', '10,000', 'xuanzang', 'subject', 'admission'],
          answer:
            'According to Xuanzang, admission at Nalanda’s gates was famously rigorous: **Dvarapanditas** (scholar-gatekeepers) posed tough philosophical riddles, and roughly 7 out of 10 applicants were turned away. Once admitted, scholars received free lodging, food, and access to the three-building **Dharmaganja** library to study logic (*hetuvidya*), medicine (*chikitsavidya*), astronomy, and Mahayana/Vajrayana texts.',
        },
        {
          keywords: ['excavat', '1915', '1895', 'spooner', 'cunningham', 'mound'],
          answer:
            'When Alexander Cunningham surveyed Bargaon in 1861 and Alexander Caddy photographed it in 1895, Nalanda looked like gentle agricultural mounds dotted with scattered brick pillars. Beginning in 1915, **D.B. Spooner** and Hiranand Sastri excavated 11 monasteries and 6 temples, exposing deep burnt layers, granaries, and seven concentric phases inside Temple No. 3.',
        },
      ],
    },
  },
  {
    id: 'mahabalipuram',
    catalogId: 'CS-ARC-003',
    name: 'Group of Monuments at Mahabalipuram',
    shortName: 'Mahabalipuram',
    subtitle: 'Pallava Coastal Laboratory of Rock-Cut & Structural Granite',
    dynasty: 'Pallava',
    dynastyFull: 'Pallava Dynasty',
    eraLabel: '7th–8th Century CE · c. 630–728 CE',
    yearNumeric: 700,
    yearRangeDisplay: '7th Century CE – Early 8th Century CE',
    region: 'Coromandel Coast, Tamil Nadu',
    stateName: 'Tamil Nadu',
    coordinatesLabel: '12.6165° N, 80.1993° E',
    mapPin: { x: 224, y: 443 },
    unescoStatus: 'UNESCO World Heritage Site (1984)',
    protectionBody: 'Archaeological Survey of India (ASI)',
    architecturalStyle: 'Pallava Dravidian Monolithic Rathas & Granite Vimanas',
    summary:
      'Facing the Bay of Bengal, Mahabalipuram served as the Pallava Empire’s open-air architectural workshop—pioneering the transition from excavated cave shrines and monolithic stone chariots (Pancha Rathas) to South India’s earliest surviving structural stone temples.',
    historicalLore: [
      'Named Mamallapuram ("City of the Great Wrestler") after King Narasimhavarman I (630–668 CE), the bustling maritime port traded with Southeast Asia and China.',
      'European sailors dubbed the coastline the "Seven Pagodas", believing six companion temples stood submerged beneath the Coromandel surf beside the Shore Temple.',
      'During the December 2004 Indian Ocean tsunami, receding waves briefly exposed submerged granite walls and lion sculptures offshore, sparking underwater archaeological surveys.',
    ],
    architecturalHighlights: [
      {
        title: 'Twin-Spired Shore Temple',
        description:
          'Built c. 700 CE by Rajasimha from finely dressed local granite blocks, pairing two tall stepped Dravidian vimanas dedicated to Shiva with a reclining Vishnu sanctum between them.',
        tag: 'c. 700 CE',
      },
      {
        title: 'Pancha Rathas (Five Monolithic Chariots)',
        description:
          'Five temple prototypes carved top-down out of a single sloping pink granite outcrop—showcasing Draupadi’s thatched-hut roof to Dharmaraja’s tiered pyramid.',
        tag: 'Monolithic Carving',
      },
      {
        title: 'Descent of the Ganges Bas-Relief',
        description:
          'A colossal 29-meter-wide living granite boulder carved with over 100 gods, ascetic cats, elephants, and celestial nagas descending toward a natural water cleft.',
        tag: 'Open-Air Relief',
      },
    ],
    thenRecord: {
      imageUrl: mahabalipuramThenImg,
      caption:
        '1880 British Library archival plate capturing the granite cliffside Olakkannesvara shrine above the excavated Mahishasuramardini Mandapa before modern coastal park landscaping.',
      archiveSource: 'British Library Archival Plate',
      year: '1880',
      photographer: '19th-Century Madras Survey',
      conservationNote:
        'ASI constructed protective granite sea-groynes, planted salt-buffering casuarina coastal shelterbelts, and applied paper-pulp desalination to halt marine salt weathering.',
      applySepiaGrade: false,
    },
    nowRecord: {
      imageUrl: mahabalipuramNowImg,
      caption:
        'Present-day Shore Temple protected by coastal stone barriers, salt-stabilized granite masonry, and landscaped coastal lawns.',
      source: 'UNESCO Living Archive',
      year: 'Present',
      stateNote:
        'Active coastal conservation includes wave-breaking groynes, non-destructive stone desalination, and continuous marine erosion monitoring.',
    },
    panorama: {
      imageUrl: mahabalipuramPanoImg,
      fieldNotes:
        'Sweep across the granite sea-facing forecourt and twin Dravidian vimanas overlooking the Bay of Bengal.',
      hotspots: [
        {
          id: 'mahab-vimana',
          xPercent: 42,
          yPercent: 32,
          title: 'Rajasimhesvara Eastern Vimana',
          detail:
            'Rising 18 meters in slender rhythmic tiers crowned by an octagonal stupi finial designed to catch the first dawn beacon for returning mariners.',
        },
        {
          id: 'mahab-nandi',
          xPercent: 25,
          yPercent: 72,
          title: 'Monolithic Nandi Parapet',
          detail:
            'Rows of seated granite bulls ring the enclosure wall—carved to guard the sacred precinct against shifting dunes and ocean spray.',
        },
        {
          id: 'mahab-shoreline',
          xPercent: 78,
          yPercent: 56,
          title: 'Coromandel Sea Groynes',
          detail:
            'Modern semi-circular granite breakwaters hold back corrosive monsoon surges while keeping the historic beach profile intact.',
        },
      ],
    },
    visitorInfo: {
      bestTime: 'November to February (breezy coastal mornings, low humidity)',
      nearestHub: 'Chennai (58 km via East Coast Road)',
      heritageTip:
        'Arrive at the Shore Temple before 6:30 AM for sunrise over the Bay of Bengal, then walk inland to Krishna’s Butterball, Descent of the Ganges, and the Pancha Rathas.',
    },
    starterQuestions: [
      'How were the monolithic Rathas at Mahabalipuram carved from solid granite?',
      'What protects the Shore Temple from ocean salt and coastal waves today?',
      'Best time to visit Mahabalipuram and how to cover all sites in one day?',
    ],
    aiKnowledge: {
      overview:
        'Mahabalipuram (7th–8th century CE) captures the pivotal architectural leap of Pallava South India—moving from subterranean cave sanctuaries and monolithic "rock sculptures" to freestanding structural granite temples.',
      architecture:
        'Pallava sculptors worked three distinct idioms here: excavated *Mandapas* (Varaha, Mahishasuramardini), monolithic *Rathas* carved downward from living charnockite granite ridges, and the structural *Shore Temple* engineered with dressed interlocking granite and basalt corner bands.',
      history:
        'Under Narasimhavarman I (Mamalla) and Rajasimha, Mamallapuram flourished as a maritime hub linking Kanchipuram to Sri Lanka and Southeast Asia—inspiring early temple traditions across Java and Cambodia.',
      conservation:
        'For centuries, wind-driven sand buried the coastal granite shrines and rock-cut mandapas (captured in 1880 British Library plates) while salty sea spray pitted the stone. ASI shielded the coast with boulder groynes, planted casuarina windbreaks, and performs periodic paper-pulp salt extraction.',
      visitorGuide:
        'Visit from November to February. Start at sunrise at the Shore Temple, spend mid-morning at the open-air bas-reliefs and Cave Mandapas on the granite hill, and finish at the Pancha Rathas in golden late-afternoon light.',
      specificTopics: [
        {
          keywords: ['ratha', 'monolithic', 'carved', 'granite', 'pancha', 'top-down'],
          answer:
            'The **Pancha Rathas** were not built block-by-block—they were sculpted **top-down out of a single continuous whaleback ridge of pink granite**! Pallava stonecutters first quarried away excess bedrock to isolate five rectangular blocks, roughed out the roof finials first so falling chips wouldn’t harm completed work below, and finally hollowed doorways and guardian reliefs using iron chisels and wooden wedges.',
        },
        {
          keywords: ['salt', 'ocean', 'tsunami', 'waves', 'protect', 'erosion', 'shore'],
          answer:
            'Constant Bay of Bengal spray once threatened to flake away the Shore Temple’s carvings. Conservationists built a submerged **granite boulder sea wall (groyne)** to calm surf energy, planted dense coastal **casuarina groves** to trap airborne salt droplets, and apply wet **paper-pulp poultices** that draw crystallized sea salts safely out of the stone pores.',
        },
      ],
    },
  },
  {
    id: 'khajuraho',
    catalogId: 'CS-ARC-004',
    name: 'Khajuraho Group of Monuments',
    shortName: 'Khajuraho',
    subtitle: 'Chandela Symphony in Nagara Sandstone & Celestial Sculpture',
    dynasty: 'Chandela',
    dynastyFull: 'Chandela Dynasty',
    eraLabel: '10th–11th Century CE · c. 950–1050 CE',
    yearNumeric: 1025,
    yearRangeDisplay: '950 CE – 1050 CE',
    region: 'Chhatarpur District, Madhya Pradesh',
    stateName: 'Madhya Pradesh',
    coordinatesLabel: '24.8529° N, 79.9218° E',
    mapPin: { x: 220, y: 233 },
    unescoStatus: 'UNESCO World Heritage Site (1986)',
    protectionBody: 'Archaeological Survey of India (ASI)',
    architecturalStyle: 'Central Indian Nagara Panchayatana with Urushringa Turrets',
    summary:
      'Raised by the Chandela rulers in Bundelkhand during a century of extraordinary artistic patronage, Khajuraho’s surviving 25 sandstone temples rise like mountain peaks toward the sky—fusing daring vertical geometry with thousands of expressive sculptures.',
    historicalLore: [
      'Originally comprising 85 temples surrounding the Khajura-vahaka ("Date-Palm") capital, the sanctuaries span Shaiva, Vaishnava, and Jain traditions coexisting side by side.',
      'Re-surveyed in 1838 by British engineer T.S. Burt and cataloged by Alexander Cunningham, the site was captured in landmark 1882 dry-plate photographs by Raja Lala Deen Dayal.',
      'Built entirely without mortar, massive sandstone blocks are held together by gravity, iron cramps, and precision mortise-and-tenon joints.',
    ],
    architecturalHighlights: [
      {
        title: 'Kandariya Mahadeva Shikhara',
        description:
          'Soaring 31 meters above a monumental jagati terrace, its main spire is embraced by 84 fractal miniature spires (urushringas) evoking Mount Kailash.',
        tag: '31m Spire',
      },
      {
        title: 'Dry-Masonry Tenon Construction',
        description:
          'Blocks quarried in Panna were ground smooth and locked using precision stone pins without lime mortar, allowing elastic resilience across a millennium.',
        tag: 'Structural Engineering',
      },
      {
        title: 'Three-Band Jangha Sculptures',
        description:
          'Over 870 finely chiseled sandstone figures wrap the exterior walls—depicting musicians, dancers, royal processions, Surasundaris, and philosophical union.',
        tag: 'Chandela Artistry',
      },
    ],
    thenRecord: {
      imageUrl: khajurahoThenImg,
      caption:
        'Raja Lala Deen Dayal’s 1882 survey photograph capturing the Chandela temple spires amid rough village tracks and ungraded dry grass.',
      archiveSource: 'ASI Archival Plate, 1882',
      year: '1882',
      photographer: 'Raja Lala Deen Dayal',
      conservationNote:
        'Early 20th-century conservation under ASI cleared dusty scrub, reset displaced plinth slabs, sealed micro-fissures, and created the Western Group heritage gardens.',
      applySepiaGrade: false,
    },
    nowRecord: {
      imageUrl: khajurahoNowImg,
      caption:
        'Present-day Western Group Panchayatana sanctuary rising in buff Panna sandstone from its sculpted jagati terrace above manicured heritage lawns.',
      source: 'UNESCO Living Archive',
      year: 'Present',
      stateNote:
        'Protected Western, Eastern, and Southern temple clusters featuring cleaned stone masonry, moisture barriers, and pedestrian parklands.',
    },
    panorama: {
      imageUrl: khajurahoNowImg,
      fieldNotes:
        'Scan horizontally along the ascending roofline from entrance torana to the towering shikhara apex.',
      hotspots: [
        {
          id: 'khaj-ascension',
          xPercent: 45,
          yPercent: 30,
          title: 'Urushringa Mountain Peak',
          detail:
            'Four progressive porch roofs (ardhamandapa, mandapa, mahamandapa) build rhythmic altitude like Himalayan foothills culminating in the main spire.',
        },
        {
          id: 'khaj-plinth',
          xPercent: 60,
          yPercent: 72,
          title: 'High Jagati Plinth',
          detail:
            'Elevates the entire Panchayatana temple platform above seasonal flooding and serves as an open circumambulatory stage.',
        },
        {
          id: 'khaj-frieze',
          xPercent: 34,
          yPercent: 56,
          title: 'Surasundari Wall Registers',
          detail:
            'Sandstone celestial attendants carved almost in-the-round—applying kohl, extracting thorns, playing flutes, and writing letters.',
        },
      ],
    },
    visitorInfo: {
      bestTime: 'October to March (warm golden sandstone light, Dance Festival in Feb)',
      nearestHub: 'Khajuraho Airport (5 km) · Jhansi Railway Junction (175 km)',
      heritageTip:
        'Don’t miss the quieter Eastern Group (Parsvanatha & Adinatha Jain temples) and the Chausath Yogini granite shrine—the oldest sanctuary at the site.',
    },
    starterQuestions: [
      'Why do Khajuraho spires look like ascending mountain ridges?',
      'What does the full sculptural program on Khajuraho temple walls symbolize?',
      'Best time to visit Khajuraho and which temple groups should I see?',
    ],
    aiKnowledge: {
      overview:
        'Built between 950 and 1050 CE under the Chandela dynasty, Khajuraho represents the pinnacle of Central Indian Nagara temple architecture—where structural daring meets unmatched sculptural vitality.',
      architecture:
        'Standing on lofty open *jagati* platforms, temples like Kandariya Mahadeva align east-to-west through an escalating sequence of columned halls leading to the sanctum (*garbhagriha*). The soaring *shikhara* is ringed by 84 smaller replica spires (*urushringas*), all built in precision dry-stone joinery without mortar.',
      history:
        'Of 85 original medieval sanctuaries spanning Hindu and Jain faiths, 25 endure today. Rediscovered to modern scholarship in 1838 and famously photographed by Lala Deen Dayal in 1882, they testify to Bundelkhand’s medieval golden age.',
      conservation:
        'Comparing Lala Deen Dayal’s 1882 plates against today reveals major stabilization of plinth stonework, lichen cleaning of fine Panna sandstone carvings, and the creation of serene parklands linking the Western Group.',
      visitorGuide:
        'Visit October through March—especially late February during the Khajuraho Dance Festival. Enter the Western Group early morning (6:30 AM) for soft east-facing light across Kandariya Mahadeva and Lakshmana temples, then explore the Eastern Jain Group.',
      specificTopics: [
        {
          keywords: ['spire', 'mountain', 'shikhara', 'urushringa', 'kailash', 'roof'],
          answer:
            'Khajuraho’s architects designed each temple as a **symbolic Mount Kailash (or Meru)**—the cosmic axis. As you walk east-to-west, the roofs step upward through the *ardhamandapa*, *mandapa*, and *mahamandapa* like foothills before surging into the 31-meter *shikhara*, echoed by **84 miniature urushringa turrets** multiplying its upward momentum.',
        },
        {
          keywords: ['sculpture', 'carving', 'wall', 'symbol', 'erotic', 'life', 'meaning'],
          answer:
            'Contrary to popular myth, sensual panels account for less than 10% of Khajuraho’s exterior carvings. The three horizontal bands (*jangha*) celebrate **all four classical aims of human life** (*Dharma, Artha, Kama, Moksha*): royal processions, artisans, wrestlers, celestial musicians, everyday tenderness, and cosmic union—signifying that sacred awareness encompasses all of life.',
        },
      ],
    },
  },
  {
    id: 'chittorgarh',
    catalogId: 'CS-ARC-005',
    name: 'Chittorgarh Fort',
    shortName: 'Chittorgarh',
    subtitle: 'Monumental Hill Citadel of Mewar Valor & Rajput Craft',
    dynasty: 'Mewar',
    dynastyFull: 'Mewar (Guhila & Sisodia Rajput Dynasties)',
    eraLabel: '7th–15th Century CE · Peak 1448 CE',
    yearNumeric: 1448,
    yearRangeDisplay: '7th Century CE – 16th Century CE',
    region: 'Chittorgarh, Rajasthan',
    stateName: 'Rajasthan',
    coordinatesLabel: '24.8879° N, 74.6451° E',
    mapPin: { x: 138, y: 232 },
    unescoStatus: 'UNESCO World Heritage Site (2013, Hill Forts of Rajasthan)',
    protectionBody: 'Archaeological Survey of India (ASI)',
    architecturalStyle: 'Rajput Hill Bastion, Carved Stambhas & Water Palaces',
    summary:
      'Rising 180 meters above the Berach plains across 700 acres, Chittorgarh is India’s largest living hill fort—embodiment of Mewar’s chivalric resilience, devotion of poet-saint Meera Bai, and Rana Kumbha’s architectural renaissance.',
    historicalLore: [
      'Entered through seven monumental stone gateways (Padal Pol to Ram Pol), the plateau served as Mewar’s capital for over eight centuries under the Guhila and Sisodia dynasties.',
      'Rana Kumbha (r. 1433–1468), polymath king, playwright, and master builder, crowned the citadel with the nine-story Vijay Stambha (Tower of Victory) and rebuilt palace terraces.',
      'Its 84 rainwater stepwells and reservoirs—led by the perennial Gaumukh Kund fed by a natural cliff spring—enabled the fortress city to sustain tens of thousands of residents.',
    ],
    architecturalHighlights: [
      {
        title: 'Vijay Stambha (Tower of Victory)',
        description:
          'Built 1440–1448 CE by Rana Kumbha, this 37.19-meter, nine-story sandstone tower features intricate sculptural pantheons and balconies inside and out.',
        tag: '9 Stories · 1448 CE',
      },
      {
        title: 'Rana Kumbha & Padmini Palaces',
        description:
          'Early Rajput vaulted durbar halls paired with Padmini’s lotus-pool pavilion engineered for evaporative desert cooling and optical mirror sightlines.',
        tag: 'Rajput Palaces',
      },
      {
        title: 'Kirti Stambha & Meera Temple',
        description:
          'A 12th-century Solanki-style Jain Tower of Fame standing alongside 15th-century Nagara temples associated with bhakti mystic Meera Bai.',
        tag: 'Sacred Synthesis',
      },
    ],
    thenRecord: {
      imageUrl: chittorgarhThenImg,
      caption:
        'Lala Deen Dayal’s 1885 archival plate looking across weathered palace ruins and crumbling courtyard arches along the Chittorgarh plateau.',
      archiveSource: 'Raja Deen Dayal Archive, 1885',
      year: '1885',
      photographer: 'Raja Lala Deen Dayal',
      conservationNote:
        'State archaeology and ASI stabilized collapsing palace facades, restored the stepped water kunds, reinforced Vijay Stambha’s upper gallery, and cleared overgrown battlements.',
      applySepiaGrade: false,
    },
    nowRecord: {
      imageUrl: chittorgarhNowImg,
      caption:
        'Present-day conserved temple courtyard inside Chittorgarh Fort showing sculpted Nagara sandstone shikharas, pillared mandapas, and restored stone flagging at dusk.',
      source: 'UNESCO Living Archive',
      year: 'Present',
      stateNote:
        'Active UNESCO Hill Fort zone preserving 65 historic structures, medieval rainwater harvesting networks, and illuminated heritage ramparts.',
    },
    panorama: {
      imageUrl: chittorgarhNowImg,
      fieldNotes:
        'Survey the sacred temple courtyard, intricately carved sandstone shikharas, and colonnaded mandapa pavilions atop the Chittorgarh plateau.',
      hotspots: [
        {
          id: 'chittor-vijay',
          xPercent: 50,
          yPercent: 36,
          title: 'Nine-Story Vijay Stambha',
          detail:
            '157 narrow spiral steps wind past carved deities labeled with stone mason inscriptions—including architect Jaita and his sons Napo, Pujo, and Pom.',
        },
        {
          id: 'chittor-kund',
          xPercent: 26,
          yPercent: 68,
          title: 'Gaumukh Water Engineering',
          detail:
            'Chittorgarh originally engineered 84 rainwater stepwells and ponds; 22 survive today, turning a rocky mesa into a self-reliant hill city.',
        },
        {
          id: 'chittor-pols',
          xPercent: 78,
          yPercent: 62,
          title: 'Seven Zigzag Fortress Gates',
          detail:
            'Seven massive iron-spiked stone gates (Pols) curve up the steep hillside to halt charging war elephants and slow artillery climbs.',
        },
      ],
    },
    visitorInfo: {
      bestTime: 'October to March (clear views across the Mewar plains)',
      nearestHub: 'Udaipur Airport (98 km) · Chittorgarh Junction Rail (5 km)',
      heritageTip:
        'The fort circuit spans over 5 km—hire a local heritage vehicle at Padal Pol to move easily between Rana Kumbha Palace, Vijay Stambha, Padmini Palace, and Kirti Stambha.',
    },
    starterQuestions: [
      'Why did Rana Kumbha build the nine-story Vijay Stambha in 1448?',
      'How did Chittorgarh Fort supply water to an entire hilltop city?',
      'Best time to visit Chittorgarh Fort and how long does the tour take?',
    ],
    aiKnowledge: {
      overview:
        'Spanning a 5-kilometer-long mesa 180 meters high, Chittorgarh Fort (7th–16th century CE) was the storied heartland of Mewar—uniting defensive engineering, Rajput palace architecture, and sacred bhakti heritage.',
      architecture:
        'Protected by seven zigzagging stone gates (*Pols*) along the western ascent, the fort integrates Rana Kumbha’s vaulted palaces, the ornate 37.19-meter *Vijay Stambha*, the 12th-century *Kirti Stambha*, *Padmini’s Island Palace*, and ingenious stepped water reservoirs.',
      history:
        'Home to the Guhila and Sisodia rulers of Mewar, Chittorgarh witnessed three legendary sieges (1303, 1535, and 1567–68) and became a cradle of saint-poet Meera Bai’s devotional music before Mewar’s capital shifted to Udaipur.',
      conservation:
        'Compare Lala Deen Dayal’s 1885 plates of tumbled arches with today’s consolidated ramparts, stabilized *chhatri* pavilions, and revitalized medieval water tanks.',
      visitorGuide:
        'Visit October to March. Dedicate half a day (3–4 hours) to trace the fort from Ram Pol gate through Rana Kumbha Palace, Meera Temple, Vijay Stambha, Gaumukh Reservoir, Padmini Palace, and Kirti Stambha.',
      specificTopics: [
        {
          keywords: ['vijay', 'stambha', 'kumbha', '1448', 'tower', 'victory', 'nine'],
          answer:
            'Maharana **Rana Kumbha** commissioned the nine-story **Vijay Stambha** (1440–1448 CE) to commemorate Mewar’s victory over the combined armies of Malwa and Gujarat under Mahmud Khilji. Its architect **Sutradhara Jaita** inscribed the names of his stone masons right onto the walls, and its nine tiers feature labeled reliefs of Hindu deities—serving as an encyclopedic "visual library" in stone.',
        },
        {
          keywords: ['water', 'kund', 'reservoir', 'gaumukh', '84', 'stepwell'],
          answer:
            'A hilltop fortress is only as strong as its water. Chittorgarh’s planners carved **84 interconnected reservoirs, baoris (stepwells), and tanks** into the basalt-sandstone plateau to harvest every drop of monsoon rain. The sacred **Gaumukh Reservoir** taps a perennial underground fissure emerging from a carved stone cow’s mouth (*gaumukh*), supplying fresh water year-round.',
        },
      ],
    },
  },
  {
    id: 'fatehpur-sikri',
    catalogId: 'CS-ARC-006',
    name: 'Fatehpur Sikri',
    shortName: 'Fatehpur Sikri',
    subtitle: 'Emperor Akbar’s Red Sandstone Imperial City of Synthesis',
    dynasty: 'Mughal',
    dynastyFull: 'Mughal Empire (Emperor Akbar)',
    eraLabel: '16th Century CE · 1571–1585 CE',
    yearNumeric: 1571,
    yearRangeDisplay: '1571 CE – 1585 CE',
    region: 'Agra District, Uttar Pradesh',
    stateName: 'Uttar Pradesh',
    coordinatesLabel: '27.0945° N, 77.6679° E',
    mapPin: { x: 185, y: 194 },
    unescoStatus: 'UNESCO World Heritage Site (1986)',
    protectionBody: 'Archaeological Survey of India (ASI)',
    architecturalStyle: 'Indo-Islamic Mughal Sandstone Trabeate & Arcuate Synthesis',
    summary:
      'Constructed atop a red sandstone ridge in just 14 years as Akbar’s imperial capital, Fatehpur Sikri blends Timurid monumental geometry with indigenous Gujarati and Rajasthani pillar, bracket, and chhatri craftsmanship—before its abrupt abandonment in 1585.',
    historicalLore: [
      'Akbar founded the city after Sufi mystic Sheikh Salim Chishti foretold the birth of his heir Prince Salim (later Emperor Jahangir) in the village of Sikri.',
      'Within the Ibadat Khana ("House of Worship"), Akbar convened Muslim, Hindu, Jain, Zoroastrian, and Jesuit thinkers—shaping his syncretic philosophy of Sulh-i-Kul (Universal Peace).',
      'Designed by imperial workshops in deep-red Sikri sandstone, the white marble tomb of Sheikh Salim Chishti shines like a jewel inside the vast Jama Masjid courtyard.',
    ],
    architecturalHighlights: [
      {
        title: 'Panch Mahal (Five-Story Wind Pavilion)',
        description:
          'A cascading pyramid of 176 individually sculpted red-sandstone columns—decreasing from 84 pillars at ground level to a single four-column chhatri crown.',
        tag: '176 Carved Columns',
      },
      {
        title: 'Buland Darwaza (Gate of Magnificence)',
        description:
          'Soaring 54 meters above the southern steps to celebrate Akbar’s Gujarat campaign, inscribed in sweeping Nastaliq calligraphy.',
        tag: '54m Victory Gate',
      },
      {
        title: 'Diwan-i-Khas Central Lotus Pillar',
        description:
          'An iconic octagonal column crowned by 36 serpentine brackets radiating four elevated stone catwalks to the hall’s corners.',
        tag: 'Architectural Icon',
      },
    ],
    thenRecord: {
      imageUrl: fatehpurThenImg,
      caption:
        'Samuel Bourne’s c. 1870 wet-collodion archival plate showing weathered Sikri pavilions and quiet crumbling terraces long before Lord Curzon’s conservation program.',
      archiveSource: 'Samuel Bourne / KITLV Archive',
      year: '1870',
      photographer: 'Samuel Bourne',
      conservationNote:
        'Under the 1904 Ancient Monuments Preservation Act, ASI restored missing sandstone jali screens, rebuilt crumbled terrace parapets, and conserved the white marble dargah.',
      applySepiaGrade: false,
    },
    nowRecord: {
      imageUrl: fatehpurNowImg,
      caption:
        'Present-day conserved Panch Mahal rising cleanly over the Pachisi imperial stone courtyard with intact sandstone chhatris.',
      source: 'UNESCO Living Archive',
      year: 'Present',
      stateNote:
        'Preserved urban citadel across the Palace Complex and Jama Masjid precinct with restored drainage channels and sandstone masonry.',
    },
    panorama: {
      imageUrl: fatehpurPanoImg,
      fieldNotes:
        'Wide panoramic sweep across the Anup Talao and Pachisi Courtyard linking Panch Mahal, Diwan-i-Khas, and Akbar’s private chambers.',
      hotspots: [
        {
          id: 'sikri-panch',
          xPercent: 22,
          yPercent: 42,
          title: 'Panch Mahal Open Pavilion',
          detail:
            'Originally fitted with stone jali screens between columns, this airy tiered tower captured monsoon breezes for royal women.',
        },
        {
          id: 'sikri-pachisi',
          xPercent: 52,
          yPercent: 72,
          title: 'Pachisi Court & Anup Talao',
          detail:
            'Red sandstone flagstones form a colossal cross-shaped board game courtyard beside the square Anup Talao water tank where Tansen performed.',
        },
        {
          id: 'sikri-diwan',
          xPercent: 78,
          yPercent: 46,
          title: 'Diwan-i-Khas & Khwabgah',
          detail:
            'Akbar sat enthroned upon the central lotus-bracket column while four ministers conversed from corner balconies.',
        },
      ],
    },
    visitorInfo: {
      bestTime: 'October to March (late afternoon turns the sandstone luminous crimson)',
      nearestHub: 'Agra (37 km) · Fatehpur Sikri Railway Station (2 km)',
      heritageTip:
        'Walk past the Palace Complex into the adjacent Jama Masjid courtyard to view Buland Darwaza and the white marble dargah of Sheikh Salim Chishti.',
    },
    starterQuestions: [
      'Why did Akbar abandon Fatehpur Sikri after only 14 years?',
      'How does Panch Mahal blend Mughal and Rajasthani architectural styles?',
      'What is the best time of day to visit Fatehpur Sikri?',
    ],
    aiKnowledge: {
      overview:
        'Built between 1571 and 1585 CE on a rocky Sikri ridge, Fatehpur Sikri is one of history’s best-preserved planned imperial capitals—a single creative moment frozen in red sandstone.',
      architecture:
        'Rather than relying exclusively on Persian arches, Akbar’s master builders employed Hindu and Gujarati trabeate post-and-beam engineering: carved serpentine brackets, deep sloping *chhajja* eaves, open-column *Panch Mahal* tiers, and perforated *jali* screens.',
      history:
        'Named after Akbar’s conquest of Gujarat ("City of Victory"), Fatehpur Sikri served as the Mughal empire’s nerve center until 1585, when Akbar moved his court to Lahore for 13 years to stabilize the northwestern frontier, leaving Sikri’s water supply strained.',
      conservation:
        'Samuel Bourne’s 1870 plates capture Sikri as an eerily quiet ghost capital before early 20th-century conservation repaired broken *chhatris*, cleared debris from the *Anup Talao*, and protected the inlaid marble tomb of Salim Chishti.',
      visitorGuide:
        'Visit October through March, ideally arriving at 2:30 PM so you tour the Palace Complex first and catch warm sunset light across the **Jama Masjid** and **Buland Darwaza**.',
      specificTopics: [
        {
          keywords: ['abandon', 'leave', '1585', 'water', 'lahore', 'years', 'deserted'],
          answer:
            'Akbar did not abandon Fatehpur Sikri suddenly out of whim—two practical forces drove the shift in **1585 CE**. First, the rocky Sikri ridge lacked reliable perennial water as the city’s population boomed, even after damming a nearby artificial lake. Second, geopolitical threats along the Kabul-Kandahar frontier required Akbar to relocate his imperial headquarters to **Lahore** for 13 years—and when he later returned south, Agra Fort remained his base.',
        },
        {
          keywords: ['panch', 'mahal', 'blend', 'style', 'column', 'bracket', 'gujarati'],
          answer:
            'The five-story **Panch Mahal** showcases Akbar’s unique *Indo-Islamic synthesis*: while its symmetrical receding silhouette recalls Mughal garden pavilions, its structural skeleton is pure **Gujarati and Rajasthani trabeate craftsmanship**—176 slender columns (no two identically carved on the ground tier!) supporting flat stone lintels, deep rain eaves (*chhajjas*), and crowning domed *chhatris*.',
        },
      ],
    },
  },
  {
    id: 'shantiniketan',
    catalogId: 'CS-ARC-007',
    name: 'Shantiniketan — Visva-Bharati Heritage Complex',
    shortName: 'Shantiniketan',
    subtitle: 'Rabindranath Tagore’s Living Sanctuary of Open-Air Learning & Art',
    dynasty: 'Bengal Renaissance',
    dynastyFull: 'Bengal Renaissance · Visva-Bharati (Rabindranath Tagore)',
    eraLabel: '19th–20th Century CE · 1863–1941 CE',
    yearNumeric: 1921,
    yearRangeDisplay: '1863 CE – 1941 CE',
    region: 'Bolpur, Birbhum District, West Bengal',
    stateName: 'West Bengal',
    coordinatesLabel: '23.6795° N, 87.6852° E',
    mapPin: { x: 340, y: 253 },
    unescoStatus: 'UNESCO World Heritage Site (2023)',
    protectionBody: 'Visva-Bharati & Archaeological Survey of India (ASI)',
    architecturalStyle: 'Pan-Asian Modernism, Tapovana Open-Air & Mud Architecture',
    summary:
      'Founded by Maharshi Debendranath Tagore in 1863 and reimagined by Nobel laureate Rabindranath Tagore into Visva-Bharati University (1921), Shantiniketan pioneered an anti-colonial, ecological architecture uniting Upasana Griha, the Uttarayan residences, and Kala Bhavana’s murals.',
    historicalLore: [
      'In 1901 Rabindranath Tagore launched the experimental Brahmacharyashrama school here under open skies, rejecting boxed British colonial classrooms in favor of classes beneath mango, banyan, and chhatim trees.',
      'Unlike grand stone citadels, Shantiniketan elevated humble laterite soil, lime plaster, bamboo, and hand-painted frescoes into a radical Pan-Asian modernism shaped by Tagore, Nandalal Bose, Surendranath Kar, and Ramkinkar Baij.',
      'In September 2023, UNESCO inscribed Santiniketan on the World Heritage List as an extraordinary living monument to international humanism and nature-centered pedagogy.',
    ],
    architecturalHighlights: [
      {
        title: 'Upasana Griha (Stained-Glass Prayer Hall)',
        description:
          'Built in 1891 on Debendranath’s ashram grounds using delicate Belgian colored-glass panels, cast-iron pillars, and marble steps for silent contemplation.',
        tag: 'Kanch Mandir',
      },
      {
        title: 'Uttarayan Complex (Five Tagore Homes)',
        description:
          'Rathindranath Tagore & Surendranath Kar designed Udayan, Konarka, Shyamali (Sculpted Mud House), Punascha, and Udichi—blending Buddhist chaitya eaves, Mughal jalis, and Santhal mud walls.',
        tag: 'Udayan & Shyamali',
      },
      {
        title: 'Kala Bhavana Murals & Open-Air Sculptures',
        description:
          'Nandalal Bose’s Black House (Kalo Bari) reliefs, Benodebehari Mukherjee’s sweeping Hindi Bhavana fresco, and Ramkinkar Baij’s monumental outdoor cement sculptures.',
        tag: 'Bengal Art Modernism',
      },
    ],
    thenRecord: {
      imageUrl: shantiniketanThenImg,
      caption:
        '1917 archival plate from Shantiniketan: The Bolpur School of Rabindranath Tagore, illustrating open-air classes seated on woven mats beneath the Sal grove.',
      archiveSource: 'Visva-Bharati / 1917 Archival Plate',
      year: '1917',
      photographer: 'Bolpur School Monograph',
      conservationNote:
        'Following UNESCO inscription in 2023, Visva-Bharati and ASI conserved Shyamali’s sculpted mud reliefs, Upasana Griha’s cast-iron stained glass tracery, and Kala Bhavana frescoes.',
      applySepiaGrade: true,
    },
    nowRecord: {
      imageUrl: shantiniketanNowImg,
      caption:
        'Present-day conserved Upasana Griha (Prayer Hall) glowing amid red laterite soil (khoai) pathways and evergreen ashram shade trees.',
      source: 'UNESCO Living Archive',
      year: 'Present',
      stateNote:
        'Active university and living cultural complex maintaining open-air classes at Patha Bhavana, Rabindra Bhavana archives, and Kala Bhavana studios.',
    },
    panorama: {
      imageUrl: shantiniketanPanoImg,
      fieldNotes:
        'Explore the Kala Bhavana courtyard, Kalo Bari relief studio, and pathways connecting Upasana Griha to Uttarayan.',
      hotspots: [
        {
          id: 'shanti-upasana',
          xPercent: 25,
          yPercent: 48,
          title: 'Upasana Griha & Chhatimtala',
          detail:
            'Every Wednesday morning, students and teachers still gather at the non-denominational stained-glass hall where glass louvers filter dawn sunlight.',
        },
        {
          id: 'shanti-kala',
          xPercent: 52,
          yPercent: 52,
          title: 'Kala Bhavana & Kalo Bari',
          detail:
            'The Black House (Kalo Bari) built of mud and coal-tar showcases bas-reliefs inspired by Ajanta, Bharhut, and Mahabalipuram carved by Nandalal Bose’s students.',
        },
        {
          id: 'shanti-uttarayan',
          xPercent: 78,
          yPercent: 42,
          title: 'Uttarayan Complex & Shyamali',
          detail:
            'Rabindranath Tagore’s late-life enclosure featuring Udayan’s stepped terraces and Shyamali—an ecological mud house where Mahatma Gandhi once stayed.',
        },
      ],
    },
    visitorInfo: {
      bestTime: 'December to March (Poush Mela winter craft fair & Basanta Utsav spring)',
      nearestHub: 'Bolpur–Shantiniketan Railhead (3 km) · Kolkata (160 km)',
      heritageTip:
        'Walk early morning from Chhatimtala and Upasana Griha through the Sal-tree Patha Bhavana grounds to Kala Bhavana and the Uttarayan Rabindra Bhavana Museum.',
    },
    starterQuestions: [
      'Why did Rabindranath Tagore design Shantiniketan around open-air learning?',
      'What makes Upasana Griha, Uttarayan, and Kala Bhavana architecturally unique?',
      'Best time to visit Shantiniketan and how to experience its living heritage?',
    ],
    aiKnowledge: {
      overview:
        'Inscribed by UNESCO in 2023, Shantiniketan is unlike any ancient stone fortress: it is a 20th-century living university born from the **Bengal Renaissance**, where architecture, mural art, trees, and education merge seamlessly.',
      architecture:
        'Shantiniketan spans three interwoven landmarks: **Upasana Griha** (1891 iron-and-Belgian-glass prayer hall), the **Uttarayan Complex** (five highly experimental houses for Tagore—including mud-built *Shyamali* and *Udayan*), and **Kala Bhavana**, home to the mud-and-tar *Kalo Bari* and monumental murals by Nandalal Bose and Benodebehari Mukherjee.',
      history:
        'Debendranath Tagore discovered peace beneath two Chhatim trees in 1863 and named the ashram *Shantiniketan* ("Abode of Peace"). In 1901 his son Rabindranath founded a school here, expanding it in 1921 into *Visva-Bharati*—attracting scholars like Sylvan Lévi, Okakura Kakuzo, and C.F. Andrews.',
      conservation:
        'Unlike marble monuments, Shantiniketan’s mud-plaster buildings (*Shyamali*, *Kalo Bari*) and outdoor laterite sculptures by Ramkinkar Baij require delicate seasonal care—preserving earthen textures without sealing out their organic breathability.',
      visitorGuide:
        'Visit between November and March—especially late December for **Poush Mela** or March for **Basanta Utsav**. Spend quiet morning hours around Upasana Griha, walk past Patha Bhavana’s tree-shaded classrooms, inspect Kala Bhavana’s murals, and tour Uttarayan Museum.',
      specificTopics: [
        {
          keywords: ['open-air', 'learning', 'class', 'tree', 'nature', 'tagore', 'tapovana', 'school'],
          answer:
            'Rabindranath Tagore believed colonial brick classrooms functioned like "factories" that severed children from curiosity and the rhythms of seasons. Inspired by the ancient **Tapovana** forest-hermitage ideal, he set classes at **Amrakunja** (the Mango Grove) and **Sal Bithi** so birdsong, monsoon clouds, and red laterite earth became living teachers alongside books and music.',
        },
        {
          keywords: ['upasana', 'uttarayan', 'kala', 'bhavana', 'mural', 'shyamali', 'udayan', 'glass'],
          answer:
            'Shantiniketan’s three architectural jewels embody distinct facets of Bengal Renaissance modernism:\n• **Upasana Griha (Kanch Mandir):** An airy 1891 cast-iron pavilion glazed with multicolored Belgian stained glass and marble floors, lit inside by candles every Wednesday.\n• **Uttarayan Complex:** Five residences—including asymmetrical *Udayan* and the experimental earthen mud-house *Shyamali*—blending Indian cave motifs with Japanese and local Santhal aesthetics.\n• **Kala Bhavana:** Features Nandalal Bose’s coal-tar-and-mud *Kalo Bari*, Benodebehari’s *Medieval Saints* mural, and Ramkinkar Baij’s modernist outdoor sculptures.',
        },
      ],
    },
  },
];
