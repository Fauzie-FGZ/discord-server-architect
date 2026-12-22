"use client";
import { useState } from "react";
import { parseServers, type ServerInfo } from "@dsa/shared";

export default function Page() {
  const [servers, setServers] = useState<ServerInfo[]>([]);
  const [error, setError] = useState("");

  async function load(file?: File) {
    if (!file) return;
    try {
      setServers(parseServers(await file.text()));
      setError("");
    } catch {
      setError("File tidak bisa dibaca. Pilih servers.json hasil perintah pnpm servers.");
    }
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-bold">Server Saya</h1>
      <p className="mt-2 text-slate-300">Jalankan <code>pnpm servers</code> di komputer Anda, lalu muat file servers.json di sini. File hanya dibaca di browser.</p>
      <label className="mt-5 block rounded-md border border-indigo-400 p-4 focus-within:ring-2">
        Muat servers.json
        <input type="file" accept=".json" className="mt-2 block w-full" onChange={(e) => load(e.target.files?.[0])} />
      </label>
      {error && <p role="alert" className="mt-3 text-red-300">{error}</p>}
      <ul className="mt-6 divide-y divide-indigo-900">
        {servers.map((s) => (
          <li key={s.id} className="flex justify-between gap-4 py-3">
            <span className="min-w-0 break-words">{s.name} <small className="text-slate-400">{s.memberCount} anggota</small></span>
            <span className={s.canManage ? "text-sky-300" : "text-amber-300"}>{s.canManage ? "Siap diatur" : "Izin bot kurang"}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
