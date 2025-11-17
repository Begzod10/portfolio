// app/api/json/[file]/route.ts
import { NextResponse } from "next/server";

type Params = { file: string };

export const revalidate = 0;

export async function GET(_req: Request, ctx: { params: Promise<Params> }) {
   const { file } = await ctx.params;

   const safe = file.replace(/[^a-z0-9-_]/gi, ""); // basic hardening
   const base = process.env.NEXT_PUBLIC_SUPABASE_PUBLIC_BUCKET!;
   const url = `${base}/${safe}.json`;

   const res = await fetch(url, { cache: "no-store" });
   if (!res.ok) {
      return NextResponse.json({ error: "FETCH_FAILED", status: res.status }, { status: 502 });
   }

   const json = await res.json();
   return NextResponse.json(json, {
      headers: { "Cache-Control": "no-store" },
   });
}
