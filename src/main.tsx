/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
// Archived for future release — hidden from live UI to keep storefront uncluttered:
// import './carnivalMidway';
// import './sanctumSatchel';

createRoot(document.getElementById('root')!).render(<App />);

