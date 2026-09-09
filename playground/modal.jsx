import React, { useState } from 'react';

export function Modal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <button onClick={() => setIsOpen(true)}>
        Open Modal
      </button>

      {isOpen && (
        <div 
          role="dialog" 
          aria-modal="true" 
          style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'white',
            padding: '2rem',
            border: '1px solid #000',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}
        >
          <h2>Modal Title</h2>
          <p>This is the content inside the modal window.</p>
          <button onClick={() => setIsOpen(false)}>
            Close Modal
          </button>
        </div>
      )}
    </section>
  );
}