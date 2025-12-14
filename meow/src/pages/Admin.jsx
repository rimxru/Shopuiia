import { useState, useEffect } from 'react';
import { useNavigate, Link, Outlet, useLocation } from 'react-router-dom';
import { adminStorage, orderStorage, formatPrice, formatDate, ORDER_STATUS } from '../utils/storage';
import { products, categories } from '../data/products';

// Admin Login Component
export function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (adminStorage.getCurrentAdmin()) navigate('/admin/dashboard');
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = adminStorage.login(username, password);
    if (result.success) navigate('/admin/dashboard');
    else setError(result.error);
  };

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'var(--bg-primary)'}}>
      <div style={{width:400,background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:16,padding:32}}>
        <div style={{textAlign:'center',marginBottom:24}}>
          <span style={{fontSize:48}}>🔐</span>
          <h2 style={{marginTop:16}}>Admin Panel</h2>
          <p className="text-secondary">MEOW TECH</p>
        </div>
        {error && <div style={{padding:12,background:'rgba(255,68,102,0.1)',border:'1px solid var(--error)',borderRadius:8,color:'var(--error)',marginBottom:16}}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="input-group" style={{marginBottom:16}}><label>ชื่อผู้ใช้</label><input className="input" value={username} onChange={e => setUsername(e.target.value)} placeholder="admin" required /></div>
          <div className="input-group" style={{marginBottom:16}}><label>รหัสผ่าน</label><input type="password" className="input" value={password} onChange={e => setPassword(e.target.value)} placeholder="admin123" required /></div>
          <button type="submit" className="btn btn-primary" style={{width:'100%'}}>เข้าสู่ระบบ</button>
        </form>
        <p style={{textAlign:'center',marginTop:16,fontSize:12,color:'var(--text-muted)'}}>Default: admin / admin123</p>
        <Link to="/" style={{display:'block',textAlign:'center',marginTop:16,color:'var(--text-muted)',fontSize:14}}>← กลับหน้าเว็บไซต์</Link>
      </div>
    </div>
  );
}

// Admin Layout
export function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const admin = adminStorage.getCurrentAdmin();

  useEffect(() => {
    if (!admin) navigate('/admin');
  }, [admin]);

  if (!admin) return null;

  const menu = [
    {path:'/admin/dashboard',icon:'📊',label:'Dashboard'},
    {path:'/admin/products',icon:'📦',label:'สินค้า'},
    {path:'/admin/orders',icon:'🛒',label:'คำสั่งซื้อ'},
    {path:'/admin/users',icon:'👥',label:'ผู้ใช้'}
  ];

  return (
    <div style={{display:'flex',minHeight:'100vh'}}>
      {/* Sidebar */}
      <aside style={{width:240,background:'var(--bg-secondary)',borderRight:'1px solid var(--border-subtle)',padding:16}}>
        <div style={{textAlign:'center',padding:'16px 0',marginBottom:16,borderBottom:'1px solid var(--border-subtle)'}}>
          <span style={{fontSize:24}}>⚡</span>
          <h3 style={{fontSize:16}}>Admin Panel</h3>
        </div>
        {menu.map(m => (
          <Link key={m.path} to={m.path} style={{display:'flex',alignItems:'center',gap:12,padding:'12px 16px',borderRadius:8,marginBottom:4,background:location.pathname === m.path ? 'rgba(0,212,255,0.1)' : 'transparent',color:location.pathname === m.path ? 'var(--accent-primary)' : 'var(--text-secondary)'}}>
            <span>{m.icon}</span>{m.label}
          </Link>
        ))}
        <button onClick={() => { adminStorage.logout(); navigate('/admin'); }} style={{display:'flex',alignItems:'center',gap:12,padding:'12px 16px',width:'100%',color:'var(--error)',marginTop:16}}>🚪 ออกจากระบบ</button>
      </aside>
      {/* Main */}
      <main style={{flex:1,padding:24,overflow:'auto'}}><Outlet /></main>
    </div>
  );
}

