export default function Loading({ label = 'Loading' }) {
  return (<div className="loading"><div className="blinds"><i /><i /><i /><i /><i /></div><p>{label}</p></div>);
}
