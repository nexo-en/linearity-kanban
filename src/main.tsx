import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LinearityDemo } from './components/LinearityApp';
import './styles/global.scss';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LinearityDemo />
  </StrictMode>
);
