import { visuals } from '../data/site';
export default function ProjectVisual({id}) {
 const v=visuals[id];
 return <div className={`project-visual visual-${id}`} aria-hidden="true">
 {id==='liberty' && <div className="pipeline">{[0,2,4].map((n)=><div className="pipeline-node" key={n}><span>{v[n]}</span><div className="node-icon">{n===0?'▱':n===2?'⌘':'⌕'}</div><small>{v[n+1]}</small></div>)}</div>}
 {id==='locked' && <div className="phone"><div className="phone-top"><span>{v[0]}</span><span>•••</span></div><span className="lock-symbol">⌑</span><small>{v[1]}</small><strong>{v[2]}</strong><span className="phone-caption">{v[3]}</span><div className="focus-status"><i/>{v[4]}</div></div>}
 {id==='touch' && <div className="pitch"><div className="pitch-circle"/><span className="pitch-label">{v[0]}</span><strong>{v[1]}<br/>{v[2]}</strong><small>{v[3]}</small></div>}
 {id==='dsa' && <div className="algorithm"><div className="visual-meta"><span>{v[0]}</span><span>{v[2]}</span></div><div className="bars">{[25,40,54,67,82,100].map((h,i)=><div key={h} style={{height:`${h}%`}}><span>{[12,24,38,56,72,91][i]}</span></div>)}</div><code>{v[1]}</code></div>}
 {id==='air' && <div className="air-monitor"><span>{v[0]}</span><div className="air-reading"><strong>{v[1]}</strong><svg viewBox="0 0 200 75"><path d="M0 60 L20 45 L40 55 L60 30 L80 38 L100 20 L120 32 L140 12 L160 22 L180 7 L200 15" fill="none" stroke="currentColor" strokeWidth="2"/></svg></div><div className="air-bottom"><small>{v[2]}</small><span>{v.slice(3).join(' / ')}</span></div></div>}
 {id==='scaffold' && <div className="terminal"><div className="terminal-bar"><span>○ ○ ○</span><small>{v[5]}</small></div><pre>{v.slice(0,5).join('\n')}</pre><span className="terminal-caret">▌</span></div>}
 </div>;
}
