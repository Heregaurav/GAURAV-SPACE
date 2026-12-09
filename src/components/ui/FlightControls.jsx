import { useState } from 'react';
import { X } from 'lucide-react';

export default function FlightControls() {
  const [showKeyboardGuide, setShowKeyboardGuide] = useState(true);

  return (
    <>
      {showKeyboardGuide && (
        <div className="flight-keyboard-guide" role="note" aria-label="Keyboard flight controls">
          <span className="flight-guide-title">FLIGHT CONTROLS</span>
          <button
            type="button"
            className="flight-guide-close"
            aria-label="Close keyboard flight controls"
            onClick={() => setShowKeyboardGuide(false)}
          >
            <X size={14} />
          </button>
          <div className="flight-guide-row">
            <span><kbd>W</kbd> / <kbd>↑</kbd> Forward</span>
            <span><kbd>S</kbd> / <kbd>↓</kbd> Back</span>
            <span><kbd>R</kbd> Up</span>
            <span><kbd>F</kbd> Down</span>
          </div>
        </div>
      )}
    </>
  );
}
