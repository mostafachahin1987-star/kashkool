"use client";

import { useMemo, useState } from "react";

const WHATSAPP_NUMBER = "201000000000"; // غيّر الرقم هنا لاحقاً (كود مصر + الرقم بدون الصفر الأول)
const categories = [
  { id: "home", title: "أدوات منزلية ومطبخ", icon: "🏡", note: "كل اللي يسهّل يومك" },
  { id: "care", title: "العناية بالبشرة والشخصية", icon: "✨", note: "اهتمامك بنفسك يستاهل" },
  { id: "drinks", title: "المشروبات والقهوة", icon: "☕", note: "مزاجك يبدأ من هنا" },
];
const products = [
  { id: 1, name: "سيرم إيفا فيتامين C 15%", price: 180, description: "للنضارة والتفتيح", category: "care", icon: "🧴" },
  { id: 2, name: "سيرم إيفا نياسيناميد", price: 170, description: "للمسام والبشرة الصافية", category: "care", icon: "🌿" },
  { id: 3, name: "سيرم إيفا فيتامين A", price: 175, description: "للعناية بالبشرة ومقاومة التجاعيد", category: "care", icon: "🧡" },
  { id: 4, name: "بن عربي فاخر", price: 250, description: "قهوة بطعم غني وريحتها تحفة", category: "drinks", icon: "☕" },
  { id: 5, name: "طقم مجات قهوة", price: 350, description: "لمّة القهوة تبقى أحلى", category: "drinks", icon: "🍵" },
  { id: 6, name: "منظم مطبخ", price: 220, description: "رتّب مطبخك واستغل كل مساحة", category: "home", icon: "🧺" },
];
const money = (value: number) => new Intl.NumberFormat("ar-EG").format(value) + " جنيه";
function whatsappUrl(message: string) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}
export default function Home() {
  const [active, setActive] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const visible = useMemo(() => products.filter(p => (active === "all" || p.category === active) && (p.name + p.description).includes(search.trim())), [active, search]);
  const cartProducts = products.filter(p => cart.includes(p.id));
  const orderText = cartProducts.length ? "مرحباً كشكول، عايز أطلب:\n" + cartProducts.map(p => "• " + p.name + " - " + money(p.price)).join("\n") + "\nالإجمالي: " + money(cartProducts.reduce((s,p)=>s+p.price,0)) : "مرحباً كشكول، عايز أعرف تفاصيل المنتجات والعروض.";
  return (
    <>
      <div className="topbar">🚚 توصيل لحد باب البيت | الدفع عند الاستلام | أهلاً بيك في كشكول</div>
      <header className="site-header">
        <a className="logo" href="#home" aria-label="كشكول الرئيسية">كشكول<span>KASHKOOL</span></a>
        <nav className="nav-links" aria-label="القائمة الرئيسية">
          <a href="#home">الرئيسية</a><a href="#home-categories">أدوات منزلية</a><a href="#products">عناية</a><a href="#products">مشروبات</a><a href="#contact">تواصل معنا</a>
        </nav>
        <a className="header-whatsapp" href={whatsappUrl("مرحباً كشكول، محتاج مساعدة في الطلب.")} target="_blank" rel="noreferrer">اطلب واتساب <span>↗</span></a>
      </header>
      <main id="home">
        <section className="hero wrap">
          <div className="hero-copy">
            <span className="hero-badge">🔥 خصم حتى 40%</span>
            <p className="eyebrow">كل اللي بتحبه في مكان واحد</p>
            <h1>كشكول - كل حاجة<br/><em>في مكان واحد</em></h1>
            <p className="hero-subtitle">أدوات منزلية - عناية - مشروبات</p>
            <p className="hero-description">اختيارات حلوة ليومك، وأسعار مناسبة، وطلبك يوصلك لحد البيت بكل سهولة.</p>
            <a className="primary-btn" href="#products">تسوق الآن <span>←</span></a>
          </div>
          <div className="hero-art" aria-label="منتجات كشكول"><div className="art-circle"></div><div className="art-card art-one">🧴<small>عناية</small></div><div className="art-card art-two">☕<small>قهوة</small></div><div className="art-card art-three">🏡<small>للبيت</small></div><div className="art-spark">✦</div></div>
          <div className="hero-bottom-note">اختار اللي محتاجه… والباقي علينا 💛</div>
        </section>

        <section className="section wrap" id="home-categories">
          <div className="section-heading"><div><span className="eyebrow">لفّة سريعة</span><h2>تسوق حسب القسم</h2></div><p>كل احتياجاتك متقسمة عشان تلاقيها أسرع</p></div>
          <div className="category-grid">{categories.map((c,i)=><button className={"category-card category-"+i} key={c.id} onClick={()=>{setActive(c.id);document.getElementById("products")?.scrollIntoView({behavior:"smooth"});}}><span className="category-icon">{c.icon}</span><span className="category-title">{c.title}</span><span className="category-note">{c.note}</span><span className="category-arrow">←</span></button>)}</div>
        </section>

        <section className="section products-section" id="products">
          <div className="wrap">
            <div className="section-heading"><div><span className="eyebrow">اختيارات الناس</span><h2>الأكثر مبيعاً</h2></div><p>منتجات مختارة عشان يومك يبقى أسهل وأحلى</p></div>
            <div className="product-tools"><div className="filters"><button className={active==="all"?"filter active":"filter"} onClick={()=>setActive("all")}>كل المنتجات</button>{categories.map(c=><button key={c.id} className={active===c.id?"filter active":"filter"} onClick={()=>setActive(c.id)}>{c.title}</button>)}</div><input aria-label="ابحث عن منتج" value={search} onChange={e=>setSearch(e.target.value)} placeholder="دور على منتج..." /></div>
            <div className="product-grid">{visible.map((p,i)=><article className="product-card" key={p.id}><div className={"product-visual visual-"+i}><span>{p.icon}</span><small>كشكول اختارلك</small></div><div className="product-info"><span className="product-category">{categories.find(c=>c.id===p.category)?.title}</span><h3>{p.name}</h3><p>{p.description}</p><div className="product-buy"><strong>{money(p.price)}</strong><button onClick={()=>setCart(old=>old.includes(p.id)?old.filter(id=>id!==p.id):[...old,p.id])} className={cart.includes(p.id)?"add-btn added":"add-btn"}>{cart.includes(p.id)?"اتضاف للسلة ✓":"أضف للسلة +"}</button></div><a className="product-whatsapp" href={whatsappUrl("مرحباً كشكول، عايز أطلب "+p.name+" بسعر "+money(p.price))} target="_blank" rel="noreferrer">اطلب واتساب <span>↗</span></a></div></article>)}</div>
            {visible.length===0&&<p className="empty-state">ملقيناش المنتج ده، جرّب كلمة تانية 🌿</p>}
            {cart.length>0&&<div className="cart-bar"><span>في السلة {cart.length} منتجات</span><strong>{money(cartProducts.reduce((s,p)=>s+p.price,0))}</strong><a href={whatsappUrl(orderText)} target="_blank" rel="noreferrer">كمّل طلبك على واتساب ↗</a></div>}
          </div>
        </section>

        <section className="section wrap why-section">
          <div className="section-heading"><div><span className="eyebrow">ليه كشكول؟</span><h2>طلبك معانا أسهل 💚</h2></div><p>بنحاول نخلي تجربة الشراء مريحة من أول اختيار لحد الاستلام</p></div>
          <div className="why-grid"><div className="why-card"><span>🚚</span><h3>شحن سريع</h3><p>طلبك لحد باب البيت</p></div><div className="why-card"><span>💵</span><h3>الدفع عند الاستلام</h3><p>ادفع لما طلبك يوصلك</p></div><div className="why-card"><span>✅</span><h3>منتجات أصلية</h3><p>اختيارات نهتم بجودتها</p></div><div className="why-card"><span>💬</span><h3>دعم واتساب</h3><p>إحنا معاك لو عندك أي سؤال</p></div></div>
        </section>
      </main>
      <footer className="footer" id="contact"><div className="wrap footer-inner"><div><a className="logo footer-logo" href="#home">كشكول<span>KASHKOOL</span></a><p>كل حاجة محتاجها… في مكان واحد.</p></div><div className="footer-contact"><h3>خلّينا على تواصل</h3><p>للطلب والاستفسار ابعتلنا على واتساب</p><a href={whatsappUrl("مرحباً كشكول، عندي استفسار.")} target="_blank" rel="noreferrer">01000000000 · تواصل واتساب ↗</a><small>رقم مؤقت، هيتغير لرقمك لما تبعته.</small></div><div className="footer-copy">© {new Date().getFullYear()} كشكول Kashkool<br/>كل الحقوق محفوظة</div></div></footer>
      <a className="floating-whatsapp" href={whatsappUrl("مرحباً كشكول، محتاج مساعدة.")} target="_blank" rel="noreferrer" aria-label="تواصل مع كشكول على واتساب"><span>◉</span><b>واتساب</b></a>
    </>
  );
}
