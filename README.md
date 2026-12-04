# YUI Library 🚀

مكتبة برمجية شاملة وعصرية لتصميم واجهات المستخدم (UI Components) تدعم React و Vanilla JS.

## المميزات ✨
- **دعم مزدوج:** تعمل مع React و Vanilla JS بسلاسة.
- **خفيفة وسريعة:** مبنية باستخدام Tailwind CSS ومحسنة للأداء.
- **ثيمات جاهزة:** دعم كامل للوضع الداكن (Dark Mode) والوضع الفاتح (Light Mode).
- **سهولة الاستخدام:** يمكن تثبيتها عبر NPM أو استخدامها مباشرة عبر CDN.

## التثبيت 📦

### عبر NPM
```bash
npm install yui-library
```

### عبر CDN
أضف الروابط التالية في ملف HTML الخاص بك:
```html
<link rel="stylesheet" href="https://cdn.yui.com/yui.css">
<script src="https://cdn.yui.com/yui.js"></script>
```

## الاستخدام 🛠️

### في React
```jsx
import { Button, Card, Container } from 'yui-library';

function App() {
  return (
    <Container>
      <Card>
        <Card.Header>مرحباً بك</Card.Header>
        <Card.Body>محتوى البطاقة هنا</Card.Body>
        <Button variant="primary">اضغط هنا</Button>
      </Card>
    </Container>
  );
}
```

### في Vanilla JS
```html
<div class="yui-container">
  <div class="yui-card">
    <div class="yui-card-header">عنوان</div>
    <div class="yui-card-body">محتوى</div>
    <button class="yui-btn yui-btn-primary">زر</button>
  </div>
</div>

<script>
  // تغيير الثيم برمجياً
  YUI.setTheme('dark');
</script>
```

## المكونات المتاحة 🧩
- **Buttons:** `yui-btn-primary`, `yui-btn-secondary`, `yui-btn-outline`.
- **Cards:** `yui-card`, `yui-card-header`, `yui-card-body`, `yui-card-footer`.
- **Containers:** `yui-container`.
- **Inputs:** `yui-input`.

## الترخيص 📄
MIT

---
تم التطوير بواسطة **يوسف خميس** لـ YUI Library &copy; 2026

---

Built by [Egytronic](https://egytronic.pages.dev/) — Youssef Khamis Ibrahim
