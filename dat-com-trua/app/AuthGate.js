"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const supabase = url && key ? createClient(url, key) : null;

const PHOTOS = ["/pho-bo.jpg", "/banh-mi.jpg", "/bun-bo.jpg", "/tra-dao.jpg"];

const css = `
.lg-page{min-height:100vh;width:100%;display:flex;align-items:center;justify-content:center;background:#faf0e6;padding:24px;color:#222}
.lg-card{display:flex;width:100%;max-width:1100px;min-height:600px;background:#fffaf5;border-radius:20px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.12)}
.lg-form{flex:1;display:flex;flex-direction:column;justify-content:center;padding:40px 56px}
.lg-logo{text-align:center;font-size:56px}
.lg-title{text-align:center;font-family:Georgia,serif;font-size:28px;font-weight:700;color:#4a2c17}
.lg-sub{text-align:center;font-size:13px;color:#777;margin-bottom:24px}
.lg-form label{font-size:14px;font-weight:600;margin:10px 0 6px}
.lg-input{width:100%;padding:12px 14px;border:1px solid #ddd;border-radius:8px;background:#fff;color:#222}
.lg-row{position:relative}
.lg-eye{position:absolute;right:12px;top:10px;cursor:pointer}
.lg-btn{margin-top:18px;padding:13px;border-radius:8px;background:#d95a24;color:#fff;font-weight:700;cursor:pointer;border:1px solid #d95a24}
.lg-btn.alt{margin-top:10px;background:#fff;color:#d95a24}
.lg-msg{margin-top:10px;text-align:center;color:#c0392b;font-size:14px}
.lg-side{flex:1;position:relative;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr}
.lg-side img{position:absolute;width:100%;height:100%;object-fit:cover}
.lg-cell{position:relative}
.lg-over{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:32px;background:rgba(30,15,5,.55);color:#fff}
.lg-over h2{font-family:Georgia,serif;font-size:40px;font-weight:700;line-height:1.25;margin-bottom:14px}
@media(max-width:800px){.lg-side{display:none}.lg-form{padding:32px 24px}}
`;

export default function AuthGate({ children }) {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  if (!supabase) return <p style={{ padding: 20 }}>Chưa cấu hình Supabase trong .env.local</p>;

  if (session) {
    return (
      <>
        <button onClick={() => supabase.auth.signOut()} style={{ position: "fixed", left: 16, bottom: 16, zIndex: 1000, padding: "8px 14px", background: "#fff", color: "#000", border: "1px solid #ccc", borderRadius: 20 }}>Đăng xuất</button>
        {children}
      </>
    );
  }

  async function login(e) {
    e.preventDefault();
    setMsg("Đang xử lý...");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setMsg(error ? error.message : "");
  }

  async function signup() {
    setMsg("Đang xử lý...");
    const { data, error } = await supabase.auth.signUp({ email, password });
    setMsg(error ? error.message : data.session ? "" : "Kiểm tra email để xác nhận.");
  }

  return (
    <div className="lg-page">
      <style>{css}</style>
      <div className="lg-card">
        <form className="lg-form" onSubmit={login}>
          <div className="lg-logo">👨‍🍳</div>
          <h1 className="lg-title">ĐẶT CƠM TRƯA</h1>
          <p className="lg-sub">ĐĂNG NHẬP ĐỂ XEM THỰC ĐƠN</p>
          <label>Email</label>
          <input className="lg-input" type="email" placeholder="Ví dụ: ban@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <label>Mật khẩu</label>
          <div className="lg-row">
            <input className="lg-input" type={show ? "text" : "password"} placeholder="Ít nhất 6 ký tự" value={password} onChange={(e) => setPassword(e.target.value)} minLength={6} required />
            <span className="lg-eye" onClick={() => setShow(!show)}>{show ? "🙈" : "👁️"}</span>
          </div>
          <button className="lg-btn" type="submit">Đăng nhập</button>
          <button className="lg-btn alt" type="button" onClick={(e) => e.currentTarget.form.reportValidity() && signup()}>Tạo tài khoản mới</button>
          <p className="lg-msg">{msg}</p>
        </form>
        <div className="lg-side">
          {PHOTOS.map((src) => (
            <div className="lg-cell" key={src}><img src={src} alt="" /></div>
          ))}
          <div className="lg-over">
            <h2>Cơm trưa ngon<br />Đặt món dễ dàng</h2>
            <p>Phở, bún, bánh mì và đồ uống mỗi ngày</p>
          </div>
        </div>
      </div>
    </div>
  );
}