// Dashboard
export function AdminDashboard() {
  const orders = orderStorage.getAll();
  const users = adminStorage.getAllUsers();
  const stats = [
    {icon:'📦',label:'สินค้าทั้งหมด',value:products.length,color:'#00d4ff'},
    {icon:'🛒',label:'คำสั่งซื้อ',value:orders.length,color:'#00ff88'},
    {icon:'👥',label:'ผู้ใช้งาน',value:users.length,color:'#ffaa00'},
    {icon:'💰',label:'ยอดขายรวม',value:formatPrice(orders.reduce((s,o) => s + (o.total || 0), 0)),color:'#ff4466'}
  ];

  return (
    <div>
      <h1 style={{marginBottom:24}}>📊 Dashboard</h1>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:16,marginBottom:32}}>
        {stats.map(s => (
          <div key={s.label} style={{background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:12,padding:20}}>
            <span style={{fontSize:32}}>{s.icon}</span>
            <p className="text-secondary" style={{marginTop:8}}>{s.label}</p>
            <p style={{fontSize:24,fontWeight:700,color:s.color}}>{s.value}</p>
          </div>
        ))}
      </div>
      <h3 style={{marginBottom:16}}>คำสั่งซื้อล่าสุด</h3>
      <div style={{background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:12,overflow:'hidden'}}>
        <table style={{width:'100%',borderCollapse:'collapse'}}>
          <thead><tr style={{background:'var(--bg-tertiary)'}}>
            <th style={{padding:12,textAlign:'left'}}>Order ID</th>
            <th style={{padding:12,textAlign:'left'}}>วันที่</th>
            <th style={{padding:12,textAlign:'left'}}>สถานะ</th>
            <th style={{padding:12,textAlign:'right'}}>ยอดรวม</th>
          </tr></thead>
          <tbody>
            {orders.slice(0,5).map(o => (
              <tr key={o.id} style={{borderTop:'1px solid var(--border-subtle)'}}>
                <td style={{padding:12}}>{o.id}</td>
                <td style={{padding:12}}>{formatDate(o.createdAt)}</td>
                <td style={{padding:12}}><span style={{padding:'4px 12px',borderRadius:20,fontSize:12,background:`${ORDER_STATUS[o.status]?.color}20`,color:ORDER_STATUS[o.status]?.color}}>{ORDER_STATUS[o.status]?.label}</span></td>
                <td style={{padding:12,textAlign:'right',fontWeight:600}}>{formatPrice(o.total)}</td>
              </tr>
            ))}
            {orders.length === 0 && <tr><td colSpan={4} style={{padding:32,textAlign:'center',color:'var(--text-muted)'}}>ยังไม่มีคำสั่งซื้อ</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Products Management
export function AdminProducts() {
  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:24}}>
        <h1>📦 จัดการสินค้า</h1>
        <button className="btn btn-primary">+ เพิ่มสินค้า</button>
      </div>
      <div style={{background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:12,overflow:'hidden'}}>
        <table style={{width:'100%',borderCollapse:'collapse'}}>
          <thead><tr style={{background:'var(--bg-tertiary)'}}>
            <th style={{padding:12,textAlign:'left'}}>สินค้า</th>
            <th style={{padding:12,textAlign:'left'}}>หมวดหมู่</th>
            <th style={{padding:12,textAlign:'right'}}>ราคา</th>
            <th style={{padding:12,textAlign:'center'}}>สต็อก</th>
            <th style={{padding:12,textAlign:'center'}}>จัดการ</th>
          </tr></thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} style={{borderTop:'1px solid var(--border-subtle)'}}>
                <td style={{padding:12}}><div style={{display:'flex',alignItems:'center',gap:12}}><div style={{width:50,height:50,background:'var(--bg-tertiary)',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center'}}><img src={p.image} alt="" style={{maxWidth:'80%',maxHeight:'80%'}} /></div><span>{p.name}</span></div></td>
                <td style={{padding:12}}><span className="tag">{p.category}</span></td>
                <td style={{padding:12,textAlign:'right',fontWeight:600,color:'var(--accent-primary)'}}>{formatPrice(p.price)}</td>
                <td style={{padding:12,textAlign:'center'}}><span style={{color:p.stock < 10 ? 'var(--warning)' : 'var(--success)'}}>{p.stock}</span></td>
                <td style={{padding:12,textAlign:'center'}}><button className="btn btn-sm btn-secondary">แก้ไข</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Orders Management
export function AdminOrders() {
  const [orders, setOrders] = useState(orderStorage.getAll());
  const updateStatus = (id, status) => {
    orderStorage.updateStatus(id, status);
    setOrders(orderStorage.getAll());
  };

  return (
    <div>
      <h1 style={{marginBottom:24}}>🛒 จัดการคำสั่งซื้อ</h1>
      <div style={{background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:12,overflow:'hidden'}}>
        <table style={{width:'100%',borderCollapse:'collapse'}}>
          <thead><tr style={{background:'var(--bg-tertiary)'}}>
            <th style={{padding:12,textAlign:'left'}}>Order ID</th>
            <th style={{padding:12,textAlign:'left'}}>ลูกค้า</th>
            <th style={{padding:12,textAlign:'left'}}>วันที่</th>
            <th style={{padding:12,textAlign:'right'}}>ยอดรวม</th>
            <th style={{padding:12,textAlign:'center'}}>สถานะ</th>
            <th style={{padding:12,textAlign:'center'}}>อัพเดต</th>
          </tr></thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} style={{borderTop:'1px solid var(--border-subtle)'}}>
                <td style={{padding:12}}><strong>{o.id}</strong></td>
                <td style={{padding:12}}>{o.shipping?.name || 'N/A'}</td>
                <td style={{padding:12}}>{formatDate(o.createdAt)}</td>
                <td style={{padding:12,textAlign:'right',fontWeight:600}}>{formatPrice(o.total)}</td>
                <td style={{padding:12,textAlign:'center'}}><span style={{padding:'4px 12px',borderRadius:20,fontSize:12,background:`${ORDER_STATUS[o.status]?.color}20`,color:ORDER_STATUS[o.status]?.color}}>{ORDER_STATUS[o.status]?.label}</span></td>
                <td style={{padding:12,textAlign:'center'}}>
                  <select value={o.status} onChange={e => updateStatus(o.id, e.target.value)} style={{padding:8,background:'var(--bg-glass)',border:'1px solid var(--border-subtle)',borderRadius:8,color:'var(--text-primary)'}}>
                    {Object.entries(ORDER_STATUS).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
                  </select>
                </td>
              </tr>
            ))}
            {orders.length === 0 && <tr><td colSpan={6} style={{padding:32,textAlign:'center',color:'var(--text-muted)'}}>ยังไม่มีคำสั่งซื้อ</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Users Management
export function AdminUsers() {
  const users = adminStorage.getAllUsers();

  return (
    <div>
      <h1 style={{marginBottom:24}}>👥 จัดการผู้ใช้งาน</h1>
      <div style={{background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:12,overflow:'hidden'}}>
        <table style={{width:'100%',borderCollapse:'collapse'}}>
          <thead><tr style={{background:'var(--bg-tertiary)'}}>
            <th style={{padding:12,textAlign:'left'}}>ผู้ใช้</th>
            <th style={{padding:12,textAlign:'left'}}>อีเมล</th>
            <th style={{padding:12,textAlign:'left'}}>เบอร์โทร</th>
            <th style={{padding:12,textAlign:'left'}}>สมัครเมื่อ</th>
          </tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} style={{borderTop:'1px solid var(--border-subtle)'}}>
                <td style={{padding:12}}><div style={{display:'flex',alignItems:'center',gap:12}}><div style={{width:40,height:40,background:'var(--accent-gradient)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',color:'var(--bg-primary)',fontWeight:600}}>{u.name?.charAt(0) || 'U'}</div><span>{u.name}</span></div></td>
                <td style={{padding:12}}>{u.email}</td>
                <td style={{padding:12}}>{u.phone || '-'}</td>
                <td style={{padding:12}}>{formatDate(u.createdAt)}</td>
              </tr>
            ))}
            {users.length === 0 && <tr><td colSpan={4} style={{padding:32,textAlign:'center',color:'var(--text-muted)'}}>ยังไม่มีผู้ใช้งาน</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
