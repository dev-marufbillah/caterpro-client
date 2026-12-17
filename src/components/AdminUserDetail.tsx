'use client';
import Link from 'next/link';

export default function AdminUserDetail({data,role}:{data:any;role:'manager'|'customer'}) {
  const bookings=Array.isArray(data.bookings)?data.bookings:[];
  const packages=Array.isArray(data.packages)?data.packages:[];
  const amount=bookings.reduce((sum:number,b:any)=>sum+Number(b.totalAmount||0),0);
  return <div className="space-y-5">
    <Link href={`/dashboard/admin/${role==='manager'?'managers':'customers'}`} className="text-sm font-bold underline">← Back to {role==='manager'?'managers':'customers'}</Link>
    <section className="surface p-6">
      <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm muted">{role==='manager'?'Catering manager':'Customer account'}</p><h2 className="text-3xl text-[var(--forest)] mt-1">{data.name||'Unnamed user'}</h2><p className="muted mt-1">{data.email}</p></div><span className="tag">{data.isActive===false?'Inactive':'Active'} · {data.role}</span></div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3 mt-6"><Metric label="Bookings" value={bookings.length}/><Metric label="Booking value" value={`৳${amount.toLocaleString()}`}/><Metric label="Packages" value={packages.length}/><Metric label="Joined" value={data.createdAt?new Date(data.createdAt).toLocaleDateString():'—'}/></div>
      <div className="grid sm:grid-cols-2 gap-4 mt-6 text-sm"><p><b>Phone</b><br/>{data.phone||'—'}</p><p><b>Address</b><br/>{data.address||'—'}</p>{role==='manager'&&<><p><b>Business</b><br/>{data.businessName||'—'}</p><p><b>Business description</b><br/>{data.businessDescription||'—'}</p></>}</div>
    </section>
    {role==='manager'&&<section className="surface p-5"><h3 className="text-xl font-bold text-[var(--forest)] mb-3">Catering packages</h3>{packages.length?<div className="table-wrap"><table><thead><tr><th>Package</th><th>Category</th><th>Price / guest</th><th>Visibility</th></tr></thead><tbody>{packages.map((p:any)=><tr key={p._id}><td>{p.name}</td><td>{p.category}</td><td>৳{Number(p.pricePerPerson||0).toLocaleString()}</td><td>{p.isActive?'Visible':'Hidden'}</td></tr>)}</tbody></table></div>:<p className="muted">No packages yet.</p>}</section>}
    <section className="surface p-5"><h3 className="text-xl font-bold text-[var(--forest)] mb-3">Booking history</h3>{bookings.length?<div className="table-wrap"><table><thead><tr><th>Package</th><th>Event date</th><th>Guests</th><th>Total</th><th>Status</th><th>Payment</th><th>Open</th></tr></thead><tbody>{bookings.map((b:any)=><tr key={b._id}><td>{b.packageName||'Catering booking'}</td><td>{b.eventDate?new Date(b.eventDate).toLocaleDateString():'—'}</td><td>{b.guestCount||'—'}</td><td>৳{Number(b.totalAmount||0).toLocaleString()}</td><td>{b.bookingStatus||'—'}</td><td>{b.paymentStatus||'—'}</td><td><Link className="underline text-xs font-bold" href={`/dashboard/admin/bookings/${b._id}`}>Details</Link></td></tr>)}</tbody></table></div>:<p className="muted">No bookings yet.</p>}</section>
  </div>;
}
function Metric({label,value}:{label:string;value:any}){return <div className="rounded-xl bg-[#f6f7f4] p-4"><span className="text-sm muted">{label}</span><strong className="block text-2xl text-[var(--forest)] mt-2">{value}</strong></div>}
