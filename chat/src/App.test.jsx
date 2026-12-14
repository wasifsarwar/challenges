import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import App from './App.jsx';

test('the starter chat application renders a heading', () => {
  expect(renderToStaticMarkup(<App />)).toContain('<h1>');
});
