import React, { useState } from 'react';

export function Avatar() {
  const [mood, setMood] = useState<'calm'|'ember'|'smoke'>('ember');
  return (
    <div className="avatar">
      <div className={`circle ${mood}`} />
      <div className="row">
        <button className="chip" onClick={()=>setMood('calm')}>Calm</button>
        <button className="chip" onClick={()=>setMood('ember')}>Ember</button>
        <button className="chip" onClick={()=>setMood('smoke')}>Smoke</button>
      </div>
    </div>
  );
}
