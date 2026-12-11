import React from 'react';
import {renderToString} from 'react-dom/server';
import {App} from './App';
import {InspectorIdentity} from './InspectorIdentity';

export function renderPortfolio() {
  return renderToString(<App/>);
}

export function renderInspectorIdentity() {
  return renderToString(<InspectorIdentity/>);
}
