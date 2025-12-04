const BASE = "http://localhost:3000/markdoc";

export async function fetchFromServer(path: string) {
  const url = `${BASE}?path=${encodeURIComponent(path)}`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });

  if (res.status === 404) return null;

  return await res.json();
}

export async function saveToServer(path: string, markdown: string) {
  const url = `${BASE}?path=${encodeURIComponent(path)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: markdown })
  });

  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg);
  }

  return await res.json();
}
