import React from 'react';
import ReactDOM from 'react-dom/client';
import { DesignSystemPreview } from './DesignSystemPreview';
import { CreatorAppShell } from '../shell/CreatorAppShell';
import { SupabaseAuthProvider } from '../auth/SupabaseAuthContext';
import '../styles/tokens.css';

const isDesignSystemRoute = 
  window.location.pathname.includes('design-system') || 
  window.location.search.includes('view=design-system') ||
  window.location.hash.includes('preview');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SupabaseAuthProvider>
      {isDesignSystemRoute ? <DesignSystemPreview /> : <CreatorAppShell />}
    </SupabaseAuthProvider>
  </React.StrictMode>
);
