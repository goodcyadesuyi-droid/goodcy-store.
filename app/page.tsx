"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { ArrowRight, BadgeCheck, Blocks, ChevronRight, Compass, Gamepad2, GraduationCap, Grid2X2, Heart, Menu, Search, ShieldCheck, Sparkles, Star, X, Zap } from "lucide-react";

type AppItem = {
  id: string;
  slug: string;
  name: string;
  short_full_description?: string | null;
  description?: string | null;
  icon_url?: string | null;
  category?: { name?: string | null } | null;
  category_id?: string | null;
  average_rating?: number | null;
  review_count?: number | null;
  install_count?: number | null;
  is_featured?: boolean | null;
};

const categories = [
  { name: "All apps", icon: Grid2X2 },
  { name: "Games", icon: Gamepad2 },
  { name: "Education", icon: GraduationCap },
  { name: "Productivity", icon: Zap },
  { name: "Business", icon: Blocks },
  { name: "Entertainment", icon: Heart }
];

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
let supabase: SupabaseClient | null = null;
if (supabaseUrl && supabaseKey) supabase = createClient(supabaseUrl, supabaseKey);

function compactCount(value?: number | null) {
  if (!value) return "New";
  return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

export default function Home() {
  const [apps, setApps] = useState<AppItem[]>([]);
  const [category, setCategory] = useState("All apps");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadApps() {
      if (!supabase) { setLoading(false); return; }
      const { data, error } = await supabase
        .from("apps")
        .select("id,slug,name,short_description,full_description,icon_url,category_id,category:app_categories(name),average_rating,review_count,install_count,is_featured")
        .eq("status", "approved")
        .order("is_featured", { ascending: false })
        .order("install_count", { ascending: false })
        .limit(60);
      if (!active) return;
      if (!error && data) { setApps(data as AppItem[]); setConnected(true); }
      setLoading(false);
    }
    void loadApps();
    return () => { active = false; };
  }, []);

  const visibleApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return apps.filter(app => {
      const matchesQuery = !q || [app.name, app.short_description, app.full_description].some(v => v?.toLowerCase().includes(q));
      const matchesCategory = category === "All apps" || (app.category?.name || "").toLowerCase() === category.toLowerCase();
      return matchesQuery && matchesCategory;
    });
  }, [apps, category, query]);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="/" aria-label="GOODCY STORE home"><span className="brand-mark">G<span>.</span></span><span>GOODCY <b>STORE</b></span></a>
        <nav className="desktop-nav"><a className="active" href="#explore">Explore</a><a href="#categories">Categories</a><a href="#developers">For developers</a></nav>
        <div className="top-actions"><a className="developer-link" href="#developers">Publish your app <ArrowRight size={15}/></a><button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></div>
      </header>
      {menuOpen && <div className="mobile-panel"><a href="#explore" onClick={() => setMenuOpen(false)}>Explore</a><a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a><a href="#developers" onClick={() => setMenuOpen(false)}>For developers</a></div>}

      <section className="hero">
        <div className="hero-glow"/>
        <div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> A NEW WORLD OF DISCOVERY</div><h1>Find your next<br/><em>favourite</em> app.</h1><p>Great apps. Brilliant games. Fresh ideas. Explore a growing world of digital experiences, all in one place.</p>
          <div className="search-wrap"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search apps, games and more..." aria-label="Search apps"/><kbd>⌘ K</kbd></div>
          <div className="hero-note"><ShieldCheck size={15}/> Apps are reviewed before they reach the store</div>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="app-tile tile-main"><span className="tile-g">G<span>.</span></span><b>GOODCY</b><small>STORE</small></div><div className="app-tile tile-float tile-a"><Gamepad2 size={28}/></div><div className="app-tile tile-float tile-b"><GraduationCap size={28}/></div><div className="app-tile tile-float tile-c"><Zap size={27}/></div><div className="spark spark-one">✦</div><div className="spark spark-two">✧</div></div>
      </section>

      <section className="trust-strip"><div><BadgeCheck size={18}/> <span>Thoughtfully reviewed</span></div><div><ShieldCheck size={18}/> <span>Security-minded downloads</span></div><div><Zap size={18}/> <span>Built for speed</span></div><div><Compass size={18}/> <span>Discover something new</span></div></section>

      <section className="store-section" id="explore">
        <div className="section-heading"><div><div className="eyebrow dark">THE GOODCY COLLECTION</div><h2>Explore what’s <em>possible.</em></h2><p>Handy tools, new discoveries and entertainment worth opening.</p></div><span className="live-count">{connected ? `${apps.length} approved apps` : "Marketplace preview"}</span></div>
        <div className="category-row" id="categories">{categories.map(item => { const Icon = item.icon; return <button key={item.name} className={category === item.name ? "category-chip selected" : "category-chip"} onClick={() => setCategory(item.name)}><Icon size={16}/>{item.name}</button>; })}</div>
        {loading ? <div className="empty-state"><div className="loader"/><p>Finding great apps for you…</p></div> : visibleApps.length ? <div className="app-grid">{visibleApps.map(app => <article className="app-card" key={app.id}><div className="app-icon">{app.icon_url ? <img src={app.icon_url} alt=""/> : <span>{app.name.slice(0,1).toUpperCase()}</span>}</div><div className="app-info"><h3>{app.name}</h3><p>{app.short_description || app.full_description || "Discover this app on GOODCY STORE."}</p><div className="app-meta"><span><Star size={13} fill="currentColor"/> {app.average_rating ? app.average_rating.toFixed(1) : "New"}</span><span>{compactCount(app.install_count)} downloads</span></div></div><a className="get-button" href={`/apps/${app.slug}`} aria-label={`View ${app.name}`}>View <ChevronRight size={15}/></a></article>)}</div> : <div className="empty-state"><div className="empty-icon"><Blocks size={25}/></div><h3>{query ? "No matching apps yet" : "Your next discovery is on its way."}</h3><p>{query ? "Try another search or choose a different category." : "The public catalogue will appear here as developers submit apps and our review team approves them. No fake listings—just real apps."}</p><button className="outline-button" onClick={() => { setQuery(""); setCategory("All apps"); }}>Explore all categories <ArrowRight size={15}/></button></div>}
      </section>

      <section className="developer-banner" id="developers"><div className="developer-symbol"><Blocks size={30}/></div><div><div className="eyebrow">BUILT FOR THE BUILDERS</div><h2>Have an app worth sharing?</h2><p>Bring your creation to GOODCY STORE. Build your developer presence, submit your app for review and reach people looking for their next great discovery.</p></div><a href="mailto:developers@goodcystore.com?subject=GOODCY%20STORE%20developer%20registration" className="light-button">Become a developer <ArrowRight size={16}/></a></section>

      <footer><a className="brand footer-brand" href="/"><span className="brand-mark">G<span>.</span></span><span>GOODCY <b>STORE</b></span></a><span>Discover more. Experience more.</span><span>© {new Date().getFullYear()} GOODCY STORE</span></footer>
    </main>
  );
}