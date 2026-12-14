/** Keep a copy in a folder (research idea 5). Where the browser supports the
 * File System Access API, each draft is also written as one Markdown file in
 * a folder the writer chooses, so their own cloud app (iCloud Drive, Dropbox,
 * OneDrive, Google Drive) can sync it. Nothing is sent anywhere by Carriage.
 * Manual backup remains the fallback everywhere else. */
import type { Draft } from './drafts';

type Permission = 'granted' | 'prompt' | 'denied';
type DirectoryHandle = FileSystemDirectoryHandle & {
  queryPermission?: (options: { mode: 'readwrite' }) => Promise<Permission>;
  requestPermission?: (options: { mode: 'readwrite' }) => Promise<Permission>;
  entries?: () => AsyncIterableIterator<[string, FileSystemHandle]>;
};
export type FolderState = { name: string; permission: Permission };

const DB = 'svr-ghostwriter-folder';
const STORE = 'handles';
const KEY = 'folder';

export function folderSupported() {
  return typeof window !== 'undefined' && window.isSecureContext && 'showDirectoryPicker' in window && 'indexedDB' in window;
}

function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open(DB, 1);
    open.onupgradeneeded = () => open.result.createObjectStore(STORE);
    open.onsuccess = () => resolve(open.result);
    open.onerror = () => reject(open.error);
  });
}
async function stored<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await database();
  try {
    return await new Promise<T>((resolve, reject) => {
      const request = run(db.transaction(STORE, mode).objectStore(STORE));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } finally { db.close(); }
}
const savedHandle = () => stored<DirectoryHandle | undefined>('readonly', s => s.get(KEY));

/** The chosen folder and whether this tab may still write to it. Browsers ask
 * again after a restart, so 'prompt' means "Reconnect", not an error. */
export async function folderStatus(): Promise<FolderState | null> {
  if (!folderSupported()) return null;
  const handle = await savedHandle().catch(() => undefined);
  if (!handle) return null;
  const permission = await handle.queryPermission?.({ mode: 'readwrite' }).catch(() => 'prompt' as const) ?? 'granted';
  return { name: handle.name, permission };
}

/** Must run from a click: opens the system folder picker. */
export async function chooseFolder(): Promise<FolderState> {
  const picker = (window as unknown as { showDirectoryPicker: (o: object) => Promise<DirectoryHandle> }).showDirectoryPicker;
  const handle = await picker({ id: 'carriage-drafts', mode: 'readwrite' });
  await stored('readwrite', s => s.put(handle, KEY));
  return { name: handle.name, permission: 'granted' };
}

/** Must run from a click: asks the browser to allow writing again. */
export async function reconnectFolder(): Promise<FolderState | null> {
  const handle = await savedHandle();
  if (!handle) return null;
  const permission = await handle.requestPermission?.({ mode: 'readwrite' }) ?? 'granted';
  return { name: handle.name, permission };
}

export async function forgetFolder() { await stored('readwrite', s => s.delete(KEY)); }

export function draftFileName(draft: Pick<Draft, 'id' | 'title'>) {
  const slug = (draft.title || 'Untitled manuscript').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase().slice(0, 60) || 'untitled';
  return `${slug}--${draft.id.replace(/[^a-z0-9]/gi, '').slice(0, 8) || 'draft'}.md`;
}

/** The same Markdown as "Download Markdown": title, manuscript, guide notes. */
export function draftMarkdown(draft: Pick<Draft, 'title' | 'content' | 'notes'>) {
  const notes = Object.entries(draft.notes ?? {}).filter(([, answer]) => answer?.trim());
  const parts = [`# ${draft.title || 'Untitled manuscript'}`, draft.content];
  if (notes.length) parts.push(`## Guide notes\n\n${notes.map(([label, answer]) => `### ${label}\n\n${answer}`).join('\n\n')}`);
  return parts.filter(Boolean).join('\n\n') + '\n';
}

/** Writes or rewrites one draft's file. A renamed draft replaces its own old
 * file (same ID suffix); files of deleted drafts are left alone. */
export async function writeDraftCopy(draft: Draft) {
  const handle = await savedHandle();
  if (!handle) return false;
  if (handle.queryPermission && await handle.queryPermission({ mode: 'readwrite' }) !== 'granted') return false;
  const name = draftFileName(draft);
  const suffix = name.slice(name.lastIndexOf('--'));
  if (handle.entries) {
    for await (const [existing, entry] of handle.entries()) {
      if (entry.kind === 'file' && existing !== name && existing.endsWith(suffix)) await handle.removeEntry(existing).catch(() => {});
    }
  }
  const file = await handle.getFileHandle(name, { create: true });
  const writable = await file.createWritable();
  await writable.write(draftMarkdown(draft));
  await writable.close();
  return true;
}
