import { useState } from 'react';
import { useGame } from '../../store/gameStore.js';
import { SKIN_TONES, HAIR_COLORS, EYE_COLORS, LIP_COLORS, SHADOW_COLORS, BLUSH_COLORS, GARMENT_COLORS, METALS, ACCENT_COLORS, HAIR_STYLES, OUTFITS, SHOES, ACCESSORIES, findOutfit } from '../../data/wardrobe.js';

const Swatches = ({ colors, value, onPick, label }) => (
  <div className="swatches" role="group" aria-label={label}>
    {colors.map((c) => <button key={c} aria-label={c} className={'sw' + (c === value ? ' on' : '') + (c === 'none' ? ' none' : '')} style={c === 'none' ? undefined : { background: c }} onClick={() => onPick(c)} />)}
  </div>
);
const Slider = ({ label, value, min = 0.85, max = 1.15, step = 0.01, onChange }) => (
  <label className="slider"><span>{label}</span><input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} /></label>
);
const Field = ({ label, children }) => (<div className="field"><span className="flabel">{label}</span>{children}</div>);

const ALL_TABS = [['body', 'Body'], ['face', 'Face'], ['hair', 'Hair'], ['makeup', 'Makeup'], ['outfit', 'Outfit'], ['shoes', 'Shoes'], ['acc', 'Accessories']];

