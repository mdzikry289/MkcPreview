
const DEMO_MEMBER = {
  name:"Sarah Amelia", email:"sarah.demo@email.com", phone:"0812-3456-7890",
  memberId:"MKC-000128", tier:"Gold", points:4250, nextTier:"Platinum",
  nextTierSpend:2500000, yearSpend:12500000, joined:"12 Maret 2023",
  address:"Bandung, Jawa Barat"
};
const PURCHASES = [
 {date:"2026-12-12",invoice:"MKC-261212-0081",store:"Makeupuccino Bengawan",items:["Sunscreen SPF 50","Lip Cream"],qty:2,total:385000,points:385,status:"Selesai"},
 {date:"2026-12-05",invoice:"MKC-261205-0114",store:"Makeupuccino Cimahi",items:["Facial Wash","Moisturizer"],qty:2,total:248000,points:248,status:"Selesai"},
 {date:"2026-11-21",invoice:"MKC-261121-0042",store:"Makeupuccino Bengawan",items:["Cushion","Blush On","Mascara"],qty:3,total:512000,points:512,status:"Selesai"},
 {date:"2026-10-17",invoice:"MKC-261017-0029",store:"Makeupuccino Majalaya",items:["Serum","Toner"],qty:2,total:325000,points:325,status:"Selesai"},
 {date:"2026-09-08",invoice:"MKC-260908-0091",store:"Makeupuccino Bengawan",items:["Body Lotion","Perfume"],qty:2,total:460000,points:460,status:"Selesai"},
 {date:"2026-07-24",invoice:"MKC-260724-0033",store:"Makeupuccino Bogor",items:["Lip Tint","Powder"],qty:2,total:275000,points:275,status:"Selesai"},
 {date:"2026-05-14",invoice:"MKC-260514-0070",store:"Makeupuccino Bengawan",items:["Skincare Set"],qty:1,total:685000,points:685,status:"Selesai"},
 {date:"2026-02-03",invoice:"MKC-260203-0018",store:"Makeupuccino Cimahi",items:["Makeup Set","Cleanser"],qty:2,total:720000,points:720,status:"Selesai"}
];
const POINT_HISTORY = [
 {date:"2026-12-12",type:"Earn",detail:"Belanja MKC-261212-0081",points:385,status:"Berhasil"},
 {date:"2026-12-05",type:"Earn",detail:"Belanja MKC-261205-0114",points:248,status:"Berhasil"},
 {date:"2026-11-28",type:"Redeem",detail:"Voucher diskon Rp25.000",points:-2500,status:"Berhasil"},
 {date:"2026-11-21",type:"Earn",detail:"Belanja MKC-261121-0042",points:512,status:"Berhasil"},
 {date:"2026-10-17",type:"Earn",detail:"Belanja MKC-261017-0029",points:325,status:"Berhasil"},
 {date:"2026-09-08",type:"Earn",detail:"Belanja MKC-260908-0091",points:460,status:"Berhasil"},
 {date:"2026-08-16",type:"Redeem",detail:"Voucher diskon Rp10.000",points:-1000,status:"Berhasil"},
 {date:"2026-07-24",type:"Earn",detail:"Belanja MKC-260724-0033",points:275,status:"Berhasil"}
];
const REWARDS = [
 {id:"rw1",name:"Voucher Diskon Rp10.000",cost:1000,desc:"Berlaku untuk transaksi minimum Rp100.000."},
 {id:"rw2",name:"Voucher Diskon Rp25.000",cost:2500,desc:"Berlaku untuk transaksi minimum Rp250.000."},
 {id:"rw3",name:"Voucher Diskon Rp50.000",cost:5000,desc:"Berlaku untuk transaksi minimum Rp500.000."}
];
const rupiah = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
const dateID = s => new Date(s+"T00:00:00").toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"});
function isLoggedIn(){return localStorage.getItem("mkcDemoMember")==="yes"}
function memberLogin(e){e.preventDefault();const email=document.getElementById("memberEmail").value.trim();const pass=document.getElementById("memberPassword").value;const err=document.getElementById("loginError");if(email==="member@makeupuccino.com"&&pass==="member123"){localStorage.setItem("mkcDemoMember","yes");location.href="member-dashboard.html"}else{err.hidden=false;err.textContent="Email atau password demo tidak sesuai. Coba kredensial yang tertera di bawah form."}}
function memberLogout(){localStorage.removeItem("mkcDemoMember");location.href="index.html"}
function guardMember(){if(!isLoggedIn())location.href="member.html"}
function periodPurchases(period){const now=new Date("2026-12-17T12:00:00");const months=period==="all"?999:parseInt(period,10);return PURCHASES.filter(p=>{const d=new Date(p.date+"T00:00:00");return (now-d)/(1000*60*60*24*30.4375)<=months})}
function renderPurchaseRows(rows,targetId){const el=document.getElementById(targetId);if(!el)return;el.innerHTML=rows.length?rows.map(p=>`<tr><td>${dateID(p.date)}</td><td><strong>${p.invoice}</strong><br><small>${p.store}</small></td><td>${p.items.join(", ")}</td><td>${p.qty}</td><td class="amount">${rupiah(p.total)}</td><td>${p.points.toLocaleString("id-ID")} pts</td></tr>`).join(""):`<tr><td colspan="6" class="member-empty">Tidak ada transaksi pada periode ini.</td></tr>`}
function renderDashboard(){guardMember();const name=document.getElementById("memberName");if(name)name.textContent=DEMO_MEMBER.name;const period=document.getElementById("dashboardPeriod");const rows=periodPurchases(period?.value||"3");const total=rows.reduce((a,p)=>a+p.total,0);const count=rows.length;const points=rows.reduce((a,p)=>a+p.points,0);document.getElementById("periodSpend").textContent=rupiah(total);document.getElementById("periodCount").textContent=count+" transaksi";document.getElementById("periodPoints").textContent=points.toLocaleString("id-ID")+" pts";renderPurchaseRows(rows.slice(0,5),"recentPurchases")}
function renderShopping(){guardMember();const period=document.getElementById("shoppingPeriod");const rows=periodPurchases(period?.value||"all");const total=rows.reduce((a,p)=>a+p.total,0);document.getElementById("shoppingTotal").textContent=rupiah(total);document.getElementById("shoppingCount").textContent=rows.length+" transaksi";renderPurchaseRows(rows,"shoppingRows")}
function getPointHistory(){let custom=[];try{custom=JSON.parse(localStorage.getItem("mkcDemoRedemptions")||"[]")}catch(e){}return [...custom,...POINT_HISTORY].sort((a,b)=>b.date.localeCompare(a.date))}
function currentPointBalance(){return 5545+getPointHistory().reduce((sum,item)=>sum+item.points,0)}
function refreshPointBalance(){document.querySelectorAll("[data-point-balance]").forEach(el=>el.textContent=currentPointBalance().toLocaleString("id-ID")+" pts")}
function renderPointHistory(){guardMember();const tbody=document.getElementById("pointRows");if(!tbody)return;tbody.innerHTML=getPointHistory().map(p=>`<tr><td>${dateID(p.date)}</td><td>${p.type==="Earn"?"Poin diperoleh":"Penukaran poin"}</td><td>${p.detail}</td><td class="amount" style="color:${p.points>0?"#19875b":"#b92c69"}">${p.points>0?"+":""}${p.points.toLocaleString("id-ID")} pts</td><td><span class="status success">${p.status}</span></td></tr>`).join("")}
function renderRewards(){guardMember();const el=document.getElementById("rewardList");if(!el)return;el.innerHTML=REWARDS.map(r=>`<div class="member-card member-reward"><div><strong>${r.name}</strong><small>${r.desc}</small></div><div style="text-align:right"><div class="reward-points">${r.cost.toLocaleString("id-ID")} pts</div><button class="member-btn small" onclick="redeemReward('${r.id}')">Tukar poin</button></div></div>`).join("")}
function redeemReward(id){const r=REWARDS.find(x=>x.id===id);if(!r)return;const balance=currentPointBalance();if(balance<r.cost){alert("Poin demo belum mencukupi untuk reward ini.");return}if(!confirm(`Tukar ${r.cost.toLocaleString("id-ID")} poin untuk ${r.name}?`))return;const item={date:"2026-12-17",type:"Redeem",detail:r.name,points:-r.cost,status:"Berhasil"};let list=[];try{list=JSON.parse(localStorage.getItem("mkcDemoRedemptions")||"[]")}catch(e){}list.push(item);localStorage.setItem("mkcDemoRedemptions",JSON.stringify(list));alert("Penukaran demo berhasil dicatat di browser ini.");renderPointHistory();refreshPointBalance()}
function fillProfile(){guardMember();const el=document.getElementById("profileData");if(!el)return;const fields=[["Nama",DEMO_MEMBER.name],["Member ID",DEMO_MEMBER.memberId],["Email",DEMO_MEMBER.email],["Nomor HP",DEMO_MEMBER.phone],["Tier",DEMO_MEMBER.tier],["Bergabung sejak",DEMO_MEMBER.joined],["Kota",DEMO_MEMBER.address]];el.innerHTML=fields.map(x=>`<div class="profile-item"><small>${x[0]}</small><strong>${x[1]}</strong></div>`).join("")}
document.addEventListener("DOMContentLoaded",()=>{if(document.body.classList.contains("member-body") && !document.body.dataset.memberPage && isLoggedIn()){location.replace("member-dashboard.html");return;}if(document.body.dataset.memberPage==="dashboard"){renderDashboard();refreshPointBalance();}if(document.body.dataset.memberPage==="shopping")renderShopping();if(document.body.dataset.memberPage==="points"){renderPointHistory();renderRewards();refreshPointBalance()}if(document.body.dataset.memberPage==="profile")fillProfile()});
