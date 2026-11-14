import { CreatorProject, OrderRecord, PayoutRecord, ProjectStatus, TemplateListing } from '../types/schema';
import { STARTER_TEMPLATES, BLANK_STARTER } from '../data/starterTemplates';

export const MOCK_RAZORPAY = true;

const PROJECTS_KEY = 'wishcraft_spec_projects';
const ORDERS_KEY = 'wishcraft_spec_orders';
const PAYOUTS_KEY = 'wishcraft_spec_payouts';

// Pre-seeded initial data matching Stitch export
const INITIAL_PROJECTS: CreatorProject[] = [
  {
    id: 'proj_01',
    creatorUid: 'current_creator',
    creatorEmail: 'elena.vance@wishcraft.app',
    title: 'Starlight Proposal',
    occasion: 'proposal',
    status: 'published', // "Live" in UI
    priceInINR: 199,
    totalSales: 142,
    totalRevenue: 28258,
    creatorEarnings: 22606, // 80%
    viewsCount: 1840,
    thumbnailUrl: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=600&q=80',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    designData: STARTER_TEMPLATES[1].starterJSON
  },
  {
    id: 'proj_02',
    creatorUid: 'current_creator',
    creatorEmail: 'elena.vance@wishcraft.app',
    title: 'Peach Blush Birthday',
    occasion: 'birthday',
    status: 'published', // "Live"
    priceInINR: 99,
    totalSales: 89,
    totalRevenue: 8811,
    creatorEarnings: 7048,
    viewsCount: 1120,
    thumbnailUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    designData: STARTER_TEMPLATES[0].starterJSON
  },
  {
    id: 'proj_03',
    creatorUid: 'current_creator',
    creatorEmail: 'elena.vance@wishcraft.app',
    title: 'Misty Dawn Keepsake',
    occasion: 'anniversary',
    status: 'under_review', // "In review"
    priceInINR: 149,
    totalSales: 0,
    totalRevenue: 0,
    creatorEarnings: 0,
    viewsCount: 320,
    thumbnailUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    designData: STARTER_TEMPLATES[2].starterJSON
  },
  {
    id: 'proj_04',
    creatorUid: 'current_creator',
    creatorEmail: 'elena.vance@wishcraft.app',
    title: 'Velvet Years',
    occasion: 'anniversary',
    status: 'draft', // "Draft"
    priceInINR: 149,
    totalSales: 0,
    totalRevenue: 0,
    creatorEarnings: 0,
    viewsCount: 18,
    thumbnailUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    designData: STARTER_TEMPLATES[2].starterJSON
  },
  {
    id: 'proj_05',
    creatorUid: 'current_creator',
    creatorEmail: 'elena.vance@wishcraft.app',
    title: 'Midnight Kyoto Vault',
    occasion: 'vault',
    status: 'draft', // "Draft"
    priceInINR: 199,
    totalSales: 0,
    totalRevenue: 0,
    creatorEarnings: 0,
    viewsCount: 5,
    thumbnailUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    designData: STARTER_TEMPLATES[6].starterJSON
  },
  {
    id: 'proj_06',
    creatorUid: 'current_creator',
    creatorEmail: 'elena.vance@wishcraft.app',
    title: 'Cosmic Genesis Unveil',
    occasion: 'just_because',
    status: 'rejected', // "Rejected"
    priceInINR: 99,
    totalSales: 0,
    totalRevenue: 0,
    creatorEarnings: 0,
    viewsCount: 45,
    thumbnailUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    designData: STARTER_TEMPLATES[5].starterJSON
  }
];

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'ord_rzp_101',
    projectId: 'proj_01',
    projectTitle: 'Starlight Proposal',
    customerName: 'Aria Thorne',
    customerEmail: 'aria.t@gmail.com',
    grossAmountINR: 199,
    creatorShareINR: 159.20, // 80%
    platformFeeINR: 39.80, // 20%
    razorpayPaymentId: 'pay_rzp_mock_88192a',
    razorpayOrderId: 'order_rzp_mock_019',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
    timeAgo: '12 minutes ago'
  },
  {
    id: 'ord_rzp_102',
    projectId: 'proj_01',
    projectTitle: 'Starlight Proposal',
    customerName: 'Devon Lane',
    customerEmail: 'devon.l@yahoo.com',
    grossAmountINR: 199,
    creatorShareINR: 159.20,
    platformFeeINR: 39.80,
    razorpayPaymentId: 'pay_rzp_mock_88192b',
    razorpayOrderId: 'order_rzp_mock_020',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    timeAgo: '2 hours ago'
  },
  {
    id: 'ord_rzp_103',
    projectId: 'proj_02',
    projectTitle: 'Peach Blush Birthday',
    customerName: 'Kavya Sharma',
    customerEmail: 'kavya.s@outlook.com',
    grossAmountINR: 99,
    creatorShareINR: 79.20,
    platformFeeINR: 19.80,
    razorpayPaymentId: 'pay_rzp_mock_88192c',
    razorpayOrderId: 'order_rzp_mock_021',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
    timeAgo: '6 hours ago'
  },
  {
    id: 'ord_rzp_104',
    projectId: 'proj_01',
    projectTitle: 'Starlight Proposal',
    customerName: 'Marcus Sterling',
    customerEmail: 'marcus@hey.com',
    grossAmountINR: 199,
    creatorShareINR: 159.20,
    platformFeeINR: 39.80,
    razorpayPaymentId: 'pay_rzp_mock_88192d',
    razorpayOrderId: 'order_rzp_mock_022',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(),
    timeAgo: 'Yesterday, 9:40 PM'
  },
  {
    id: 'ord_rzp_105',
    projectId: 'proj_02',
    projectTitle: 'Peach Blush Birthday',
    customerName: 'Rohan Mehra',
    customerEmail: 'rohan.m@gmail.com',
    grossAmountINR: 99,
    creatorShareINR: 79.20,
    platformFeeINR: 19.80,
    razorpayPaymentId: 'pay_rzp_mock_88192e',
    razorpayOrderId: 'order_rzp_mock_023',
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
    timeAgo: 'Yesterday, 3:15 PM'
  }
];

