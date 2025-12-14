import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { cartStorage, userStorage, orderStorage, formatPrice } from '../utils/storage';

export default function Checkout() {
  const [cart, setCart] = useState([]);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(null);
  const [shipping, setShipping] = useState({ name: '', phone: '', address: '', province: '', postal: '' });
  const [payment, setPayment] = useState('credit');
  const navigate = useNavigate();
  const user = userStorage.getCurrentUser();

  useEffect(() => {
    const c = cartStorage.get();
    if (c.length === 0 && !orderComplete) navigate('/cart');
    setCart(c);
    if (user) setShipping({ ...shipping, name: user.name || '', phone: user.phone || '' });
  }, []);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingCost = subtotal > 1500 ? 0 : 100;
  const total = subtotal + shippingCost;

  const handlePlaceOrder = () => {
    setLoading(true);
    setTimeout(() => {
      const order = orderStorage.create({ userId: user?.id, items: cart, shipping, payment, subtotal, shippingCost, total });
      setOrderComplete(order);
      setLoading(false);
    }, 1500);
  };

  if (orderComplete) {
    return (
      <div className="checkout-page page"><div className="container text-center" style={{paddingTop:150}}>
        <div style={{fontSize:80,marginBottom:24}}>✅</div>
        <h1>สั่งซื้อสำเร็จ!</h1>
        <p className="text-secondary">หมายเลขคำสั่งซื้อ: <strong style={{color:'var(--accent-primary)'}}>{orderComplete.id}</strong></p>
        <p className="text-secondary">ขอบคุณที่ใช้บริการ 3C Gadget Hub</p>
        <div style={{marginTop:32,display:'flex',gap:16,justifyContent:'center'}}>
          <Link to="/profile" className="btn btn-primary">ดูคำสั่งซื้อ</Link>
          <Link to="/" className="btn btn-secondary">กลับหน้าหลัก</Link>
        </div>
      </div></div>
    );
  }

  return (
    <div className="checkout-page page"><div className="container" style={{paddingTop:'calc(var(--header-height) + 24px)',paddingBottom:48}}>
      <h1 style={{marginBottom:8}}>💳 ชำระเงิน</h1>
      <p className="text-secondary" style={{marginBottom:32}}>กรุณากรอกข้อมูลการจัดส่งและชำระเงิน</p>
      
      {/* Steps */}
      <div style={{display:'flex',gap:16,marginBottom:32}}>
        {[{n:1,l:'ที่อยู่'},{n:2,l:'ชำระเงิน'},{n:3,l:'ยืนยัน'}].map(s => (
          <div key={s.n} style={{flex:1,padding:16,background:step >= s.n ? 'rgba(0,212,255,0.1)' : 'var(--bg-card)',border:`1px solid ${step >= s.n ? 'var(--accent-primary)' : 'var(--border-subtle)'}`,borderRadius:12,textAlign:'center'}}>
            <div style={{width:32,height:32,margin:'0 auto 8px',background:step >= s.n ? 'var(--accent-gradient)' : 'var(--bg-glass)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:600,color:step >= s.n ? 'var(--bg-primary)' : 'var(--text-muted)'}}>{s.n}</div>
            <span style={{color:step >= s.n ? 'var(--text-primary)' : 'var(--text-muted)'}}>{s.l}</span>
          </div>
        ))}
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 380px',gap:32,alignItems:'start'}}>
        {/* Form */}
        <div style={{background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:16,padding:24}}>
          {step === 1 && (<>
            <h3 style={{marginBottom:20}}>📍 ที่อยู่จัดส่ง</h3>
            <div className="input-group" style={{marginBottom:16}}><label>ชื่อผู้รับ</label><input className="input" value={shipping.name} onChange={e => setShipping({...shipping, name: e.target.value})} required /></div>
            <div className="input-group" style={{marginBottom:16}}><label>เบอร์โทร</label><input className="input" value={shipping.phone} onChange={e => setShipping({...shipping, phone: e.target.value})} required /></div>
            <div className="input-group" style={{marginBottom:16}}><label>ที่อยู่</label><textarea className="input" rows={3} value={shipping.address} onChange={e => setShipping({...shipping, address: e.target.value})} required /></div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,marginBottom:16}}>
              <div className="input-group"><label>จังหวัด</label><input className="input" value={shipping.province} onChange={e => setShipping({...shipping, province: e.target.value})} required /></div>
              <div className="input-group"><label>รหัสไปรษณีย์</label><input className="input" value={shipping.postal} onChange={e => setShipping({...shipping, postal: e.target.value})} required /></div>
            </div>
            <button className="btn btn-primary" style={{width:'100%'}} onClick={() => setStep(2)} disabled={!shipping.name || !shipping.phone || !shipping.address}>ถัดไป</button>
          </>)}
          
          {step === 2 && (<>
            <h3 style={{marginBottom:20}}>💳 วิธีชำระเงิน</h3>
            {[{v:'credit',l:'💳 บัตรเครดิต/เดบิต'},{v:'bank',l:'🏦 โอนเงิน'},{v:'cod',l:'📦 เก็บเงินปลายทาง (+฿30)'}].map(p => (
              <label key={p.v} style={{display:'flex',alignItems:'center',gap:12,padding:16,background:payment === p.v ? 'rgba(0,212,255,0.1)' : 'var(--bg-glass)',border:`1px solid ${payment === p.v ? 'var(--accent-primary)' : 'var(--border-subtle)'}`,borderRadius:12,marginBottom:12,cursor:'pointer'}}>
                <input type="radio" name="payment" checked={payment === p.v} onChange={() => setPayment(p.v)} />
                <span>{p.l}</span>
              </label>
            ))}
            {payment === 'credit' && <div style={{padding:16,background:'var(--bg-glass)',borderRadius:12,marginBottom:16}}>
              <div className="input-group" style={{marginBottom:12}}><label>หมายเลขบัตร</label><input className="input" placeholder="1234 5678 9012 3456" /></div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
                <div className="input-group"><label>หมดอายุ</label><input className="input" placeholder="MM/YY" /></div>
                <div className="input-group"><label>CVV</label><input className="input" placeholder="123" /></div>
              </div>
            </div>}
            <div style={{display:'flex',gap:12}}>
              <button className="btn btn-secondary" onClick={() => setStep(1)}>ย้อนกลับ</button>
              <button className="btn btn-primary" style={{flex:1}} onClick={() => setStep(3)}>ถัดไป</button>
            </div>
          </>)}
          
          {step === 3 && (<>
            <h3 style={{marginBottom:20}}>✅ ยืนยันคำสั่งซื้อ</h3>
            <div style={{padding:16,background:'var(--bg-glass)',borderRadius:12,marginBottom:16}}>
              <h4 style={{marginBottom:12}}>📍 ที่อยู่จัดส่ง</h4>
              <p>{shipping.name} | {shipping.phone}</p>
              <p className="text-secondary">{shipping.address}, {shipping.province} {shipping.postal}</p>
            </div>
            <div style={{padding:16,background:'var(--bg-glass)',borderRadius:12,marginBottom:16}}>
              <h4 style={{marginBottom:12}}>💳 การชำระเงิน</h4>
              <p>{payment === 'credit' ? 'บัตรเครดิต/เดบิต' : payment === 'bank' ? 'โอนเงินธนาคาร' : 'เก็บเงินปลายทาง'}</p>
            </div>
            <div style={{display:'flex',gap:12}}>
              <button className="btn btn-secondary" onClick={() => setStep(2)}>ย้อนกลับ</button>
              <button className="btn btn-primary" style={{flex:1}} onClick={handlePlaceOrder} disabled={loading}>{loading ? 'กำลังดำเนินการ...' : 'ยืนยันคำสั่งซื้อ'}</button>
            </div>
          </>)}
        </div>

        {/* Summary */}
        <div style={{background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:16,padding:24,position:'sticky',top:'calc(var(--header-height) + 24px)'}}>
          <h3 style={{marginBottom:16}}>สรุปคำสั่งซื้อ</h3>
          {cart.map(item => (
            <div key={item.id} style={{display:'flex',gap:12,marginBottom:12,paddingBottom:12,borderBottom:'1px solid var(--border-subtle)'}}>
              <div style={{width:60,height:60,background:'var(--bg-tertiary)',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center'}}><img src={item.image} alt="" style={{maxWidth:'80%',maxHeight:'80%'}} /></div>
              <div style={{flex:1}}><p style={{fontSize:14,marginBottom:4}}>{item.name}</p><p className="text-muted" style={{fontSize:12}}>x{item.quantity}</p></div>
              <span style={{fontWeight:600,color:'var(--accent-primary)'}}>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}><span className="text-secondary">ยอดรวมสินค้า</span><span>{formatPrice(subtotal)}</span></div>
          <div style={{display:'flex',justifyContent:'space-between',marginBottom:16}}><span className="text-secondary">ค่าจัดส่ง</span><span style={{color:shippingCost === 0 ? 'var(--success)' : ''}}>{shippingCost === 0 ? 'ฟรี' : formatPrice(shippingCost)}</span></div>
          <div style={{borderTop:'1px solid var(--border-subtle)',paddingTop:16,display:'flex',justifyContent:'space-between',fontSize:18,fontWeight:700}}><span>ยอดชำระ</span><span style={{color:'var(--accent-primary)'}}>{formatPrice(total)}</span></div>
        </div>
      </div>
    </div></div>
  );
}
