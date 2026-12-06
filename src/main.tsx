import {initBotId} from 'botid/client/core';
import React from 'react';
import {createRoot} from 'react-dom/client';
import {App} from './App';
import {initializeAnalytics} from './analytics';
const root = document.getElementById('root');
if (root && import.meta.env.PROD) initBotId({ protect: [{ path: '/api/contact', method: 'POST' }] });
initializeAnalytics();
if (root) createRoot(root).render(<React.StrictMode><App/></React.StrictMode>);
