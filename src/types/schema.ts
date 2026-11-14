// Typed database schemas for WishCraft Creator Studio (from /docs/wishcraft-studio-spec.md)

export type ProjectStatus =
  | 'draft'
  | 'under_review'
  | 'in_review'
  | 'published'
  | 'approved'
  | 'needs_changes'
  | 'rejected';

export interface ReviewChecklistItem {
  id: string;
  label: string;
  passed: boolean;
  notes?: string;
}

export interface ReviewFeedback {
  reviewerName: string;
  reviewerAvatar?: string;
  reviewedAt: string;
  status: 'approved' | 'needs_changes' | 'rejected';
  notes: string;
  checklistResults: ReviewChecklistItem[];
}

export type OccasionType =
  | 'birthday'
  | 'proposal'
  | 'anniversary'
  | 'sorry'
  | 'thank_you'
  | 'just_because'
  | 'blank'
  | 'vault'
  | 'scratch'
  | 'audio';

export interface StoryPiece {
  id: string;
  type: 'heading' | 'letter' | 'vault_lock' | 'scratch_card' | 'music_player' | 'photo_gallery' | 'countdown';
  content: Record<string, any>;
  style?: Record<string, any>;
}

export interface StoryPage {
  id: string;
  title: string;
  layout?: string;
  backgroundTheme?: string;
  pieces: StoryPiece[];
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
  thumbnailUrl: string;
  updatedAt: string;
  createdAt: string;
  designData: {
    format: string;
    theme: string;
    musicTrack?: string;
    pages: StoryPage[];
  };
  reviewFeedback?: ReviewFeedback;
}

export interface TemplateListing {
  id: string;
  title: string;
  occasion: OccasionType;
  creatorName: string;
  creatorAvatar: string;
  priceInINR: number;
  rating: number;
  salesCount: number;
  thumbnailUrl: string;
  theme: string;
  isFlagship?: boolean;
}

export interface OrderRecord {
  id: string;
  projectId: string;
  projectTitle: string;
  customerName: string;
  customerEmail: string;
  grossAmountINR: number;
  creatorShareINR: number; // 80%
  platformFeeINR: number; // 20%
  razorpayPaymentId: string;
  razorpayOrderId: string;
  status: 'completed' | 'pending' | 'refunded';
  createdAt: string;
  timeAgo?: string;
}

export interface PayoutRecord {
  id: string;
  creatorUid: string;
  amountINR: number;
  upiId: string;
  utr?: string;
  status: 'completed' | 'pending' | 'processing';
  requestedAt: string;
  processedAt?: string;
}