export default function AppearanceEditor({ charId, tabs = ALL_TABS.map((t) => t[0]) }) {
  const char = useGame((s) => s.roster.find((c) => c.id === charId));
  const update = useGame((s) => s.updateAppearance);
  const [tab, setTab] = useState(tabs[0]);
  if (!char) return null;
  const a = char.appearance; const set = (patch) => update(charId, patch);
  const male = a.gender === 'm';
  const outfit = findOutfit(a.gender, a.outfit.id);
  const setOutfitColor = (i, c) => { const colors = [...a.outfit.colors]; colors[i] = c; set({ outfit: { ...a.outfit, colors } }); };
  const outfitLabels = outfit.top === 'dress' ? ['Dress'] : outfit.top === 'blazer' ? ['Jacket', 'Trousers', 'Shirt underneath'] : ['Top', male || outfit.legs ? (['pencil', 'midi'].includes(outfit.legs) ? 'Skirt' : 'Trousers') : 'Bottom'];
  const cats = [...new Set(OUTFITS[a.gender].map((o) => o.cat))];

  return (
    <div className="editor">
      <div className="tabs" role="tablist">{ALL_TABS.filter(([id]) => tabs.includes(id)).map(([id, l]) => <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{l}</button>)}</div>
      <div className="editor-body">
        {tab === 'body' && <>
          <Field label="Skin tone"><Swatches colors={SKIN_TONES} value={a.skin} onPick={(c) => set({ skin: c })} label="Skin tone" /></Field>
          <Slider label="Height" min={0.9} max={1.1} value={a.height} onChange={(v) => set({ height: v })} />
          <Slider label="Build" min={0.8} max={1.25} value={a.build} onChange={(v) => set({ build: v })} />
          <Slider label="Shoulders" value={a.shoulders} onChange={(v) => set({ shoulders: v })} />
          <Slider label="Hips" value={a.hips} onChange={(v) => set({ hips: v })} />
        </>}
        {tab === 'face' && <>
          <Slider label="Face width" value={a.faceWidth} min={0.85} max={1.15} onChange={(v) => set({ faceWidth: v })} />
          <Slider label="Jaw" value={a.jaw} min={0.8} max={1.2} onChange={(v) => set({ jaw: v })} />
          <Slider label="Eye size" value={a.eyeSize} min={0.8} max={1.3} onChange={(v) => set({ eyeSize: v })} />
          <Slider label="Eye spacing" value={a.eyeSpacing} min={0.85} max={1.2} onChange={(v) => set({ eyeSpacing: v })} />
          <Slider label="Nose" value={a.noseSize} min={0.7} max={1.4} onChange={(v) => set({ noseSize: v })} />
          <Slider label="Lips" value={a.lipSize} min={0.8} max={1.4} onChange={(v) => set({ lipSize: v })} />
          <Field label="Eye colour"><Swatches colors={EYE_COLORS} value={a.eyeColor} onPick={(c) => set({ eyeColor: c })} label="Eye colour" /></Field>
        </>}
        {tab === 'hair' && <>
          <Field label="Style"><div className="chips">{HAIR_STYLES.map((h) => <button key={h.id} className={'chip' + (a.hairStyle === h.id ? ' on' : '')} onClick={() => set({ hairStyle: h.id })}>{h.name}</button>)}</div></Field>
          <Field label="Colour"><Swatches colors={HAIR_COLORS} value={a.hairColor} onPick={(c) => set({ hairColor: c })} label="Hair colour" /></Field>
        </>}
        {tab === 'makeup' && <>
          <Field label="Lips"><Swatches colors={LIP_COLORS} value={a.makeup.lip} onPick={(c) => set({ makeup: { ...a.makeup, lip: c } })} label="Lip colour" /></Field>
          <Field label="Eyeshadow"><Swatches colors={SHADOW_COLORS} value={a.makeup.shadow} onPick={(c) => set({ makeup: { ...a.makeup, shadow: c } })} label="Eyeshadow" /></Field>
          <Field label="Blush"><Swatches colors={BLUSH_COLORS} value={a.makeup.blush} onPick={(c) => set({ makeup: { ...a.makeup, blush: c } })} label="Blush" /></Field>
        </>}
        {tab === 'outfit' && <>
          {cats.map((cat) => (
            <Field key={cat} label={cat}><div className="chips">{OUTFITS[a.gender].filter((o) => o.cat === cat).map((o) => <button key={o.id} className={'chip' + (a.outfit.id === o.id ? ' on' : '')} onClick={() => set({ outfit: { id: o.id, colors: [...o.colors] } })}>{o.name}</button>)}</div></Field>
          ))}
          {outfitLabels.map((l, i) => <Field key={l} label={l}><Swatches colors={GARMENT_COLORS} value={a.outfit.colors[i]} onPick={(c) => { if (outfit.top === 'dress') set({ outfit: { ...a.outfit, colors: [c, c, c] } }); else setOutfitColor(i, c); }} label={l} /></Field>)}
        </>}
        {tab === 'shoes' && <>
          <Field label="Style"><div className="chips">{SHOES.filter((s) => s.for.includes(a.gender)).map((s) => <button key={s.id} className={'chip' + (a.shoes.id === s.id ? ' on' : '')} onClick={() => set({ shoes: { ...a.shoes, id: s.id } })}>{s.name}</button>)}</div></Field>
          <Field label="Colour"><Swatches colors={['#14161a', '#1c1410', '#5a3d28', '#6e2a3a', '#e9e6df', '#243a5e', '#b9b3a8']} value={a.shoes.color} onPick={(c) => set({ shoes: { ...a.shoes, color: c } })} label="Shoe colour" /></Field>
        </>}
        {tab === 'acc' && <>
          <Field label="Wear"><div className="chips">{ACCESSORIES.filter((x) => x.for.includes(a.gender)).map((x) => { const on = a.accessories.includes(x.id); return <button key={x.id} className={'chip' + (on ? ' on' : '')} aria-pressed={on} onClick={() => set({ accessories: on ? a.accessories.filter((i) => i !== x.id) : [...a.accessories, x.id] })}>{x.name}</button>; })}</div></Field>
          <Field label="Metal"><Swatches colors={METALS} value={a.metal} onPick={(c) => set({ metal: c })} label="Metal" /></Field>
          {male && <Field label="Tie colour"><Swatches colors={ACCENT_COLORS} value={a.accent} onPick={(c) => set({ accent: c })} label="Tie colour" /></Field>}
        </>}
      </div>
    </div>
  );
}
