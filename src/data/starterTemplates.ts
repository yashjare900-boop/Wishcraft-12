import { OccasionType, StoryPage } from '../types/schema';

export interface StarterDefinition {
  type: OccasionType;
  title: string;
  subtitle: string;
  icon: string;
  category: 'occasion' | 'format';
  theme: string;
  musicTrack: string;
  defaultPriceINR: number;
  thumbnailUrl: string;
  colorClass: string;
  starterJSON: {
    format: string;
    theme: string;
    musicTrack: string;
    pages: StoryPage[];
  };
}

export const STARTER_TEMPLATES: StarterDefinition[] = [
  // --- Occasion Starters ---
  {
    type: 'birthday',
    title: 'Birthday',
    subtitle: 'Milestones & toasts',
    icon: 'cake',
    category: 'occasion',
    theme: 'royal-velvet',
    musicTrack: 'Starlight Acoustic Waltz',
    defaultPriceINR: 99,
    thumbnailUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80',
    colorClass: 'from-amber-500/10 via-rose-500/5 to-transparent text-amber-700',
    starterJSON: {
      format: 'interactive_story',
      theme: 'royal-velvet',
      musicTrack: 'Starlight Acoustic Waltz',
      pages: [
        {
          id: 'p1',
          title: 'Birthday Prelude',
          layout: 'hero_center',
          pieces: [
            { id: 'b1', type: 'heading', content: { text: 'Another Year of Pure Radiance' } },
            { id: 'b2', type: 'music_player', content: { track: 'Starlight Acoustic Waltz', autoPlay: true } }
          ]
        },
        {
          id: 'p2',
          title: 'Memory Gallery',
          layout: 'polaroid_reel',
          pieces: [
            { id: 'b3', type: 'photo_gallery', content: { title: 'Chapter 24 in Pictures' } }
          ]
        }
      ]
    }
  },
  {
    type: 'proposal',
    title: 'Proposal',
    subtitle: 'Interactive vows',
    icon: 'diamond',
    category: 'occasion',
    theme: 'sapphire-vault',
    musicTrack: 'Eternal Piano Symphony',
    defaultPriceINR: 199,
    thumbnailUrl: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=600&q=80',
    colorClass: 'from-[#1A7CFF]/15 via-[#7C5CFF]/10 to-white/60 text-[#1A7CFF]',
    starterJSON: {
      format: 'biometric_vault',
      theme: 'sapphire-vault',
      musicTrack: 'Eternal Piano Symphony',
      pages: [
        {
          id: 'p1',
          title: 'Heartbeat Biometric Gate',
          layout: 'fingerprint_lock',
          pieces: [
            { id: 'b1', type: 'vault_lock', content: { prompt: 'Hold your thumb to verify true love', durationSec: 3 } }
          ]
        },
        {
          id: 'p2',
          title: 'The Question',
          layout: 'cinematic_reveal',
          pieces: [
            { id: 'b2', type: 'heading', content: { text: 'Will you embark on forever with me?' } },
            { id: 'b3', type: 'letter', content: { body: 'From our first coffee in Mumbai to every quiet sunset...' } }
          ]
        }
      ]
    }
  },
  {
    type: 'anniversary',
    title: 'Anniversary',
    subtitle: 'Love & memory reels',
    icon: 'all_inclusive',
    category: 'occasion',
    theme: 'obsidian-vault',
    musicTrack: 'Golden Truce Ambient Strings',
    defaultPriceINR: 149,
    thumbnailUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80',
    colorClass: 'from-orange-500/10 via-amber-400/5 to-transparent text-orange-700',
    starterJSON: {
      format: 'timeline_reel',
      theme: 'obsidian-vault',
      musicTrack: 'Golden Truce Ambient Strings',
      pages: [
        {
          id: 'p1',
          title: '365 Days of Us',
          layout: 'timeline_cards',
          pieces: [
            { id: 'b1', type: 'heading', content: { text: 'Happy Anniversary My Love' } }
          ]
        }
      ]
    }
  },
  {
    type: 'sorry',
    title: 'Sorry',
    subtitle: 'Gentle heartfelt notes',
    icon: 'favorite',
    category: 'occasion',
    theme: 'velvet-glass',
    musicTrack: 'Warm Heartstrings',
    defaultPriceINR: 99,
    thumbnailUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    colorClass: 'from-blue-400/10 via-indigo-300/5 to-transparent text-blue-700',
    starterJSON: {
      format: 'gentle_amends',
      theme: 'velvet-glass',
      musicTrack: 'Warm Heartstrings',
      pages: [
        {
          id: 'p1',
          title: 'A Note from the Heart',
          layout: 'letterbox',
          pieces: [
            { id: 'b1', type: 'letter', content: { text: 'I am truly sorry. You mean the world to me...' } }
          ]
        }
      ]
    }
  },
  {
    type: 'thank_you',
    title: 'Thank you',
    subtitle: 'Gratitude keepsakes',
    icon: 'card_giftcard',
    category: 'occasion',
    theme: 'royal-velvet',
    musicTrack: 'Warm Acoustic Gratitude',
    defaultPriceINR: 99,
    thumbnailUrl: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80',
    colorClass: 'from-emerald-400/10 via-teal-300/5 to-transparent text-emerald-700',
    starterJSON: {
      format: 'gratitude_note',
      theme: 'royal-velvet',
      musicTrack: 'Warm Acoustic Gratitude',
      pages: [
        {
          id: 'p1',
          title: 'With Sincere Thanks',
          layout: 'ribbon_unfold',
          pieces: [
            { id: 'b1', type: 'heading', content: { text: 'Thank You for Everything' } }
          ]
        }
      ]
    }
  },
  {
    type: 'just_because',
    title: 'Just because',
    subtitle: 'Everyday magic',
    icon: 'auto_awesome',
    category: 'occasion',
    theme: 'royal-velvet',
    musicTrack: 'Cosmic Bells & Harp',
    defaultPriceINR: 99,
    thumbnailUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    colorClass: 'from-fuchsia-500/10 via-pink-400/5 to-transparent text-fuchsia-700',
    starterJSON: {
      format: 'everyday_sparkle',
      theme: 'royal-velvet',
      musicTrack: 'Cosmic Bells & Harp',
      pages: [
        {
          id: 'p1',
          title: 'A Little Sparkle for Your Day',
          layout: 'sparkle_box',
          pieces: [
            { id: 'b1', type: 'heading', content: { text: 'Just Wanted to Make You Smile' } }
          ]
        }
      ]
    }
  },

  // --- Special Formats ---
  {
    type: 'vault',
    title: 'Biometric Vault',
    subtitle: 'Fingerprint lock & reveal',
    icon: 'fingerprint',
    category: 'format',
    theme: 'obsidian-vault',
    musicTrack: 'Deep Secret Ambient',
    defaultPriceINR: 199,
    thumbnailUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    colorClass: 'from-violet-500/15 via-purple-500/10 to-transparent text-violet-700',
    starterJSON: {
      format: 'biometric_vault',
      theme: 'obsidian-vault',
      musicTrack: 'Deep Secret Ambient',
      pages: [
        {
          id: 'p1',
          title: 'Encrypted Vault Screen',
          layout: 'fingerprint_scanner',
          pieces: [
            { id: 'b1', type: 'vault_lock', content: { secretCode: '1402', biometricEnabled: true } }
          ]
        }
      ]
    }
  },
  {
    type: 'scratch',
    title: 'Scratch Card Reveal',
    subtitle: 'Interactive coin scratch',
    icon: 'toll',
    category: 'format',
    theme: 'royal-velvet',
    musicTrack: 'Celebration Chimes',
    defaultPriceINR: 149,
    thumbnailUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80',
    colorClass: 'from-amber-400/15 via-yellow-300/10 to-transparent text-amber-800',
    starterJSON: {
      format: 'scratch_card',
      theme: 'royal-velvet',
      musicTrack: 'Celebration Chimes',
      pages: [
        {
          id: 'p1',
          title: 'Scratch to Reveal Surprise',
          layout: 'scratch_canvas',
          pieces: [
            { id: 'b1', type: 'scratch_card', content: { scratchAreaPercent: 65, hiddenMessage: 'Surprise Vacation to Goa!' } }
          ]
        }
      ]
    }
  },
  {
    type: 'audio',
    title: 'Audio Story Reel',
    subtitle: 'Voice notes & curated playlist',
    icon: 'music_note',
    category: 'format',
    theme: 'sapphire-vault',
    musicTrack: 'Lo-Fi Romance Beats',
    defaultPriceINR: 149,
    thumbnailUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80',
    colorClass: 'from-indigo-500/15 via-blue-400/10 to-transparent text-indigo-700',
    starterJSON: {
      format: 'audio_story',
      theme: 'sapphire-vault',
      musicTrack: 'Lo-Fi Romance Beats',
      pages: [
        {
          id: 'p1',
          title: 'Soundtrack of Memories',
          layout: 'vinyl_player',
          pieces: [
            { id: 'b1', type: 'music_player', content: { tracks: ['Track 1', 'Track 2'] } }
          ]
        }
      ]
    }
  }
];

export const BLANK_STARTER = {
  type: 'blank' as OccasionType,
  title: 'Blank Canvas',
  subtitle: 'Craft from pure zero',
  theme: 'royal-velvet',
  starterJSON: {
    format: 'blank_canvas',
    theme: 'royal-velvet',
    musicTrack: 'Default Acoustic Ambient',
    pages: [
      {
        id: 'p1',
        title: 'Untitled Page',
        layout: 'blank',
        pieces: []
      }
    ]
  }
};
