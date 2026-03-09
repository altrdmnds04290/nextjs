export const targets = {
  ubuntu: 'http://127.0.0.1:3000',
  termux: 'http://127.0.0.1:4000'
};

async function up(url: string) {
  try {
    const r = await fetch(url + '/health', { method: 'GET' });
    return r.ok;
  } catch { return false; }
}

export async function detectTargets(): Promise<string[]> {
  const list: string[] = [];
  if (await up(targets.ubuntu)) list.push(targets.ubuntu);
  if (await up(targets.termux)) list.push(targets.termux);
  return list;
}

export async function postJSON(path: string, body: any, mode: 'ubuntu'|'termux'|'both' = 'ubuntu') {
  const headers = { 'Content-Type': 'application/json' };
  const send = async (base: string) => fetch(base + path, { method: 'POST', headers, body: JSON.stringify(body) });

  if (mode === 'both') {
    const r = await Promise.allSettled([send(targets.ubuntu), send(targets.termux)]);
    const ok = r.find(x => x.status === 'fulfilled');
    if (!ok) throw new Error('both failed');
    return;
  }
  const base = mode === 'ubuntu' ? targets.ubuntu : targets.termux;
  const resp = await send(base);
  if (!resp.ok) throw new Error('request failed');
}
