import { CreatorProject, OccasionType, ProjectStatus } from '../types/project';

const STORAGE_KEY = 'wishcraft_creator_projects_cache';

const INITIAL_PROJECTS: CreatorProject[] = [
  {
    id: 'proj_celestial_01',
    creatorUid: 'admin_user',
    creatorEmail: 'wishcraft12@gmail.com',
    title: 'Celestial Birthday Wish',
    occasion: 'birthday',
    status: 'published',
    priceInINR: 99,
    totalSales: 382,
    totalRevenue: 37818,
    creatorEarnings: 30254, // 80%
    viewsCount: 2450,
    thumbnailUrl: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&w=600&q=80',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    designData: {
      theme: 'royal-velvet',
      musicTrack: 'Starlight Lullaby',
      pages: [
        { id: 'page_1', title: 'Cosmic Greeting', pieces: [] },
        { id: 'page_2', title: 'Constellation Memories', pieces: [] }
      ]
    }
  },
  {
    id: 'proj_reverie_02',
    creatorUid: 'admin_user',
    creatorEmail: 'wishcraft12@gmail.com',
    title: "Rhea's 25th Starlight Reverie",
    occasion: 'proposal',
    status: 'under_review',
    priceInINR: 149,
    totalSales: 124,
    totalRevenue: 18476,
    creatorEarnings: 14780, // 80%
    viewsCount: 980,
    thumbnailUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    designData: {
      theme: 'sapphire-vault',
      musicTrack: 'Celestial Strings',
      pages: [
        {
          id: 'page_1',
          title: 'Secret Chamber',
          pieces: [
            {
              id: 'rev_h1',
              type: 'heading',
              props: { title: "Rhea's Starlight Reverie" }
            },
            {
              id: 'rev_let1',
              type: 'letter',
              props: { body: "Under a sky of endless stars, every moment with you feels written in the cosmos. Happy 25th birthday, my forever star." }
            },
            {
              id: 'rev_vault1',
              type: 'vault_lock',
              props: { code: '1124', hint: 'The day we first met' }
            },
            {
              id: 'rev_music1',
              type: 'music_player',
              props: { songTitle: 'Celestial Strings', artist: 'WishCraft Acoustic' }
            }
          ]
        },
        { id: 'page_2', title: 'Our Timeline', pieces: [] }
      ]
    }
  },
  {
    id: 'proj_obsidian_03',
    creatorUid: 'admin_user',
    creatorEmail: 'wishcraft12@gmail.com',
    title: 'Obsidian Velvet Keepsake',
    occasion: 'anniversary',
    status: 'draft',
    priceInINR: 199,
    totalSales: 0,
    totalRevenue: 0,
    creatorEarnings: 0,
    viewsCount: 42,
    thumbnailUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    designData: {
      theme: 'obsidian-vault',
      pages: [
        {
          id: 'page_1',
          title: 'Unfolding Heart',
          pieces: [
            {
              id: 'obs_h1',
              type: 'heading',
              props: { title: 'Obsidian Velvet Keepsake' }
            },
            {
              id: 'obs_let1',
              type: 'letter',
              props: { body: 'In the quiet spaces between words, love builds its most enduring monuments.' }
            },
            {
              id: 'obs_scratch1',
              type: 'scratch_card',
              props: { secretMessage: 'Dinner under the Parisian lights at 8 PM.' }
            }
          ]
        }
      ]
    }
  }
];

export class ProjectService {
  private static getStoredProjects(): CreatorProject[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.warn('Failed to read projects from localStorage:', e);
    }
    // Seed initial demo data
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PROJECTS));
    return INITIAL_PROJECTS;
  }

  private static saveProjects(projects: CreatorProject[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch (e) {
      console.warn('Failed to save projects to localStorage:', e);
    }
  }

  static async listProjects(filterStatus?: ProjectStatus | 'all', search?: string): Promise<CreatorProject[]> {
    let projects = this.getStoredProjects();

    if (filterStatus && filterStatus !== 'all') {
      projects = projects.filter(p => p.status === filterStatus);
    }

    if (search && search.trim()) {
      const q = search.toLowerCase().trim();
      projects = projects.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.occasion.toLowerCase().includes(q)
      );
    }

    // Sort by latest updated
    return projects.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }

  static async getProject(id: string): Promise<CreatorProject | null> {
    const projects = this.getStoredProjects();
    return projects.find(p => p.id === id) || null;
  }

  static async createProject(params: {
    title: string;
    occasion: OccasionType;
    mode: 'blank' | 'curated';
    templateTheme?: string;
  }): Promise<CreatorProject> {
    const projects = this.getStoredProjects();
    const newId = 'proj_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now().toString(36);
    
    const newProject: CreatorProject = {
      id: newId,
      creatorUid: 'current_user',
      creatorEmail: 'creator@wishcraft.app',
      title: params.title || 'Untitled Wish Experience',
      occasion: params.occasion,
      status: 'draft',
      priceInINR: 99,
      totalSales: 0,
      totalRevenue: 0,
      creatorEarnings: 0,
      viewsCount: 0,
      thumbnailUrl: params.occasion === 'proposal'
        ? 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80'
        : params.occasion === 'anniversary'
        ? 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80'
        : 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&w=600&q=80',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      designData: {
        theme: params.templateTheme || 'royal-velvet',
        pages: [
          {
            id: 'page_1',
            title: 'Welcome Gate',
            pieces: []
          }
        ]
      }
    };

    projects.unshift(newProject);
    this.saveProjects(projects);
    return newProject;
  }

  static async duplicateProject(id: string): Promise<CreatorProject | null> {
    const projects = this.getStoredProjects();
    const target = projects.find(p => p.id === id);
    if (!target) return null;

    const copyId = 'proj_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now().toString(36);
    const copyProject: CreatorProject = {
      ...JSON.parse(JSON.stringify(target)),
      id: copyId,
      title: `${target.title} (Copy)`,
      status: 'draft',
      totalSales: 0,
      totalRevenue: 0,
      creatorEarnings: 0,
      viewsCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    projects.unshift(copyProject);
    this.saveProjects(projects);
    return copyProject;
  }

  static async updateProjectStatus(id: string, status: ProjectStatus): Promise<boolean> {
    const projects = this.getStoredProjects();
    const target = projects.find(p => p.id === id);
    if (!target) return false;

    target.status = status;
    target.updatedAt = new Date().toISOString();
    this.saveProjects(projects);
    return true;
  }

  static async deleteProject(id: string): Promise<boolean> {
    const projects = this.getStoredProjects();
    const filtered = projects.filter(p => p.id !== id);
    if (filtered.length === projects.length) return false;

    this.saveProjects(filtered);
    return true;
  }

  static async getMetrics(): Promise<{
    totalRevenueINR: number;
    creatorEarningsINR: number;
    activePagesCount: number;
    avgConversionRate: number;
  }> {
    const projects = this.getStoredProjects();
    const totalRevenueINR = projects.reduce((acc, p) => acc + (p.totalRevenue || 0), 0);
    const creatorEarningsINR = Math.round(totalRevenueINR * 0.8);
    const activePagesCount = projects.filter(p => p.status === 'published' || p.status === 'under_review').length;
    const avgConversionRate = 8.4;

    return {
      totalRevenueINR,
      creatorEarningsINR,
      activePagesCount,
      avgConversionRate
    };
  }
}
