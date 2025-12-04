import React from "react";
import { fetchFromServer, saveToServer } from "../services/markdocServer";

export function useMarkdoc(initialPath: string) {
  const [path, setPath] = React.useState(initialPath);

  const [editedMarkdown, setEditedMarkdown] = React.useState<string | null>(null);
  const [serverNode, setServerNode] = React.useState<any | null>(null);
  const [previewNode, setPreviewNode] = React.useState<any | null>(null);
  const [lastSavedMarkdown, setLastSavedMarkdown] = React.useState<string | null>(null);

  const [isEditing, setIsEditing] = React.useState(false);

  // LOAD
  const load = React.useCallback(async () => {
    const data = await fetchFromServer(path);
    setEditedMarkdown(data?.rawContent ?? "");
    setServerNode(data?.content ?? null);
  }, [path]);

  // PREVIEW
  React.useEffect(() => {
    setPreviewNode(serverNode);
    setServerNode(serverNode);

    if (!lastSavedMarkdown && editedMarkdown !== lastSavedMarkdown) {
      const timeout = setTimeout(() => {
        save();
      }, 500); // debounce to avoid spamming server

      return () => clearTimeout(timeout);
    }

  }, [editedMarkdown, editedMarkdown, serverNode]);

  // SAVE
  const save = async () => {
    if (!editedMarkdown) return;
    const data: any = await saveToServer(path, editedMarkdown);

    setServerNode(data?.content ?? null);
    setEditedMarkdown(data?.rawContent ?? "");
    setLastSavedMarkdown(editedMarkdown);
  };

  return {
    path,
    setPath,
    editedMarkdown,
    setEditedMarkdown,
    previewNode,
    isEditing,
    setIsEditing,
    load,
    save,
  };
}