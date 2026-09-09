import React from 'react';
import { Disclosure } from './playground/disclosure.jsx';
import { Tabs } from './playground/tabs.jsx';
import { Modal } from './playground/modal.jsx';

export default function App() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>UI Components Playground</h1>
      
      <section>
        <h2>1. Disclosure Component</h2>
        <Disclosure />
      </section>

      <section>
        <h2>2. Tabs Component</h2>
        <Tabs />
      </section>

      <section>
        <h2>3. Modal Component</h2>
        <Modal />
      </section>
    </main>
  );
}