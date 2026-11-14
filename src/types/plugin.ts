export type PluginCategory =
  | 'games'
  | 'audio'
  | 'visual_fx'
  | 'cards'
  | 'interactivity'
  | 'layout';

export interface PluginPropSchema {
  key: string;
  label: string;
  type: 'text' | 'number' | 'color' | 'boolean' | 'select' | 'image' | 'audio';
  default: any;
  options?: { label: string; value: string }[];
  description?: string;
  required?: boolean;
}

export interface PluginManifest {
  id: string; // e.g. "candleblow-game"
  name: string; // e.g. "Candle Flame & Wish Blow"
  version: string; // Semantic version e.g. "1.2.0"
  author: {
    name: string;
    avatar?: string;
    verified?: boolean;
  };
  category: PluginCategory;
  description: string;
  shortDescription: string;
  icon: string; // Material symbol or emoji
  thumbnailUrl: string;
  priceINR: number; // 0 for Free
  installsCount: number;
  rating: number; // 0.0 - 5.0
  reviewsCount: number;
  tags: string[];
  pieceTemplate: {
    type: string;
    defaultProps: Record<string, any>;
    defaultStyle?: Record<string, any>;
  };
  propsSchema: PluginPropSchema[];
  sandboxed: boolean;
  assets?: {
    soundUrl?: string;
    particlesUrl?: string;
    bannerUrl?: string;
  };
  changelog?: {
    version: string;
    date: string;
    changes: string[];
  }[];
}

export interface InstalledPluginRecord {
  pluginId: string;
  installedAt: string;
  version: string;
  customDefaults?: Record<string, any>;
}
