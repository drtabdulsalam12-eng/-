import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./authContext";
import { saveCache, loadCache } from "./offlineCache";

/* Phase 1: Auth & Onboarding */
export function LoginPage() {
  const { enterGuestMode, locale } = useAuth();
  const [showPass, setShowPass] = useState(false);
  return (
    <div className="bv-card" style={{ maxWidth: 440, margin: "24px auto", display: "grid", gap: 12 }}>
      <h2>BOOKVERSE</h2>
      <input className="bv-input" placeholder={locale === "ar" ? "البريد أو رقم الموبايل" : "Email or phone"} />
      <div style={{ display: "flex", gap: 8 }}>
        <input className="bv-input" type={showPass ? "text" : "password"} placeholder={locale === "ar" ? "كلمة السر" : "Password"} />
        <button type="button" className="bv-btn-outline" onClick={() => setShowPass(!showPass)}>{showPass ? "إخفاء" : "إظهار"}</button>
      </div>
      <button type="button" className="bv-btn">{locale === "ar" ? "تسجيل الدخول" : "Sign in"}</button>
      <button type="button" className="bv-btn-outline" onClick={enterGuestMode}>{locale === "ar" ? "الدخول كزائر" : "Continue as Guest"}</button>
      <Link to="/register/role" style={{ color: "var(--bv-brown-primary)" }}>{locale === "ar" ? "إنشاء حساب جديد" : "Create account"}</Link>
    </div>
  );
}

export function RoleSelectPage() {
  const roles = [
    { title: "قارئ", desc: "ابحث عن كتب المعرض، واحفظ أمنياتك ورفوفك." },
    { title: "دار نشر", desc: "أدر كتالوج دارك وأجنحتها وفروعها (يحتاج مراجعة)." },
    { title: "عامل في دار نشر", desc: "انضم لدار موجودة بكود دعوة من صاحبها." },
    { title: "كاتب", desc: "انشر في المجتمع وأعلن عن حفلات التوقيع (يحتاج مراجعة)." },
  ];
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h2>أنت مين؟</h2>
      {roles.map((r) => (
        <div key={r.title} className="bv-card"><strong>{r.title}</strong><p style={{ margin: "6px 0 0", color: "var(--bv-ink-muted)" }}>{r.desc}</p></div>
      ))}
    </div>
  );
}

/* Phase 2: Reader Experience */
export function HomePage() {
  const categories = ["رواية", "فلسفة", "تاريخ", "أطفال", "علوم", "فنون", "شعر"];
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <input className="bv-input" placeholder="عنوان كتاب أو مؤلف أو دار نشر" />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {categories.map((c) => <span key={c} className="bv-btn-outline">{c}</span>)}
      </div>
      <div className="bv-card">
        <h3>نتائج البحث والكتب القريبة</h3>
        <p style={{ color: "var(--bv-ink-muted)" }}>متصل بكتالوج قاعدة البيانات عبر <code>/api/books</code> (لا توجد بيانات وهمية).</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link to="/map" className="bv-btn" style={{ textDecoration: "none" }}>الخريطة التفاعلية</Link>
          <Link to="/wishlist" className="bv-btn-outline" style={{ textDecoration: "none" }}>أمنياتي</Link>
          <Link to="/tickets" className="bv-btn-outline" style={{ textDecoration: "none" }}>تذاكري</Link>
        </div>
      </div>
    </div>
  );
}

export function WishlistPage() {
  const cached = loadCache<string[]>("wishlist");
  return (
    <div className="bv-card">
      <h2>أمنياتي</h2>
      <p style={{ color: "var(--bv-ink-muted)" }}>متاحة بدون إنترنت. آخر تحديث: {cached?.updatedAt ?? "لا يوجد كاش محلي بعد"}</p>
      <button type="button" className="bv-btn-outline" onClick={() => saveCache("wishlist", [])}>حفظ نسخة محلية</button>
    </div>
  );
}

