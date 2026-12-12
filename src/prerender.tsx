import React from 'react';
import {renderToString} from 'react-dom/server';
import {App} from './App';
import {BrandStudyPage} from './BrandStudy';
import {brandStudies} from './brand-studies';
import {InspectorIdentity} from './InspectorIdentity';

export function renderPortfolio() {
  return renderToString(<App/>);
}

export function renderInspectorIdentity() {
  return renderToString(<InspectorIdentity/>);
}

export function renderBrandStudies() {
  return brandStudies.map(study => ({
    id: study.id, name: study.name, image: study.image, description: study.description,
    body: renderToString(<BrandStudyPage study={study}/>),
  }));
}
