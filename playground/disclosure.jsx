import React, { useState } from 'react';

export function Disclosure() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <button
        aria-expanded={isOpen}
        aria-controls="disclosure-content"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? 'Hide Details' : 'Show Details'}
      </button>
      {isOpen && (
        <div id="disclosure-content" style={{ marginTop: '0.5rem' }}>
          This is the hidden content of the disclosure.
        </div>
      )}
    </div>
  );
}