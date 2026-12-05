export type DynastyEra =
  | 'All'
  | 'Maurya'
  | 'Gupta'
  | 'Pallava'
  | 'Chandela'
  | 'Mewar'
  | 'Mughal'
  | 'Bengal Renaissance';

export interface ArchivalHighlight {
  title: string;
  description: string;
  tag: string;
}

export interface PanoramaHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  title: string;
  detail: string;
}

export interface ThenRecord {
  imageUrl: string;
  caption: string;
  archiveSource: string;
  year: string;
  photographer: string;
  conservationNote: string;
  applySepiaGrade?: boolean;
}

export interface NowRecord {
  imageUrl: string;
  caption: string;
  source: string;
  year: string;
  stateNote: string;
}

export interface AiTopicRule {
  keywords: string[];
  answer: string;
}

export interface HeritageSite {
  id: string;
  catalogId: string;
  name: string;
  shortName: string;
  subtitle: string;
  dynasty: Exclude<DynastyEra, 'All'>;
  dynastyFull: string;
  eraLabel: string;
  yearNumeric: number;
  yearRangeDisplay: string;
  region: string;
  stateName: string;
  coordinatesLabel: string;
  mapPin: { x: number; y: number };
  unescoStatus: string;
  protectionBody: string;
  architecturalStyle: string;
  summary: string;
  historicalLore: string[];
  architecturalHighlights: ArchivalHighlight[];
  thenRecord: ThenRecord;
  nowRecord: NowRecord;
  panorama: {
    imageUrl: string;
    fieldNotes: string;
    hotspots: PanoramaHotspot[];
  };
  visitorInfo: {
    bestTime: string;
    nearestHub: string;
    heritageTip: string;
  };
  starterQuestions: [string, string, string];
  aiKnowledge: {
    overview: string;
    architecture: string;
    history: string;
    conservation: string;
    visitorGuide: string;
    specificTopics: AiTopicRule[];
  };
}
