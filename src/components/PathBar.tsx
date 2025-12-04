import './PathBar.css'

export function PathBar({ path, setPath, onLoad, onSave }: { path: string; setPath: (path: string) => void; onLoad: () => void; onSave: () => void }) {
  return (
    <div className="pathbar">
      <input
        className="path-input"
        value={path}
        onChange={(e) => setPath(e.target.value)}
      />
      <button onClick={onLoad}>Load</button>
      <button onClick={onSave}>Save</button>
    </div>
  );
}
