"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole, ArrowRight, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ loginId, password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Sign-in failed");
      router.replace("/admin");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to sign in");
    } finally {
      setLoading(false);
    }
  }

  return <main className="ib-login-shell"><section className="ib-login-card">
    <div className="ib-login-mark"><LockKeyhole size={25}/></div>
    <span className="ib-admin-eyebrow">PRIVATE BUSINESS WORKSPACE</span>
    <h1>India Beyond <em>AI</em></h1>
    <p>Sign in to your company operating system.</p>
    <form onSubmit={submit}>
      <label htmlFor="admin-login-id">Owner login ID / email</label>
      <input id="admin-login-id" type="text" autoComplete="username" required value={loginId} onChange={e => setLoginId(e.target.value)} placeholder="Enter your owner login ID"/>
      <label htmlFor="admin-password">Owner password</label>
      <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your secure password"/>
      <button disabled={loading}>{loading ? "Signing in…" : <>Open workspace <ArrowRight size={17}/></>}</button>
    </form>
    {error && <div className="ib-login-error" role="alert">{error}</div>}
    <div className="ib-login-security"><ShieldCheck size={16}/> Private owner access · Session expires after 8 hours</div>
  </section></main>;
}
