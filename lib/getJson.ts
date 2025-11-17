// lib/getJson.ts (server-only helper)
export async function getJson<T>(file: string): Promise<T> {
   const base = process.env.NEXT_PUBLIC_SUPABASE_PUBLIC_BUCKET!;
   const url = `${base}/${file}.json`;
   const res = await fetch(url, { cache: "no-store" }); // fresh every time
   if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
   return res.json() as Promise<T>;
}
