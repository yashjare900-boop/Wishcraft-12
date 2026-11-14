export type ProjectStatus = 'draft' | 'under_review' | 'published' | 'archived';

export type OccasionType = 
  | 'birthday'
  | 'proposal'
  | 'anniversary'
  | 'sorry'
  | 'milestone'
  | 'valentine'
  | 'celebration';

export interface StoryPage {
  id: string;
  title: string;
  layout?: string;
  backgroundTheme?: string;
  pieces: Array<Record<string, any>>;
}

export interface CreatorProject {
  id: string;
  creatorUid: string;
  creatorEmail: string;
  title: string;
  occasion: OccasionType;
  status: ProjectStatus;
  priceInINR: number;
  totalSales: number;
  totalRevenue: number;
  creatorEarnings: number; // 80% split
  viewsCount: number;
  thumbnailUrl?: string;
  createdAt: string;
  updatedAt: string;
  designData: {
    theme: string;
    musicTrack?: string;
    pages: StoryPage[];
  };
}
