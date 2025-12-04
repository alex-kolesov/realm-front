import './MarkdownEditor.css'

export function MarkdownEditor({ value, onChange, setIsEditing }: { value: string | null; onChange: (val: string) => void; setIsEditing: (isEditing: boolean) => void }) {
  return (
    <textarea
      className="markdown-editor"
      value={value || ""}
      onChange={(e) => {
        onChange(e.target.value);
        setIsEditing(true);
      }}
      onBlur={() => setIsEditing(false)}
    />
  );
}
