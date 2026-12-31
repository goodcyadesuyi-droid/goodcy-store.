import { createClient } from "@supabase/supabase-js";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Star } from "lucide-react";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function AppDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return <main className="detail-page"><Link href="/">← Back to GOODCY STORE</Link><h1>Marketplace connection pending</h1><p>The catalogue connection is being configured.</p></main>;
  const db = createClient(url, key);
  const { data: app } = await db.from("apps")
    .select("id,slug,name,short_description,full_description,icon_url,average_rating,review_count,install_count,category:app_categories(name)")
    .eq("slug", slug).eq("status", "approved").maybeSingle();
  if (!app) notFound();
  const category = Array.isArray(app.category) ? app.category[0]?.name : (app.category as {name?:string}|null)?.name;
  return <main className="detail-page">
    <Link className="back-link" href="/"><ArrowLeft size={16}/> Back to GOODCY STORE</Link>
    <section className="detail-card">
      <div className="detail-icon">{app.icon_url ? <img src={app.icon_url} alt="" /> : app.name.slice(0,1).toUpperCase()}</div>
      <div className="detail-heading"><span className="detail-category">{category || "Application"}</span><h1>{app.name}</h1><p>{app.short_description || "Discover this app on GOODCY STORE."}</p><div className="detail-meta"><span><Star size={15} fill="currentColor"/> {app.average_rating ? Number(app.average_rating).toFixed(1) : "New"}</span><span>{app.review_count || 0} reviews</span><span>{app.install_count || 0} downloads</span></div></div>
    </section>
    <section className="detail-description"><h2>About this app</h2><p>{app.full_description || app.short_description || "The developer has not added a full description yet."}</p><div className="review-note"><ShieldCheck size={18}/> GOODCY STORE reviews submitted apps before they are listed.</div><p className="download-note">Secure downloads will be enabled after the approved app-version delivery service is connected.</p></section>
  </main>;
}