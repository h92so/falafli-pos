# اختبارات كاشير فلافلي (Playwright)

تشتغل على نسخة محلية، وكل اتصال خارجي مسدود (Supabase وهمي)، فما تلمس أي بيانات حقيقية.

```
python3 -m http.server 8765   # من مجلد المستودع
node tests/v12.js    # القاصة، المرتجع، التوصيل، الرجوع، البحث، الخط، المزامنة
node tests/v12b.js   # المقسّم، سقف الدين، قفل الرمز، القفل التلقائي، ربط جهاز
node tests/perf.js   # سرعة الضغط ويا 5 آلاف و30 ألف طلب
node tests/v13.js    # أرقام الطلبات لكل جهاز
```
- `v14.js`: 4 selectable screen styles (bento/glass/light/brutal) + current; checks 18px min, persistence, no JS errors.