const INITIAL_PAYOUTS: PayoutRecord[] = [
  {
    id: 'pay_utr_001',
    creatorUid: 'current_creator',
    amountINR: 25000,
    upiId: 'elena.vance@okhdfcbank',
    utr: 'UTR88392109281',
    status: 'completed',
    requestedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString(),
    processedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8 + 1000 * 60 * 5).toISOString()
  },
  {
    id: 'pay_utr_002',
    creatorUid: 'current_creator',
    amountINR: 6400,
    upiId: 'elena.vance@okhdfcbank',
    status: 'pending',
    requestedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString()
  }
];

export class DataService {
  // --- Projects ---
  static async getProjects(): Promise<CreatorProject[]> {
    try {
      const stored = localStorage.getItem(PROJECTS_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Error reading projects:', e);
    }
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(INITIAL_PROJECTS));
    return INITIAL_PROJECTS;
  }

  static async saveProjects(projects: CreatorProject[]): Promise<void> {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  }

  static async createProjectFromStarter(params: {
    title: string;
    starterType: string;
    priceInINR?: number;
  }): Promise<CreatorProject> {
    const projects = await this.getProjects();
    const starter = STARTER_TEMPLATES.find(s => s.type === params.starterType) || {
      ...BLANK_STARTER,
      subtitle: 'Blank Canvas',
      icon: 'crop_square',
      defaultPriceINR: 99,
      thumbnailUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80'
    };

    const newProject: CreatorProject = {
      id: 'proj_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now().toString(36),
      creatorUid: 'current_creator',
      creatorEmail: 'elena.vance@wishcraft.app',
      title: params.title.trim() || 'Untitled Wish Experience',
      occasion: starter.type,
      status: 'draft',
      priceInINR: params.priceInINR || starter.defaultPriceINR || 99,
      totalSales: 0,
      totalRevenue: 0,
      creatorEarnings: 0,
      viewsCount: 0,
      thumbnailUrl: starter.thumbnailUrl,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      designData: JSON.parse(JSON.stringify(starter.starterJSON))
    };

    projects.unshift(newProject);
    await this.saveProjects(projects);
    return newProject;
  }

