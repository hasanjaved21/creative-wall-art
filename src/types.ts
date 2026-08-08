export type CategoryType = 'all' | 'elementary' | 'kindergarten' | 'stem' | 'playground' | 'library' | 'commercial';

export interface Project {
  id: string;
  title: string;
  category: CategoryType;
  categoryLabel: string;
  location: string;
  clientType: string;
  imageUrl: string;
  dimensions: string;
  completionDays: number;
  description: string;
  highlights: string[];
  colorsUsed: string[];
  interactiveElements: string[];
  beforeImage?: string;
  studentInvolvement: boolean;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface WallQuoteInput {
  venueType: string;
  wallType: 'drywall' | 'brick' | 'concrete' | 'wood' | 'stucco';
  wallLocation: 'indoor' | 'outdoor' | 'both';
  widthFeet: number;
  heightFeet: number;
  numberOfWalls: number;
  complexityLevel: 'basic' | 'medium' | 'high' | 'masterpiece';
  addOns: {
    antiGraffitiCoat: boolean;
    glowInTheDarkAccents: boolean;
    studentPaintDay: boolean;
    expressDelivery: boolean;
  };
  contactName: string;
  organization: string;
  email: string;
  phone: string;
  notes: string;
}

export interface MuralAIConcept {
  title: string;
  artisticVision: string;
  educationalFeatures: string[];
  colorPalette: Array<{ hex: string; name: string; usage: string }>;
  executionTimeline: string[];
  studentParticipationPlan: string;
  estimatedPaintNeeded: string;
}
