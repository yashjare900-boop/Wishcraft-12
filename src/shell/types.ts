export type ShellRoute = 'overview' | 'designs' | 'plugins' | 'earnings' | 'referrals' | 'more';

export interface ShellTabItem {
  id: ShellRoute;
  label: string;
  icon: string;
  path: string;
  badge?: string | number;
}

export const SHELL_TABS: ShellTabItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: 'dashboard',
    path: '/overview'
  },
  {
    id: 'designs',
    label: 'My designs',
    icon: 'auto_awesome',
    path: '/designs'
  },
  {
    id: 'plugins',
    label: 'Plugin Store',
    icon: 'extension',
    path: '/plugins',
    badge: 'Store'
  },
  {
    id: 'earnings',
    label: 'Earnings',
    icon: 'payments',
    path: '/earnings'
  },
  {
    id: 'referrals',
    label: 'Referrals',
    icon: 'group_add',
    path: '/referrals'
  },
  {
    id: 'more',
    label: 'More',
    icon: 'more_horiz',
    path: '/more'
  }
];
