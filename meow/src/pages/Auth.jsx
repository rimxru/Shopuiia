import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { userStorage } from '../utils/storage';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', phone: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const currentUser = userStorage.getCurrentUser();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      const result = userStorage.login(formData.email, formData.password);
      if (result.success) navigate('/profile');
      else setError(result.error);
    } else {
      if (formData.password !== formData.confirmPassword) { setError('รหัสผ่านไม่ตรงกัน'); return; }
      const result = userStorage.register({ name: formData.name, email: formData.email, password: formData.password, phone: formData.phone });
      if (result.success) navigate('/profile');
      else setError(result.error);
    }
  };

  if (currentUser) {
    return (
      <div className="auth-page page"><div className="container text-center" style={{paddingTop:'150px'}}>
        <div style={{width:80,height:80,margin:'0 auto 20px',background:'var(--accent-gradient)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'2rem',color:'var(--bg-primary)'}}>{currentUser.name?.charAt(0) || 'U'}</div>
        <h2>สวัสดี, {currentUser.name}</h2>
        <p className="text-secondary">{currentUser.email}</p>
        <div style={{marginTop:20,display:'flex',flexDirection:'column',gap:10,maxWidth:300,margin:'20px auto'}}>
          <Link to="/profile" className="btn btn-primary">ไปยังโปรไฟล์</Link>
          <button className="btn btn-secondary" onClick={() => { userStorage.logout(); navigate('/'); }}>ออกจากระบบ</button>
        </div>
      </div></div>
    );
  }

  return (
    <div className="auth-page page"><div className="container" style={{paddingTop:'100px',maxWidth:500}}>
      <div style={{background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:16,overflow:'hidden'}}>
        <div style={{display:'flex',borderBottom:'1px solid var(--border-subtle)'}}>
          <button onClick={() => setIsLogin(true)} style={{flex:1,padding:16,background:'none',color:isLogin?'var(--accent-primary)':'var(--text-secondary)',fontWeight:500,borderBottom:isLogin?'2px solid var(--accent-primary)':'none'}}>เข้าสู่ระบบ</button>
          <button onClick={() => setIsLogin(false)} style={{flex:1,padding:16,background:'none',color:!isLogin?'var(--accent-primary)':'var(--text-secondary)',fontWeight:500,borderBottom:!isLogin?'2px solid var(--accent-primary)':'none'}}>สมัครสมาชิก</button>
        </div>
        <form onSubmit={handleSubmit} style={{padding:24}}>
          <h2 style={{marginBottom:8}}>{isLogin ? 'ยินดีต้อนรับกลับ' : 'สร้างบัญชีใหม่'}</h2>
          <p className="text-secondary" style={{marginBottom:24}}>{isLogin ? 'เข้าสู่ระบบเพื่อดำเนินการต่อ' : 'สมัครสมาชิกเพื่อรับสิทธิพิเศษ'}</p>
          {error && <div style={{padding:12,background:'rgba(255,68,102,0.1)',border:'1px solid var(--error)',borderRadius:8,color:'var(--error)',marginBottom:16}}>⚠️ {error}</div>}
          {!isLogin && <div className="input-group" style={{marginBottom:16}}><label>ชื่อ-นามสกุล</label><input type="text" className="input" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required /></div>}
          <div className="input-group" style={{marginBottom:16}}><label>อีเมล</label><input type="email" className="input" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required /></div>
          {!isLogin && <div className="input-group" style={{marginBottom:16}}><label>เบอร์โทร</label><input type="tel" className="input" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} /></div>}
          <div className="input-group" style={{marginBottom:16}}><label>รหัสผ่าน</label><input type="password" className="input" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required minLength={6} /></div>
          {!isLogin && <div className="input-group" style={{marginBottom:16}}><label>ยืนยันรหัสผ่าน</label><input type="password" className="input" value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} required /></div>}
          <button type="submit" className="btn btn-primary btn-lg" style={{width:'100%'}}>{isLogin ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก'}</button>
        </form>
        <div style={{padding:16,borderTop:'1px solid var(--border-subtle)',textAlign:'center'}}><Link to="/admin" style={{fontSize:14,color:'var(--text-muted)'}}>เข้าสู่ระบบสำหรับ Admin →</Link></div>
      </div>
    </div></div>
  );
}
