# YUI Library 🚀

مكتبة واجهات مستخدم (UI) عصرية وشاملة تدعم **Vanilla JS** و **React**. تم تصميمها لتكون خفيفة، قابلة للتخصيص، وجاهزة للإنتاج.

**المطور:** يوسف خميس

---

## 📦 التوزيع والاستخدام

### 1. Vanilla JS (عبر CDN)
استخدم YUI مباشرة في ملفات HTML الخاصة بك.
> **ملاحظة:** نسخة الـ CDN تدعم فقط عناصر CSS و JavaScript الأساسية.

```html
<!-- الأنماط (CSS) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/yk445kauod-coder/yui-library@main/dist/yui.css">

<!-- المحرك (JS) -->
<script src="https://cdn.jsdelivr.net/gh/yk445kauod-coder/yui-library@main/dist/yui.js"></script>

<script>
  // التحكم في الثيم
  YUI.setTheme('dark');
</script>
```

### 2. React (عبر npm)
> **ملاحظة:** React غير مدعوم عبر CDN، يجب التثبيت عبر npm.

```bash
npm install yui-library
```

```jsx
import { Button, Card } from 'yui-library';

function App() {
  return (
    <Card variant="interactive">
      <Card.Header>مرحباً</Card.Header>
      <Button variant="gradient">ابدأ الآن</Button>
    </Card>
  );
}
```

---

## ✨ الميزات الأساسية

- **نظام ثيمات حقيقي:** دعم كامل للوضع الداكن والفاتح عبر `YUI.setTheme()`.
- **أوضاع متعددة (8+ Variants):** كل عنصر (زر أو بطاقة) يأتي بأكثر من 8 أشكال مختلفة (Gradient, Glass, Neo, etc.).
- **دمج Uiverse:** محرك مدمج لتخصيص وحقن عناصر Uiverse في موقعك.
- **Design Tokens:** مبنية باستخدام متغيرات CSS لسهولة التخصيص الشامل.

---

## 🧩 العناصر المتاحة (CSS Classes)

### الأزرار (Buttons)
- `.yui-btn-primary`
- `.yui-btn-secondary`
- `.yui-btn-outline`
- `.yui-btn-ghost`
- `.yui-btn-danger`
- `.yui-btn-glass`
- `.yui-btn-gradient`
- `.yui-btn-neo`

### البطاقات (Cards)
- `.yui-card-flat`
- `.yui-card-glass`
- `.yui-card-neo`
- `.yui-card-gradient`
- `.yui-card-interactive`

---

## 📄 الترخيص
MIT &copy; 2026 يوسف خميس
