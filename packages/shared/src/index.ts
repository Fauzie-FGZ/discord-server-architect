export interface ServerInfo { id: string; name: string; memberCount: number; canManage: boolean }

/** Membaca isi servers.json hasil CLI; melempar Error bila formatnya salah. */
export function parseServers(text: string): ServerInfo[] {
  const data: unknown = JSON.parse(text);
  const valid = (s: any): s is ServerInfo =>
    typeof s?.id === "string" && typeof s.name === "string" &&
    typeof s.memberCount === "number" && typeof s.canManage === "boolean";
  if (!Array.isArray(data) || !data.every(valid)) throw new Error("Format servers.json tidak dikenali");
  return data;
}
