import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { userStorage, orderStorage, formatPrice, formatDate, ORDER_STATUS } from '../utils/storage';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('orders');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const u = userStorage.getCurrentUser();
    if (!u) { navigate('/auth'); return; }
    setUser(u);
    setForm(u);
    setOrders(orderStorage.getByUser(u.id));
  }, []);

  const handleSave = () => {
    userStorage.updateProfile(form);
    setUser(form);
    setEditing(false);
  };

  const handleLogout = () => {
    userStorage.logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="profile-page page"><div className="container" style={{paddingTop:'calc(var(--header-height) + 24px)',paddingBottom:48}}>
      <div style={{display:'grid',gridTemplateColumns:'280px 1fr',gap:32}}>
        {/* Sidebar */}
        <div>
          <div style={{background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:16,padding:24,textAlign:'center',marginBottom:16}}>
            <div style={{width:80,height:80,margin:'0 auto 16px',background:'var(--accent-gradient)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'2rem',color:'var(--bg-primary)'}}>{user.name?.charAt(0) || 'U'}</div>
            <h3>{user.name}</h3>
            <p className="text-secondary" style={{fontSize:14}}>{user.email}</p>
          </div>
          <div style={{background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:16,overflow:'hidden'}}>
            {[{k:'orders',l:'📦 คำสั่งซื้อ'},{k:'profile',l:'👤 ข้อมูลส่วนตัว'},{k:'address',l:'📍 ที่อยู่'}].map(t => (
              <button key={t.k} onClick={() => setActiveTab(t.k)} style={{display:'block',width:'100%',padding:16,textAlign:'left',background:activeTab === t.k ? 'rgba(0,212,255,0.1)' : 'transparent',color:activeTab === t.k ? 'var(--accent-primary)' : 'var(--text-secondary)',borderBottom:'1px solid var(--border-subtle)'}}>{t.l}</button>
            ))}
            <button onClick={handleLogout} style={{display:'block',width:'100%',padding:16,textAlign:'left',color:'var(--error)'}}>🚪 ออกจากระบบ</button>
          </div>
        </div>

        {/* Content */}
        <div>
          {activeTab === 'orders' && (
            <div><h2 style={{marginBottom:24}}>📦 ประวัติคำสั่งซื้อ</h2>
              {orders.length === 0 ? (
                <div style={{textAlign:'center',padding:48,background:'var(--bg-card)',borderRadius:16}}>
                  <p style={{fontSize:48,marginBottom:16}}>🛒</p>
                  <p className="text-secondary">ยังไม่มีคำสั่งซื้อ</p>
                  <Link to="/products" className="btn btn-primary" style={{marginTop:16}}>เลือกซื้อสินค้า</Link>
                </div>
              ) : orders.map(order => (
                <div key={order.id} style={{background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:16,padding:20,marginBottom:16}}>
                  <div style={{display:'flex',justifyContent:'space-between',marginBottom:16}}>
                    <div><span className="text-muted" style={{fontSize:14}}>คำสั่งซื้อ</span><br/><strong>{order.id}</strong></div>
                    <div style={{textAlign:'right'}}><span className="text-muted" style={{fontSize:14}}>{formatDate(order.createdAt)}</span><br/><span style={{padding:'4px 12px',borderRadius:20,fontSize:12,background:`${ORDER_STATUS[order.status]?.color}20`,color:ORDER_STATUS[order.status]?.color}}>{ORDER_STATUS[order.status]?.label}</span></div>
                  </div>
                  <div style={{display:'flex',gap:12,borderTop:'1px solid var(--border-subtle)',paddingTop:16}}>
                    {order.items?.slice(0,3).map(item => (
                      <div key={item.id} style={{width:60,height:60,background:'var(--bg-tertiary)',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center'}}><img src={item.image} alt="" style={{maxWidth:'80%',maxHeight:'80%'}} /></div>
                    ))}
                    {order.items?.length > 3 && <div style={{width:60,height:60,background:'var(--bg-glass)',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',color:'var(--text-muted)'}}>+{order.items.length - 3}</div>}
                    <div style={{marginLeft:'auto',textAlign:'right'}}><span className="text-muted" style={{fontSize:14}}>ยอดรวม</span><br/><strong style={{color:'var(--accent-primary)',fontSize:18}}>{formatPrice(order.total)}</strong></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'profile' && (
            <div><h2 style={{marginBottom:24}}>👤 ข้อมูลส่วนตัว</h2>
              <div style={{background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:16,padding:24}}>
                {editing ? (<>
                  <div className="input-group" style={{marginBottom:16}}><label>ชื่อ</label><input className="input" value={form.name || ''} onChange={e => setForm({...form, name: e.target.value})} /></div>
                  <div className="input-group" style={{marginBottom:16}}><label>อีเมล</label><input className="input" value={form.email || ''} disabled /></div>
                  <div className="input-group" style={{marginBottom:16}}><label>เบอร์โทร</label><input className="input" value={form.phone || ''} onChange={e => setForm({...form, phone: e.target.value})} /></div>
                  <div style={{display:'flex',gap:12}}><button className="btn btn-secondary" onClick={() => setEditing(false)}>ยกเลิก</button><button className="btn btn-primary" onClick={handleSave}>บันทึก</button></div>
                </>) : (<>
                  {[{l:'ชื่อ',v:user.name},{l:'อีเมล',v:user.email},{l:'เบอร์โทร',v:user.phone || '-'},{l:'สมัครเมื่อ',v:formatDate(user.createdAt)}].map(f => (
                    <div key={f.l} style={{display:'flex',justifyContent:'space-between',padding:'16px 0',borderBottom:'1px solid var(--border-subtle)'}}><span className="text-secondary">{f.l}</span><span>{f.v}</span></div>
                  ))}
                  <button className="btn btn-outline" style={{marginTop:16}} onClick={() => setEditing(true)}>แก้ไขข้อมูล</button>
                </>)}
              </div>
            </div>
          )}

          {activeTab === 'address' && (
            <div><h2 style={{marginBottom:24}}>📍 ที่อยู่จัดส่ง</h2>
              <div style={{background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:16,padding:24,textAlign:'center'}}>
                <p style={{fontSize:48,marginBottom:16}}>📍</p>
                <p className="text-secondary">ยังไม่มีที่อยู่บันทึกไว้</p>
                <button className="btn btn-primary" style={{marginTop:16}}>เพิ่มที่อยู่</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div></div>
  );
}
