import React from 'react'

export default function Percent({ percent }) {
    const width = `${percent}%`;
  
    return (
      <div className="percent">
        <div className="percent__top">
          <span>{percent}%</span>
        </div>
  
        <div className="percent__bar">
          <div
            className="percent__fill"
            style={{ width }}
          />
        </div>
      </div>
    );
  }