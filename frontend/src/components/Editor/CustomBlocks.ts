export function getCustomBlocks() {
  return [
    {
      id: 'hero-section',
      label: '🏠 قسم البطل',
      category: 'أقسام',
      content: `
        <section style="background:linear-gradient(135deg,#6366f1,#8b5cf6);padding:80px 20px;text-align:center;color:#fff;font-family:Tajawal,Arial,sans-serif" dir="rtl">
          <h1 style="font-size:2.5rem;font-weight:800;margin-bottom:1rem">عنوان رئيسي جذاب</h1>
          <p style="font-size:1.15rem;margin-bottom:2rem;opacity:0.9">وصف مختصر وجذاب لمنتجك أو عرضك الخاص</p>
          <a href="#" style="background:#fff;color:#6366f1;padding:14px 40px;border-radius:50px;font-weight:700;text-decoration:none;font-size:1.1rem;display:inline-block">اشتري الآن</a>
        </section>`,
    },
    {
      id: 'product-card',
      label: '🛍️ بطاقة منتج',
      category: 'منتجات',
      content: `
        <div style="border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;max-width:300px;font-family:Tajawal,Arial,sans-serif" dir="rtl">
          <img src="https://placehold.co/300x200/6366f1/fff?text=✨" style="width:100%;height:200px;object-fit:cover" />
          <div style="padding:16px">
            <h3 style="font-size:1.1rem;font-weight:700;margin-bottom:8px">اسم المنتج</h3>
            <p style="color:#6b7280;font-size:0.9rem;margin-bottom:12px">وصف مختصر للمنتج</p>
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:1.3rem;font-weight:700;color:#6366f1">299 ريال</span>
              <a href="#" style="background:#6366f1;color:#fff;padding:8px 20px;border-radius:8px;text-decoration:none;font-weight:600">أضف للسلة</a>
            </div>
          </div>
        </div>`,
    },
    {
      id: 'countdown-timer',
      label: '⏱️ عداد تنازلي',
      category: 'عناصر',
      content: `
        <div style="background:#1f2937;color:#fff;padding:30px;text-align:center;border-radius:12px;font-family:Tajawal,Arial,sans-serif" dir="rtl">
          <h3 style="margin-bottom:15px;font-size:1.2rem">ينتهي العرض خلال:</h3>
          <div style="display:flex;justify-content:center;gap:16px">
            <div style="text-align:center"><div style="font-size:2.5rem;font-weight:700;background:#374151;padding:10px 20px;border-radius:8px;min-width:70px">23</div><div style="font-size:0.8rem;margin-top:5px;color:#9ca3af">ساعة</div></div>
            <div style="font-size:2.5rem;font-weight:700;align-self:flex-start;padding-top:10px">:</div>
            <div style="text-align:center"><div style="font-size:2.5rem;font-weight:700;background:#374151;padding:10px 20px;border-radius:8px;min-width:70px">59</div><div style="font-size:0.8rem;margin-top:5px;color:#9ca3af">دقيقة</div></div>
            <div style="font-size:2.5rem;font-weight:700;align-self:flex-start;padding-top:10px">:</div>
            <div style="text-align:center"><div style="font-size:2.5rem;font-weight:700;background:#374151;padding:10px 20px;border-radius:8px;min-width:70px">59</div><div style="font-size:0.8rem;margin-top:5px;color:#9ca3af">ثانية</div></div>
          </div>
        </div>`,
    },
    {
      id: 'testimonials',
      label: '💬 آراء العملاء',
      category: 'أقسام',
      content: `
        <section style="padding:60px 20px;background:#f9fafb;font-family:Tajawal,Arial,sans-serif" dir="rtl">
          <h2 style="text-align:center;font-size:1.8rem;font-weight:700;margin-bottom:40px;color:#111">ماذا يقول عملاؤنا</h2>
          <div style="display:flex;gap:20px;flex-wrap:wrap;justify-content:center">
            <div style="background:#fff;padding:24px;border-radius:12px;max-width:280px;box-shadow:0 1px 3px rgba(0,0,0,0.1)">
              <p style="color:#374151;margin-bottom:16px;font-size:0.95rem">"منتج رائع وجودة ممتازة، أنصح به بشدة!"</p>
              <div style="display:flex;align-items:center;gap:10px">
                <div style="width:40px;height:40px;background:#e5e7eb;border-radius:50%"></div>
                <div><div style="font-weight:700;color:#111">أحمد محمد</div><div style="font-size:0.8rem;color:#9ca3af">عميل مميز</div></div>
              </div>
            </div>
            <div style="background:#fff;padding:24px;border-radius:12px;max-width:280px;box-shadow:0 1px 3px rgba(0,0,0,0.1)">
              <p style="color:#374151;margin-bottom:16px;font-size:0.95rem">"خدمة ممتازة وتوصيل سريع، شكراً لكم!"</p>
              <div style="display:flex;align-items:center;gap:10px">
                <div style="width:40px;height:40px;background:#e5e7eb;border-radius:50%"></div>
                <div><div style="font-weight:700;color:#111">سارة علي</div><div style="font-size:0.8rem;color:#9ca3af">عميل مميز</div></div>
              </div>
            </div>
          </div>
        </section>`,
    },
    {
      id: 'features-grid',
      label: '⭐ مميزات المنتج',
      category: 'أقسام',
      content: `
        <section style="padding:60px 20px;font-family:Tajawal,Arial,sans-serif" dir="rtl">
          <h2 style="text-align:center;font-size:1.8rem;font-weight:700;margin-bottom:40px">لماذا تختارنا؟</h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:24px;max-width:800px;margin:0 auto">
            <div style="text-align:center;padding:24px;border:1px solid #e5e7eb;border-radius:12px">
              <div style="font-size:2.5rem;margin-bottom:12px">✅</div>
              <h3 style="font-weight:700;margin-bottom:8px">جودة ممتازة</h3>
              <p style="color:#6b7280;font-size:0.9rem">نضمن أعلى معايير الجودة</p>
            </div>
            <div style="text-align:center;padding:24px;border:1px solid #e5e7eb;border-radius:12px">
              <div style="font-size:2.5rem;margin-bottom:12px">🚚</div>
              <h3 style="font-weight:700;margin-bottom:8px">شحن سريع</h3>
              <p style="color:#6b7280;font-size:0.9rem">توصيل خلال 24-48 ساعة</p>
            </div>
            <div style="text-align:center;padding:24px;border:1px solid #e5e7eb;border-radius:12px">
              <div style="font-size:2.5rem;margin-bottom:12px">💰</div>
              <h3 style="font-weight:700;margin-bottom:8px">ضمان الاسترجاع</h3>
              <p style="color:#6b7280;font-size:0.9rem">استرجاع مجاني 30 يوم</p>
            </div>
          </div>
        </section>`,
    },
    {
      id: 'cta-section',
      label: '📢 دعوة للإجراء',
      category: 'عناصر',
      content: `
        <section style="padding:60px 20px;text-align:center;background:linear-gradient(135deg,#1e1b4b,#312e81);color:#fff;border-radius:12px;font-family:Tajawal,Arial,sans-serif" dir="rtl">
          <h2 style="font-size:2rem;font-weight:700;margin-bottom:16px">خصم 30% لفترة محدودة!</h2>
          <p style="color:rgba(255,255,255,0.8);margin-bottom:24px;font-size:1.1rem">لا تفوّت هذا العرض الحصري</p>
          <a href="#" style="background:#f43f5e;color:#fff;padding:16px 50px;border-radius:50px;font-weight:700;text-decoration:none;font-size:1.1rem;display:inline-block">اشتري الآن ووفّر 30%</a>
        </section>`,
    },
    {
      id: 'lead-form',
      label: '📋 نموذج بيانات',
      category: 'نماذج',
      content: `
        <section style="padding:60px 20px;background:#f3f4f6;font-family:Tajawal,Arial,sans-serif" dir="rtl">
          <div style="max-width:480px;margin:0 auto;background:#fff;padding:40px;border-radius:16px;box-shadow:0 4px 6px rgba(0,0,0,0.05)">
            <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:8px;text-align:center">سجّل اهتمامك الآن</h2>
            <p style="text-align:center;color:#6b7280;margin-bottom:24px">سنتواصل معك بأفضل العروض</p>
            <div style="margin-bottom:14px"><input type="text" placeholder="الاسم الكامل" style="width:100%;border:1px solid #e5e7eb;border-radius:8px;padding:12px 16px;font-size:1rem;font-family:Tajawal;box-sizing:border-box" /></div>
            <div style="margin-bottom:14px"><input type="tel" placeholder="رقم الجوال" style="width:100%;border:1px solid #e5e7eb;border-radius:8px;padding:12px 16px;font-size:1rem;font-family:Tajawal;box-sizing:border-box" dir="ltr" /></div>
            <button style="width:100%;background:#6366f1;color:#fff;border:none;padding:14px;border-radius:8px;font-size:1rem;font-weight:700;font-family:Tajawal;cursor:pointer">أرسل بياناتك</button>
          </div>
        </section>`,
    },
  ]
}
