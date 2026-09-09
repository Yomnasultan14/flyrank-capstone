import React, { useState } from 'react';

export function Tabs() {
  const [activeTab, setActiveTab] = useState(0);

  const tabsData = [
    { title: 'Tab 1', content: 'This is the content of the first tab.' },
    { title: 'Tab 2', content: 'This is the content of the second tab.' },
    { title: 'Tab 3', content: 'This is the content of the third tab.' }
  ];

  return (
    <section style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <nav role="tablist" style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        {tabsData.map((tab, index) => (
          <button
            key={index}
            role="tab"
            aria-selected={activeTab === index}
            onClick={() => setActiveTab(index)}
            style={{
              padding: '0.5rem 1rem',
              fontWeight: activeTab === index ? 'bold' : 'normal'
            }}
          >
            {tab.title}
          </button>
        ))}
      </nav>

      <div role="tabpanel">
        {tabsData[activeTab].content}
      </div>
    </section>
  );
}