  static async duplicateProject(id: string): Promise<CreatorProject | null> {
    const projects = await this.getProjects();
    const target = projects.find(p => p.id === id);
    if (!target) return null;

    const copy: CreatorProject = {
      ...JSON.parse(JSON.stringify(target)),
      id: 'proj_copy_' + Date.now().toString(36),
      title: `${target.title} (Copy)`,
      status: 'draft',
      totalSales: 0,
      totalRevenue: 0,
      creatorEarnings: 0,
      viewsCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    projects.unshift(copy);
    await this.saveProjects(projects);
    return copy;
  }

  static async updateStatus(id: string, status: ProjectStatus): Promise<boolean> {
    const projects = await this.getProjects();
    const target = projects.find(p => p.id === id);
    if (!target) return false;

    target.status = status;
    target.updatedAt = new Date().toISOString();
    await this.saveProjects(projects);
    return true;
  }

  static async deleteProject(id: string): Promise<boolean> {
    const projects = await this.getProjects();
    const filtered = projects.filter(p => p.id !== id);
    if (filtered.length === projects.length) return false;
    await this.saveProjects(filtered);
    return true;
  }

  // --- Orders & Payouts ---
  static async getOrders(): Promise<OrderRecord[]> {
    try {
      const stored = localStorage.getItem(ORDERS_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Error reading orders:', e);
    }
    localStorage.setItem(ORDERS_KEY, JSON.stringify(INITIAL_ORDERS));
    return INITIAL_ORDERS;
  }

  static async getPayouts(): Promise<PayoutRecord[]> {
    try {
      const stored = localStorage.getItem(PAYOUTS_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Error reading payouts:', e);
    }
    localStorage.setItem(PAYOUTS_KEY, JSON.stringify(INITIAL_PAYOUTS));
    return INITIAL_PAYOUTS;
  }

  static async requestPayout(amountINR: number, upiId: string): Promise<PayoutRecord> {
    const payouts = await this.getPayouts();
    const newPayout: PayoutRecord = {
      id: 'pay_utr_' + Date.now().toString(36),
      creatorUid: 'current_creator',
      amountINR,
      upiId,
      utr: MOCK_RAZORPAY ? 'UTR' + Math.floor(100000000000 + Math.random() * 900000000000) : undefined,
      status: 'completed',
      requestedAt: new Date().toISOString(),
      processedAt: new Date().toISOString()
    };
    payouts.unshift(newPayout);
    localStorage.setItem(PAYOUTS_KEY, JSON.stringify(payouts));
    return newPayout;
  }

  static async getFinancialSummary(): Promise<{
    availableBalanceINR: number;
    pendingPayoutsINR: number;
    lifetimeEarningsINR: number;
    grossRevenueINR: number;
    platformFeeINR: number;
  }> {
    const orders = await this.getOrders();
    const payouts = await this.getPayouts();

    const lifetimeEarningsINR = orders
      .filter(o => o.status === 'completed')
      .reduce((sum, o) => sum + o.creatorShareINR, 0);

    const paidOutINR = payouts
      .filter(p => p.status === 'completed')
      .reduce((sum, p) => sum + p.amountINR, 0);

    const pendingPayoutsINR = payouts
      .filter(p => p.status === 'pending')
      .reduce((sum, p) => sum + p.amountINR, 0);

    // Available balance = lifetime earnings - paid out - pending (with initial demo baseline)
    const availableBalanceINR = Math.max(0, Math.round(84250 + lifetimeEarningsINR - paidOutINR - pendingPayoutsINR));
    const grossRevenueINR = Math.round(availableBalanceINR / 0.8);
    const platformFeeINR = grossRevenueINR - availableBalanceINR;

    return {
      availableBalanceINR,
      pendingPayoutsINR: 6400,
      lifetimeEarningsINR: 312800,
      grossRevenueINR,
      platformFeeINR
    };
  }
}
