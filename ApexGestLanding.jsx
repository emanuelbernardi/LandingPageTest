import { useState, useEffect, useRef } from "react";

const NAVY = "#1A2C5E";
const DARK_NAVY = "#0F1E42";
const GOLD = "#C9A84C";
const LIGHT_GOLD = "#E8C96A";
const WHITE = "#FFFFFF";
const LIGHT_BG = "#F5F7FB";
const TEXT_DARK = "#1E293B";
const TEXT_MUTED = "#4A5568";
const GREEN_WA = "#25D366";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600&display=swap');
  * { margin:0; padding:0; box-sizing:border-box; }
  html { scroll-behavior: smooth; }
  body { font-family:'DM Sans',sans-serif; color:${TEXT_DARK}; }
  h1,h2,h3,h4 { font-family:'Outfit',sans-serif; }

  .fade-up { opacity:0; transform:translateY(32px); transition:opacity 0.65s ease, transform 0.65s ease; }
  .fade-up.visible { opacity:1; transform:translateY(0); }

  .nav-link { color:rgba(255,255,255,0.82); text-decoration:none; font-size:14px; font-weight:500; transition:color 0.2s; padding:6px 0; }
  .nav-link:hover { color:${GOLD}; }

  .btn-gold { background:${GOLD}; color:${DARK_NAVY}; border:none; border-radius:50px; padding:13px 28px; font-family:'Outfit',sans-serif; font-weight:700; font-size:15px; cursor:pointer; transition:all 0.2s; letter-spacing:0.3px; }
  .btn-gold:hover { background:${LIGHT_GOLD}; transform:translateY(-1px); box-shadow:0 6px 20px rgba(201,168,76,0.4); }

  .btn-outline { background:transparent; color:${WHITE}; border:2px solid rgba(255,255,255,0.5); border-radius:50px; padding:12px 28px; font-family:'Outfit',sans-serif; font-weight:600; font-size:15px; cursor:pointer; transition:all 0.2s; }
  .btn-outline:hover { border-color:${WHITE}; background:rgba(255,255,255,0.08); }

  .btn-wa { background:${GREEN_WA}; color:${WHITE}; border:none; border-radius:50px; padding:13px 28px; font-family:'Outfit',sans-serif; font-weight:700; font-size:15px; cursor:pointer; transition:all 0.2s; }
  .btn-wa:hover { background:#1fba57; transform:translateY(-1px); }

  .feature-card { background:${WHITE}; border-radius:16px; padding:28px 24px; box-shadow:0 2px 16px rgba(26,44,94,0.07); border:1px solid #E8EDF5; transition:all 0.25s; }
  .feature-card:hover { transform:translateY(-4px); box-shadow:0 8px 32px rgba(26,44,94,0.13); border-color:${GOLD}33; }

  .pricing-card { background:${WHITE}; border-radius:20px; padding:36px 28px; border:1.5px solid #E2E8F0; transition:all 0.25s; }
  .pricing-card:hover { transform:translateY(-3px); }
  .pricing-card.featured { background:${NAVY}; border-color:${GOLD}; color:${WHITE}; }

  .testimonial-card { background:${WHITE}; border-radius:16px; padding:28px 24px; box-shadow:0 2px 16px rgba(26,44,94,0.07); border:1px solid #E8EDF5; }

  .form-input { width:100%; padding:13px 16px; border:1.5px solid #CBD5E0; border-radius:10px; font-family:'DM Sans',sans-serif; font-size:15px; color:${TEXT_DARK}; outline:none; transition:border-color 0.2s; background:${WHITE}; }
  .form-input:focus { border-color:${GOLD}; }
  .form-select { appearance:none; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%234A5568' d='M6 8L1 3h10z'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 14px center; }

  .wa-float { position:fixed; bottom:28px; left:24px; z-index:999; display:flex; align-items:center; gap:10px; background:${GREEN_WA}; color:${WHITE}; border:none; border-radius:50px; padding:13px 20px; font-family:'Outfit',sans-serif; font-weight:600; font-size:14px; cursor:pointer; box-shadow:0 4px 20px rgba(37,211,102,0.4); transition:all 0.2s; }
  .wa-float:hover { background:#1fba57; transform:translateY(-2px); }

  .back-top { position:fixed; bottom:28px; right:24px; z-index:999; width:46px; height:46px; background:${GOLD}; color:${DARK_NAVY}; border:none; border-radius:50%; font-size:20px; cursor:pointer; box-shadow:0 4px 16px rgba(201,168,76,0.4); transition:all 0.2s; display:flex; align-items:center; justify-content:center; }
  .back-top:hover { background:${LIGHT_GOLD}; transform:translateY(-2px); }

  .section-label { font-size:13px; font-weight:600; letter-spacing:1.5px; text-transform:uppercase; color:${GOLD}; margin-bottom:10px; font-family:'Outfit',sans-serif; }

  .gold-divider { width:52px; height:3px; background:${GOLD}; border-radius:2px; margin:14px auto 0; }
  .gold-divider.left { margin:14px 0 0; }

  .badge-pill { display:inline-flex; align-items:center; gap:6px; background:rgba(201,168,76,0.12); border:1px solid rgba(201,168,76,0.3); color:${GOLD}; padding:6px 14px; border-radius:50px; font-size:13px; font-weight:500; }

  @media(max-width:768px){
    .hero-grid { flex-direction:column !important; }
    .grid-3 { grid-template-columns:1fr !important; }
    .grid-2 { grid-template-columns:1fr !important; }
    .grid-pricing { grid-template-columns:1fr !important; }
    .hide-mobile { display:none !important; }
  }
`;

function useInView(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return visible;
}

function Section({ children, id, bg, style: extraStyle }) {
  const ref = useRef();
  const visible = useInView(ref);
  return (
    <section id={id} ref={ref} className={`fade-up${visible ? " visible" : ""}`}
      style={{ background: bg || WHITE, padding: "80px 0", ...extraStyle }}>
      {children}
    </section>
  );
}

const Container = ({ children, style: s }) => (
  <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", ...s }}>{children}</div>
);

// ── Logo SVG inline ──
function Logo({ size = 38 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 38 38" fill="none">
        <rect width="38" height="38" rx="8" fill={DARK_NAVY} />
        <polyline points="7,26 19,12 31,26" stroke={WHITE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <polyline points="13,26 19,18 25,26" stroke={WHITE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.6" />
        <line x1="25" y1="14" x2="32" y2="8" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" />
        <polyline points="27,8 32,8 32,13" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
      <div style={{ lineHeight: 1.1 }}>
        <span style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 20, color: WHITE }}>Apex</span>
        <span style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 20, color: GOLD }}>Gest</span>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.55)", letterSpacing: "0.5px", fontFamily: "'DM Sans',sans-serif" }}>Soluções Empresariais</div>
      </div>
    </div>
  );
}

// ── Icon set ──
const icons = {
  nfe: "🧾", financeiro: "📊", estoque: "📦", vendas: "🛒", relatorios: "📋", nuvem: "☁️",
  check: "✓", star: "⭐", wa: "💬", mail: "✉️", arrow: "↑", phone: "📱",
};

const features = [
  { icon: "🧾", title: "Emissão de NF-e", desc: "Emita notas fiscais em segundos, com total conformidade fiscal. Sem burocracia, sem complicação." },
  { icon: "📊", title: "Financeiro Completo", desc: "Controle contas a pagar, receber, extratos bancários e fluxo de caixa com relatórios claros." },
  { icon: "📦", title: "Estoque Inteligente", desc: "Evite falta de produtos ou capital parado. Entradas e saídas sempre atualizadas e precisas." },
  { icon: "🛒", title: "Vendas e Ordens de Serviço", desc: "Gerencie pedidos, OS e atendimentos de forma organizada. Histórico completo do cliente." },
  { icon: "📋", title: "Relatórios Avançados", desc: "Relatórios de vendas, comissões, inadimplência e muito mais. A informação certa, na hora certa." },
  { icon: "☁️", title: "Acesso em Nuvem", desc: "Acesse do computador, tablet ou celular em qualquer lugar. Dados seguros e sempre disponíveis." },
];

const benefits = [
  "Simplicidade Real — intuitivo para qualquer nível de experiência",
  "Custo-Benefício Imbatível — tecnologia que cabe no orçamento da MPE",
  "Foco no seu Setor — Distribuidoras, Auto Peças, Construção e Serviços",
  "Suporte Personalizado — atendimento próximo e humanizado",
  "Conformidade Fiscal — sempre atualizado com SEFAZ e legislação",
  "Segurança de Dados — proteção absoluta das informações da empresa",
];

const plans = [
  { name: "Básico", badge: "Para começar", price: "R$ 89", period: "/mês", items: ["Emissão de NF-e", "Financeiro básico", "Controle de estoque", "1 usuário", "Suporte por e-mail"], featured: false },
  { name: "Profissional", badge: "Mais popular", price: "R$ 159", period: "/mês", items: ["Tudo do Básico", "Ordens de Serviço", "Múltiplos usuários", "Relatórios avançados", "Integração bancária", "Suporte prioritário"], featured: true },
  { name: "Empresarial", badge: "Para crescer", price: "R$ 249", period: "/mês", items: ["Tudo do Pro", "Multi-empresa", "API de integração", "Gestor de conta dedicado", "Onboarding personalizado"], featured: false },
];

const testimonials = [
  { text: "Depois que implementamos o sistema da ApexGest, a emissão de notas ficou muito mais rápida. Economizamos horas por semana e eliminamos os erros manuais.", name: "Carlos Mendes", role: "Distribuidora Mendes — Curitiba/PR", stars: 5 },
  { text: "O controle financeiro mudou completamente a visão que eu tinha do meu negócio. Agora sei exatamente o que entra e o que sai, sem precisar de contador para interpretar.", name: "Ana Paula Souza", role: "Auto Peças Souza — São Paulo/SP", stars: 5 },
  { text: "Simples, rápido e barato. Tentei outros sistemas mas todos eram complicados demais. Esse aqui eu aprendi a usar em um dia. Recomendo demais!", name: "Roberto Lima", role: "Lima Materiais de Construção — Florianópolis/SC", stars: 5 },
];

const mvValues = [
  { label: "Missão", icon: "🎯", text: "Prover soluções integradas em gestão, tecnologia e contabilidade que simplifiquem a operação de micro e pequenas empresas, garantindo conformidade fiscal e crescimento sustentável." },
  { label: "Visão", icon: "🔭", text: "Ser a principal referência em consultoria 360º para empresas que buscam transformar processos manuais em operações digitais eficientes e escaláveis." },
  { label: "Valores", icon: "💎", list: ["Conformidade e Precisão", "Segurança da Informação", "Eficiência Operacional", "Transparência e Ética", "Melhoria Contínua"] },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [form, setForm] = useState({ nome: "", whatsapp: "", email: "", segmento: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 40); setShowTop(window.scrollY > 400); };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nome || !form.whatsapp || !form.email) return;
    setSubmitted(true);
  };

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMobileMenu(false); };

  return (
    <>
      <style>{style}</style>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? `${DARK_NAVY}f5` : DARK_NAVY,
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.3)" : "none",
        transition: "all 0.3s", borderBottom: `1px solid rgba(201,168,76,${scrolled ? 0.15 : 0})`
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
          <Logo />
          <div className="hide-mobile" style={{ display: "flex", gap: 32 }}>
            {[["inicio","Início"],["funcionalidades","Funcionalidades"],["beneficios","Benefícios"],["planos","Planos"],["contato","Contato"]].map(([id, label]) => (
              <a key={id} className="nav-link" href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id); }}>{label}</a>
            ))}
          </div>
          <button className="btn-gold hide-mobile" style={{ fontSize: 13, padding: "10px 22px" }} onClick={() => scrollTo("contato")}>
            Teste Grátis 7 Dias →
          </button>
          <button className="hide-mobile" style={{ display: "none" }} />
          {/* Mobile menu btn */}
          <button onClick={() => setMobileMenu(!mobileMenu)} style={{ display: "none", background: "none", border: "none", color: WHITE, fontSize: 26, cursor: "pointer" }}
            className="show-mobile">☰</button>
        </div>
        {mobileMenu && (
          <div style={{ background: DARK_NAVY, padding: "16px 24px 24px", borderTop: `1px solid rgba(255,255,255,0.08)` }}>
            {[["inicio","Início"],["funcionalidades","Funcionalidades"],["beneficios","Benefícios"],["planos","Planos"],["contato","Contato"]].map(([id, label]) => (
              <div key={id} onClick={() => scrollTo(id)} style={{ padding: "12px 0", color: "rgba(255,255,255,0.82)", fontSize: 16, fontWeight: 500, cursor: "pointer", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>{label}</div>
            ))}
            <button className="btn-gold" style={{ width: "100%", marginTop: 16 }} onClick={() => scrollTo("contato")}>Teste Grátis 7 Dias →</button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="inicio" style={{
        background: `linear-gradient(135deg, ${DARK_NAVY} 0%, ${NAVY} 60%, #1f3870 100%)`,
        paddingTop: 140, paddingBottom: 100, position: "relative", overflow: "hidden"
      }}>
        {/* Decorative circles */}
        <div style={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, borderRadius: "50%", background: `${GOLD}08`, border: `1px solid ${GOLD}15` }} />
        <div style={{ position: "absolute", bottom: -60, left: -60, width: 300, height: 300, borderRadius: "50%", background: `${GOLD}06`, border: `1px solid ${GOLD}10` }} />
        <Container>
          <div className="hero-grid" style={{ display: "flex", gap: 60, alignItems: "center" }}>
            {/* Left */}
            <div style={{ flex: 1 }}>
              <div className="badge-pill" style={{ marginBottom: 20 }}>
                ✨ Sistema ERP para Micro e Pequenas Empresas
              </div>
              <h1 style={{ fontFamily: "'Outfit',sans-serif", fontSize: "clamp(32px,4.5vw,52px)", fontWeight: 800, color: WHITE, lineHeight: 1.15, marginBottom: 20 }}>
                Gerencie sua empresa com <span style={{ color: GOLD }}>inteligência</span> e sem complicação
              </h1>
              <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", lineHeight: 1.7, marginBottom: 36, maxWidth: 500 }}>
                O sistema completo para controlar vendas, estoque, financeiro e emissão de notas fiscais — tudo em um só lugar, com simplicidade que qualquer pessoa consegue usar.
              </p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 28 }}>
                <button className="btn-gold" onClick={() => scrollTo("contato")}>🚀 Começar Teste Gratuito</button>
                <button className="btn-outline" onClick={() => scrollTo("contato")}>💬 Falar no WhatsApp</button>
              </div>
              <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                {["✓ Sem cartão de crédito", "✓ 7 dias grátis", "✓ Suporte incluso"].map(t => (
                  <span key={t} style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{t}</span>
                ))}
              </div>
            </div>
            {/* Right — Dashboard mockup */}
            <div style={{ flex: 1, minWidth: 280 }}>
              <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: 20, backdropFilter: "blur(8px)" }}>
                {/* Mockup bar */}
                <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ffbd2e" }} />
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28ca41" }} />
                </div>
                {/* Fake dashboard content */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
                  {[["💰 Faturamento","R$ 48.290","↑ +12%"],["📦 Estoque","843 itens","↑ ok"],["🧾 NF-e emitidas","127","Este mês"],["👥 Clientes","342","Ativos"]].map(([label, val, sub]) => (
                    <div key={label} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 10, padding: "12px 14px" }}>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginBottom: 4 }}>{label}</div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: WHITE, fontFamily: "'Outfit',sans-serif" }}>{val}</div>
                      <div style={{ fontSize: 11, color: GOLD }}>{sub}</div>
                    </div>
                  ))}
                </div>
                {/* Fake chart bars */}
                <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "14px", marginBottom: 10 }}>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginBottom: 10 }}>Evolução de Vendas — 2025</div>
                  <div style={{ display: "flex", gap: 6, alignItems: "flex-end", height: 60 }}>
                    {[40,55,35,70,60,85,75,90,65,80,95,88].map((h, i) => (
                      <div key={i} style={{ flex: 1, height: `${h}%`, background: i === 11 ? GOLD : `rgba(201,168,76,${0.3 + h/200})`, borderRadius: "3px 3px 0 0", transition: "height 0.3s" }} />
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                    {["J","F","M","A","M","J","J","A","S","O","N","D"].map(m => (
                      <div key={m} style={{ flex: 1, fontSize: 8, color: "rgba(255,255,255,0.3)", textAlign: "center" }}>{m}</div>
                    ))}
                  </div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "12px 14px" }}>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginBottom: 8 }}>Últimas NF-e emitidas</div>
                  {[["Cliente Alpha Ltda","R$ 1.240,00","✅"],["Comércio Beta","R$ 890,00","✅"],["Indústria Gama","R$ 3.150,00","⏳"]].map(([n, v, s]) => (
                    <div key={n} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: 11 }}>
                      <span style={{ color: "rgba(255,255,255,0.7)" }}>{n}</span>
                      <span style={{ color: GOLD, fontWeight: 600 }}>{v} {s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── SOCIAL PROOF ── */}
      <section style={{ background: WHITE, padding: "36px 0", borderBottom: "1px solid #E8EDF5" }}>
        <Container>
          <div style={{ textAlign: "center", marginBottom: 20, fontSize: 13, color: TEXT_MUTED, fontWeight: 500, letterSpacing: "0.5px" }}>
            IDEAL PARA EMPRESAS DOS SEGMENTOS
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            {["🏪 Distribuidoras", "🔧 Auto Peças", "🏗️ Material de Construção", "🛠️ Prestadores de Serviço"].map(s => (
              <div key={s} style={{ background: LIGHT_BG, border: "1px solid #E2E8F0", borderRadius: 50, padding: "8px 20px", fontSize: 14, fontWeight: 500, color: NAVY }}>
                {s}
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 20, fontSize: 15, color: TEXT_MUTED }}>
            Mais de <strong style={{ color: NAVY }}>500+ empresas</strong> já transformaram sua gestão com a ApexGest
          </div>
        </Container>
      </section>

      {/* ── FEATURES ── */}
      <Section id="funcionalidades" bg={LIGHT_BG}>
        <Container>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="section-label">Funcionalidades</div>
            <h2 style={{ fontSize: "clamp(26px,3.5vw,38px)", fontWeight: 800, color: NAVY, marginBottom: 14 }}>
              Tudo que sua empresa precisa,<br />em um sistema só
            </h2>
            <div className="gold-divider" />
            <p style={{ marginTop: 20, fontSize: 16, color: TEXT_MUTED, maxWidth: 560, margin: "20px auto 0" }}>
              Administrar uma empresa não precisa ser um desafio. Com o sistema ApexGest, você tem controle total das áreas críticas do seu negócio.
            </p>
          </div>
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
            {features.map(f => (
              <div key={f.title} className="feature-card">
                <div style={{ fontSize: 36, marginBottom: 14 }}>{f.icon}</div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: NAVY, marginBottom: 10, fontFamily: "'Outfit',sans-serif" }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: TEXT_MUTED, lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ── BENEFITS ── */}
      <Section id="beneficios" bg={NAVY}>
        <Container>
          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div>
              <div className="section-label" style={{ color: GOLD }}>Por que escolher</div>
              <h2 style={{ fontSize: "clamp(26px,3vw,38px)", fontWeight: 800, color: WHITE, marginBottom: 20, lineHeight: 1.2 }}>
                Por que a ApexGest é a escolha certa para sua empresa?
              </h2>
              <div className="gold-divider left" />
              <p style={{ marginTop: 22, fontSize: 15, color: "rgba(255,255,255,0.7)", lineHeight: 1.75 }}>
                Não somos apenas um software. Somos parceiros estratégicos que unem conhecimento contábil à expertise técnica em ERP e infraestrutura organizacional.
              </p>
              <button className="btn-gold" style={{ marginTop: 32 }} onClick={() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })}>
                Quero experimentar grátis →
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {benefits.map(b => (
                <div key={b} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{ width: 24, height: 24, borderRadius: "50%", background: `${GOLD}22`, border: `1.5px solid ${GOLD}`, color: GOLD, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>✓</div>
                  <p style={{ fontSize: 15, color: "rgba(255,255,255,0.82)", lineHeight: 1.55 }}>{b}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ── SOBRE / MVV ── */}
      <Section id="sobre" bg={WHITE}>
        <Container>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-label">Quem somos</div>
            <h2 style={{ fontSize: "clamp(26px,3.5vw,38px)", fontWeight: 800, color: NAVY }}>
              Conheça a ApexGest
            </h2>
            <div className="gold-divider" />
          </div>
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {mvValues.map(v => (
              <div key={v.label} style={{ background: LIGHT_BG, borderRadius: 16, padding: "28px 24px", borderTop: `4px solid ${GOLD}` }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{v.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: NAVY, marginBottom: 12, fontFamily: "'Outfit',sans-serif" }}>{v.label}</h3>
                {v.text && <p style={{ fontSize: 14, color: TEXT_MUTED, lineHeight: 1.7 }}>{v.text}</p>}
                {v.list && <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                  {v.list.map(item => (
                    <li key={item} style={{ fontSize: 14, color: TEXT_MUTED, display: "flex", gap: 8, alignItems: "center" }}>
                      <span style={{ color: GOLD, fontWeight: 700 }}>•</span> {item}
                    </li>
                  ))}
                </ul>}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ── PRICING ── */}
      <Section id="planos" bg={LIGHT_BG}>
        <Container>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-label">Planos e Preços</div>
            <h2 style={{ fontSize: "clamp(26px,3.5vw,38px)", fontWeight: 800, color: NAVY, marginBottom: 10 }}>
              Escolha o plano ideal para sua empresa
            </h2>
            <div className="gold-divider" />
            <p style={{ marginTop: 18, fontSize: 15, color: TEXT_MUTED }}>Comece grátis por 7 dias. Sem cartão de crédito.</p>
          </div>
          <div className="grid-pricing" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22, alignItems: "start" }}>
            {plans.map(p => (
              <div key={p.name} className={`pricing-card${p.featured ? " featured" : ""}`} style={p.featured ? { transform: "scale(1.03)", zIndex: 2 } : {}}>
                <div style={{ marginBottom: 20 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, background: p.featured ? `${GOLD}22` : "#E8EDF5", color: p.featured ? GOLD : TEXT_MUTED, borderRadius: 50, padding: "4px 12px", letterSpacing: "0.5px" }}>
                    {p.badge}
                  </span>
                  {p.featured && <span style={{ marginLeft: 8, fontSize: 11, background: GOLD, color: DARK_NAVY, borderRadius: 50, padding: "3px 10px", fontWeight: 700 }}>⭐ Popular</span>}
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: p.featured ? WHITE : NAVY, fontFamily: "'Outfit',sans-serif", marginBottom: 4 }}>{p.name}</h3>
                <div style={{ marginBottom: 24 }}>
                  <span style={{ fontSize: 38, fontWeight: 800, color: p.featured ? GOLD : NAVY, fontFamily: "'Outfit',sans-serif" }}>{p.price}</span>
                  <span style={{ fontSize: 14, color: p.featured ? "rgba(255,255,255,0.6)" : TEXT_MUTED }}>{p.period}</span>
                </div>
                <div style={{ borderTop: `1px solid ${p.featured ? "rgba(255,255,255,0.15)" : "#E2E8F0"}`, paddingTop: 20, marginBottom: 28 }}>
                  {p.items.map(item => (
                    <div key={item} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
                      <span style={{ color: p.featured ? GOLD : GREEN_WA, fontSize: 15 }}>✓</span>
                      <span style={{ fontSize: 14, color: p.featured ? "rgba(255,255,255,0.82)" : TEXT_MUTED }}>{item}</span>
                    </div>
                  ))}
                </div>
                <button className={p.featured ? "btn-gold" : "btn-outline"} style={{ width: "100%", ...(p.featured ? {} : { color: NAVY, borderColor: `${NAVY}60` }) }}
                  onClick={() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })}>
                  {p.featured ? "Começar Agora →" : "Testar Grátis"}
                </button>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 24, fontSize: 13, color: TEXT_MUTED }}>
            Todos os planos incluem 7 dias de teste grátis. Cancele quando quiser, sem multa.
          </p>
        </Container>
      </Section>

      {/* ── TESTIMONIALS ── */}
      <Section id="depoimentos" bg={WHITE}>
        <Container>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-label">Depoimentos</div>
            <h2 style={{ fontSize: "clamp(26px,3.5vw,38px)", fontWeight: 800, color: NAVY }}>
              O que nossos clientes dizem
            </h2>
            <div className="gold-divider" />
          </div>
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
            {testimonials.map(t => (
              <div key={t.name} className="testimonial-card">
                <div style={{ color: GOLD, fontSize: 28, marginBottom: 10, fontFamily: "'Outfit',sans-serif", lineHeight: 1 }}>"</div>
                <p style={{ fontSize: 14, color: TEXT_MUTED, lineHeight: 1.7, marginBottom: 20, fontStyle: "italic" }}>{t.text}</p>
                <div style={{ borderTop: "1px solid #E8EDF5", paddingTop: 16, display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: `${NAVY}15`, border: `2px solid ${GOLD}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, color: NAVY, fontFamily: "'Outfit',sans-serif" }}>
                    {t.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: NAVY }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: TEXT_MUTED }}>{t.role}</div>
                    <div style={{ fontSize: 12, color: GOLD, marginTop: 2 }}>{"⭐".repeat(t.stars)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ── CTA / FORM ── */}
      <Section id="contato" bg={DARK_NAVY} extraStyle={{ position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -100, right: -100, width: 500, height: 500, borderRadius: "50%", background: `${GOLD}06` }} />
        <Container>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div className="section-label" style={{ color: GOLD }}>Comece Agora</div>
            <h2 style={{ fontSize: "clamp(28px,3.5vw,44px)", fontWeight: 800, color: WHITE, marginBottom: 14 }}>
              Pronto para transformar a<br />gestão da sua empresa?
            </h2>
            <div className="gold-divider" />
            <p style={{ marginTop: 18, fontSize: 16, color: "rgba(255,255,255,0.7)" }}>
              Teste 7 dias grátis. Sem burocracia. Sem cartão de crédito.
            </p>
          </div>

          <div style={{ maxWidth: 480, margin: "0 auto" }}>
            {!submitted ? (
              <form onSubmit={handleSubmit} style={{ background: WHITE, borderRadius: 20, padding: "36px 32px", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 600, color: NAVY, marginBottom: 6, display: "block" }}>Nome completo *</label>
                    <input className="form-input" placeholder="Seu nome" value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} required />
                  </div>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 600, color: NAVY, marginBottom: 6, display: "block" }}>WhatsApp *</label>
                    <input className="form-input" placeholder="(xx) xxxxx-xxxx" value={form.whatsapp} onChange={e => setForm({ ...form, whatsapp: e.target.value })} required />
                  </div>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 600, color: NAVY, marginBottom: 6, display: "block" }}>E-mail *</label>
                    <input className="form-input" type="email" placeholder="seu@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 600, color: NAVY, marginBottom: 6, display: "block" }}>Segmento da empresa</label>
                    <select className="form-input form-select" value={form.segmento} onChange={e => setForm({ ...form, segmento: e.target.value })}>
                      <option value="">Selecione seu segmento...</option>
                      <option>Distribuidora</option>
                      <option>Auto Peças</option>
                      <option>Material de Construção</option>
                      <option>Prestador de Serviços</option>
                      <option>Outro</option>
                    </select>
                  </div>
                  <button className="btn-gold" type="submit" style={{ width: "100%", padding: "15px", fontSize: 16, marginTop: 6 }}>
                    QUERO TESTAR GRÁTIS →
                  </button>
                  <p style={{ textAlign: "center", fontSize: 12, color: TEXT_MUTED, marginTop: 4 }}>
                    🔒 Seus dados estão protegidos. Sem spam.
                  </p>
                </div>
              </form>
            ) : (
              <div style={{ background: WHITE, borderRadius: 20, padding: "48px 32px", boxShadow: "0 20px 60px rgba(0,0,0,0.3)", textAlign: "center" }}>
                <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontFamily: "'Outfit',sans-serif", fontSize: 22, fontWeight: 700, color: NAVY, marginBottom: 12 }}>
                  Perfeito, {form.nome.split(" ")[0]}!
                </h3>
                <p style={{ fontSize: 15, color: TEXT_MUTED, lineHeight: 1.65 }}>
                  Entraremos em contato em breve pelo seu WhatsApp.<br />
                  Você também será redirecionado para começar seu teste gratuito.
                </p>
              </div>
            )}

            <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
              <button className="btn-wa" style={{ flex: 1, justifyContent: "center", display: "flex", gap: 8, alignItems: "center" }}>
                📱 Falar no WhatsApp
              </button>
              <button className="btn-outline" style={{ flex: 1 }}>
                ✉️ Enviar E-mail
              </button>
            </div>
          </div>
        </Container>
      </Section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#07111F", padding: "48px 0 28px", borderTop: `3px solid ${GOLD}` }}>
        <Container>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 32, marginBottom: 40 }}>
            <div>
              <Logo />
              <p style={{ marginTop: 14, fontSize: 13, color: "rgba(255,255,255,0.45)", maxWidth: 260, lineHeight: 1.65 }}>
                Parceira Oficial de Soluções ERP. Transformando micro e pequenas empresas com tecnologia acessível.
              </p>
            </div>
            <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: GOLD, marginBottom: 14, letterSpacing: "1px" }}>NAVEGAÇÃO</div>
                {[["inicio","Início"],["funcionalidades","Funcionalidades"],["planos","Planos"],["contato","Contato"]].map(([id, label]) => (
                  <div key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
                    style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = WHITE} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.5)"}>
                    {label}
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: GOLD, marginBottom: 14, letterSpacing: "1px" }}>CONTATO</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 8 }}>📱 (xx) xxxxx-xxxx</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 8 }}>✉️ contato@apexgest.com.br</div>
                <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                  {["📸", "💼", "💬"].map(icon => (
                    <div key={icon} style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, cursor: "pointer" }}>{icon}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>© 2025 ApexGest Soluções Empresariais. Todos os direitos reservados.</p>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>CNPJ: XX.XXX.XXX/0001-XX</p>
          </div>
        </Container>
      </footer>

      {/* ── FLOATING WA BUTTON ── */}
      <button className="wa-float">
        💬 Falar Agora
      </button>

      {/* ── BACK TO TOP ── */}
      {showTop && (
        <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          ↑
        </button>
      )}
    </>
  );
}
