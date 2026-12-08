"use client";

import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { InvitationContent } from "@/lib/invitation-schema";
import FotoUploader from "./foto-uploader";

type Props = {
  id: string;
  c: InvitationContent;
  setC: Dispatch<SetStateAction<InvitationContent>>;
};
type Kisah = InvitationContent["kisah"][number];

const inputCls = "w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm";
const tombolTambah = "rounded-xl border border-dashed border-stone-300 py-2 text-sm";

const LS_KOSONG = { platform: "YouTube", url: "", keterangan: "" };
const AK_KOSONG = { penerima: "", alamat: "", no_hp: "" };
const DC_KOSONG: { keterangan: string; warna: string[] } = { keterangan: "", warna: [] };

function Kolom({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="text-stone-600">{label}</span>
      {children}
    </label>
  );
}

function Kartu({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5">
      <h2 className="mb-4 font-semibold">{judul}</h2>
      <div className="grid gap-4">{children}</div>
    </section>
  );
}

export default function BagianTambahan({ id, c, setC }: Props) {
  const ls = c.live_streaming ?? LS_KOSONG;
  const ak = c.alamat_kado ?? AK_KOSONG;
  const dc = c.dress_code ?? DC_KOSONG;

  // ----- kisah -----
  const ubahKisah = (i: number, k: keyof Kisah, v: string | undefined) =>
    setC((p) => ({ ...p, kisah: p.kisah.map((x, j) => (j === i ? { ...x, [k]: v } : x)) }));
  const tambahKisah = () =>
    setC((p) => ({ ...p, kisah: [...p.kisah, { judul: "", tanggal: "", cerita: "" }] }));
  const hapusKisah = (i: number) => setC((p) => ({ ...p, kisah: p.kisah.filter((_, j) => j !== i) }));
  const geserKisah = (i: number, arah: -1 | 1) =>
    setC((p) => {
      const j = i + arah;
      if (j < 0 || j >= p.kisah.length) return p;
      const a = [...p.kisah];
      [a[i], a[j]] = [a[j], a[i]];
      return { ...p, kisah: a };
    });

  // ----- live streaming, kado, dress code -----
  const ubahLs = (k: keyof typeof LS_KOSONG, v: string) =>
    setC((p) => ({ ...p, live_streaming: { ...(p.live_streaming ?? LS_KOSONG), [k]: v } }));
  const ubahAk = (k: keyof typeof AK_KOSONG, v: string) =>
    setC((p) => ({ ...p, alamat_kado: { ...(p.alamat_kado ?? AK_KOSONG), [k]: v } }));
  const ubahDc = (ubah: (d: typeof DC_KOSONG) => typeof DC_KOSONG) =>
    setC((p) => ({ ...p, dress_code: ubah(p.dress_code ?? DC_KOSONG) }));

  return (
    <>
      <Kartu judul="Kisah cinta (opsional)">
        {c.kisah.map((k, i) => (
          <div key={i} className="grid gap-4 rounded-xl border border-stone-200 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Momen {i + 1}</p>
              <div className="flex gap-3 text-sm">
                <button type="button" onClick={() => geserKisah(i, -1)} aria-label="Naikkan">
                  ↑
                </button>
                <button type="button" onClick={() => geserKisah(i, 1)} aria-label="Turunkan">
                  ↓
                </button>
                <button type="button" onClick={() => hapusKisah(i)} className="text-red-600">
                  Hapus
                </button>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Kolom label="Judul">
                <input
                  value={k.judul}
                  onChange={(e) => ubahKisah(i, "judul", e.target.value)}
                  placeholder="Pertama Bertemu"
                  className={inputCls}
                />
              </Kolom>
              <Kolom label="Waktu (opsional)">
                <input
                  value={k.tanggal ?? ""}
                  onChange={(e) => ubahKisah(i, "tanggal", e.target.value)}
                  placeholder="Juni 2019"
                  className={inputCls}
                />
              </Kolom>
            </div>
            <Kolom label="Cerita">
              <textarea
                value={k.cerita}
                onChange={(e) => ubahKisah(i, "cerita", e.target.value)}
                rows={3}
                className={inputCls}
              />
            </Kolom>
            <FotoUploader
              invitationId={id}
              maks={1}
              nilai={k.foto ? [k.foto] : []}
              onChange={(urls) => ubahKisah(i, "foto", urls[0])}
            />
          </div>
        ))}
        <button type="button" onClick={tambahKisah} className={tombolTambah}>
          + Tambah momen
        </button>
      </Kartu>

      <Kartu judul="Dress code (opsional)">
        <Kolom label="Keterangan">
          <input
            value={dc.keterangan}
            onChange={(e) => ubahDc((d) => ({ ...d, keterangan: e.target.value }))}
            placeholder="Formal, nuansa earth tone"
            className={inputCls}
          />
        </Kolom>
        <div className="grid gap-2">
          <span className="text-sm text-stone-600">Contoh warna</span>
          <div className="flex flex-wrap items-center gap-3">
            {dc.warna.map((w, i) => (
              <div key={i} className="flex items-center gap-1">
                <input
                  type="color"
                  value={w}
                  onChange={(e) =>
                    ubahDc((d) => ({ ...d, warna: d.warna.map((x, j) => (j === i ? e.target.value : x)) }))
                  }
                  className="h-10 w-10 cursor-pointer rounded border border-stone-300"
                />
                <button
                  type="button"
                  onClick={() => ubahDc((d) => ({ ...d, warna: d.warna.filter((_, j) => j !== i) }))}
                  className="text-sm text-red-600"
                  aria-label="Hapus warna"
                >
                  ×
                </button>
              </div>
            ))}
            {dc.warna.length < 6 && (
              <button
                type="button"
                onClick={() => ubahDc((d) => ({ ...d, warna: [...d.warna, "#d4af61"] }))}
                className="rounded-xl border border-dashed border-stone-300 px-3 py-2 text-sm"
              >
                + Warna
              </button>
            )}
          </div>
        </div>
      </Kartu>

      <Kartu judul="Live streaming (opsional)">
        <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
          <Kolom label="Platform">
            <select value={ls.platform} onChange={(e) => ubahLs("platform", e.target.value)} className={inputCls}>
              <option>YouTube</option>
              <option>Instagram Live</option>
              <option>Zoom</option>
              <option>Lainnya</option>
            </select>
          </Kolom>
          <Kolom label="Link">
            <input
              value={ls.url}
              onChange={(e) => ubahLs("url", e.target.value)}
              placeholder="https://youtube.com/live/..."
              className={inputCls}
            />
          </Kolom>
        </div>
        <Kolom label="Keterangan (opsional)">
          <input
            value={ls.keterangan ?? ""}
            onChange={(e) => ubahLs("keterangan", e.target.value)}
            placeholder="Siaran dimulai pukul 09.00 WIB"
            className={inputCls}
          />
        </Kolom>
      </Kartu>

      <Kartu judul="Alamat kirim kado (opsional)">
        <div className="grid gap-4 sm:grid-cols-2">
          <Kolom label="Nama penerima">
            <input value={ak.penerima} onChange={(e) => ubahAk("penerima", e.target.value)} className={inputCls} />
          </Kolom>
          <Kolom label="No. HP (opsional)">
            <input value={ak.no_hp ?? ""} onChange={(e) => ubahAk("no_hp", e.target.value)} className={inputCls} />
          </Kolom>
        </div>
        <Kolom label="Alamat lengkap">
          <textarea
            value={ak.alamat}
            onChange={(e) => ubahAk("alamat", e.target.value)}
            rows={3}
            className={inputCls}
          />
        </Kolom>
      </Kartu>

      <Kartu judul="Turut mengundang (opsional)">
        <textarea
          value={c.turut_mengundang.join("\n")}
          onChange={(e) => setC((p) => ({ ...p, turut_mengundang: e.target.value.split("\n") }))}
          rows={4}
          placeholder={"Satu nama per baris:\nKeluarga Besar Bapak Ahmad\nKeluarga Besar Bapak Budi"}
          className={inputCls}
        />
      </Kartu>
    </>
  );
}