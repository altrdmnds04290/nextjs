import React from 'react';

export function BackendSelector(props: {
  mode: 'ubuntu'|'termux'|'both',
  setMode: (m: 'ubuntu'|'termux'|'both') => void,
  status: { ubuntu: 'up'|'down', termux: 'up'|'down' }
}) {
  const { mode, setMode, status } = props;
  return (
    <div className="backend">
      <span className={`dot ${status.ubuntu}`}></span> U
      <span className={`dot ${status.termux}`} style={{marginLeft:8}}></span> T
      <select value={mode} onChange={(e)=>props.setMode(e.target.value as any)}>
        <option value="ubuntu">Ubuntu</option>
        <option value="termux">Termux</option>
        <option value="both">Both</option>
      </select>
    </div>
  );
}
