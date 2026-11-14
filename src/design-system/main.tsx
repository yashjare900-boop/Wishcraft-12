import React from 'react';
import ReactDOM from 'react-dom/client';
import { DesignSystemPreview } from './DesignSystemPreview';
import { SupabaseAuthProvider } from '../auth/SupabaseAuthContext';
import '../styles/tokens.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SupabaseAuthProvider>
      <DesignSystemPreview />
    </SupabaseAuthProvider>
  </React.StrictMode>
);
