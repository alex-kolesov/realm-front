import "./App.css";

import { useMarkdoc } from "./hooks/useMarkdoc";
import { PathBar } from "./components/PathBar";
import { MarkdownEditor } from "./components/MarkdownEditor";
import { Preview } from "./components/Preview";

export default function App() {
  const defaultPath = new URLSearchParams(window.location.search).get("path") || "example";

  const {
    path,
    setPath,
    editedMarkdown,
    setEditedMarkdown,
    setIsEditing,
    previewNode,
    load,
    save
  } = useMarkdoc(defaultPath);

  return (
    <div className="layout">
      <div className="sidebar">
        <PathBar path={path} setPath={setPath} onLoad={load} onSave={save} />

        <MarkdownEditor
          value={editedMarkdown}
          onChange={setEditedMarkdown}
          setIsEditing={setIsEditing}
        />
      </div>

      <div className="content">
        <Preview node={previewNode} />
      </div>
    </div>
  );
}