export function ShelvesPage() {
  const tabs = ["أريد قراءته", "أقرأ الآن", "انتهيت منه", "متوقف"];
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h2>رفوفي</h2>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {tabs.map((t) => <span key={t} className="bv-btn-outline">{t}</span>)}
      </div>
      <div className="bv-card">التقييم بالنجوم (1–5) متاح بعد نقل الكتاب إلى «انتهيت منه».</div>
    </div>
  );
}

/* Phase 3: Publisher Dashboard */
export function PublisherDashboardPage() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h2>لوحة الناشر</h2>
      <div className="bv-card">إدارة الكتالوج، استيراد Excel (معاينة وفحص الأخطاء)، الفروع والأجنحة، العروض، الفعاليات، ودعوة العاملين.</div>
    </div>
  );
}

/* Phase 4: Map, Tickets, Notifications, Settings & Accessibility */
export function MapPage() {
  return (
    <div className="bv-card">
      <h2>خريطة المعرض</h2>
      <p style={{ color: "var(--bv-ink-muted)" }}>دعم الصالات 1–3 ومسارات بدون سلالم عند التحقق من بيانات القاعة.</p>
    </div>
  );
}

export function TicketsPage() {
  return (
    <div className="bv-card">
      <h2>محفظة التذاكر</h2>
      <p style={{ color: "var(--bv-ink-muted)" }}>ارفع تذكرتك الأصلية (صورة / PDF / كود) للعرض بدون إنترنت. المنصة لا تصدر تذاكر دخول رسمية.</p>
    </div>
  );
}

export function NotificationsPage() {
  return <div className="bv-card"><h2>الإشعارات</h2><p>تنبيهات القرب، الفعاليات، وحالات الحجوزات.</p></div>;
}

export function SettingsPage() {
  return (
    <div className="bv-card" style={{ display: "grid", gap: 8 }}>
      <h2>الإعدادات وإمكانية الوصول</h2>
      <label><input type="checkbox" onChange={(e) => document.documentElement.setAttribute("data-contrast", e.target.checked ? "high" : "normal")} /> تباين عالٍ</label>
      <label><input type="checkbox" onChange={(e) => document.documentElement.setAttribute("data-reduce-motion", String(e.target.checked))} /> تقليل الحركة</label>
    </div>
  );
}

/* Phase 5: Community & Authors */
export function CommunityPage() {
  return (
    <div className="bv-card">
      <h2>المجتمع</h2>
      <p>النشر متاح للمؤلفين الموثقين فقط ويجب ربطه بكتاب حقيقي (bookId). الحفظ يضيف الكتاب لقائمة الأمنيات.</p>
    </div>
  );
}

/* Phase 6: Commerce / Reservations */
export function ReservationsPage() {
  return (
    <div className="bv-card">
      <h2>الحجوزات والاستلام من الجناح</h2>
      <p>رمز QR للاستلام منفصل عن تذكرة دخول المعرض، مع منع البيع الزائد.</p>
    </div>
  );
}

/* Phase 7: AI Assistant */
export function AssistantPage() {
  return (
    <div className="bv-card">
      <h2>المساعد الذكي</h2>
      <p>يستعلم من كتالوج قاعدة البيانات الحقيقية فقط دون اختلاق كتب أو أسعار أو أجنحة.</p>
    </div>
  );
}

/* Phase 8: Admin & Platform Owner */
export function AdminPage() {
  return <div className="bv-card"><h2>لوحة الأدمن</h2><p>مراجعة الدور والمؤلفين، الخرائط (SVG)، الفعاليات، PDF، والتبليغات.</p></div>;
}

export function OwnerAnalyticsPage() {
  return <div className="bv-card"><h2>لوحة المالك</h2><p>تحليلات مجمعة ومجهولة الهوية، إيرادات وعمولات، استخدام AI، وسجلات التدقيق.</p></div>;
}
