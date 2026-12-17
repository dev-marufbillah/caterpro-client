'use client';
export const dynamic='force-dynamic';
import {useEffect,useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {ChevronLeft,ChevronRight,RotateCcw,Search,SlidersHorizontal} from 'lucide-react';
import {request} from '@/lib/api';
import {PackageCard,PackageSkeleton,CateringPackage} from '@/components/PackageCard';
export default function Packages(){
 const params=useSearchParams();
 const [items,setItems]=useState<CateringPackage[]>([]),[cats,setCats]=useState<any[]>([]),[total,setTotal]=useState(0),[pages,setPages]=useState(1),[loading,setLoading]=useState(true),[err,setErr]=useState('');
 const categoryParam=params.get('category')||'';
 const [search,setSearch]=useState(''),[category,setCategory]=useState(categoryParam),[min,setMin]=useState(''),[max,setMax]=useState(''),[sort,setSort]=useState('newest'),[page,setPage]=useState(1);
 async function load(){setLoading(true);setErr('');const q=new URLSearchParams({page:String(page),limit:'9',sort});if(search)q.set('search',search);if(category)q.set('category',category);if(min)q.set('minPrice',min);if(max)q.set('maxPrice',max);try{const r:any=await request(`/packages?${q}`);setItems(r.data||[]);setTotal(r.total||0);setPages(r.pages||1)}catch(e:any){setErr(e.message||'The package catalogue is temporarily unavailable.')}finally{setLoading(false)}}
 useEffect(()=>{request<any>('/categories').then(r=>setCats(r.data||[])).catch(()=>setCats([]))},[]);
 useEffect(()=>{setCategory(categoryParam);setPage(1)},[categoryParam]);
 useEffect(()=>{const t=setTimeout(()=>load(),220);return()=>clearTimeout(t)},[search,category,min,max,sort,page]);
 function clear(){setSearch('');setCategory('');setMin('');setMax('');setSort('newest');setPage(1)}
 return <main className="catalogue-page">
  <section className="collection-hero"><img src="/images/story-01-ingredients.jpg" alt="Fresh ingredients prepared for a catering menu"/><div className="collection-hero-shade"/><div className="container collection-hero-copy"><span className="eyebrow">THE CATERPRO COLLECTION</span><h1>Menus for<br/><em>the moments that matter.</em></h1><p>Explore published partner packages. Each listing shows its actual menu, fixed per-person price and minimum guest count.</p><div className="collection-meta"><span>01 — COLLECTION</span><span>LIVE PARTNER MENUS</span></div></div></section>
  <section className="catalogue-body"><div className="container"><div className="catalogue-intro"><div><span className="eyebrow">FIND YOUR TABLE</span><h2>Considered choices.<br/><em>Clear details.</em></h2></div><p>Search by name, filter by category or set a per-person price range. Results come from the live CaterPro catalogue.</p></div>
   <div className="filter-panel"><label className="filter-search"><Search size={17}/><input value={search} onChange={e=>{setPage(1);setSearch(e.target.value)}} placeholder="Search packages" aria-label="Search packages"/></label><select value={category} onChange={e=>{setCategory(e.target.value);setPage(1)}} aria-label="Filter by category"><option value="">All categories</option>{cats.map((c:any)=><option key={c._id||c.name} value={c.name}>{c.name}</option>)}</select><label className="filter-price"><span>৳</span><input type="number" min="0" value={min} onChange={e=>{setMin(e.target.value);setPage(1)}} placeholder="Min / guest" aria-label="Minimum price"/></label><label className="filter-price"><span>৳</span><input type="number" min="0" value={max} onChange={e=>{setMax(e.target.value);setPage(1)}} placeholder="Max / guest" aria-label="Maximum price"/></label><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort packages"><option value="newest">Newest first</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name A–Z</option></select><button className="filter-clear" onClick={clear}><RotateCcw size={14}/>Reset</button></div>
   <div className="catalogue-result-row"><span><b>{total}</b> published package{total===1?'':'s'}</span><span><SlidersHorizontal size={14}/>Live catalogue filters</span></div>
   {err&&<div className="catalogue-alert" role="alert">{err}<button onClick={load}>Try again</button></div>}
   <div className="grid-auto catalogue-grid">{loading?[0,1,2,3,4,5].map(i=><PackageSkeleton key={i}/>):items.length?items.map(p=><PackageCard key={p._id} pkg={p}/>):<div className="catalogue-empty"><span className="eyebrow">NO MATCHES THIS TIME</span><h2>{err?'We could not reach the catalogue.':'No packages are published for these filters.'}</h2><p>{err?'Try again when the service is available.':'Clear a filter or check back when a catering partner publishes a menu. Sample prices are not shown.'}</p><button onClick={err?load:clear} className="btn btn-forest">{err?'Retry catalogue':'Clear filters'}</button></div>}</div>
   {pages>1&&<nav className="catalogue-pagination" aria-label="Package result pages"><button disabled={page<=1} onClick={()=>setPage(page-1)}><ChevronLeft size={16}/>Previous</button><span>Page <b>{page}</b> of <b>{pages}</b></span><button disabled={page>=pages} onClick={()=>setPage(page+1)}>Next<ChevronRight size={16}/></button></nav>}
  </div></section>
 </main>
}
