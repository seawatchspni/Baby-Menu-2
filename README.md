# מתכנן אוכל לתינוק 👶🍽️

## פריסה ב-Vercel (5 דקות)

### שלב 1 — GitHub
1. היכנס ל-github.com וצור חשבון (חינם)
2. לחץ **New repository** → שם: `baby-food-planner` → **Create**
3. העלה את כל הקבצים מהתיקייה הזו (גרור לדף)

### שלב 2 — Vercel
1. היכנס ל-vercel.com → **Sign up with GitHub**
2. לחץ **New Project** → בחר את `baby-food-planner`
3. לפני לחיצה על Deploy — לחץ **Environment Variables** והוסף:
   - שם: `ANTHROPIC_API_KEY`
   - ערך: המפתח שלך מ-console.anthropic.com
4. לחץ **Deploy**

✅ תקבל קישור כמו: `https://baby-food-planner-xxx.vercel.app`

## מה עובד בגרסה זו
- ✅ בניית תפריט שבועי מהמאגר
- ✅ רשימת קניות עם כמויות
- ✅ מועדפים, שינוי מנות, הגדרות
- ✅ העתקה + WhatsApp
- ✅ שמירה ב-localStorage (כל משתמש שומר בנפרד)
- ✅ הצעת מנה אוטומטית (דורש ANTHROPIC_API_KEY)

## הערות
- כל משתמש שמור נתונים בדפדפן שלו בנפרד
- ייצוא ליומן גוגל — דורש הגדרת OAuth נפרדת
