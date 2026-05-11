"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [jobDesc, setJobDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [hoveredZone, setHoveredZone] = useState<"resume" | "job" | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const wordCount = jobDesc.trim() ? jobDesc.trim().split(/\s+/).length : 0;

  const handleFile = (f: File) => {
    if (f.type !== "application/pdf") { setError("Only PDF files allowed!"); return; }
    if (f.size > 5 * 1024 * 1024) { setError("File size must be under 5MB!"); return; }
    setFile(f); setError("");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleAnalyze = async () => {
    if (!file) { setError("Please upload your resume!"); return; }
    if (!jobDesc.trim()) { setError("Please paste the job description!"); return; }
    setLoading(true); setError(""); setResult(null);
    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("job_description", jobDesc);
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://capstone-project-career-iq.onrender.com";
      const res = await fetch(`${apiUrl}/analyze`, { method: "POST", body: formData });
      if (!res.ok) throw new Error("Analysis failed. Try again!");
      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ backgroundColor: "#0a0a14", minHeight: "100vh", color: "white", fontFamily: "Inter, sans-serif" }}>

      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes floatParticle {
          0% { transform: translateY(0px) translateX(0px); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 0.6; }
          100% { transform: translateY(-120px) translateX(30px); opacity: 0; }
        }
        @keyframes floatParticle2 {
          0% { transform: translateY(0px) translateX(0px); opacity: 0; }
          20% { opacity: 0.8; }
          80% { opacity: 0.4; }
          100% { transform: translateY(-100px) translateX(-25px); opacity: 0; }
        }
        @keyframes twinkle { from { opacity: 0.1; } to { opacity: 0.7; } }
        @keyframes pulse { 0%,100% { transform: scale(1); opacity: 0.5; } 50% { transform: scale(1.5); opacity: 1; } }
      `}</style>

      {/* NAVBAR */}
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, backgroundColor: scrolled ? "rgba(10,10,20,0.98)" : "rgba(10,10,20,0.7)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(139,92,246,0.15)", height: "68px", display: "flex", alignItems: "center" }}>
        <nav style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div onClick={() => router.push("/")} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", cursor: "pointer" }}>
            <img src="/logo.png" alt="CareerIQ" style={{ width: "50px", height: "42px", borderRadius: "0px", objectFit: "cover", border: "none", outline: "none" }} />
            <span style={{ fontSize: "13px", fontWeight: 800, background: "linear-gradient(135deg, #fff, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "0.5px" }}>CareerIQ</span>
          </div>
          <div style={{ display: "flex", gap: "32px" }}>
            <span onClick={() => router.push("/")} style={{ color: "#94a3b8", fontSize: "15px", cursor: "pointer", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "white")}
              onMouseLeave={e => (e.currentTarget.style.color = "#94a3b8")}>Home</span>
            <span style={{ color: "#a78bfa", fontSize: "15px", fontWeight: 600 }}>Upload</span>
          </div>
        </nav>
      </header>

      <div style={{ paddingTop: "68px", minHeight: "100vh" }}>

        {/* BG Glows */}
        <div style={{ position: "fixed", top: "10%", left: "10%", width: "400px", height: "400px", background: "radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }}/>
        <div style={{ position: "fixed", bottom: "10%", right: "10%", width: "350px", height: "350px", background: "radial-gradient(ellipse, rgba(236,72,153,0.1) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }}/>

        {/* Floating Particles */}
        <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
          {[
            { t: 80, l: 10, s: 4, d: 3, c: "#a855f7", anim: "floatParticle" },
            { t: 70, l: 25, s: 3, d: 4.5, c: "#ec4899", anim: "floatParticle2" },
            { t: 85, l: 40, s: 5, d: 3.5, c: "#7c3aed", anim: "floatParticle" },
            { t: 75, l: 55, s: 3, d: 5, c: "#a855f7", anim: "floatParticle2" },
            { t: 90, l: 70, s: 4, d: 4, c: "#ec4899", anim: "floatParticle" },
            { t: 80, l: 85, s: 3, d: 3, c: "#7c3aed", anim: "floatParticle2" },
            { t: 60, l: 15, s: 2, d: 6, c: "#a855f7", anim: "floatParticle" },
            { t: 65, l: 50, s: 3, d: 4, c: "#ec4899", anim: "floatParticle2" },
            { t: 70, l: 75, s: 2, d: 5, c: "#7c3aed", anim: "floatParticle" },
            { t: 50, l: 30, s: 4, d: 3.5, c: "#a855f7", anim: "floatParticle2" },
            { t: 55, l: 60, s: 3, d: 4.5, c: "#ec4899", anim: "floatParticle" },
            { t: 45, l: 90, s: 2, d: 6, c: "#7c3aed", anim: "floatParticle2" },
            { t: 30, l: 5, s: 3, d: 5, c: "#a855f7", anim: "floatParticle" },
            { t: 35, l: 45, s: 4, d: 3, c: "#ec4899", anim: "floatParticle2" },
            { t: 20, l: 80, s: 3, d: 4, c: "#7c3aed", anim: "floatParticle" },
            { t: 15, l: 20, s: 2, d: 5.5, c: "#a855f7", anim: "floatParticle2" },
            { t: 10, l: 65, s: 4, d: 3, c: "#ec4899", anim: "floatParticle" },
            { t: 5, l: 35, s: 3, d: 4.5, c: "#7c3aed", anim: "floatParticle2" },
            { t: 40, l: 20, s: 2, d: 6, c: "#a855f7", anim: "floatParticle" },
            { t: 25, l: 55, s: 3, d: 3.5, c: "#ec4899", anim: "floatParticle2" },
          ].map((p, i) => (
            <div key={i} style={{
              position: "absolute",
              top: p.t + "%",
              left: p.l + "%",
              width: p.s + "px",
              height: p.s + "px",
              borderRadius: "50%",
              backgroundColor: hoveredZone === "resume" ? "#7c3aed" : hoveredZone === "job" ? "#ec4899" : p.c,
              animation: `${p.anim} ${p.d}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
              boxShadow: `0 0 ${p.s * 3}px ${hoveredZone === "resume" ? "#7c3aed" : hoveredZone === "job" ? "#ec4899" : p.c}`,
              transition: "background-color 0.5s, box-shadow 0.5s",
            }}/>
          ))}

          {/* Star twinkles */}
          {[
            { t: 5, l: 10, s: 1.5, d: 2 },
            { t: 15, l: 30, s: 1, d: 3 },
            { t: 25, l: 50, s: 2, d: 2.5 },
            { t: 35, l: 70, s: 1.5, d: 4 },
            { t: 45, l: 90, s: 1, d: 2 },
            { t: 55, l: 15, s: 2, d: 3.5 },
            { t: 65, l: 35, s: 1.5, d: 2 },
            { t: 75, l: 55, s: 1, d: 4.5 },
            { t: 85, l: 75, s: 2, d: 3 },
            { t: 95, l: 5, s: 1.5, d: 2.5 },
          ].map((s, i) => (
            <div key={`star-${i}`} style={{
              position: "absolute",
              top: s.t + "%",
              left: s.l + "%",
              width: s.s + "px",
              height: s.s + "px",
              borderRadius: "50%",
              backgroundColor: "white",
              opacity: 0.3,
              animation: `twinkle ${s.d}s infinite alternate`,
            }}/>
          ))}
        </div>

        {!result ? (
          <div style={{ position: "relative", zIndex: 1, animation: "fadeUp 0.6s ease forwards" }}>

            {/* HERO TEXT */}
            <div style={{ textAlign: "center", padding: "50px 40px 36px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "7px 18px", borderRadius: "999px", backgroundColor: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.3)", marginBottom: "20px" }}>
                <span style={{ fontSize: "12px" }}>✦</span>
                <span style={{ color: "#a78bfa", fontSize: "12px", fontWeight: 700, letterSpacing: "1.5px" }}>AI-POWERED ANALYSIS</span>
              </div>
              <h1 style={{ fontSize: "44px", fontWeight: 900, margin: "0 0 16px", lineHeight: 1.2 }}>
                Upload Your Resume &amp;<br />
                <span style={{ background: "linear-gradient(135deg, #a78bfa, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Paste the Job Description
                </span>
              </h1>
              <p style={{ color: "#64748b", fontSize: "16px", maxWidth: "560px", margin: "0 auto", lineHeight: 1.7 }}>
                Our AI compares your resume against the job description and generates a real-time readiness score.
              </p>
            </div>

            {/* MAIN CARDS */}
            <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 40px 80px", display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "0", alignItems: "start" }}>

              {/* Resume Card */}
              <div
                onMouseEnter={() => setHoveredZone("resume")}
                onMouseLeave={() => setHoveredZone(null)}
                style={{ backgroundColor: hoveredZone === "resume" ? "rgba(124,58,237,0.12)" : "rgba(255,255,255,0.03)", border: `1px solid ${hoveredZone === "resume" ? "rgba(124,58,237,0.5)" : "rgba(255,255,255,0.08)"}`, borderRadius: "20px", padding: "28px", transition: "all 0.4s" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(139,92,246,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px" }}>📄</div>
                  <h3 style={{ fontSize: "17px", fontWeight: 700, margin: 0 }}>Your Resume</h3>
                </div>
                <p style={{ color: "#475569", fontSize: "13px", margin: "0 0 20px" }}>PDF only, max 5MB</p>

                {/* Drop Zone */}
                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    border: `2px dashed ${dragOver ? "#a78bfa" : file ? "#22c55e" : "rgba(139,92,246,0.35)"}`,
                    borderRadius: "16px", padding: "50px 24px",
                    textAlign: "center", cursor: "pointer",
                    backgroundColor: dragOver ? "rgba(139,92,246,0.08)" : file ? "rgba(34,197,94,0.05)" : "rgba(139,92,246,0.03)",
                    transition: "all 0.25s",
                  }}>
                  <div style={{ fontSize: "44px", marginBottom: "14px", animation: "float 3s ease-in-out infinite" }}>☁️</div>
                  {file ? (
                    <div>
                      <p style={{ color: "#22c55e", fontWeight: 700, fontSize: "15px", margin: "0 0 6px" }}>✓ {file.name}</p>
                      <p style={{ color: "#475569", fontSize: "12px", margin: 0 }}>Click to change</p>
                    </div>
                  ) : (
                    <div>
                      <p style={{ color: "#e2e8f0", fontWeight: 600, fontSize: "15px", margin: "0 0 6px" }}>Drag &amp; drop your resume here</p>
                      <p style={{ color: "#475569", fontSize: "13px", margin: "0 0 20px" }}>or</p>
                      <button style={{ padding: "11px 28px", borderRadius: "999px", background: "linear-gradient(135deg, #7c3aed, #ec4899)", color: "white", fontSize: "14px", fontWeight: 600, border: "none", cursor: "pointer", boxShadow: "0 4px 15px rgba(124,58,237,0.4)" }}>
                        Browse Files
                      </button>
                    </div>
                  )}
                </div>
                <input ref={fileInputRef} type="file" accept=".pdf" style={{ display: "none" }}
                  onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />

                {file && (
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginTop: "14px", padding: "5px 14px", borderRadius: "999px", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", fontSize: "12px", color: "#94a3b8" }}>
                    📎 PDF
                  </div>
                )}
              </div>

              {/* Middle Lightning */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "0 24px", marginTop: "200px" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(236,72,153,0.3))", border: "1px solid rgba(139,92,246,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", boxShadow: "0 0 20px rgba(124,58,237,0.3)" }}>
                  ⚡
                </div>
              </div>

              {/* Job Description Card */}
              <div
                onMouseEnter={() => setHoveredZone("job")}
                onMouseLeave={() => setHoveredZone(null)}
                style={{ backgroundColor: hoveredZone === "job" ? "rgba(236,72,153,0.12)" : "rgba(139,92,246,0.05)", border: `1px solid ${hoveredZone === "job" ? "rgba(236,72,153,0.5)" : "rgba(139,92,246,0.15)"}`, borderRadius: "20px", padding: "28px", transition: "all 0.4s" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(236,72,153,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px" }}>💼</div>
                  <h3 style={{ fontSize: "17px", fontWeight: 700, margin: 0 }}>Job Description</h3>
                </div>
                <p style={{ color: "#475569", fontSize: "13px", margin: "0 0 16px" }}>Paste up to 2000 words</p>
                <textarea
                  value={jobDesc}
                  onChange={(e) => setJobDesc(e.target.value)}
                  placeholder="Paste the full job description here — include responsibilities, required skills, qualifications, and any other details..."
                  style={{ width: "100%", height: "290px", backgroundColor: "rgba(0,0,0,0.25)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: "12px", padding: "16px", color: "white", fontSize: "14px", lineHeight: 1.65, resize: "none", outline: "none", boxSizing: "border-box", fontFamily: "Inter, sans-serif", transition: "border-color 0.2s" }}
                  onFocus={e => (e.target.style.borderColor = "rgba(139,92,246,0.5)")}
                  onBlur={e => (e.target.style.borderColor = "rgba(139,92,246,0.2)")}
                />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
                  <span style={{ fontSize: "12px", color: wordCount > 1800 ? "#f87171" : "#475569" }}>{wordCount > 0 ? `${wordCount} words` : ""}</span>
                  <span style={{ fontSize: "12px", color: wordCount > 1800 ? "#f87171" : "#475569" }}>{wordCount} / 2000 words</span>
                </div>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{ maxWidth: "600px", margin: "-40px auto 20px", padding: "14px 20px", backgroundColor: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.25)", borderRadius: "12px", textAlign: "center", color: "#f87171", fontSize: "14px" }}>
                ⚠ {error}
              </div>
            )}

            {/* Analyze Button */}
            <div style={{ textAlign: "center", paddingBottom: "80px" }}>
              <button
                onClick={handleAnalyze}
                disabled={loading}
                style={{ padding: "18px 60px", borderRadius: "999px", background: loading ? "rgba(124,58,237,0.4)" : "linear-gradient(135deg, #7c3aed, #ec4899)", color: "white", fontSize: "18px", fontWeight: 700, border: "none", cursor: loading ? "not-allowed" : "pointer", boxShadow: loading ? "none" : "0 8px 30px rgba(124,58,237,0.5)", transition: "all 0.3s" }}
                onMouseEnter={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.04) translateY(-2px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1) translateY(0)"; }}
              >
                {loading ? (
                  <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ display: "inline-block", width: "18px", height: "18px", border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }}/>
                    Analyzing...
                  </span>
                ) : "Analyze My Resume →"}
              </button>
              {loading && <p style={{ color: "#475569", fontSize: "13px", marginTop: "12px" }}>⏳ This may take 30–50 seconds on first load...</p>}
            </div>
          </div>

        ) : (
          /* RESULT PAGE */
          <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 40px 100px", animation: "fadeUp 0.6s ease forwards", position: "relative", zIndex: 1 }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 style={{ fontSize: "38px", fontWeight: 800, margin: "0 0 10px" }}>Your Analysis Result</h2>
              <p style={{ color: "#64748b" }}>Here's how your resume matches the job description</p>
            </div>

            {/* Score Ring */}
            <div style={{ backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: "24px", padding: "48px", textAlign: "center", marginBottom: "28px" }}>
              <div style={{ position: "relative", width: "170px", height: "170px", margin: "0 auto 28px" }}>
                <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", transform: "rotate(-90deg)" }}>
                  <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10"/>
                  <circle cx="60" cy="60" r="50" fill="none" stroke="url(#rGrad)" strokeWidth="10"
                    strokeDasharray="314"
                    strokeDashoffset={314 - (314 * Math.min(result.score || result.ats_score || result.readiness_score || 0, 100)) / 100}
                    strokeLinecap="round"/>
                  <defs>
                    <linearGradient id="rGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#a855f7"/>
                      <stop offset="100%" stopColor="#ec4899"/>
                    </linearGradient>
                  </defs>
                </svg>
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: "44px", fontWeight: 900, color: "white", lineHeight: 1 }}>
                    {result.score || result.ats_score || result.readiness_score || "—"}%
                  </span>
                  <span style={{ fontSize: "12px", color: "#64748b", marginTop: "4px" }}>Readiness Score</span>
                </div>
              </div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "10px 24px", borderRadius: "999px", backgroundColor: (result.score || result.ats_score || result.readiness_score || 0) >= 70 ? "rgba(34,197,94,0.15)" : "rgba(251,191,36,0.15)", border: `1px solid ${(result.score || result.ats_score || result.readiness_score || 0) >= 70 ? "rgba(34,197,94,0.3)" : "rgba(251,191,36,0.3)"}` }}>
                <span style={{ fontSize: "16px" }}>{(result.score || result.ats_score || result.readiness_score || 0) >= 70 ? "✅" : "📈"}</span>
                <span style={{ fontWeight: 700, color: (result.score || result.ats_score || result.readiness_score || 0) >= 70 ? "#22c55e" : "#fbbf24" }}>
                  {(result.score || result.ats_score || result.readiness_score || 0) >= 70 ? "Great Match!" : "Needs Improvement"}
                </span>
              </div>
            </div>

            {/* Skills */}
            {result.matched_skills && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "28px" }}>
                <div style={{ backgroundColor: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: "16px", padding: "24px" }}>
                  <h4 style={{ color: "#22c55e", margin: "0 0 16px", fontSize: "15px", fontWeight: 700 }}>✅ Matched Skills</h4>
                  {result.matched_skills.map((s: string, i: number) => (
                    <div key={i} style={{ color: "#94a3b8", fontSize: "14px", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>{s}</div>
                  ))}
                </div>
                <div style={{ backgroundColor: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)", borderRadius: "16px", padding: "24px" }}>
                  <h4 style={{ color: "#f87171", margin: "0 0 16px", fontSize: "15px", fontWeight: 700 }}>❌ Missing Skills</h4>
                  {result.missing_skills?.map((s: string, i: number) => (
                    <div key={i} style={{ color: "#94a3b8", fontSize: "14px", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>{s}</div>
                  ))}
                </div>
              </div>
            )}

            {/* Raw fallback */}
            {!result.matched_skills && (
              <div style={{ backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "24px", marginBottom: "28px" }}>
                <pre style={{ color: "#94a3b8", fontSize: "13px", whiteSpace: "pre-wrap", margin: 0 }}>
                  {JSON.stringify(result, null, 2)}
                </pre>
              </div>
            )}

            {/* Actions */}
            <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
              <button onClick={() => { setResult(null); setFile(null); setJobDesc(""); }}
                style={{ padding: "14px 36px", borderRadius: "999px", background: "linear-gradient(135deg, #7c3aed, #ec4899)", color: "white", fontSize: "15px", fontWeight: 700, border: "none", cursor: "pointer", boxShadow: "0 4px 20px rgba(124,58,237,0.4)" }}>
                Analyze Another Resume
              </button>
              <button onClick={() => router.push("/")}
                style={{ padding: "14px 36px", borderRadius: "999px", background: "transparent", color: "#94a3b8", fontSize: "15px", fontWeight: 600, border: "1px solid rgba(255,255,255,0.1)", cursor: "pointer" }}>
                ← Back to Home
              </button>
            </div>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "64px 40px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "48px", marginBottom: "48px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div onClick={() => router.push("/")} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", width: "fit-content", cursor: "pointer" }}>
                <img src="/logo.png" alt="CareerIQ" style={{ width: "50px", height: "44px", borderRadius: "0px", objectFit: "cover", border: "none", outline: "none" }} />
                <span style={{ fontSize: "13px", fontWeight: 800, background: "linear-gradient(135deg, #fff, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>CareerIQ</span>
              </div>
              <p style={{ color: "#475569", fontSize: "14px", lineHeight: 1.7, margin: 0, maxWidth: "280px" }}>
                CareerIQ bridges the gap between talent and opportunity using advanced AI skill intelligence
              </p>
              <div style={{ display: "flex", gap: "10px" }}>
                {[0.6, 0.35, 0.15].map((op, i) => (
                  <div key={i} style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: `rgba(139,92,246,${op + 0.2})` }}/>
                ))}
              </div>
            </div>
            <div>
              <h5 style={{ color: "white", fontSize: "14px", fontWeight: 700, margin: "0 0 20px", letterSpacing: "0.5px" }}>Platform</h5>
              {["Features", "About Us"].map(item => (
                <div key={item} style={{ marginBottom: "12px" }}>
                  <a href="#" style={{ color: "#475569", fontSize: "14px", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#a78bfa")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#475569")}
                  >{item}</a>
                </div>
              ))}
            </div>
            <div>
              <h5 style={{ color: "white", fontSize: "14px", fontWeight: 700, margin: "0 0 20px", letterSpacing: "0.5px" }}>Resources</h5>
              {["Career Guide", "Support", "Contact"].map(item => (
                <div key={item} style={{ marginBottom: "12px" }}>
                  <a href="#" style={{ color: "#475569", fontSize: "14px", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#a78bfa")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#475569")}
                  >{item}</a>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "28px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
            <div style={{ display: "flex", gap: "24px", color: "#374151", fontSize: "13px" }}>
              <span>© 2026 CareerIQ. All rights reserved.</span>
              <span>Incubated at IIT Patna</span>
            </div>
            <p style={{ color: "#1f2937", fontSize: "12px", margin: 0 }}>Disclaimer: For educational and self-assessment purposes only</p>
          </div>
        </div>
      </footer>
    </main>
  );
}