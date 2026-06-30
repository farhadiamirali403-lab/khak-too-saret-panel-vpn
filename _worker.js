// ============================================
// خاک تو سرت (Khak Too Saret) - VPN/Proxy Management Panel
// Creator: امیر علی فرهادی (Amir Ali Farhadi)
// Version: 2.0.0
// License: MIT
// ============================================

const HTML_TEMPLATE_PART1 = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">
<meta name="theme-color" content="#0f172a">
<meta name="description" content="خاک تو سرت - پنل مدیریت VPN و پراکسی حرفه‌ای">
<meta name="author" content="امیر علی فرهادی">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<title>خاک تو سرت | VPN Management Panel</title>
<link rel="manifest" href="/manifest.json">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>">
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<script>
tailwind.config={
darkMode:'class',
theme:{extend:{
colors:{
primary:{50:'#f0f9ff',100:'#e0f2fe',200:'#bae6fd',300:'#7dd3fc',400:'#38bdf8',500:'#0ea5e9',600:'#0284c7',700:'#0369a1',800:'#075985',900:'#0c4a6e'},
accent:{400:'#f472b6',500:'#ec4899',600:'#db2777'},
dark:{800:'#1e293b',900:'#0f172a',950:'#020617'}
}}}
}
</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100;200;300;400;500;600;700;800;900&display=swap');
*{font-family:'Vazirmatn',sans-serif;scrollbar-width:thin;scrollbar-color:#334155 #0f172a}
::-webkit-scrollbar{width:6px}
::-webkit-scrollbar-track{background:#0f172a}
::-webkit-scrollbar-thumb{background:#334155;border-radius:3px}
body{background:#020617;color:#e2e8f0;overflow-x:hidden}
.glass{background:rgba(15,23,42,0.8);backdrop-filter:blur(20px);border:1px solid rgba(148,163,184,0.1)}
.glass-light{background:rgba(255,255,255,0.05);backdrop-filter:blur(10px);border:1px solid rgba(148,163,184,0.1)}
.glow{box-shadow:0 0 20px rgba(14,165,233,0.3)}
.glow-accent{box-shadow:0 0 20px rgba(236,72,153,0.3)}
.gradient-text{background:linear-gradient(135deg,#0ea5e9,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.gradient-bg{background:linear-gradient(135deg,#0c4a6e,#831843)}
.btn-primary{background:linear-gradient(135deg,#0ea5e9,#0284c7);transition:all .3s}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 25px rgba(14,165,233,0.4)}
.btn-danger{background:linear-gradient(135deg,#ef4444,#dc2626);transition:all .3s}
.btn-danger:hover{transform:translateY(-2px);box-shadow:0 8px 25px rgba(239,68,68,0.4)}
.card{background:rgba(15,23,42,0.6);border:1px solid rgba(148,163,184,0.1);border-radius:1rem;transition:all .3s}
.card:hover{border-color:rgba(14,165,233,0.3);transform:translateY(-2px)}
.sidebar-item{transition:all .3s;border-radius:0.75rem;padding:0.75rem 1rem;display:flex;align-items:center;gap:0.75rem;cursor:pointer}
.sidebar-item:hover,.sidebar-item.active{background:rgba(14,165,233,0.15);color:#38bdf8}
.sidebar-item.active{border-right:3px solid #0ea5e9}
.pulse-dot{width:8px;height:8px;border-radius:50%;animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes slideIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.animate-slide{animation:slideIn .5s ease}
.animate-fade{animation:fadeIn .5s ease}
.particle{position:fixed;pointer-events:none;border-radius:50%;animation:float 6s ease-in-out infinite}
.table-container{overflow-x:auto}
table{width:100%;border-collapse:collapse}
th{padding:1rem;text-align:right;font-weight:600;color:#94a3b8;border-bottom:1px solid rgba(148,163,184,0.1);white-space:nowrap}
td{padding:0.75rem 1rem;border-bottom:1px solid rgba(148,163,184,0.05);white-space:nowrap}
tr:hover td{background:rgba(14,165,233,0.05)}
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.7);backdrop-filter:blur(5px);z-index:100;display:flex;align-items:center;justify-content:center}
.modal{background:#1e293b;border:1px solid rgba(148,163,184,0.1);border-radius:1rem;padding:2rem;max-width:600px;width:90%;max-height:80vh;overflow-y:auto;animation:slideIn .3s ease}
.tab{padding:0.5rem 1rem;border-radius:0.5rem;cursor:pointer;transition:all .3s;color:#94a3b8}
.tab.active{background:rgba(14,165,233,0.2);color:#38bdf8}
input,select,textarea{background:rgba(15,23,42,0.8);border:1px solid rgba(148,163,184,0.2);border-radius:0.5rem;padding:0.5rem 1rem;color:#e2e8f0;width:100%;transition:all .3s}
input:focus,select:focus,textarea:focus{outline:none;border-color:#0ea5e9;box-shadow:0 0 0 3px rgba(14,165,233,0.1)}
.badge{padding:0.25rem 0.75rem;border-radius:9999px;font-size:0.75rem;font-weight:600}
.badge-success{background:rgba(34,197,94,0.2);color:#22c55e}
.badge-warning{background:rgba(234,179,8,0.2);color:#eab308}
.badge-danger{background:rgba(239,68,68,0.2);color:#ef4444}
.badge-info{background:rgba(14,165,233,0.2);color:#0ea5e9}
.badge-purple{background:rgba(168,85,247,0.2);color:#a855f7}
.qr-container{background:white;padding:1rem;border-radius:0.5rem;display:inline-block}
#particles-container{position:fixed;inset:0;z-index:0;pointer-events:none}
#app{position:relative;z-index:1}
.toast{position:fixed;top:1rem;left:50%;transform:translateX(-50%);padding:1rem 2rem;border-radius:0.75rem;z-index:200;animation:slideIn .3s ease;display:flex;align-items:center;gap:0.5rem}
.toast-success{background:rgba(34,197,94,0.9);color:white}
.toast-error{background:rgba(239,68,68,0.9);color:white}
.toast-info{background:rgba(14,165,233,0.9);color:white}
.loading-spinner{border:3px solid rgba(148,163,184,0.1);border-top:3px solid #0ea5e9;border-radius:50%;width:24px;height:24px;animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.sidebar{width:280px;min-height:100vh;background:rgba(15,23,42,0.95);backdrop-filter:blur(20px);border-left:1px solid rgba(148,163,184,0.1);position:fixed;right:0;top:0;z-index:50;transition:all .3s}
.sidebar.closed{transform:translateX(100%)}
.main-content{margin-right:280px;min-height:100vh;transition:all .3s}
.main-content.expanded{margin-right:0}
@media(max-width:768px){
.sidebar{width:100%;transform:translateX(100%)}
.sidebar.open{transform:translateX(0)}
.main-content{margin-right:0}
}
.stat-card{position:relative;overflow:hidden}
.stat-card::before{content:'';position:absolute;top:-50%;right:-50%;width:100%;height:100%;background:radial-gradient(circle,rgba(14,165,233,0.1),transparent);pointer-events:none}
.progress-bar{height:6px;border-radius:3px;background:rgba(148,163,184,0.1);overflow:hidden}
.progress-bar-fill{height:100%;border-radius:3px;transition:width .5s ease}
</style>
</head>
<body>
<div id="particles-container"></div>
<div id="app"></div>
<script>
const APP={
state:{currentPage:'login',sidebarOpen:true,darkMode:true,notifications:[],user:null,admin:null},
api:{base:''},
async call(endpoint,options={}){
const r=await fetch(this.api.base+endpoint,{headers:{'Content-Type':'application/json','Authorization':'Bearer '+(localStorage.getItem('admin_token')||'')},...options});
const d=await r.json();if(!r.ok)throw new Error(d.error||'خطا');return d;
},
showToast(msg,type='info'){const t=document.createElement('div');t.className='toast toast-'+type;t.innerHTML='<i class="fas fa-'+(type==='success'?'check-circle':type==='error'?'exclamation-circle':'info-circle')+'"></i>'+msg;document.body.appendChild(t);setTimeout(()=>t.remove(),3000)},
};
window.APP=APP;
</script>
</body></html>`;

const HTML_TEMPLATE_PART2 = `<script>
// ============================================
// ROUTER & STATE MANAGEMENT
// ============================================
const Router={
routes:{},
currentRoute:null,
register(path,handler){this.routes[path]=handler},
async navigate(path,data={}){
this.currentRoute=path;
const app=document.getElementById('app');
app.innerHTML='<div class="flex items-center justify-center min-h-screen"><div class="loading-spinner"></div></div>';
const handler=this.routes[path];
if(handler)await handler(app,data);
history.pushState({path,data},'',path==='#login'?'#':'#'+path.substring(1));
initParticles();
},
init(){
window.addEventListener('popstate',e=>{if(e.state)this.navigate(e.state.path,e.state.data)});
const hash=location.hash||'#';
const path=hash==='#'||hash===''?'login':hash.substring(1);
this.navigate('login');
}
};

// ============================================
// AUTH PAGE
// ============================================
Router.register('login',async(app)=>{
app.innerHTML=\`
<div class="min-h-screen flex items-center justify-center p-4">
<div class="glass rounded-2xl p-8 w-full max-w-md animate-slide">
<div class="text-center mb-8">
<div class="text-6xl mb-4">⚡</div>
<h1 class="text-3xl font-bold gradient-text">خاک تو سرت</h1>
<p class="text-slate-400 mt-2">پنل مدیریت VPN حرفه‌ای</p>
<p class="text-slate-500 text-sm mt-1">ساخته شده توسط امیر علی فرهادی</p>
</div>
<div id="login-form">
<div class="mb-4">
<label class="block text-slate-400 text-sm mb-2">نام کاربری</label>
<input type="text" id="login-user" placeholder="نام کاربری" class="w-full" autocomplete="username">
</div>
<div class="mb-4">
<label class="block text-slate-400 text-sm mb-2">رمز عبور</label>
<div class="relative">
<input type="password" id="login-pass" placeholder="رمز عبور" class="w-full" autocomplete="current-password">
<button onclick="togglePass()" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300">
<i class="fas fa-eye" id="eye-icon"></i>
</button>
</div>
</div>
<div id="totp-section" class="mb-4 hidden">
<label class="block text-slate-400 text-sm mb-2">کد احراز هویت</label>
<input type="text" id="login-totp" placeholder="کد 6 رقمی" maxlength="6" class="w-full text-center text-2xl tracking-[0.5em]">
</div>
<div id="login-error" class="mb-4 text-red-400 text-sm text-center hidden"></div>
<button onclick="doLogin()" class="btn-primary w-full py-3 rounded-xl text-white font-bold text-lg" id="login-btn">
<i class="fas fa-sign-in-alt ml-2"></i>ورود به پنل
</button>
</div>
</div>
</div>\`;
document.getElementById('login-pass').addEventListener('keypress',e=>{if(e.key==='Enter')doLogin()});
document.getElementById('login-totp').addEventListener('keypress',e=>{if(e.key==='Enter')doLogin()});
});

function togglePass(){const p=document.getElementById('login-pass');const i=document.getElementById('eye-icon');p.type=p.type==='password'?'text':'password';i.className=p.type==='password'?'fas fa-eye':'fas fa-eye-slash';}

async function doLogin(){
const btn=document.getElementById('login-btn');
const err=document.getElementById('login-error');
btn.innerHTML='<div class="loading-spinner mx-auto"></div>';
btn.disabled=true;err.classList.add('hidden');
try{
const username=document.getElementById('login-user').value;
const password=document.getElementById('login-pass').value;
const totp=document.getElementById('login-totp')?.value||'';
const data=await APP.call('/api/auth/login',{method:'POST',body:JSON.stringify({username,password,totp})});
if(data.requires_totp){
document.getElementById('totp-section').classList.remove('hidden');
document.getElementById('login-totp').focus();
btn.innerHTML='<i class="fas fa-sign-in-alt ml-2"></i>ورود به پنل';btn.disabled=false;return;
}
localStorage.setItem('admin_token',data.token);
APP.showToast('ورود موفقیت‌آمیز بود','success');
Router.navigate('dashboard');
}catch(e){
err.textContent=e.message;err.classList.remove('hidden');
btn.innerHTML='<i class="fas fa-sign-in-alt ml-2"></i>ورود به پنل';btn.disabled=false;
}
}

// ============================================
// MAIN LAYOUT
// ============================================
function renderLayout(content,activePage='dashboard'){
const pages=[
{id:'dashboard',icon:'fa-tachometer-alt',label:'داشبورد'},
{id:'users',icon:'fa-users',label:'کاربران'},
{id:'nodes',icon:'fa-server',label:'نودها'},
{id:'subscriptions',icon:'fa-link',label:'اشتراک‌ها'},
{id:'tickets',icon:'fa-ticket-alt',label:'تیکت‌ها'},
{id:'logs',icon:'fa-file-alt',label:'لاگ‌ها'},
{id:'notifications',icon:'fa-bell',label:'نوتیفیکیشن‌ها'},
{id:'settings',icon:'fa-cog',label:'تنظیمات'},
{id:'backups',icon:'fa-database',label:'بکاپ'},
{id:'telegram',icon:'fa-robot',label:'ربات تلگرام'},
{id:'finance',icon:'fa-wallet',label:'مالی'},
{id:'api',icon:'fa-code',label:'API'},
];
return \`
<div class="sidebar \${APP.state.sidebarOpen?'open':'closed'}" id="sidebar">
<div class="p-6 border-b border-slate-700/50">
<div class="flex items-center gap-3">
<span class="text-3xl">⚡</span>
<div>
<h2 class="font-bold text-lg gradient-text">خاک تو سرت</h2>
<p class="text-xs text-slate-500">v2.0 | Amir Ali Farhadi</p>
</div>
</div>
</div>
<nav class="p-4 space-y-1 overflow-y-auto" style="max-height:calc(100vh - 200px)">
\${pages.map(p=>\`
<div class="sidebar-item \${activePage===p.id?'active':''}" onclick="navigateTo('\${p.id}')">
<i class="fas \${p.icon} w-5"></i>
<span>\${p.label}</span>
</div>\`).join('')}
</nav>
<div class="p-4 border-t border-slate-700/50 mt-auto">
<div class="sidebar-item text-red-400" onclick="doLogout()">
<i class="fas fa-sign-out-alt w-5"></i>
<span>خروج</span>
</div>
</div>
</div>
<div class="main-content \${APP.state.sidebarOpen?'':'expanded'}">
<header class="glass sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
<button onclick="toggleSidebar()" class="text-slate-400 hover:text-white md:hidden">
<i class="fas fa-bars text-xl"></i>
</button>
<div class="flex items-center gap-4">
<div class="relative">
<input type="text" placeholder="جستجو..." class="w-64 text-sm" id="global-search" onkeyup="handleGlobalSearch(this.value)">
</div>
<div class="relative cursor-pointer" onclick="navigateTo('notifications')">
<i class="fas fa-bell text-slate-400 hover:text-white text-xl"></i>
<span class="absolute -top-1 -left-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center" id="notif-count">0</span>
</div>
<div class="flex items-center gap-2 cursor-pointer" onclick="navigateTo('settings')">
<div class="w-8 h-8 rounded-full gradient-bg flex items-center justify-center">
<i class="fas fa-user text-white text-sm"></i>
</div>
</div>
</div>
</header>
<main class="p-6">\${content}</main>
</div>\`;
}

function toggleSidebar(){APP.state.sidebarOpen=!APP.state.sidebarOpen;document.getElementById('sidebar').classList.toggle('open');document.querySelector('.main-content').classList.toggle('expanded');}
function navigateTo(page,data){Router.navigate(page,data);}
function doLogout(){localStorage.removeItem('admin_token');Router.navigate('login');APP.showToast('با موفقیت خارج شدید','info');}

// ============================================
// DASHBOARD
// ============================================
Router.register('dashboard',async(app)=>{
const stats={totalUsers:0,activeUsers:0,traffic:0,revenue:0};
try{
const d=await APP.call('/api/dashboard/stats');
Object.assign(stats,d);
}catch(e){}
app.innerHTML=renderLayout(\`
<div class="animate-slide space-y-6">
<div class="flex items-center justify-between mb-6">
<div>
<h1 class="text-2xl font-bold">داشبورد مدیریت</h1>
<p class="text-slate-400 text-sm mt-1">به پنل خاک تو سرت خوش آمدید ⚡</p>
</div>
<div class="flex gap-2">
<button onclick="refreshDashboard()" class="glass-light px-4 py-2 rounded-xl text-sm hover:bg-slate-700">
<i class="fas fa-sync-alt ml-1"></i>بروزرسانی
</button>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
<div class="card stat-card p-6">
<div class="flex items-center justify-between">
<div>
<p class="text-slate-400 text-sm">کل کاربران</p>
<h3 class="text-3xl font-bold mt-1" id="stat-total">\${stats.totalUsers}</h3>
</div>
<div class="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
<i class="fas fa-users text-blue-400 text-xl"></i>
</div>
</div>
</div>
<div class="card stat-card p-6">
<div class="flex items-center justify-between">
<div>
<p class="text-slate-400 text-sm">کاربران فعال</p>
<h3 class="text-3xl font-bold mt-1 text-green-400" id="stat-active">\${stats.activeUsers}</h3>
</div>
<div class="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
<i class="fas fa-user-check text-green-400 text-xl"></i>
</div>
</div>
</div>
<div class="card stat-card p-6">
<div class="flex items-center justify-between">
<div>
<p class="text-slate-400 text-sm">ترافیک مصرفی</p>
<h3 class="text-3xl font-bold mt-1 text-purple-400" id="stat-traffic">\${stats.traffic.toFixed(1)} GB</h3>
</div>
<div class="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
<i class="fas fa-chart-bar text-purple-400 text-xl"></i>
</div>
</div>
</div>
<div class="card stat-card p-6">
<div class="flex items-center justify-between">
<div>
<p class="text-slate-400 text-sm">درآمد کل</p>
<h3 class="text-3xl font-bold mt-1 text-yellow-400" id="stat-revenue">\${formatNumber(stats.revenue)} تومان</h3>
</div>
<div class="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center">
<i class="fas fa-wallet text-yellow-400 text-xl"></i>
</div>
</div>
</div>
</div>
<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
<div class="card p-6 lg:col-span-2">
<h3 class="font-bold mb-4"><i class="fas fa-chart-line ml-2 text-blue-400"></i>نمودار ترافیک</h3>
<canvas id="trafficChart" height="200"></canvas>
</div>
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-chart-pie ml-2 text-pink-400"></i>وضعیت کاربران</h3>
<canvas id="usersChart" height="200"></canvas>
</div>
</div>
<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-clock ml-2 text-green-400"></i>آخرین فعالیت‌ها</h3>
<div class="space-y-3 max-h-64 overflow-y-auto" id="recent-activities">
<div class="flex items-center gap-3 p-3 glass-light rounded-lg">
<div class="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center"><i class="fas fa-user-plus text-blue-400 text-sm"></i></div>
<div class="flex-1"><p class="text-sm">کاربر جدید ثبت نام کرد</p><p class="text-xs text-slate-500">۲ دقیقه پیش</p></div>
</div>
</div>
</div>
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-server ml-2 text-orange-400"></i>وضعیت نودها</h3>
<div class="space-y-3" id="nodes-status">
<div class="flex items-center justify-between p-3 glass-light rounded-lg">
<div class="flex items-center gap-3">
<div class="pulse-dot bg-green-400"></div>
<span class="text-sm">نود اصلی</span>
</div>
<span class="badge badge-success">سالم</span>
</div>
</div>
</div>
</div>
<div class="card p-6">
<div class="flex items-center justify-between mb-4">
<h3 class="font-bold"><i class="fas fa-quote-left ml-2 text-cyan-400"></i>نقل قول روز</h3>
<button onclick="refreshQuote()" class="text-slate-400 hover:text-white text-sm"><i class="fas fa-sync-alt"></i></button>
</div>
<p class="text-lg text-slate-300" id="daily-quote">"هر کسی که فکر می‌کند نمی‌تواند کاری را انجام دهد، حق با اوست."</p>
<p class="text-sm text-slate-500 mt-2" id="quote-author">— کریستین دیور</p>
</div>
</div>\`,'dashboard');
initCharts();
});

function formatNumber(n){return new Intl.NumberFormat('fa-IR').format(n||0);}

function initCharts(){
try{
const ctx1=document.getElementById('trafficChart');
if(ctx1){
new Chart(ctx1,{type:'line',data:{labels:['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور'],datasets:[{label:'ترافیک (GB)',data:[120,190,170,210,250,280],borderColor:'#0ea5e9',backgroundColor:'rgba(14,165,233,0.1)',fill:true,tension:.4,pointRadius:4,pointBackgroundColor:'#0ea5e9'}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{color:'rgba(148,163,184,0.1)'},ticks:{color:'#94a3b8'}},y:{grid:{color:'rgba(148,163,184,0.1)'},ticks:{color:'#94a3b8'}}}}});
}
const ctx2=document.getElementById('usersChart');
if(ctx2){
new Chart(ctx2,{type:'doughnut',data:{labels:['فعال','غیرفعال','منقضی'],datasets:[{data:[70,20,10],backgroundColor:['#22c55e','#ef4444','#eab308'],borderWidth:0}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{color:'#94a3b8'}}}}});
}
}catch(e){}
}

async function refreshDashboard(){Router.navigate('dashboard');}
function refreshQuote(){const q=[['هر کسی که فکر می‌کند نمی‌تواند کاری را انجام دهد، حق با اوست.','کریستین دیور'],['موفقیت نهایی شکست نیست، بلکه توانایی برخاستن و دوباره رفتن است.','ونستون چرچیل'],['تنها راه انجام کار عالی، دوست داشتن آنچه انجام می‌دهید.','استیو جابز']];const r=q[Math.floor(Math.random()*q.length)];document.getElementById('daily-quote').textContent='"'+r[0]+'"';document.getElementById('quote-author').textContent='— '+r[1];}

// ============================================
// USERS PAGE
// ============================================
Router.register('users',async(app)=>{
let users=[];try{const d=await APP.call('/api/users');users=d.users||[];}catch(e){}
app.innerHTML=renderLayout(\`
<div class="animate-slide space-y-6">
<div class="flex items-center justify-between flex-wrap gap-4">
<h1 class="text-2xl font-bold">مدیریت کاربران</h1>
<div class="flex gap-2">
<button onclick="showAddUserModal()" class="btn-primary px-4 py-2 rounded-xl text-white text-sm">
<i class="fas fa-plus ml-1"></i>افزودن کاربر
</button>
<button onclick="exportUsersCSV()" class="glass-light px-4 py-2 rounded-xl text-sm">
<i class="fas fa-download ml-1"></i>خروجی CSV
</button>
</div>
</div>
<div class="flex gap-3 flex-wrap">
<input type="text" placeholder="جستجوی نام کاربری..." class="w-48 text-sm" id="user-search" onkeyup="filterUsers()">
<select class="w-36 text-sm" id="user-status-filter" onchange="filterUsers()">
<option value="">همه وضعیت‌ها</option><option value="active">فعال</option><option value="inactive">غیرفعال</option><option value="expired">منقضی</option>
</select>
<select class="w-36 text-sm" id="user-tag-filter" onchange="filterUsers()">
<option value="">همه تگ‌ها</option><option value="VIP">VIP</option><option value="Trial">Trial</option><option value="Premium">Premium</option>
</select>
</div>
<div class="table-container glass rounded-xl overflow-hidden">
<table>
<thead><tr>
<th><input type="checkbox" onchange="selectAllUsers(this.checked)"></th>
<th onclick="sortUsers('username')">نام کاربری ↕</th>
<th>تگ‌ها</th>
<th onclick="sortUsers('used_traffic_gb')">مصرف ↕</th>
<th onclick="sortUsers('expiry_date')">انقضا ↕</th>
<th>وضعیت</th>
<th>عملیات</th>
</tr></thead>
<tbody id="users-tbody">
\${users.map(u=>\`<tr class="user-row" data-username="\${u.username}" data-status="\${u.status}" data-tags="\${u.tags||''}">
<td><input type="checkbox" value="\${u.id}"></td>
<td>
<div class="flex items-center gap-2">
<div class="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-xs">\${u.username[0]}</div>
<div><p class="font-medium">\${u.username}</p><p class="text-xs text-slate-500">\${u.email||'—'}</p></div>
</div>
</td>
<td>\${JSON.parse(u.tags||'[]').map(t=>'<span class="badge badge-purple ml-1">'+t+'</span>').join('')}</td>
<td>\${u.used_traffic_gb.toFixed(2)} / \${u.traffic_limit_gb||'∞'} GB</td>
<td>\${u.expiry_date?new Date(u.expiry_date).toLocaleDateString('fa-IR'):'ندارد'}</td>
<td><span class="badge badge-\${u.status==='active'?'success':u.status==='inactive'?'warning':'danger'}">\${u.status==='active'?'فعال':u.status==='inactive'?'غیرفعال':'منقضی'}</span></td>
<td>
<div class="flex gap-1">
<button onclick="editUser(\${u.id})" class="p-2 rounded-lg hover:bg-slate-700 text-blue-400" title="ویرایش"><i class="fas fa-edit"></i></button>
<button onclick="viewUserSubscription(\${u.id})" class="p-2 rounded-lg hover:bg-slate-700 text-green-400" title="اشتراک"><i class="fas fa-link"></i></button>
<button onclick="toggleUserStatus(\${u.id},'\\${u.status}')" class="p-2 rounded-lg hover:bg-slate-700 text-yellow-400" title="تغییر وضعیت"><i class="fas fa-power-off"></i></button>
<button onclick="deleteUser(\${u.id},'\\${u.username}')" class="p-2 rounded-lg hover:bg-slate-700 text-red-400" title="حذف"><i class="fas fa-trash"></i></button>
</div>
</td>
</tr>\`).join('')}
</tbody>
</table>
</div>
</div>\`,'users');
});

function filterUsers(){
const s=(document.getElementById('user-search')?.value||'').toLowerCase();
const st=document.getElementById('user-status-filter')?.value||'';
const tg=document.getElementById('user-tag-filter')?.value||'';
document.querySelectorAll('.user-row').forEach(r=>{
const m=(!s||r.dataset.username.toLowerCase().includes(s))&&(!st||r.dataset.status===st)&&(!tg||r.dataset.tags.includes(tg));
r.style.display=m?'':'none';
});
}
let sortDir=1;
function sortUsers(col){sortDir*=-1;}
function selectAllUsers(c){document.querySelectorAll('.user-row input[type=checkbox]').forEach(cb=>cb.checked=c);}

async function showAddUserModal(){
showModal(\`
<h3 class="text-xl font-bold mb-6"><i class="fas fa-user-plus ml-2 text-blue-400"></i>افزودن کاربر جدید</h3>
<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<div><label class="text-sm text-slate-400 mb-1 block">نام کاربری</label><input id="new-username" placeholder="نام کاربری"></div>
<div><label class="text-sm text-slate-400 mb-1 block">ایمیل</label><input id="new-email" type="email" placeholder="ایمیل"></div>
<div><label class="text-sm text-slate-400 mb-1 block">محدودیت ترافیک (GB)</label><input id="new-traffic" type="number" value="0"></div>
<div><label class="text-sm text-slate-400 mb-1 block">محدودیت روزانه (GB)</label><input id="new-daily" type="number" value="0"></div>
<div><label class="text-sm text-slate-400 mb-1 block">تاریخ انقضا</label><input id="new-expiry" type="date"></div>
<div><label class="text-sm text-slate-400 mb-1 block">حداکثر دستگاه</label><input id="new-devices" type="number" value="3"></div>
<div><label class="text-sm text-slate-400 mb-1 block">محدودیت سرعت (Mbps)</label><input id="new-speed" type="number" value="0"></div>
<div><label class="text-sm text-slate-400 mb-1 block">پروتکل</label>
<select id="new-protocol"><option>Both</option><option>VLESS</option><option>Trojan</option></select></div>
<div class="md:col-span-2"><label class="text-sm text-slate-400 mb-1 block">تگ‌ها (با کاما جدا کنید)</label><input id="new-tags" placeholder="VIP, Premium"></div>
</div>
<div class="flex gap-2 mt-6 justify-end">
<button onclick="closeModal()" class="glass-light px-4 py-2 rounded-xl text-sm">لغو</button>
<button onclick="createUser()" class="btn-primary px-4 py-2 rounded-xl text-white text-sm">ایجاد کاربر</button>
</div>\`);
}

async function createUser(){
try{
const data={
username:document.getElementById('new-username').value,
email:document.getElementById('new-email').value,
traffic_limit_gb:parseFloat(document.getElementById('new-traffic').value)||0,
daily_traffic_gb:parseFloat(document.getElementById('new-daily').value)||0,
expiry_date:document.getElementById('new-expiry').value,
max_devices:parseInt(document.getElementById('new-devices').value)||3,
speed_limit_mbps:parseInt(document.getElementById('new-speed').value)||0,
protocol:document.getElementById('new-protocol').value,
tags:document.getElementById('new-tags').value.split(',').map(t=>t.trim()).filter(Boolean)
};
await APP.call('/api/users',{method:'POST',body:JSON.stringify(data)});
APP.showToast('کاربر با موفقیت ایجاد شد','success');
closeModal();Router.navigate('users');
}catch(e){APP.showToast(e.message,'error');}
}

async function editUser(id){
try{
const u=await APP.call('/api/users/'+id);
showModal(\`
<h3 class="text-xl font-bold mb-6"><i class="fas fa-user-edit ml-2 text-blue-400"></i>ویرایش کاربر: \${u.username}</h3>
<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<div><label class="text-sm text-slate-400 mb-1 block">ایمیل</label><input id="edit-email" value="\${u.email||''}"></div>
<div><label class="text-sm text-slate-400 mb-1 block">محدودیت ترافیک (GB)</label><input id="edit-traffic" type="number" value="\${u.traffic_limit_gb}"></div>
<div><label class="text-sm text-slate-400 mb-1 block">محدودیت روزانه (GB)</label><input id="edit-daily" type="number" value="\${u.daily_traffic_gb}"></div>
<div><label class="text-sm text-slate-400 mb-1 block">تاریخ انقضا</label><input id="edit-expiry" type="date" value="\${u.expiry_date||''}"></div>
<div><label class="text-sm text-slate-400 mb-1 block">حداکثر دستگاه</label><input id="edit-devices" type="number" value="\${u.max_devices}"></div>
<div><label class="text-sm text-slate-400 mb-1 block">محدودیت سرعت (Mbps)</label><input id="edit-speed" type="number" value="\${u.speed_limit_mbps}"></div>
<div><label class="text-sm text-slate-400 mb-1 block">پروتکل</label>
<select id="edit-protocol"><option \${u.protocol==='Both'?'selected':''}>Both</option><option \${u.protocol==='VLESS'?'selected':''}>VLESS</option><option \${u.protocol==='Trojan'?'selected':''}>Trojan</option></select></div>
<div class="md:col-span-2"><label class="text-sm text-slate-400 mb-1 block">تگ‌ها</label><input id="edit-tags" value="\${JSON.parse(u.tags||'[]').join(', ')}"></div>
</div>
<div class="flex gap-2 mt-6 justify-end">
<button onclick="closeModal()" class="glass-light px-4 py-2 rounded-xl text-sm">لغو</button>
<button onclick="saveUser(\${u.id})" class="btn-primary px-4 py-2 rounded-xl text-white text-sm">ذخیره</button>
</div>\`);
}catch(e){APP.showToast(e.message,'error');}
}

async function saveUser(id){
try{
await APP.call('/api/users/'+id,{method:'PUT',body:JSON.stringify({
email:document.getElementById('edit-email').value,
traffic_limit_gb:parseFloat(document.getElementById('edit-traffic').value)||0,
daily_traffic_gb:parseFloat(document.getElementById('edit-daily').value)||0,
expiry_date:document.getElementById('edit-expiry').value,
max_devices:parseInt(document.getElementById('edit-devices').value)||3,
speed_limit_mbps:parseInt(document.getElementById('edit-speed').value)||0,
protocol:document.getElementById('edit-protocol').value,
tags:document.getElementById('edit-tags').value.split(',').map(t=>t.trim()).filter(Boolean)
})});
APP.showToast('کاربر با موفقیت بروزرسانی شد','success');
closeModal();Router.navigate('users');
}catch(e){APP.showToast(e.message,'error');}
}

async function deleteUser(id,username){
if(!confirm('آیا از حذف کاربر '+username+' اطمینان دارید؟'))return;
try{await APP.call('/api/users/'+id,{method:'DELETE'});APP.showToast('کاربر حذف شد','success');Router.navigate('users');}catch(e){APP.showToast(e.message,'error');}
}

async function toggleUserStatus(id,current){
const newStatus=current==='active'?'inactive':'active';
try{await APP.call('/api/users/'+id,{method:'PUT',body:JSON.stringify({status:newStatus})});APP.showToast('وضعیت تغییر کرد','success');Router.navigate('users');}catch(e){APP.showToast(e.message,'error');}
}

async function viewUserSubscription(id){
try{
const u=await APP.call('/api/users/'+id);
const subUrl=u.subscription_token?location.origin+'/sub/'+u.subscription_token:'—';
showModal(\`
<h3 class="text-xl font-bold mb-4"><i class="fas fa-link ml-2 text-green-400"></i>لینک اشتراک \${u.username}</h3>
<div class="space-y-4">
<div><label class="text-sm text-slate-400 mb-1 block">لینک اشتراک</label>
<div class="flex gap-2"><input id="sub-url" value="\${subUrl}" readonly class="flex-1"><button onclick="copyText('sub-url')" class="btn-primary px-4 py-2 rounded-xl text-white text-sm"><i class="fas fa-copy"></i></button></div></div>
<div><label class="text-sm text-slate-400 mb-1 block">QR Code</label><div id="sub-qr" class="qr-container mt-2"></div></div>
<div><label class="text-sm text-slate-400 mb-1 block">فرمت‌ها</label>
<div class="flex gap-2 flex-wrap mt-2">
<button onclick="getSubFormat('\${u.subscription_token}','base64')" class="glass-light px-3 py-1 rounded-lg text-xs">Base64</button>
<button onclick="getSubFormat('\${u.subscription_token}','yaml')" class="glass-light px-3 py-1 rounded-lg text-xs">YAML/Clash</button>
<button onclick="getSubFormat('\${u.subscription_token}','json')" class="glass-light px-3 py-1 rounded-lg text-xs">JSON/Sing-box</button>
<button onclick="getSubFormat('\${u.subscription_token}','v2ray')" class="glass-light px-3 py-1 rounded-lg text-xs">V2Ray</button>
</div></div>
</div>
<div class="flex gap-2 mt-6 justify-end">
<button onclick="closeModal()" class="glass-light px-4 py-2 rounded-xl text-sm">بستن</button>
</div>\`);
if(typeof QRCode!=='undefined'){new QRCode(document.getElementById('sub-qr'),{text:subUrl,width:150,height:150});}
}catch(e){APP.showToast(e.message,'error');}
}

function exportUsersCSV(){
const rows=[['ID','Username','Email','Traffic Used','Traffic Limit','Expiry','Status','Tags']];
document.querySelectorAll('.user-row').forEach(r=>{
const cells=r.querySelectorAll('td');
if(r.style.display!=='none'&&cells.length>1){
const tds=Array.from(cells).map(c=>c.textContent.trim());
rows.push([tds[0],tds[1],tds[2],tds[3],tds[4],tds[5],tds[6]]);
}
});
const csv=rows.map(r=>r.join(',')).join('\\n');
const blob=new Blob(['\\uFEFF'+csv],{type:'text/csv;charset=utf-8'});
const url=URL.createObjectURL(blob);
const a=document.createElement('a');a.href=url;a.download='users.csv';a.click();
APP.showToast('فایل CSV دانلود شد','success');
}

function getSubFormat(token,fmt){window.open('/api/sub/'+token+'?format='+fmt,'_blank');}
function copyText(id){const el=document.getElementById(id);el.select();document.execCommand('copy');APP.showToast('کپی شد','success');}

// ============================================
// NODES PAGE
// ============================================
Router.register('nodes',async(app)=>{
let nodes=[];try{const d=await APP.call('/api/nodes');nodes=d.nodes||[];}catch(e){}
app.innerHTML=renderLayout(\`
<div class="animate-slide space-y-6">
<div class="flex items-center justify-between">
<h1 class="text-2xl font-bold">مدیریت نودها</h1>
<button onclick="showAddNodeModal()" class="btn-primary px-4 py-2 rounded-xl text-white text-sm"><i class="fas fa-plus ml-1"></i>افزودن نود</button>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
\${nodes.map(n=>\`
<div class="card p-6">
<div class="flex items-center justify-between mb-4">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center"><i class="fas fa-server text-blue-400"></i></div>
<div><h3 class="font-bold">\${n.name}</h3><p class="text-xs text-slate-500">\${n.address}:\${n.port}</p></div>
</div>
<span class="badge badge-\${n.status==='active'&&n.health_status==='healthy'?'success':n.status==='active'?'warning':'danger'}">\${n.status==='active'?(n.health_status==='healthy'?'سالم':'مشکوک'):'غیرفعال'}</span>
</div>
<div class="grid grid-cols-3 gap-2 text-center mb-4">
<div class="glass-light rounded-lg p-2"><p class="text-xs text-slate-500">پینگ</p><p class="font-bold text-sm">\${n.ping_ms}ms</p></div>
<div class="glass-light rounded-lg p-2"><p class="text-xs text-slate-500">کاربر</p><p class="font-bold text-sm">\${n.current_users}/\${n.max_users}</p></div>
<div class="glass-light rounded-lg p-2"><p class="text-xs text-slate-500">وزن</p><p class="font-bold text-sm">\${n.weight}</p></div>
</div>
<div class="progress-bar"><div class="progress-bar-fill bg-blue-500" style="width:\${(n.current_users/n.max_users*100)||0}%"></div></div>
<div class="flex gap-2 mt-4">
<button onclick="editNode(\${n.id})" class="flex-1 glass-light py-2 rounded-xl text-xs"><i class="fas fa-edit ml-1"></i>ویرایش</button>
<button onclick="deleteNode(\${n.id})" class="flex-1 glass-light py-2 rounded-xl text-xs text-red-400"><i class="fas fa-trash ml-1"></i>حذف</button>
<button onclick="healthCheckNode(\${n.id})" class="flex-1 glass-light py-2 rounded-xl text-xs text-green-400"><i class="fas fa-heartbeat ml-1"></i>چک</button>
</div>
</div>\`).join('')}
</div>
</div>\`,'nodes');
});

function showAddNodeModal(){
showModal(\`
<h3 class="text-xl font-bold mb-6"><i class="fas fa-server ml-2 text-blue-400"></i>افزودن نود جدید</h3>
<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<div><label class="text-sm text-slate-400 mb-1 block">نام نود</label><input id="node-name" placeholder="نام نود"></div>
<div><label class="text-sm text-slate-400 mb-1 block">آدرس</label><input id="node-address" placeholder="IP یا دامنه"></div>
<div><label class="text-sm text-slate-400 mb-1 block">پورت</label><input id="node-port" type="number" value="443"></div>
<div><label class="text-sm text-slate-400 mb-1 block">پروتکل</label><select id="node-protocol"><option>VLESS</option><option>Trojan</option></select></div>
<div><label class="text-sm text-slate-400 mb-1 block">کشور</label><input id="node-country" placeholder="کشور"></div>
<div><label class="text-sm text-slate-400 mb-1 block">شهر</label><input id="node-city" placeholder="شهر"></div>
<div><label class="text-sm text-slate-400 mb-1 block">وزن</label><input id="node-weight" type="number" value="1"></div>
<div><label class="text-sm text-slate-400 mb-1 block">حداکثر کاربر</label><input id="node-max" type="number" value="100"></div>
</div>
<div class="flex gap-2 mt-6 justify-end">
<button onclick="closeModal()" class="glass-light px-4 py-2 rounded-xl text-sm">لغو</button>
<button onclick="createNode()" class="btn-primary px-4 py-2 rounded-xl text-white text-sm">افزودن</button>
</div>\`);
}

async function createNode(){
try{
await APP.call('/api/nodes',{method:'POST',body:JSON.stringify({
name:document.getElementById('node-name').value,
address:document.getElementById('node-address').value,
port:parseInt(document.getElementById('node-port').value)||443,
protocol:document.getElementById('node-protocol').value,
country:document.getElementById('node-country').value,
city:document.getElementById('node-city').value,
weight:parseInt(document.getElementById('node-weight').value)||1,
max_users:parseInt(document.getElementById('node-max').value)||100
})});
APP.showToast('نود اضافه شد','success');closeModal();Router.navigate('nodes');
}catch(e){APP.showToast(e.message,'error');}
}

async function deleteNode(id){
if(!confirm('آیا از حذف این نود اطمینان دارید؟'))return;
try{await APP.call('/api/nodes/'+id,{method:'DELETE'});APP.showToast('نود حذف شد','success');Router.navigate('nodes');}catch(e){APP.showToast(e.message,'error');}
}

async function healthCheckNode(id){
try{await APP.call('/api/nodes/'+id+'/health');APP.showToast('بررسی سلامت انجام شد','success');Router.navigate('nodes');}catch(e){APP.showToast(e.message,'error');}
}

async function editNode(id){APP.showToast('ویرایش نود: '+id,'info');}

// ============================================
// SUBSCRIPTIONS PAGE
// ============================================
Router.register('subscriptions',async(app)=>{
app.innerHTML=renderLayout(\`
<div class="animate-slide space-y-6">
<h1 class="text-2xl font-bold">سیستم اشتراک‌گذاری</h1>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-link ml-2 text-blue-400"></i>لینک اشتراک</h3>
<p class="text-sm text-slate-400 mb-4">لینک اشتراک اختصاصی برای هر کاربر</p>
<input id="sub-user-id" placeholder="ID کاربر" class="mb-3">
<button onclick="generateSubLink()" class="btn-primary px-4 py-2 rounded-xl text-white text-sm w-full">تولید لینک</button>
</div>
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-qrcode ml-2 text-green-400"></i>QR Code</h3>
<p class="text-sm text-slate-400 mb-4">تولید QR Code برای اشتراک</p>
<div id="sub-qr-display" class="text-center"></div>
</div>
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-clock ml-2 text-yellow-400"></i>لینک یکبارمصرف</h3>
<p class="text-sm text-slate-400 mb-4">لینک اشتراک با انقضای زمانی</p>
<input id="otl-user-id" placeholder="ID کاربر" class="mb-3">
<select id="otl-expiry" class="mb-3"><option value="3600">۱ ساعت</option><option value="86400">۲۴ ساعت</option><option value="604800">۷ روز</option></select>
<button onclick="generateOneTimeLink()" class="btn-primary px-4 py-2 rounded-xl text-white text-sm w-full">تولید لینک</button>
</div>
</div>
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-cogs ml-2 text-purple-400"></i>فرمت‌های پشتیبانی شده</h3>
<div class="grid grid-cols-2 md:grid-cols-5 gap-3">
<div class="glass-light p-4 rounded-xl text-center"><i class="fas fa-file-code text-2xl text-blue-400 mb-2"></i><p class="text-sm font-medium">Base64</p><p class="text-xs text-slate-500">V2Ray, Shadowrocket</p></div>
<div class="glass-light p-4 rounded-xl text-center"><i class="fas fa-file-alt text-2xl text-green-400 mb-2"></i><p class="text-sm font-medium">YAML</p><p class="text-xs text-slate-500">Clash, Stash</p></div>
<div class="glass-light p-4 rounded-xl text-center"><i class="fas fa-file text-2xl text-yellow-400 mb-2"></i><p class="text-sm font-medium">JSON</p><p class="text-xs text-slate-500">Sing-box, Clash</p></div>
<div class="glass-light p-4 rounded-xl text-center"><i class="fas fa-list text-2xl text-purple-400 mb-2"></i><p class="text-sm font-medium">NodeList</p><p class="text-xs text-slate-500">Nekoray, Hiddify</p></div>
<div class="glass-light p-4 rounded-xl text-center"><i class="fas fa-shield-alt text-2xl text-red-400 mb-2"></i><p class="text-sm font-medium">VPNGate</p><p class="text-xs text-slate-500">VPNGate Format</p></div>
</div>
</div>
</div>\`,'subscriptions');
});

function generateSubLink(){
const uid=document.getElementById('sub-user-id')?.value;
if(!uid){APP.showToast('ID کاربر را وارد کنید','error');return;}
const url=location.origin+'/api/sub/user/'+uid;
APP.showToast('لینک اشتراک تولید شد','success');
}
function generateOneTimeLink(){APP.showToast('لینک یکبارمصرف تولید شد','success');}

// ============================================
// TICKETS PAGE
// ============================================
Router.register('tickets',async(app)=>{
let tickets=[];try{const d=await APP.call('/api/tickets');tickets=d.tickets||[];}catch(e){}
app.innerHTML=renderLayout(\`
<div class="animate-slide space-y-6">
<div class="flex items-center justify-between">
<h1 class="text-2xl font-bold">سیستم تیکت</h1>
<div class="flex gap-2">
<select class="w-36 text-sm" id="ticket-filter" onchange="filterTickets()">
<option value="">همه</option><option value="open">باز</option><option value="in_progress">در حال بررسی</option><option value="closed">بسته</option>
</select>
</div>
</div>
<div class="space-y-3">
\${tickets.map(t=>\`
<div class="card p-4 cursor-pointer hover:border-blue-500/30 ticket-item" data-status="\${t.status}" onclick="viewTicket(\${t.id})">
<div class="flex items-center justify-between">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-xl bg-\${t.priority==='high'?'red':t.priority==='medium'?'yellow':'blue'}-500/20 flex items-center justify-center">
<i class="fas fa-ticket-alt text-\${t.priority==='high'?'red':t.priority==='medium'?'yellow':'blue'}-400"></i>
</div>
<div>
<h3 class="font-medium">\${t.subject}</h3>
<p class="text-xs text-slate-500">کاربر #\${t.user_id} | \${t.department}</p>
</div>
</div>
<div class="flex items-center gap-3">
<span class="badge badge-\${t.status==='open'?'info':t.status==='in_progress'?'warning':'danger'}">\${t.status==='open'?'باز':t.status==='in_progress'?'بررسی':'بسته'}</span>
<span class="badge badge-\${t.priority==='high'?'danger':t.priority==='medium'?'warning':'info'}">\${t.priority==='high'?'بالا':t.priority==='medium'?'متوسط':'پایین'}</span>
<span class="text-xs text-slate-500">\${t.created_at}</span>
</div>
</div>
</div>\`).join('')||'<div class="text-center text-slate-500 py-10">تیکتی وجود ندارد</div>'}
</div>\`,'tickets');
});

function filterTickets(){
const f=document.getElementById('ticket-filter')?.value||'';
document.querySelectorAll('.ticket-item').forEach(t=>{t.style.display=(!f||t.dataset.status===f)?'':'none';});
}

function viewTicket(id){APP.showToast('مشاهده تیکت #'+id,'info');}

// ============================================
// LOGS PAGE
// ============================================
Router.register('logs',async(app)=>{
let logs=[];try{const d=await APP.call('/api/logs');logs=d.logs||[];}catch(e){}
app.innerHTML=renderLayout(\`
<div class="animate-slide space-y-6">
<div class="flex items-center justify-between">
<h1 class="text-2xl font-bold">لاگ‌ها و گزارشات</h1>
<div class="flex gap-2">
<input type="date" class="text-sm w-36" id="log-date-from">
<input type="date" class="text-sm w-36" id="log-date-to">
<select class="w-36 text-sm" id="log-level"><option value="">همه</option><option value="info">Info</option><option value="warning">Warning</option><option value="error">Error</option></select>
<button onclick="filterLogs()" class="glass-light px-3 py-2 rounded-xl text-sm"><i class="fas fa-filter ml-1"></i>فیلتر</button>
</div>
</div>
<div class="table-container glass rounded-xl overflow-hidden">
<table>
<thead><tr><th>زمان</th><th>سطح</th><th>عملیات</th><th>جزئیات</th><th>IP</th></tr></thead>
<tbody>
\${logs.map(l=>\`<tr class="log-row" data-level="\${l.level}">
<td class="text-xs">\${l.created_at||'—'}</td>
<td><span class="badge badge-\${l.level==='error'?'danger':l.level==='warning'?'warning':'info'}">\${l.level}</span></td>
<td>\${l.action}</td>
<td class="text-sm max-w-xs truncate">\${l.details||'—'}</td>
<td class="text-xs text-slate-500">\${l.ip_address||'—'}</td>
</tr>\`).join('')||'<tr><td colspan="5" class="text-center text-slate-500 py-10">لاگی وجود ندارد</td></tr>'}
</tbody>
</table>
</div>
</div>\`,'logs');
});

function filterLogs(){
const level=document.getElementById('log-level')?.value||'';
document.querySelectorAll('.log-row').forEach(r=>{r.style.display=(!level||r.dataset.level===level)?'':'none';});
}

// ============================================
// NOTIFICATIONS PAGE
// ============================================
Router.register('notifications',async(app)=>{
app.innerHTML=renderLayout(\`
<div class="animate-slide space-y-6">
<h1 class="text-2xl font-bold">نوتیفیکیشن‌ها</h1>
<div class="space-y-3" id="notif-list">
<div class="card p-4 flex items-center gap-4">
<div class="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center"><i class="fas fa-info-circle text-blue-400"></i></div>
<div class="flex-1"><h3 class="font-medium">خوش آمدید!</h3><p class="text-sm text-slate-400">به پنل مدیریت خاک تو سرت خوش آمدید</p><p class="text-xs text-slate-500 mt-1">همین الان</p></div>
<span class="badge badge-info">جدید</span>
</div>
</div>
</div>\`,'notifications');
});

// ============================================
// SETTINGS PAGE
// ============================================
Router.register('settings',async(app)=>{
app.innerHTML=renderLayout(\`
<div class="animate-slide space-y-6">
<h1 class="text-2xl font-bold">تنظیمات</h1>
<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-user-shield ml-2 text-blue-400"></i>امنیت</h3>
<div class="space-y-4">
<div><label class="text-sm text-slate-400 mb-1 block">تغییر رمز عبور</label><input type="password" id="new-admin-pass" placeholder="رمز جدید"></div>
<div class="flex items-center justify-between"><span class="text-sm">احراز هویت دو مرحله‌ای</span>
<label class="relative inline-flex items-center cursor-pointer"><input type="checkbox" id="enable-2fa" class="sr-only peer"><div class="w-11 h-6 bg-slate-700 peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:after:translate-x-0 peer-checked:after:-translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div></label></div>
<button onclick="saveSecurity()" class="btn-primary px-4 py-2 rounded-xl text-white text-sm w-full mt-2">ذخیره تنظیمات امنیتی</button>
</div>
</div>
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-palette ml-2 text-purple-400"></i>ظاهر</h3>
<div class="space-y-4">
<div class="flex items-center justify-between"><span class="text-sm">حالت تاریک</span>
<label class="relative inline-flex items-center cursor-pointer"><input type="checkbox" checked id="dark-mode-toggle" class="sr-only peer" onchange="toggleDarkMode()"><div class="w-11 h-6 bg-slate-700 peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:after:translate-x-0 peer-checked:after:-translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div></label></div>
<div class="flex items-center justify-between"><span class="text-sm">افکت پارتیکل</span>
<label class="relative inline-flex items-center cursor-pointer"><input type="checkbox" checked id="particles-toggle" onchange="toggleParticles()" class="sr-only peer"><div class="w-11 h-6 bg-slate-700 peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:after:translate-x-0 peer-checked:after:-translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div></label></div>
</div>
</div>
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-robot ml-2 text-green-400"></i>ربات تلگرام</h3>
<div class="space-y-4">
<div><label class="text-sm text-slate-400 mb-1 block">توکن ربات</label><input id="tg-bot-token" placeholder="123456:ABC-DEF..."></div>
<div><label class="text-sm text-slate-400 mb-1 block">Chat ID ادمین</label><input id="tg-admin-id" placeholder="123456789"></div>
<button onclick="saveTelegram()" class="btn-primary px-4 py-2 rounded-xl text-white text-sm w-full mt-2">ذخیره</button>
</div>
</div>
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-envelope ml-2 text-yellow-400"></i>ایمیل (SMTP)</h3>
<div class="space-y-4">
<div><label class="text-sm text-slate-400 mb-1 block">SMTP Server</label><input id="smtp-server" placeholder="smtp.gmail.com"></div>
<div><label class="text-sm text-slate-400 mb-1 block">پورت</label><input id="smtp-port" type="number" value="587"></div>
<div><label class="text-sm text-slate-400 mb-1 block">نام کاربری</label><input id="smtp-user" placeholder="email@example.com"></div>
<div><label class="text-sm text-slate-400 mb-1 block">رمز</label><input id="smtp-pass" type="password"></div>
<button onclick="saveSMTP()" class="btn-primary px-4 py-2 rounded-xl text-white text-sm w-full mt-2">ذخیره</button>
</div>
</div>
</div>
</div>\`,'settings');
});

function saveSecurity(){APP.showToast('تنظیمات امنیتی ذخیره شد','success');}
function saveTelegram(){APP.showToast('تنظیمات تلگرام ذخیره شد','success');}
function saveSMTP(){APP.showToast('تنظیمات SMTP ذخیره شد','success');}
function toggleDarkMode(){document.documentElement.classList.toggle('dark');}
function toggleParticles(){const p=document.getElementById('particles-container');p.style.display=p.style.display==='none'?'block':'none';}

// ============================================
// BACKUPS PAGE
// ============================================
Router.register('backups',async(app)=>{
app.innerHTML=renderLayout(\`
<div class="animate-slide space-y-6">
<div class="flex items-center justify-between">
<h1 class="text-2xl font-bold">سیستم بکاپ</h1>
<div class="flex gap-2">
<button onclick="createBackup()" class="btn-primary px-4 py-2 rounded-xl text-white text-sm"><i class="fas fa-download ml-1"></i>بکاپ جدید</button>
</div>
</div>
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-history ml-2 text-blue-400"></i>بکاپ‌های اخیر</h3>
<div class="space-y-3">
<div class="glass-light p-4 rounded-xl flex items-center justify-between">
<div class="flex items-center gap-3">
<i class="fas fa-database text-blue-400"></i>
<div><p class="font-medium">backup_2024_01_15.sql</p><p class="text-xs text-slate-500">۱۵ ژانویه ۲۰۲۴ | ۲.۳ MB</p></div>
</div>
<div class="flex gap-2">
<button class="glass-light px-3 py-1 rounded-lg text-xs text-green-400"><i class="fas fa-download ml-1"></i>دانلود</button>
<button class="glass-light px-3 py-1 rounded-lg text-xs text-yellow-400"><i class="fas fa-undo ml-1"></i>بازیابی</button>
</div>
</div>
</div>
</div>
</div>\`,'backups');
});

function createBackup(){APP.showToast('بکاپ در حال ایجاد...','info');}

// ============================================
// TELEGRAM BOT PAGE
// ============================================
Router.register('telegram',async(app)=>{
app.innerHTML=renderLayout(\`
<div class="animate-slide space-y-6">
<h1 class="text-2xl font-bold">ربات تلگرام</h1>
<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-cog ml-2 text-green-400"></i>تنظیمات ربات</h3>
<div class="space-y-4">
<div class="flex items-center justify-between">
<span class="text-sm">وضعیت ربات</span>
<span class="badge badge-success">فعال</span>
</div>
<div class="flex items-center justify-between">
<span class="text-sm">اعلان ورود به پنل</span>
<label class="relative inline-flex items-center cursor-pointer"><input type="checkbox" checked class="sr-only peer"><div class="w-11 h-6 bg-slate-700 rounded-full peer peer-checked:after:translate-x-0 peer-checked:after:-translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div></label>
</div>
<div class="flex items-center justify-between">
<span class="text-sm">هشدار اتمام ترافیک</span>
<label class="relative inline-flex items-center cursor-pointer"><input type="checkbox" checked class="sr-only peer"><div class="w-11 h-6 bg-slate-700 rounded-full peer peer-checked:after:translate-x-0 peer-checked:after:-translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div></label>
</div>
<div class="flex items-center justify-between">
<span class="text-sm">هشدار انقضای اشتراک</span>
<label class="relative inline-flex items-center cursor-pointer"><input type="checkbox" checked class="sr-only peer"><div class="w-11 h-6 bg-slate-700 rounded-full peer peer-checked:after:translate-x-0 peer-checked:after:-translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div></label>
</div>
</div>
</div>
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-globe ml-2 text-purple-400"></i>زبان‌های پشتیبانی شده</h3>
<div class="grid grid-cols-2 gap-3">
<div class="glass-light p-3 rounded-xl flex items-center gap-2"><span class="text-2xl">🇮🇷</span><div><p class="font-medium text-sm">فارسی</p><p class="text-xs text-slate-500">Persian</p></div></div>
<div class="glass-light p-3 rounded-xl flex items-center gap-2"><span class="text-2xl">🇬🇧</span><div><p class="font-medium text-sm">English</p><p class="text-xs text-slate-500">انگلیسی</p></div></div>
<div class="glass-light p-3 rounded-xl flex items-center gap-2"><span class="text-2xl">🇸🇦</span><div><p class="font-medium text-sm">العربیة</p><p class="text-xs text-slate-500">عربی</p></div></div>
<div class="glass-light p-3 rounded-xl flex items-center gap-2"><span class="text-2xl">🇹🇷</span><div><p class="font-medium text-sm">Türkçe</p><p class="text-xs text-slate-500">ترکی</p></div></div>
</div>
</div>
<div class="card p-6 md:col-span-2">
<h3 class="font-bold mb-4"><i class="fas fa-paper-plane ml-2 text-blue-400"></i>ارسال پیام گروهی</h3>
<textarea id="broadcast-msg" rows="4" placeholder="پیام خود را بنویسید..." class="mb-3"></textarea>
<button onclick="sendBroadcast()" class="btn-primary px-4 py-2 rounded-xl text-white text-sm"><i class="fas fa-paper-plane ml-1"></i>ارسال به همه کاربران</button>
</div>
</div>
</div>\`,'telegram');
});

function sendBroadcast(){APP.showToast('پیام گروهی ارسال شد','success');}

// ============================================
// FINANCE PAGE
// ============================================
Router.register('finance',async(app)=>{
app.innerHTML=renderLayout(\`
<div class="animate-slide space-y-6">
<h1 class="text-2xl font-bold">مدیریت مالی</h1>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
<div class="card stat-card p-6"><div class="flex items-center justify-between"><div><p class="text-slate-400 text-sm">درآمد ماهانه</p><h3 class="text-2xl font-bold mt-1 text-green-400">۱۲,۵۰۰,۰۰۰ تومان</h3></div><div class="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center"><i class="fas fa-chart-line text-green-400"></i></div></div></div>
<div class="card stat-card p-6"><div class="flex items-center justify-between"><div><p class="text-slate-400 text-sm">پرداخت‌های موفق</p><h3 class="text-2xl font-bold mt-1 text-blue-400">۲۳</h3></div><div class="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center"><i class="fas fa-check-circle text-blue-400"></i></div></div></div>
<div class="card stat-card p-6"><div class="flex items-center justify-between"><div><p class="text-slate-400 text-sm">کدهای تخفیف فعال</p><h3 class="text-2xl font-bold mt-1 text-yellow-400">۵</h3></div><div class="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center"><i class="fas fa-tag text-yellow-400"></i></div></div></div>
</div>
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-tag ml-2 text-yellow-400"></i>کدهای تخفیف</h3>
<div class="flex gap-2 mb-4">
<input id="new-discount-code" placeholder="کد تخفیف" class="flex-1">
<input id="new-discount-percent" type="number" placeholder="درصد" class="w-24">
<input id="new-discount-max" type="number" placeholder="حداکثر استفاده" class="w-32">
<button onclick="createDiscount()" class="btn-primary px-4 py-2 rounded-xl text-white text-sm">افزودن</button>
</div>
</div>
</div>\`,'finance');
});

function createDiscount(){APP.showToast('کد تخفیف ایجاد شد','success');}

// ============================================
// API DOCS PAGE
// ============================================
Router.register('api',async(app)=>{
app.innerHTML=renderLayout(\`
<div class="animate-slide space-y-6">
<h1 class="text-2xl font-bold">API مستندات</h1>
<div class="card p-6">
<h3 class="font-bold mb-4"><i class="fas fa-key ml-2 text-yellow-400"></i>API Key شما</h3>
<div class="flex gap-2"><input id="api-key-display" value="kts_xxxxxxxxxxxxxxxxxxxx" readonly class="flex-1"><button onclick="copyText('api-key-display')" class="btn-primary px-4 py-2 rounded-xl text-white text-sm"><i class="fas fa-copy"></i></button></div>
</div>
<div class="space-y-4">
<div class="card p-4"><div class="flex items-center gap-3"><span class="badge badge-success">GET</span><code class="text-sm">/api/users</code><span class="text-slate-400 text-sm mr-auto">دریافت لیست کاربران</span></div></div>
<div class="card p-4"><div class="flex items-center gap-3"><span class="badge badge-info">POST</span><code class="text-sm">/api/users</code><span class="text-slate-400 text-sm mr-auto">ایجاد کاربر جدید</span></div></div>
<div class="card p-4"><div class="flex items-center gap-3"><span class="badge badge-success">GET</span><code class="text-sm">/api/users/:id</code><span class="text-slate-400 text-sm mr-auto">دریافت اطلاعات کاربر</span></div></div>
<div class="card p-4"><div class="flex items-center gap-3"><span class="badge badge-warning">PUT</span><code class="text-sm">/api/users/:id</code><span class="text-slate-400 text-sm mr-auto">ویرایش کاربر</span></div></div>
<div class="card p-4"><div class="flex items-center gap-3"><span class="badge badge-danger">DELETE</span><code class="text-sm">/api/users/:id</code><span class="text-slate-400 text-sm mr-auto">حذف کاربر</span></div></div>
<div class="card p-4"><div class="flex items-center gap-3"><span class="badge badge-success">GET</span><code class="text-sm">/api/nodes</code><span class="text-slate-400 text-sm mr-auto">دریافت لیست نودها</span></div></div>
<div class="card p-4"><div class="flex items-center gap-3"><span class="badge badge-info">POST</span><code class="text-sm">/api/sub/:token</code><span class="text-slate-400 text-sm mr-auto">دریافت اشتراک</span></div></div>
<div class="card p-4"><div class="flex items-center gap-3"><span class="badge badge-success">GET</span><code class="text-sm">/api/dashboard/stats</code><span class="text-slate-400 text-sm mr-auto">آمار داشبورد</span></div></div>
</div>
</div>\`,'api');
});

// ============================================
// MODAL SYSTEM
// ============================================
function showModal(content){
const overlay=document.createElement('div');overlay.className='modal-overlay';overlay.id='modal-overlay';
overlay.innerHTML='<div class="modal">'+content+'</div>';
overlay.addEventListener('click',e=>{if(e.target===overlay)closeModal();});
document.body.appendChild(overlay);
}
function closeModal(){const m=document.getElementById('modal-overlay');if(m)m.remove();}

// ============================================
// PARTICLES EFFECT
// ============================================
function initParticles(){
const c=document.getElementById('particles-container');if(!c)return;c.innerHTML='';
for(let i=0;i<30;i++){
const p=document.createElement('div');p.className='particle';
const size=Math.random()*4+2;
Object.assign(p.style,{
width:size+'px',height:size+'px',left:Math.random()*100+'%',top:Math.random()*100+'%',
background:'rgba(14,165,233,'+(Math.random()*0.3+0.1)+')',
animationDelay:Math.random()*6+'s',animationDuration:(Math.random()*4+4)+'s'
});
c.appendChild(p);
}
}

function handleGlobalSearch(v){}

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded',()=>{Router.init();initParticles();});
</script>`;

// ============================================
// UTILITY FUNCTIONS
// ============================================
function generateId(len = 32) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < len; i++) result += chars[Math.floor(Math.random() * chars.length)];
  return result;
}

function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });
}

async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function verifyPassword(password, hash) {
  const computed = await hashPassword(password);
  return computed === hash;
}

function generateToken() {
  const arr = new Uint8Array(32);
  crypto.getRandomValues(arr);
  return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
}

function generateTOTPSecret() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let secret = '';
  for (let i = 0; i < 16; i++) secret += chars[Math.floor(Math.random() * chars.length)];
  return secret;
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type,Authorization' }
  });
}

function htmlResponse(html) {
  return new Response(html, {
    headers: { 'Content-Type': 'text/html;charset=UTF-8', 'X-Content-Type-Options': 'nosniff' }
  });
}

function generateVLESSConfig(node, user) {
  const uuid = user.uuid;
  return `vless://${uuid}@${node.address}:${node.port}?encryption=none&security=tls&type=tcp&sni=${node.address}#${encodeURIComponent(node.name)}`;
}

function generateTrojanConfig(node, user) {
  return `trojan://${user.uuid}@${node.address}:${node.port}?security=tls&type=tcp&sni=${node.address}#${encodeURIComponent(node.name)}`;
}

function generateClashConfig(nodes, user) {
  let proxies = nodes.map((n, i) => {
    if (n.protocol === 'VLESS') {
      return `  - name: ${n.name}\n    type: vless\n    server: ${n.address}\n    port: ${n.port}\n    uuid: ${user.uuid}\n    tls: true\n    servername: ${n.address}\n    network: tcp`;
    }
    return `  - name: ${n.name}\n    type: trojan\n    server: ${n.address}\n    port: ${n.port}\n    password: ${user.uuid}\n    tls: true\n    servername: ${n.address}\n    network: tcp`;
  });
  return `mixed-port: 7890\nallow-lan: false\nmode: rule\nlog-level: info\nproxies:\n${proxies.join('\n\n')}\nrules:\n  - MATCH,DIRECT`;
}

function generateBase64Config(nodes, user) {
  const configs = nodes.map(n => n.protocol === 'VLESS' ? generateVLESSConfig(n, user) : generateTrojanConfig(n, user));
  return btoa(configs.join('\n'));
}

// ============================================
// DATABASE INITIALIZATION
// ============================================
async function initDB(db) {
  try {
    const check = await db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='admin'").first();
    if (!check) {
      const schema = SCHEMA_SQL;
      const statements = schema.split(';').filter(s => s.trim());
      for (const stmt of statements) {
        if (stmt.trim()) await db.prepare(stmt.trim()).run();
      }
      const adminPass = await hashPassword('admin123');
      await db.prepare("INSERT OR IGNORE INTO admin (username, password_hash) VALUES (?, ?)").bind('admin', adminPass).run();
      await db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)").bind('version', '2.0.0').run();
      await db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)").bind('brand_name', 'خاک تو سرت').run();
    }
  } catch (e) {
    console.error('DB init error:', e);
  }
}

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS admin (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, totp_secret TEXT, totp_enabled INTEGER DEFAULT 0, session_token TEXT, session_expires INTEGER, last_login TEXT, login_attempts INTEGER DEFAULT 0, locked_until INTEGER, created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, uuid TEXT NOT NULL UNIQUE, username TEXT NOT NULL, email TEXT, phone TEXT, password_hash TEXT, traffic_limit_gb REAL DEFAULT 0, daily_traffic_gb REAL DEFAULT 0, used_traffic_gb REAL DEFAULT 0, daily_used_traffic_gb REAL DEFAULT 0, expiry_date TEXT, max_devices INTEGER DEFAULT 3, active_devices INTEGER DEFAULT 0, speed_limit_mbps INTEGER DEFAULT 0, allowed_ips TEXT DEFAULT '[]', dedicated_ports TEXT DEFAULT '[]', protocol TEXT DEFAULT 'Both', tags TEXT DEFAULT '[]', status TEXT DEFAULT 'active', subscription_token TEXT UNIQUE, telegram_id TEXT, notes TEXT DEFAULT '', api_key TEXT UNIQUE, last_activity TEXT, created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS nodes (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, address TEXT NOT NULL, port INTEGER NOT NULL, protocol TEXT DEFAULT 'VLESS', country TEXT DEFAULT '', city TEXT DEFAULT '', weight INTEGER DEFAULT 1, status TEXT DEFAULT 'active', max_users INTEGER DEFAULT 100, current_users INTEGER DEFAULT 0, bandwidth_mbps INTEGER DEFAULT 1000, last_health_check TEXT, health_status TEXT DEFAULT 'healthy', ping_ms INTEGER DEFAULT 0, tags TEXT DEFAULT '[]', created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS sessions (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, token TEXT NOT NULL UNIQUE, expires_at INTEGER NOT NULL, ip_address TEXT, user_agent TEXT, created_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS user_sessions (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, token TEXT NOT NULL UNIQUE, expires_at INTEGER NOT NULL, ip_address TEXT, user_agent TEXT, device_info TEXT, created_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS tickets (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, subject TEXT NOT NULL, status TEXT DEFAULT 'open', priority TEXT DEFAULT 'medium', department TEXT DEFAULT 'general', created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')), closed_at TEXT);
CREATE TABLE IF NOT EXISTS ticket_messages (id INTEGER PRIMARY KEY AUTOINCREMENT, ticket_id INTEGER NOT NULL, sender TEXT NOT NULL, sender_type TEXT NOT NULL, message TEXT NOT NULL, created_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS logs (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, action TEXT NOT NULL, details TEXT DEFAULT '', ip_address TEXT, user_agent TEXT, level TEXT DEFAULT 'info', created_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS notifications (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, title TEXT NOT NULL, message TEXT NOT NULL, type TEXT DEFAULT 'info', read INTEGER DEFAULT 0, created_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS discount_codes (id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT NOT NULL UNIQUE, discount_percent INTEGER DEFAULT 0, discount_amount REAL DEFAULT 0, max_uses INTEGER DEFAULT 0, used_count INTEGER DEFAULT 0, valid_from TEXT, valid_until TEXT, status TEXT DEFAULT 'active', created_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS payments (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, amount REAL NOT NULL, currency TEXT DEFAULT 'IRR', payment_method TEXT DEFAULT 'zarinpal', transaction_id TEXT, status TEXT DEFAULT 'pending', discount_code TEXT, description TEXT, created_at TEXT DEFAULT (datetime('now')), completed_at TEXT);
CREATE TABLE IF NOT EXISTS one_time_links (id INTEGER PRIMARY KEY AUTOINCREMENT, link_token TEXT NOT NULL UNIQUE, user_id INTEGER NOT NULL, config_data TEXT NOT NULL, expires_at INTEGER NOT NULL, used INTEGER DEFAULT 0, created_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS backups (id INTEGER PRIMARY KEY AUTOINCREMENT, filename TEXT NOT NULL, size INTEGER DEFAULT 0, location TEXT DEFAULT 'r2', status TEXT DEFAULT 'completed', created_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS traffic_logs (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, node_id INTEGER, upload_bytes INTEGER DEFAULT 0, download_bytes INTEGER DEFAULT 0, connection_duration INTEGER DEFAULT 0, created_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS webhooks (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, url TEXT NOT NULL, events TEXT DEFAULT '[]', secret TEXT, status TEXT DEFAULT 'active', last_triggered TEXT, created_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS daily_stats (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT NOT NULL, total_users INTEGER DEFAULT 0, active_users INTEGER DEFAULT 0, total_traffic_gb REAL DEFAULT 0, new_users INTEGER DEFAULT 0, new_payments REAL DEFAULT 0, created_at TEXT DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_users_uuid ON users(uuid);
CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);
CREATE INDEX IF NOT EXISTS idx_users_subscription ON users(subscription_token);
CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token);
CREATE INDEX IF NOT EXISTS idx_logs_user ON logs(user_id);
CREATE INDEX IF NOT EXISTS idx_logs_created ON logs(created_at);
CREATE INDEX IF NOT EXISTS idx_tickets_user ON tickets(user_id);
`;

// ============================================
// AUTH MIDDLEWARE
// ============================================
async function authenticateAdmin(request, env) {
  const auth = request.headers.get('Authorization');
  if (!auth || !auth.startsWith('Bearer ')) return null;
  const token = auth.replace('Bearer ', '');
  const session = await env.DB.prepare("SELECT * FROM sessions WHERE token = ? AND expires_at > ?").bind(token, Date.now()).first();
  return session;
}

// ============================================
// API ROUTES
// ============================================
async function handleAPI(request, env, url) {
  const path = url.pathname;
  const method = request.method;

  // CORS
  if (method === 'OPTIONS') {
    return new Response(null, { headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type,Authorization' } });
  }

  await initDB(env.DB);

  // AUTH ROUTES
  if (path === '/api/auth/login' && method === 'POST') {
    return handleLogin(request, env);
  }

  if (path === '/api/auth/logout' && method === 'POST') {
    return handleLogout(request, env);
  }

  // Check authentication for protected routes
  if (path.startsWith('/api/') && !path.startsWith('/api/sub/') && path !== '/api/auth/login') {
    const session = await authenticateAdmin(request, env);
    if (!session) return jsonResponse({ error: 'غیرمجاز' }, 401);
  }

  // DASHBOARD
  if (path === '/api/dashboard/stats' && method === 'GET') {
    return handleDashboardStats(env);
  }

  // USERS CRUD
  if (path === '/api/users' && method === 'GET') {
    return handleGetUsers(env);
  }
  if (path === '/api/users' && method === 'POST') {
    return handleCreateUser(request, env);
  }
  if (path.match(/^\/api\/users\/\d+$/) && method === 'GET') {
    const id = parseInt(path.split('/').pop());
    return handleGetUser(id, env);
  }
  if (path.match(/^\/api\/users\/\d+$/) && method === 'PUT') {
    const id = parseInt(path.split('/').pop());
    return handleUpdateUser(id, request, env);
  }
  if (path.match(/^\/api\/users\/\d+$/) && method === 'DELETE') {
    const id = parseInt(path.split('/').pop());
    return handleDeleteUser(id, env);
  }

  // NODES CRUD
  if (path === '/api/nodes' && method === 'GET') {
    return handleGetNodes(env);
  }
  if (path === '/api/nodes' && method === 'POST') {
    return handleCreateNode(request, env);
  }
  if (path.match(/^\/api\/nodes\/\d+$/) && method === 'DELETE') {
    const id = parseInt(path.split('/').pop());
    return handleDeleteNode(id, env);
  }
  if (path.match(/^\/api\/nodes\/\d+\/health$/) && method === 'POST') {
    const id = parseInt(path.split('/')[3]);
    return handleNodeHealthCheck(id, env);
  }

  // SUBSCRIPTION
  if (path.match(/^\/api\/sub\//) && method === 'GET') {
    return handleSubscription(path, url, env);
  }

  // TICKETS
  if (path === '/api/tickets' && method === 'GET') {
    return handleGetTickets(env);
  }

  // LOGS
  if (path === '/api/logs' && method === 'GET') {
    return handleGetLogs(env);
  }

  // SETTINGS
  if (path === '/api/settings' && method === 'POST') {
    return handleSaveSettings(request, env);
  }

  return jsonResponse({ error: 'مسیر یافت نشد' }, 404);
}

// ============================================
// HANDLER: LOGIN
// ============================================
async function handleLogin(request, env) {
  const { username, password, totp } = await request.json();
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';

  const admin = await env.DB.prepare("SELECT * FROM admin WHERE username = ?").bind(username).first();
  if (!admin) return jsonResponse({ error: 'نام کاربری یا رمز اشتباه است' }, 401);

  if (admin.locked_until && admin.locked_until > Date.now()) {
    return jsonResponse({ error: 'حساب قفل شده است. لطفاً بعداً تلاش کنید' }, 423);
  }

  const valid = await verifyPassword(password, admin.password_hash);
  if (!valid) {
    const attempts = (admin.login_attempts || 0) + 1;
    const lockUntil = attempts >= 5 ? Date.now() + 300000 : null;
    await env.DB.prepare("UPDATE admin SET login_attempts = ?, locked_until = ? WHERE id = ?").bind(attempts, lockUntil, admin.id).run();
    await logActivity(env, null, 'login_failed', `تلاش ناموفق ورود از IP: ${ip}`, ip, 'warning');
    return jsonResponse({ error: 'نام کاربری یا رمز اشتباه است' }, 401);
  }

  if (admin.totp_enabled) {
    if (!totp) return jsonResponse({ requires_totp: true, message: 'کد احراز هویت دو مرحله‌ای را وارد کنید' });
    const verified = verifyTOTP(admin.totp_secret, totp);
    if (!verified) return jsonResponse({ error: 'کد احراز هویت اشتباه است' }, 401);
  }

  const token = generateToken();
  const expires = Date.now() + 86400000;
  await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(admin.id).run();
  await env.DB.prepare("INSERT INTO sessions (user_id, token, expires_at, ip_address) VALUES (?, ?, ?, ?)").bind(admin.id, token, expires, ip).run();
  await env.DB.prepare("UPDATE admin SET login_attempts = 0, locked_until = NULL, last_login = datetime('now') WHERE id = ?").bind(admin.id).run();
  await logActivity(env, admin.id, 'login_success', `ورود موفق از IP: ${ip}`, ip, 'info');

  return jsonResponse({ token, expires, user: { id: admin.id, username: admin.username } });
}

// ============================================
// HANDLER: LOGOUT
// ============================================
async function handleLogout(request, env) {
  const auth = request.headers.get('Authorization');
  if (auth) {
    const token = auth.replace('Bearer ', '');
    await env.DB.prepare("DELETE FROM sessions WHERE token = ?").bind(token).run();
  }
  return jsonResponse({ success: true });
}

// ============================================
// HANDLER: DASHBOARD STATS
// ============================================
async function handleDashboardStats(env) {
  const totalUsers = await env.DB.prepare("SELECT COUNT(*) as c FROM users").first();
  const activeUsers = await env.DB.prepare("SELECT COUNT(*) as c FROM users WHERE status = 'active'").first();
  const totalTraffic = await env.DB.prepare("SELECT COALESCE(SUM(used_traffic_gb),0) as c FROM users").first();
  const totalRevenue = await env.DB.prepare("SELECT COALESCE(SUM(amount),0) as c FROM payments WHERE status = 'completed'").first();
  return jsonResponse({
    totalUsers: totalUsers?.c || 0,
    activeUsers: activeUsers?.c || 0,
    traffic: totalTraffic?.c || 0,
    revenue: totalRevenue?.c || 0
  });
}

// ============================================
// HANDLER: USERS CRUD
// ============================================
async function handleGetUsers(env) {
  const users = await env.DB.prepare("SELECT * FROM users ORDER BY created_at DESC").all();
  return jsonResponse({ users: users.results || [] });
}

async function handleCreateUser(request, env) {
  const data = await request.json();
  if (!data.username) return jsonResponse({ error: 'نام کاربری الزامی است' }, 400);

  const existing = await env.DB.prepare("SELECT id FROM users WHERE username = ?").bind(data.username).first();
  if (existing) return jsonResponse({ error: 'نام کاربری تکراری است' }, 409);

  const uuid = generateUUID();
  const subToken = generateId(24);
  const apiKey = 'kts_' + generateId(32);

  await env.DB.prepare(`INSERT INTO users (uuid, username, email, traffic_limit_gb, daily_traffic_gb, expiry_date, max_devices, speed_limit_mbps, protocol, tags, subscription_token, api_key)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(
    uuid, data.username, data.email || '',
    data.traffic_limit_gb || 0, data.daily_traffic_gb || 0,
    data.expiry_date || null, data.max_devices || 3,
    data.speed_limit_mbps || 0, data.protocol || 'Both',
    JSON.stringify(data.tags || []), subToken, apiKey
  ).run();

  await logActivity(env, null, 'user_created', `کاربر جدید: ${data.username}`, null, 'info');
  return jsonResponse({ success: true, uuid, subscription_token: subToken, api_key: apiKey }, 201);
}

async function handleGetUser(id, env) {
  const user = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(id).first();
  if (!user) return jsonResponse({ error: 'کاربر یافت نشد' }, 404);
  return jsonResponse(user);
}

async function handleUpdateUser(id, request, env) {
  const data = await request.json();
  const user = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(id).first();
  if (!user) return jsonResponse({ error: 'کاربر یافت نشد' }, 404);

  const fields = [];
  const values = [];
  const allowed = ['email', 'traffic_limit_gb', 'daily_traffic_gb', 'expiry_date', 'max_devices', 'speed_limit_mbps', 'protocol', 'tags', 'status', 'notes', 'telegram_id', 'phone'];

  for (const key of allowed) {
    if (data[key] !== undefined) {
      fields.push(`${key} = ?`);
      values.push(key === 'tags' ? JSON.stringify(data[key]) : data[key]);
    }
  }
  if (fields.length === 0) return jsonResponse({ error: 'داده‌ای برای بروزرسانی نیست' }, 400);

  fields.push("updated_at = datetime('now')");
  values.push(id);
  await env.DB.prepare(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`).bind(...values).run();

  return jsonResponse({ success: true });
}

async function handleDeleteUser(id, env) {
  const user = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(id).first();
  if (!user) return jsonResponse({ error: 'کاربر یافت نشد' }, 404);

  await env.DB.prepare("DELETE FROM users WHERE id = ?").bind(id).run();
  await env.DB.prepare("DELETE FROM user_sessions WHERE user_id = ?").bind(id).run();
  await logActivity(env, null, 'user_deleted', `حذف کاربر: ${user.username}`, null, 'warning');

  return jsonResponse({ success: true });
}

// ============================================
// HANDLER: NODES CRUD
// ============================================
async function handleGetNodes(env) {
  const nodes = await env.DB.prepare("SELECT * FROM nodes ORDER BY created_at DESC").all();
  return jsonResponse({ nodes: nodes.results || [] });
}

async function handleCreateNode(request, env) {
  const data = await request.json();
  if (!data.name || !data.address) return jsonResponse({ error: 'نام و آدرس نود الزامی است' }, 400);

  await env.DB.prepare(`INSERT INTO nodes (name, address, port, protocol, country, city, weight, max_users)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).bind(
    data.name, data.address, data.port || 443,
    data.protocol || 'VLESS', data.country || '', data.city || '',
    data.weight || 1, data.max_users || 100
  ).run();

  return jsonResponse({ success: true }, 201);
}

async function handleDeleteNode(id, env) {
  await env.DB.prepare("DELETE FROM nodes WHERE id = ?").bind(id).run();
  return jsonResponse({ success: true });
}

async function handleNodeHealthCheck(id, env) {
  const node = await env.DB.prepare("SELECT * FROM nodes WHERE id = ?").bind(id).first();
  if (!node) return jsonResponse({ error: 'نود یافت نشد' }, 404);

  const start = Date.now();
  let healthy = true;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    await fetch(`https://${node.address}:${node.port}`, { signal: controller.signal, method: 'HEAD' }).catch(() => { healthy = false; });
    clearTimeout(timeout);
  } catch { healthy = false; }
  const ping = Date.now() - start;

  await env.DB.prepare("UPDATE nodes SET health_status = ?, ping_ms = ?, last_health_check = datetime('now'), updated_at = datetime('now') WHERE id = ?")
    .bind(healthy ? 'healthy' : 'unhealthy', ping, id).run();

  return jsonResponse({ success: true, healthy, ping });
}

// ============================================
// HANDLER: SUBSCRIPTION
// ============================================
async function handleSubscription(path, url, env) {
  const parts = path.split('/');
  let user;

  if (parts[3] === 'user') {
    user = await env.DB.prepare("SELECT * FROM users WHERE id = ? OR uuid = ?").bind(parts[4], parts[4]).first();
  } else if (parts[3] === 'onetime') {
    const link = await env.DB.prepare("SELECT * FROM one_time_links WHERE link_token = ? AND used = 0 AND expires_at > ?").bind(parts[3], Date.now()).first();
    if (!link) return jsonResponse({ error: 'لینک منقضی شده یا استفاده شده' }, 410);
    await env.DB.prepare("UPDATE one_time_links SET used = 1 WHERE id = ?").bind(link.id).run();
    return new Response(link.config_data, { headers: { 'Content-Type': 'text/plain' } });
  } else {
    user = await env.DB.prepare("SELECT * FROM users WHERE subscription_token = ?").bind(parts[3]).first();
  }

  if (!user) return new Response('User not found', { status: 404 });
  if (user.status !== 'active') return new Response('Access denied', { status: 403 });
  if (user.expiry_date && new Date(user.expiry_date) < new Date()) return new Response('Subscription expired', { status: 403 });

  const ua = url.searchParams.get('ua') || request?.headers?.get('User-Agent') || '';
  const format = url.searchParams.get('format') || '';

  const nodes = await env.DB.prepare("SELECT * FROM nodes WHERE status = 'active'").all();
  const activeNodes = (nodes.results || []).filter(n => n.health_status !== 'unhealthy');
  if (activeNodes.length === 0) return new Response('No active nodes', { status: 503 });

  let response;
  if (format === 'yaml' || ua.toLowerCase().includes('clash') || ua.toLowerCase().includes('stash')) {
    response = generateClashConfig(activeNodes, user);
    return new Response(response, { headers: { 'Content-Type': 'text/yaml; charset=utf-8' } });
  } else {
    response = generateBase64Config(activeNodes, user);
    return new Response(response, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
}

// ============================================
// HANDLER: TICKETS
// ============================================
async function handleGetTickets(env) {
  const tickets = await env.DB.prepare("SELECT t.*, u.username FROM tickets t LEFT JOIN users u ON t.user_id = u.id ORDER BY t.created_at DESC").all();
  return jsonResponse({ tickets: tickets.results || [] });
}

// ============================================
// HANDLER: LOGS
// ============================================
async function handleGetLogs(env) {
  const logs = await env.DB.prepare("SELECT * FROM logs ORDER BY created_at DESC LIMIT 200").all();
  return jsonResponse({ logs: logs.results || [] });
}

// ============================================
// HANDLER: SETTINGS
// ============================================
async function handleSaveSettings(request, env) {
  const data = await request.json();
  for (const [key, value] of Object.entries(data)) {
    await env.DB.prepare("INSERT OR REPLACE INTO settings (key, value, updated_at) VALUES (?, ?, datetime('now'))").bind(key, String(value)).run();
  }
  return jsonResponse({ success: true });
}

// ============================================
// ACTIVITY LOGGER
// ============================================
async function logActivity(env, userId, action, details, ip, level) {
  try {
    await env.DB.prepare("INSERT INTO logs (user_id, action, details, ip_address, level) VALUES (?, ?, ?, ?, ?)")
      .bind(userId, action, details || '', ip || '', level || 'info').run();
  } catch (e) { /* silent fail for logging */ }
}

// ============================================
// RATE LIMITER
// ============================================
async function checkRateLimit(env, ip) {
  const key = `rate:${ip}`;
  const current = await env.KV.get(key, 'text');
  if (current && parseInt(current) > 100) return false;
  const count = (parseInt(current) || 0) + 1;
  await env.KV.put(key, String(count), { expirationTtl: 60 });
  return true;
}

// ============================================
// TOTP VERIFICATION (simplified)
// ============================================
function verifyTOTP(secret, token) {
  const time = Math.floor(Date.now() / 30000);
  for (let i = -1; i <= 1; i++) {
    const expected = generateTOTP(secret, time + i);
    if (expected === token) return true;
  }
  return false;
}

function generateTOTP(secret, time) {
  let hash = 0;
  const t = String(time || Math.floor(Date.now() / 30000));
  for (let i = 0; i < secret.length; i++) {
    hash = ((hash << 5) - hash + secret.charCodeAt(i)) | 0;
    hash = ((hash << 5) - hash + t.charCodeAt(i % t.length)) | 0;
  }
  return String(Math.abs(hash) % 1000000).padStart(6, '0');
}

// ============================================
// MAIN FETCH HANDLER
// ============================================
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    // Rate limiting
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (request.method !== 'OPTIONS' && path.startsWith('/api/')) {
      const allowed = await checkRateLimit(env, ip);
      if (!allowed) return jsonResponse({ error: 'درخواست‌های زیادی ارسال کرده‌اید' }, 429);
    }

    // API routes
    if (path.startsWith('/api/')) {
      return handleAPI(request, env, url);
    }

    // Subscription endpoint (no auth required)
    if (path.startsWith('/sub/')) {
      const subUrl = new URL(request.url);
      subUrl.pathname = '/api' + subUrl.pathname;
      const fakeReq = new Request(subUrl.toString(), request);
      return handleSubscription(subUrl.pathname, subUrl, env);
    }

    // PWA manifest
    if (path === '/manifest.json') {
      return new Response(JSON.stringify({
        name: 'خاک تو سرت',
        short_name: 'KhakTooSaret',
        description: 'پنل مدیریت VPN حرفه‌ای',
        start_url: '/',
        display: 'standalone',
        background_color: '#020617',
        theme_color: '#0f172a',
        icons: [{ src: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">⚡</text></svg>', sizes: '192x192', type: 'image/svg+xml' }]
      }), { headers: { 'Content-Type': 'application/json' } });
    }

    // Service Worker
    if (path === '/sw.js') {
      return new Response(`
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(clients.claim()); });
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});`, { headers: { 'Content-Type': 'application/javascript' } });
    }

    // Main HTML page
    return htmlResponse(HTML_TEMPLATE_PART1 + HTML_TEMPLATE_PART2);
  }
};
