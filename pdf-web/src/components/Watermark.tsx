import React from 'react';

export default function Watermark({ text }: { text: string }) {
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: '16px',
      color: 'rgba(0,0,0,0.15)',
      transform: 'rotate(-30deg)',
    }}>
      {text}
    </div>
  );
}
