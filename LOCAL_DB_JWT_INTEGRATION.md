# Local MongoDB & JWT Integration

1. احتفظ بملف اتصال MongoDB المحلي وملف توقيع/تحقق JWT في بيئة VS Code الخاصة بك.
2. اربط middleware التحقق المحلي ليملأ `req.user` (`sub`, `role`, `publisherId`, `permissions`) قبل استدعاء `requireRoles` أو `requireEmployeePermission`.
3. اضبط `VITE_API_BASE_URL` للاتصال بالخلفية المحلية.
4. أي ميزة تعتمد على مزوّد خارجي (AI / Payment / SMS / Maps) مُجهزة بـ adapter وتعيد `PENDING_BACKEND_INTEGRATION` حتى يتم توصيل المزوّد.
