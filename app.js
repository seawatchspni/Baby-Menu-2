
// ═══════════════════════════
// DATA
// ═══════════════════════════
const DAYS=["ראשון","שני","שלישי","רביעי","חמישי","שישי","שבת"];
const MEAL_ICONS={"בוקר":"🌅","צהריים":"☀️","ערב":"🌙"};
const MEAL_COLORS={"בוקר":"#FFF8E1","צהריים":"#E8F5E9","ערב":"#E3F2FD"};
const MEAL_BORDER={"בוקר":"#f0e6c8","צהריים":"#c8e6ca","ערב":"#c5dff8"};
const CAT_ICONS={"ירקות ופירות":"🥕","דגנים":"🌾","חלבונים":"🍗","מוצרי חלב":"🥛","שמנים ותוספות":"🫒","אחר":"📦"};
const PORTION_GUIDE={"בוקר":"4–6 כפות (80–120 מל)","צהריים":"5–7 כפות (100–140 מל)","ערב":"3–5 כפות (60–100 מל)"};
const TIPS=["ניתן להקפיא מחיות בקוביות קרח — מספיק ל-4-6 ארוחות בבת אחת","לבשל ירקות עד ריכוך מלא לפני ריסוק — מרקם חלק יותר לתינוק","להוסיף שמן זית אחרי הבישול כדי לשמור על הערכים התזונתיים","להכניס מזון אלרגני חדש אחד בכל 3–5 ימים ולהמתין לתגובה","אין להוסיף מלח, סוכר או דבש לאוכל של התינוק","מזון מבושל נשמר במקרר עד 2–3 ימים בכלי סגור היטב","ענבים ועגבניות שרי — תמיד לחצות לרבעים לפני הגשה","תינוקות לומדים לאכול לאט — לא לאלץ, לתת לו להכתיב את הקצב","אם התינוק דוחה מזון — לנסות שוב אחרי 10–15 חשיפות","טחינה גולמית עשירה בסידן וברזל — להמיס תמיד במעט מים לפני ערבוב","חמאת בוטנים — לוודא שהיא חלקה לחלוטין, ללא חתיכות שלמות","סלמון הוא מקור מצוין לאומגה 3 לפיתוח המוח — פעם-פעמיים בשבוע","בשר טחון חייב להיות מבושל לגמרי — אין להגיש ורוד בפנים","אוכל בטמפרטורת חדר מועדף — לא חם ולא קר מדי","מים בכוס פתוחה מגיל 6 חודשים — כ-60–120 מל ביום","לא לחמם מזון שנשאר מארוחה קודמת יותר מפעם אחת","ביצה מבושלת היטב — חלמון וחלבון גם יחד, לא רק חלמון","עדשים כתומות מתבשלות מהר ולא דורשות השרייה","לתת לתינוק לגעת באוכל — הלכלוך הוא חלק מהלמידה","לא לצפות שכל ארוחה תצליח — ביום רע עם שניים-שלושה לקיקות זה מספיק","לשנות מרקמים בהדרגה — מחית חלקה לגסה, אחר כך גושים, ואז finger food","ירקות ירוקים לרוב נדחים בהתחלה — לנסות שוב בשילוב עם ירק מוכר","לאכול יחד — תינוקות לומדים לאכול מהורים שאוכלים מולם","ברזל חשוב מאוד בגיל זה — בשר, עדשים וטחינה הם מקורות מצוינים","ויטמין C מגביר ספיגת ברזל — שילוב עגבנייה עם עדשים עוזר","אבוקדו הוא אחד המזונות הטובים ביותר לתינוקות — שומן בריא, קל לריסוק","לשמור על שגרת ארוחות קבועה — שעות עקביות עוזרות לוויסות תיאבון","גודל קיבת תינוק בגיל זה הוא כגודל אגרוף שלו — לא לצפות לכמויות גדולות","כשהתינוק מסיים — לכבד את הסימן, לא לאלץ עוד כפית","ויטמין D מומלץ כתוסף יומי — להתייעץ עם רופא ילדים","לגוון צבעים בצלחת — כל צבע מייצג נוטריינטים שונים","קינואה מכילה את כל חומצות האמינו החיוניות","לעולם לא להשאיר תינוק לבד עם אוכל — גם מחית יכולה לגרום לחנק","גיל 8–12 חודשים הוא חלון הזדמנויות לגיוון — כל טעם שנכניס עכשיו חוסך קשיים בעתיד","ויסות עצמי של אכילה מתחיל מגיל זה — לאפשר לתינוק לקבוע מתי הוא שבע"];

const MEAL_DB={
"בוקר":[
{name:"דייסת קווקר עם בננה",ingredients:[{n:"קווקר",q:"3 כפות (20 גרם)"},{n:"בננה",q:"¼ בננה (30 גרם)"}],prep:"לבשל קווקר במים, לרסק בננה ולערבב"},
{name:"יוגורט עם מנגו מרוסק",ingredients:[{n:"יוגורט טבעי",q:"80 גרם"},{n:"מנגו",q:"30 גרם"}],prep:"לרסק מנגו ולערבב עם יוגורט"},
{name:"דייסת אורז עם תפוח אפוי",ingredients:[{n:"קמח אורז",q:"20 גרם"},{n:"תפוח",q:"30 גרם"},{n:"קינמון",q:"קורט"}],prep:"לבשל קמח אורז, לאפות תפוח ולרסק"},
{name:"קוטג עם אפרסק",ingredients:[{n:"קוטג",q:"80 גרם"},{n:"אפרסק",q:"40 גרם"}],prep:"לרסק אפרסק ולערבב עם קוטג"},
{name:"דייסת קווקר עם אגס",ingredients:[{n:"קווקר",q:"20 גרם"},{n:"אגס",q:"35 גרם"},{n:"שמן זית",q:"½ כפית"}],prep:"לבשל קווקר, לרסק אגס מבושל"},
{name:"יוגורט עם בננה ואבוקדו",ingredients:[{n:"יוגורט טבעי",q:"60 גרם"},{n:"בננה",q:"30 גרם"},{n:"אבוקדו",q:"15 גרם"}],prep:"לרסק ולערבב הכל"},
{name:"מחית בטטה עם קינמון",ingredients:[{n:"בטטה",q:"80 גרם"},{n:"קינמון",q:"קורט"},{n:"שמן זית",q:"½ כפית"}],prep:"לאפות בטטה ולרסק"},
{name:"פירה תפוח אדמה עם יוגורט",ingredients:[{n:"תפוח אדמה",q:"80 גרם"},{n:"יוגורט טבעי",q:"20 גרם"}],prep:"לבשל ולרסק עם יוגורט"},
{name:"דייסת קינואה עם בננה",ingredients:[{n:"קינואה מבושלת",q:"45 גרם"},{n:"בננה",q:"30 גרם"},{n:"שמן קוקוס",q:"½ כפית"}],prep:"לבשל קינואה, לרסק בננה ולערבב"},
{name:"יוגורט עם תות שדה",ingredients:[{n:"יוגורט טבעי",q:"80 גרם"},{n:"תות שדה",q:"40 גרם"}],prep:"לרסק תות ולערבב עם יוגורט"},
{name:"אבוקדו עם טחינה",ingredients:[{n:"אבוקדו",q:"50 גרם"},{n:"טחינה גולמית",q:"3 גרם"}],prep:"לרסק אבוקדו, לערבב עם טחינה מהולה"},
{name:"דייסת קווקר עם חמאת בוטנים",ingredients:[{n:"קווקר",q:"20 גרם"},{n:"חמאת בוטנים חלקה",q:"5 גרם"},{n:"בננה",q:"30 גרם"}],prep:"לבשל קווקר, לערבב חמאת בוטנים ולהוסיף בננה"},
{name:"יוגורט עם טחינה ובננה",ingredients:[{n:"יוגורט טבעי",q:"80 גרם"},{n:"טחינה גולמית",q:"3 גרם"},{n:"בננה",q:"30 גרם"}],prep:"לרסק בננה, לערבב עם יוגורט וטחינה מהולה"},
{name:"ביצה מקושקשת רכה",ingredients:[{n:"ביצה",q:"1 ביצה (50 גרם)"},{n:"שמן זית",q:"½ כפית"}],prep:"לטגן על אש נמוכה"},
{name:"מחית תפוח ואגס",ingredients:[{n:"תפוח",q:"30 גרם"},{n:"אגס",q:"30 גרם"},{n:"קינמון",q:"קורט"}],prep:"לבשל פירות ולרסק יחד"},
{name:"דייסת קווקר עם אפרסמון",ingredients:[{n:"קווקר",q:"20 גרם"},{n:"אפרסמון",q:"40 גרם"},{n:"שמן זית",q:"½ כפית"}],prep:"לבשל קווקר ולרסק אפרסמון בשל"},
{name:"קוטג עם בננה ואגס",ingredients:[{n:"קוטג",q:"60 גרם"},{n:"בננה",q:"15 גרם"},{n:"אגס",q:"15 גרם"}],prep:"לרסק פירות ולערבב עם קוטג"},
{name:"דייסת אורז עם מנגו",ingredients:[{n:"קמח אורז",q:"20 גרם"},{n:"מנגו",q:"30 גרם"},{n:"שמן קוקוס",q:"½ כפית"}],prep:"לבשל קמח אורז ולרסק מנגו"},
{name:"מחית בטטה וקינואה",ingredients:[{n:"בטטה",q:"60 גרם"},{n:"קינואה מבושלת",q:"30 גרם"},{n:"שמן זית",q:"½ כפית"}],prep:"לבשל קינואה, לרסק בטטה ולערבב"},
{name:"יוגורט עם קוקוס ובננה",ingredients:[{n:"יוגורט טבעי",q:"60 גרם"},{n:"בננה",q:"30 גרם"},{n:"קוקוס מגורר",q:"3 גרם"}],prep:"לרסק בננה, לערבב עם יוגורט וקוקוס"}
],
"צהריים":[
{name:"מחית גזר ועוף",ingredients:[{n:"גזר",q:"60 גרם"},{n:"חזה עוף",q:"30 גרם"},{n:"שמן זית",q:"1 כפית"}],prep:"לבשל גזר ועוף ביחד, לרסק"},
{name:"מרק עדשים כתומות",ingredients:[{n:"עדשים כתומות",q:"25 גרם"},{n:"גזר",q:"40 גרם"},{n:"כורכום",q:"קורט"}],prep:"לבשל עדשים עם גזר וכורכום, לרסק"},
{name:"פירה דלעת וסלמון",ingredients:[{n:"דלעת",q:"80 גרם"},{n:"סלמון",q:"30 גרם"},{n:"שמן זית",q:"1 כפית"}],prep:"לאפות דלעת וסלמון, לרסק"},
{name:"מחית ברוקולי ואורז",ingredients:[{n:"ברוקולי",q:"50 גרם"},{n:"אורז מבושל",q:"30 גרם"},{n:"שמן זית",q:"1 כפית"}],prep:"לבשל אורז וברוקולי, לרסק"},
{name:"מחית אפונה ועוף",ingredients:[{n:"אפונה",q:"45 גרם"},{n:"עוף מפורר",q:"30 גרם"},{n:"שמן זית",q:"1 כפית"}],prep:"לבשל אפונה ועוף, לרסק"},
{name:"קציצות בשר טחון עם גזר",ingredients:[{n:"בשר טחון רזה",q:"30 גרם"},{n:"גזר מגורר",q:"15 גרם"},{n:"שמן זית",q:"1 כפית"}],prep:"לצלות קציצות קטנות עד בישול מלא"},
{name:"מרק קישואים ועדשות",ingredients:[{n:"קישוא",q:"60 גרם"},{n:"עדשות ירוקות",q:"30 גרם"},{n:"שמן זית",q:"1 כפית"}],prep:"לבשל ולרסק"},
{name:"פסטה רכה עם עגבניות ועוף",ingredients:[{n:"פסטה מבושלת",q:"40 גרם"},{n:"עגבנייה",q:"40 גרם"},{n:"עוף מפורר",q:"25 גרם"}],prep:"לבשל פסטה, לרסק רוטב ולערבב"},
{name:"מחית בטטה ועדשים",ingredients:[{n:"בטטה",q:"70 גרם"},{n:"עדשים כתומות",q:"30 גרם"},{n:"כמון",q:"קורט"}],prep:"לבשל ולרסק עם כמון"},
{name:"מחית גזר ועדשות",ingredients:[{n:"גזר",q:"60 גרם"},{n:"עדשים כתומות",q:"30 גרם"},{n:"שמן זית",q:"1 כפית"}],prep:"לבשל ביחד, לרסק"},
{name:"תבשיל בשר טחון עם בטטה",ingredients:[{n:"בשר טחון רזה",q:"25 גרם"},{n:"בטטה",q:"70 גרם"},{n:"עגבנייה",q:"20 גרם"},{n:"שמן זית",q:"1 כפית"}],prep:"לטגן בשר עד בישול מלא, להוסיף בטטה ועגבנייה, לרסק"},
{name:"ביצה קשה עם מחית ירקות",ingredients:[{n:"ביצה",q:"50 גרם"},{n:"גזר",q:"40 גרם"},{n:"קישוא",q:"30 גרם"},{n:"שמן זית",q:"1 כפית"}],prep:"לבשל ירקות, לרסק, לפרוס ביצה"},
{name:"מחית ברוקולי וסלמון",ingredients:[{n:"ברוקולי",q:"50 גרם"},{n:"סלמון",q:"30 גרם"},{n:"לימון",q:"טיפות"}],prep:"לאדות ברוקולי וסלמון, לרסק"},
{name:"אורז עם עוף וגזר",ingredients:[{n:"אורז מבושל",q:"30 גרם"},{n:"עוף מפורר",q:"30 גרם"},{n:"גזר",q:"40 גרם"}],prep:"לבשל ביחד ולרסק קלות"},
{name:"מחית דלעת וחומוס",ingredients:[{n:"דלעת",q:"80 גרם"},{n:"גרגרי חומוס",q:"30 גרם"},{n:"כמון",q:"קורט"}],prep:"לבשל ולרסק עם כמון"},
{name:"מרק עדשים עם בשר טחון",ingredients:[{n:"עדשים כתומות",q:"25 גרם"},{n:"בשר טחון רזה",q:"20 גרם"},{n:"גזר",q:"40 גרם"},{n:"שמן זית",q:"1 כפית"}],prep:"לטגן בשר תחילה, להוסיף עדשים וגזר, לרסק"},
{name:"מחית כרובית ובקלה",ingredients:[{n:"כרובית",q:"60 גרם"},{n:"בקלה",q:"30 גרם"},{n:"שמן זית",q:"1 כפית"},{n:"לימון",q:"טיפות"}],prep:"לאדות דג וכרובית, לרסק"},
{name:"קינואה עם ירקות מעורבים",ingredients:[{n:"קינואה מבושלת",q:"30 גרם"},{n:"גזר",q:"40 גרם"},{n:"קישוא",q:"25 גרם"},{n:"שמן זית",q:"1 כפית"}],prep:"לבשל קינואה וירקות, לרסק קלות"},
{name:"מחית תרד ועוף",ingredients:[{n:"תרד מבושל",q:"30 גרם"},{n:"עוף מפורר",q:"30 גרם"},{n:"שמן זית",q:"1 כפית"}],prep:"לבשל ולרסק"},
{name:"פירה תפוח אדמה ועדשים",ingredients:[{n:"תפוח אדמה",q:"70 גרם"},{n:"עדשים כתומות",q:"30 גרם"},{n:"שמן זית",q:"1 כפית"}],prep:"לבשל ולרסק ביחד"}
],
"ערב":[
{name:"מחית גזר ותפוח",ingredients:[{n:"גזר",q:"50 גרם"},{n:"תפוח",q:"30 גרם"},{n:"שמן זית",q:"½ כפית"}],prep:"לבשל גזר, לרסק עם תפוח"},
{name:"יוגורט עם בננה",ingredients:[{n:"יוגורט טבעי",q:"80 גרם"},{n:"בננה",q:"30 גרם"}],prep:"לרסק בננה ולערבב"},
{name:"מחית קישוא ואורז",ingredients:[{n:"קישוא",q:"50 גרם"},{n:"אורז מבושל",q:"30 גרם"},{n:"שמן זית",q:"½ כפית"}],prep:"לבשל ולרסק קלות"},
{name:"פירה בטטה ואגס",ingredients:[{n:"בטטה",q:"60 גרם"},{n:"אגס",q:"30 גרם"},{n:"קינמון",q:"קורט"}],prep:"לאפות בטטה, לרסק עם אגס"},
{name:"מחית כרובית ותפוח אדמה",ingredients:[{n:"כרובית",q:"50 גרם"},{n:"תפוח אדמה",q:"50 גרם"},{n:"שמן זית",q:"½ כפית"}],prep:"לבשל ולרסק"},
{name:"ביצה רכה עם מחית אבוקדו",ingredients:[{n:"ביצה",q:"50 גרם"},{n:"אבוקדו",q:"20 גרם"}],prep:"לבשל ביצה רכה, לרסק אבוקדו"},
{name:"מחית אפונה וגזר",ingredients:[{n:"אפונה",q:"30 גרם"},{n:"גזר",q:"30 גרם"},{n:"שמן זית",q:"½ כפית"}],prep:"לבשל ולרסק"},
{name:"קוטג עם מחית בטטה",ingredients:[{n:"קוטג",q:"60 גרם"},{n:"בטטה",q:"40 גרם"},{n:"קינמון",q:"קורט"}],prep:"לאפות בטטה, לרסק ולערבב עם קוטג"},
{name:"מחית ברוקולי ותפוח אדמה",ingredients:[{n:"ברוקולי",q:"40 גרם"},{n:"תפוח אדמה",q:"50 גרם"},{n:"שמן זית",q:"½ כפית"}],prep:"לבשל ולרסק"},
{name:"מרק גזר ועדשים קל",ingredients:[{n:"גזר",q:"50 גרם"},{n:"עדשים כתומות",q:"20 גרם"},{n:"שמן זית",q:"½ כפית"}],prep:"לבשל ולרסק לסמיכות קלה"},
{name:"מחית דלעת וקינואה",ingredients:[{n:"דלעת",q:"60 גרם"},{n:"קינואה מבושלת",q:"30 גרם"},{n:"שמן זית",q:"½ כפית"}],prep:"לבשל קינואה, לרסק דלעת, לערבב"},
{name:"יוגורט עם מנגו",ingredients:[{n:"יוגורט טבעי",q:"80 גרם"},{n:"מנגו",q:"30 גרם"}],prep:"לרסק מנגו ולערבב"},
{name:"מחית תפוח אדמה ואפונה",ingredients:[{n:"תפוח אדמה",q:"60 גרם"},{n:"אפונה",q:"30 גרם"},{n:"שמן זית",q:"½ כפית"}],prep:"לבשל ולרסק ביחד"},
{name:"מחית קישוא ועוף קל",ingredients:[{n:"קישוא",q:"50 גרם"},{n:"עוף מפורר",q:"20 גרם"},{n:"שמן זית",q:"½ כפית"}],prep:"לבשל ולרסק — מנה קלה לערב"},
{name:"אבוקדו ובננה מרוסקים",ingredients:[{n:"אבוקדו",q:"25 גרם"},{n:"בננה",q:"30 גרם"}],prep:"לרסק ביחד — קל ומזין"},
{name:"מחית גזר עם טחינה",ingredients:[{n:"גזר",q:"60 גרם"},{n:"טחינה גולמית",q:"3 גרם"}],prep:"לבשל גזר, לרסק ולערבב עם טחינה מהולה"},
{name:"פירה בטטה ויוגורט",ingredients:[{n:"בטטה",q:"60 גרם"},{n:"יוגורט טבעי",q:"40 גרם"},{n:"קינמון",q:"קורט"}],prep:"לאפות בטטה, לרסק ולערבב עם יוגורט"},
{name:"מחית אורז ותרד",ingredients:[{n:"אורז מבושל",q:"30 גרם"},{n:"תרד מבושל",q:"10 גרם"},{n:"שמן זית",q:"½ כפית"}],prep:"לבשל אורז עם תרד, לרסק"},
{name:"מחית בטטה עם חמאת בוטנים",ingredients:[{n:"בטטה",q:"70 גרם"},{n:"חמאת בוטנים חלקה",q:"5 גרם"}],prep:"לאפות בטטה, לרסק ולערבב עם חמאת בוטנים"},
{name:"קוטג עם אגס מרוסק",ingredients:[{n:"קוטג",q:"80 גרם"},{n:"אגס",q:"30 גרם"}],prep:"לרסק אגס בשל ולערבב עם קוטג"}
]};

const SNACKS=[["בננה","יוגורט"],["אבוקדו","קרקר רך"],["תפוח מרוסק","קוטג"],["מנגו","אגס בשל"],["בטטה מבושלת","בננה"],["אפרסק","יוגורט"],["פרי עונה","קוטג"]];

// ═══════════════════════════
// STATE
// ═══════════════════════════
let S={phase:"loading",menu:null,mode:null,activeDay:"ראשון",tab:"menu",checked:{},favorites:[],customMeals:{"בוקר":[],"צהריים":[],"ערב":[]},disabledMeals:[],customKnowledge:"",prefs:"",pantry:"",copyMsg:"",dayShareMsg:"",settingsSection:"knowledge",newMealType:"בוקר",newMealName:"",newMealIngredients:"",newMealPrep:"",settingsSaved:false,tipIdx:0,replaceTarget:null,replaceMode:null,replacing:false,replaceError:"",manualName:"",manualIngredients:"",manualPrep:"",errorMsg:""};

function sv(k,v){try{localStorage.setItem("bp:"+k,JSON.stringify(v));}catch(e){}}
function ld(k,d){try{const v=localStorage.getItem("bp:"+k);return v?JSON.parse(v):d;}catch(e){return d;}}

function loadAll(){
  S.menu=ld("menu",null);S.mode=ld("mode",null);S.checked=ld("checked",{});
  S.favorites=ld("favorites",[]);S.customMeals=ld("customeals",{"בוקר":[],"צהריים":[],"ערב":[]});
  S.disabledMeals=ld("disabled",[]);S.customKnowledge=ld("knowledge","");
  S.phase=S.menu?"done":"idle";
}

// ═══════════════════════════
// LOGIC
// ═══════════════════════════
function buildMenu(){
  const favN=new Set(S.favorites.map(f=>f.name));
  const dis=new Set(S.disabledMeals);
  const res={};const used=new Set();
  for(const day of DAYS){
    res[day]={};
    for(const meal of ["בוקר","צהריים","ערב"]){
      const pool=[...MEAL_DB[meal],...(S.customMeals[meal]||[])].filter(m=>!dis.has(m.name));
      const w=[];
      for(const m of pool){
        if(used.has(m.name))continue;
        const n=favN.has(m.name)?3:m.custom?2:1;
        for(let i=0;i<n;i++)w.push(m);
      }
      const p=w.length>0?w:pool;
      const c=p[Math.floor(Math.random()*p.length)];
      res[day][meal]={...c};
      used.add(c.name);
    }
    res[day]["חטיפים"]=SNACKS[DAYS.indexOf(day)];
  }
  return res;
}

function buildShopping(menuData){
  const pant=S.pantry.trim()?S.pantry.split(",").map(s=>s.trim().toLowerCase()):[];
  const tot={};const nm={};
  Object.values(menuData).forEach(day=>{
    ["בוקר","צהריים","ערב"].forEach(meal=>{
      (day[meal]?.ingredients||[]).forEach(ing=>{
        const raw=ing?.n||ing;const q=ing?.q||"";
        if(!raw)return;
        if(pant.some(p=>raw.toLowerCase().includes(p)||p.includes(raw.toLowerCase())))return;
        const key=raw.replace(/\s*(מבושל|מבושלת|מפורר|יבשות|טרי)\s*/g,"").trim();
        if(!tot[key]){tot[key]=0;nm[key]=raw;}
        const m=q.match(/(\d+(?:\.\d+)?)\s*גרם/);
        if(m)tot[key]+=parseFloat(m[1]);
      });
    });
  });
  const CK={"ירקות ופירות":["גזר","דלעת","קישוא","ברוקולי","כרובית","תרד","אפונה","בטטה","תפוח אדמה","עגבנייה","בננה","אבוקדו","תפוח","אגס","אפרסק","מנגו","תות","אפרסמון","לימון","שום"],"דגנים":["קווקר","קמח אורז","אורז","פסטה","קינואה"],"חלבונים":["עוף","בשר","סלמון","בקלה","ביצה","עדשים","חומוס"],"מוצרי חלב":["יוגורט","קוטג","גבינה","חמאה"],"שמנים ותוספות":["שמן זית","שמן קוקוס","טחינה","חמאת בוטנים","קוקוס","קינמון","כורכום","כמון"]};
  function cat(n){for(const[c,k]of Object.entries(CK)){if(k.some(x=>n.includes(x)))return c;}return"אחר";}
  function unit(n,g){
    if(n.includes("בננה"))return Math.ceil(g/120)+" בננות";
    if(n.includes("אבוקדו"))return Math.ceil(g/150)+" אבוקדו";
    if(n.includes("תפוח")&&!n.includes("אדמה"))return Math.ceil(g/120)+" תפוחים";
    if(n.includes("אגס"))return Math.ceil(g/120)+" אגסים";
    if(n.includes("אפרסק"))return Math.ceil(g/120)+" אפרסקים";
    if(n.includes("מנגו"))return Math.ceil(g/200)+" מנגו";
    if(n.includes("תות"))return Math.ceil(g/10)+" תותים";
    if(n.includes("עגבנייה"))return Math.ceil(g/80)+" עגבניות";
    if(n.includes("לימון"))return"1 לימון";
    if(n.includes("שום"))return"1 ראש שום";
    if(n.includes("ביצה"))return Math.ceil(g/50)+" ביצים";
    if(n.includes("טחינה"))return"צנצנת טחינה גולמית";
    if(n.includes("חמאת בוטנים"))return"צנצנת חמאת בוטנים";
    if(n.includes("שמן זית"))return"שמן זית";
    if(g>0)return Math.ceil(g/100)*100+" גרם "+n;
    return n;
  }
  const cats={"ירקות ופירות":[],"דגנים":[],"חלבונים":[],"מוצרי חלב":[],"שמנים ותוספות":[],"אחר":[]};
  Object.entries(tot).forEach(([key,g])=>{cats[cat(key)].push(unit(key,g));});
  return cats;
}

async function apiCall(type,payload){
  const r=await fetch("/api/claude",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type,payload})});
  if(!r.ok)throw new Error("שגיאת שרת "+r.status);
  return r.json();
}

function fmtDay(day,dm){
  if(!dm)return"";
  const lines=["תפריט יום "+day,""];
  ["בוקר","צהריים","ערב"].forEach(meal=>{
    if(!dm[meal])return;
    lines.push(MEAL_ICONS[meal]+" "+meal+": "+dm[meal].name);
    const ings=(dm[meal].ingredients||[]).map(i=>{const n=i?.n||i;const q=i?.q;return q?n+" ("+q+")":n;});
    if(ings.length)lines.push("   מרכיבים: "+ings.join(", "));
    if(dm[meal].prep)lines.push("   הכנה: "+dm[meal].prep);
    lines.push("");
  });
  if(dm["חטיפים"]?.length)lines.push("חטיפים: "+dm["חטיפים"].join(", "));
  return lines.join("\n").trim();
}

function cpText(t){
  if(navigator.clipboard?.writeText)return navigator.clipboard.writeText(t);
  const ta=document.createElement("textarea");ta.value=t;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.focus();ta.select();document.execCommand("copy");document.body.removeChild(ta);return Promise.resolve();
}

function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
function q(s){return document.querySelector(s);}
function qa(s){return document.querySelectorAll(s);}

// ═══════════════════════════
// RENDER
// ═══════════════════════════
function render(){
  q("#app").innerHTML=renderApp();
  bindEvents();
  renderModal();
}

function renderApp(){
  if(S.phase==="loading")return`<div style="text-align:center;padding:60px 20px"><div style="font-size:48px;margin-bottom:16px">👶🍽️</div><div class="spin"></div><p style="color:#aaa;font-size:13px;margin-top:12px">טוען...</p></div>`;
  if(S.phase==="idle")return renderIdle();
  if(S.phase==="generating")return`<div class="card" style="text-align:center;padding:40px 22px"><div style="font-size:52px;margin-bottom:14px">👨‍🍳</div><h2 style="color:#e8734a;margin-bottom:6px">בונה תפריט...</h2><p style="color:#bbb;font-size:13px">בוחר מנות מהמאגר</p><div class="spin"></div></div>`;
  if(S.phase==="done")return renderDone();
  if(S.phase==="error")return`<div class="card" style="text-align:center;padding:32px;border:2px solid #ffd0cc"><div style="font-size:44px;margin-bottom:10px">❌</div><p style="color:#e55;font-weight:600;margin-bottom:6px">אירעה שגיאה</p>${S.errorMsg?`<p style="color:#aaa;font-size:12px;margin-bottom:18px">${esc(S.errorMsg)}</p>`:""}<button class="btn-p" id="btn-retry">נסה שוב</button></div>`;
  return"";
}

function renderIdle(){
  return`<div class="card"><div style="text-align:center;margin-bottom:18px"><div style="font-size:44px;margin-bottom:8px">📋</div><h2 style="font-size:19px;color:#e8734a">צור תפריט שבועי</h2></div>
  <label>העדפות (רשות)</label><input id="prefs" value="${esc(S.prefs)}" placeholder="צמחוני, ללא ביצים, מרקמים רכים...">
  <label style="margin-top:4px">🏠 מצרכים שיש בבית <span style="font-weight:400;color:#aaa;font-size:12px">— בפסיקים (רשות)</span></label>
  <textarea id="pantry" rows="3" placeholder="בננה, גזר, אורז, ביצים...">${esc(S.pantry)}</textarea>
  <div style="text-align:center;margin-top:8px"><button class="btn-p" id="btn-go">🍽️ בנה תפריט</button></div></div>`;
}

function renderDone(){
  return`${S.mode?`<div style="background:${S.mode==="pantry_only"?"#fff8e1":"#e8f5e9"};border:1.5px solid ${S.mode==="pantry_only"?"#ffcc80":"#a5d6a7"};border-radius:10px;padding:8px 14px;margin-bottom:12px;font-size:12px;color:${S.mode==="pantry_only"?"#e65100":"#2e7d32"};font-weight:600;display:flex;align-items:center;justify-content:space-between"><span>${S.mode==="pantry_only"?"🏠 ממצרכים שיש":"🛒 עם רשימת קניות"}</span><span style="font-size:11px;color:#bbb">💾 נשמר</span></div>`:""}
  <div class="tabs">${[["menu","📅 תפריט"],["shopping","🛒 קניות"],["favorites","❤️"+(S.favorites.length>0?" ("+S.favorites.length+")":"")],["settings","⚙️"]].map(([k,l])=>`<button class="tab${S.tab===k?" on":""}" data-tab="${k}">${l}</button>`).join("")}</div>
  <div style="text-align:left;margin-bottom:10px"><button class="btn-s" id="btn-reset">🔄 תפריט חדש</button></div>
  ${S.tab==="menu"?renderMenuTab():""}
  ${S.tab==="shopping"?renderShoppingTab():""}
  ${S.tab==="favorites"?renderFavsTab():""}
  ${S.tab==="settings"?renderSettingsTab():""}`;
}

function renderMenuTab(){
  const dm=S.menu?.menu?.[S.activeDay];
  return`<div style="display:flex;gap:5px;margin-bottom:10px;flex-wrap:wrap">${DAYS.map(d=>`<button class="day-btn${S.activeDay===d?" on":""}" data-day="${d}">${d}</button>`).join("")}</div>
  <div style="display:flex;gap:7px;margin-bottom:12px">
    <button style="flex:1;background:${S.dayShareMsg==="הועתק ✓"?"#4caf50":"#fff"};border:1.5px solid #ddd;border-radius:10px;padding:8px 10px;font-size:12px;font-weight:700;color:${S.dayShareMsg==="הועתק ✓"?"#fff":"#555"};cursor:pointer" id="btn-cpday">${S.dayShareMsg==="הועתק ✓"?"✓ הועתק":"📋 העתק יום"}</button>
    <button style="flex:1;background:#25D366;border:none;border-radius:10px;padding:8px 10px;font-size:12px;font-weight:700;color:#fff;cursor:pointer" id="btn-wa">💬 וואטסאפ</button>
  </div>
  ${dm?["בוקר","צהריים","ערב"].map(meal=>{
    const d=dm[meal];if(!d)return"";
    const fav=S.favorites.some(f=>f.key===S.activeDay+"||"+meal);
    return`<div style="background:${MEAL_COLORS[meal]};border-radius:14px;padding:15px;margin-bottom:10px;border:1.5px solid ${fav?"#ffb347":"rgba(0,0,0,.06)"}">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
        <div style="display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;color:#aaa">${MEAL_ICONS[meal]} ${meal}</div>
        <div style="display:flex;align-items:center;gap:4px">
          <button style="background:#f0f0f0;border:1.5px solid #ddd;border-radius:8px;padding:3px 9px;font-size:10.5px;font-weight:700;color:#666;cursor:pointer" data-rep="${S.activeDay}||${meal}">✏️ שנה</button>
          <button style="background:none;border:none;cursor:pointer;font-size:16px;padding:0 1px;opacity:${fav?1:.3}" data-fav="${S.activeDay}||${meal}">${fav?"❤️":"🤍"}</button>
        </div>
      </div>
      <div style="font-size:15px;font-weight:800;color:#2d2d2d;margin-bottom:9px;padding-bottom:8px;border-bottom:1px solid ${MEAL_BORDER[meal]}">${esc(d.name)}</div>
      <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:${d.prep?"6px":"0"}">${(d.ingredients||[]).map(i=>{const n=i?.n||i;const q=i?.q;return`<span class="ing-tag"><span style="font-weight:600">${esc(n)}</span>${q?`<span class="ing-q">(${esc(q)})</span>`:""}</span>`;}).join("")}</div>
      ${d.prep?`<p style="margin:0;font-size:11.5px;color:#666;font-style:italic">🥄 ${esc(d.prep)}</p>`:""}
      <div class="portion"><span style="font-weight:700;color:#e8734a">⚖️ סה״כ: </span><span style="color:#888">${PORTION_GUIDE[meal]}</span></div>
    </div>`;
  }).join(""):""}
  ${dm?.["חטיפים"]?`<div style="background:#fff;border-radius:12px;padding:13px;border:1.5px dashed #ffb347;margin-bottom:10px"><div style="font-weight:700;margin-bottom:6px;font-size:13px">🍌 חטיפים</div><div style="display:flex;gap:6px;flex-wrap:wrap">${dm["חטיפים"].map(s=>`<span class="snack">${esc(s)}</span>`).join("")}</div></div>`:""}
  ${renderTips()}`;
}

function renderTips(){
  const tip=TIPS[S.tipIdx];
  return`<div style="background:#fff;border-radius:12px;padding:14px 15px;margin-top:14px;border:2px solid #ffe4cc" id="tips-box">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px"><span style="font-weight:700;font-size:13px">💡 טיפים</span><span style="font-size:11px;color:#aaa">${S.tipIdx+1} / ${TIPS.length}</span></div>
    <div style="min-height:48px;display:flex;align-items:center;gap:8px"><span style="color:#ff8c69;font-weight:700;font-size:16px;flex-shrink:0">💡</span><span style="font-size:13px;color:#555;line-height:1.6">${esc(tip)}</span></div>
    <div class="dots">${TIPS.map((_,i)=>`<div class="dot${i===S.tipIdx?" on":""}" data-tip="${i}"></div>`).join("")}</div>
    <div style="display:flex;justify-content:space-between;margin-top:10px">
      <button style="background:none;border:none;font-size:20px;cursor:pointer;color:#ff8c69" id="tip-nx">‹</button>
      <span style="font-size:11px;color:#ccc;align-self:center">החלק לטיפ הבא</span>
      <button style="background:none;border:none;font-size:20px;cursor:pointer;color:#ff8c69" id="tip-pv">›</button>
    </div>
  </div>`;
}

function renderShoppingTab(){
  const sh=buildShopping(S.menu.menu);
  const all=Object.values(sh).flat();
  const tot=all.length;const done=all.filter(i=>S.checked[i]).length;
  return`${S.mode==="with_shopping"&&S.pantry.trim()?`<div style="background:#e8f5e9;border:1.5px solid #a5d6a7;border-radius:10px;padding:9px 13px;margin-bottom:10px;font-size:12px;color:#2e7d32">✔ לא נכללים: <strong>${esc(S.pantry)}</strong></div>`:""}
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
    <span style="font-size:13px;color:#aaa">✅ ${done}/${tot} — נשאר ${tot-done}</span>
    <button style="background:${S.copyMsg?"#4caf50":"linear-gradient(135deg,#ff8c69,#ffb347)"};color:#fff;border:none;border-radius:10px;padding:8px 16px;font-size:12px;font-weight:700;cursor:pointer" id="btn-cpshop">${S.copyMsg||"📋 העתק רשימה"}</button>
  </div>
  <p style="margin:0 0 10px;font-size:11.5px;color:#bbb">פריטים מסומנים לא יועתקו</p>
  ${Object.entries(sh).map(([cat,items])=>{
    if(!items.length)return"";
    return`<div style="background:#fff;border-radius:13px;padding:15px;margin-bottom:10px;box-shadow:0 2px 10px rgba(0,0,0,.05)">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;padding-bottom:8px;border-bottom:2px solid #fff3e0">
        <span style="font-size:18px">${CAT_ICONS[cat]||"📦"}</span><span style="font-weight:800;font-size:14px">${cat}</span>
        <span style="margin-right:auto;font-size:11px;color:#bbb">${items.length} פריטים</span>
      </div>
      ${items.map(item=>{const c=S.checked[item];return`<div class="shop-item${c?" done":""}" data-shop="${esc(item)}"><div class="chk${c?" done"}">${c?"✓":""}</div><span style="font-size:13px;color:${c?"#aaa":"#333"};text-decoration:${c?"line-through":"none"}">${esc(item)}</span></div>`;}).join("")}
    </div>`;
  }).join("")}`;
}

function renderFavsTab(){
  if(!S.favorites.length)return`<div class="card" style="text-align:center;padding:36px 20px"><div style="font-size:48px;margin-bottom:12px">🤍</div><p style="color:#aaa;font-size:14px">עדיין אין מועדפים</p><p style="color:#ccc;font-size:12px;margin-top:6px">לחץ על 🤍 ליד ארוחה כדי לשמור</p></div>`;
  return`<p style="font-size:12px;color:#aaa;margin-bottom:12px">${S.favorites.length} ארוחות שמורות</p>`+S.favorites.map(fav=>`<div style="background:${MEAL_COLORS[fav.meal]||"#f9f9f9"};border-radius:14px;padding:15px;margin-bottom:10px;border:1.5px solid #ffb347">
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:7px"><span style="font-size:16px">${MEAL_ICONS[fav.meal]}</span><div style="flex:1"><span style="font-weight:800;font-size:13px">${esc(fav.name)}</span> <span style="font-size:11px;color:#aaa">(${fav.day} — ${fav.meal})</span></div><button style="background:none;border:none;cursor:pointer;font-size:17px;padding:0 2px" data-rfav="${fav.key}">❤️</button></div>
    <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:${fav.prep?"6px":"0"}">${(fav.ingredients||[]).map(i=>{const n=i?.n||i;const q=i?.q;return`<span class="ing-tag"><span style="font-weight:600">${esc(n)}</span>${q?`<span class="ing-q">(${esc(q)})</span>`:""}</span>`;}).join("")}</div>
    ${fav.prep?`<p style="margin:0;font-size:11.5px;color:#666;font-style:italic">🥄 ${esc(fav.prep)}</p>`:""}
  </div>`).join("");
}

function renderSettingsTab(){
  return`<div class="tabs">${[["knowledge","📚 ידע"],["addmeal","➕ מנות"],["disable","🚫 הסרה"]].map(([k,l])=>`<button class="tab${S.settingsSection===k?" on":""}" data-sec="${k}">${l}</button>`).join("")}</div>
  ${S.settingsSection==="knowledge"?`<div class="card"><div style="font-weight:800;font-size:15px;margin-bottom:4px">📚 מאגר ידע מותאם</div><p style="font-size:12px;color:#aaa;margin-bottom:12px;line-height:1.6">מידע שיישפיע על הצעות מנה אוטומטיות.</p><textarea id="ktext" rows="6" style="margin-bottom:0">${esc(S.customKnowledge)}</textarea><div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px"><span style="font-size:11px;color:#bbb">${S.customKnowledge.length} תווים</span><button style="background:linear-gradient(135deg,#ff8c69,#ffb347);color:#fff;border:none;border-radius:10px;padding:8px 20px;font-size:13px;font-weight:700;cursor:pointer" id="btn-svk">${S.settingsSaved?"✓ נשמר":"💾 שמור"}</button></div></div>`:""}
  ${S.settingsSection==="addmeal"?`<div class="card"><div style="font-weight:800;font-size:15px;margin-bottom:4px">🍽️ הוסף מנה למאגר</div><p style="font-size:12px;color:#aaa;margin-bottom:12px">מנות שתוסיף ייכנסו לסבב האקראי.</p>
  <div style="display:flex;gap:6px;margin-bottom:12px">${["בוקר","צהריים","ערב"].map(t=>`<button style="flex:1;padding:8px;border-radius:9px;border:2px solid ${S.newMealType===t?"#ff8c69":"#eee"};background:${S.newMealType===t?"#ff8c69":"#fff"};color:${S.newMealType===t?"#fff":"#666"};font-weight:700;font-size:12px;cursor:pointer" data-mt="${t}">${MEAL_ICONS[t]} ${t}</button>`).join("")}</div>
  <label>שם המנה *</label><input id="nn" value="${esc(S.newMealName)}" placeholder="מחית אפונה עם עוף">
  <label>מרכיבים (בפסיקים)</label><input id="ni" value="${esc(S.newMealIngredients)}" placeholder="אפונה, עוף, כורכום">
  <label>הכנה (רשות)</label><input id="np" value="${esc(S.newMealPrep)}" placeholder="לבשל ולרסק" style="margin-bottom:0">
  <button style="background:linear-gradient(135deg,#ff8c69,#ffb347);color:#fff;border:none;border-radius:12px;padding:12px;width:100%;font-size:14px;font-weight:700;cursor:pointer;margin-top:14px" id="btn-addmeal">➕ הוסף מנה</button>
  ${Object.entries(S.customMeals).some(([,a])=>a.length>0)?`<div style="margin-top:16px"><div style="font-weight:700;font-size:13px;margin-bottom:8px;color:#555">המנות שהוספת:</div>${Object.entries(S.customMeals).map(([type,meals])=>meals.map((m,i)=>`<div style="display:flex;align-items:center;gap:8px;background:#fafafa;border-radius:9px;padding:8px 12px;margin-bottom:6px;border:1px solid #eee"><span style="font-size:12px">${MEAL_ICONS[type]}</span><span style="flex:1;font-size:13px;font-weight:600">${esc(m.name)}</span><span style="font-size:10px;color:#aaa">${type}</span><button style="background:none;border:none;cursor:pointer;color:#ddd;font-size:16px" data-rc="${type}||${i}">×</button></div>`).join("")).join("")}</div>`:""}</div>`:""}
  ${S.settingsSection==="disable"?`<div class="card"><div style="font-weight:800;font-size:15px;margin-bottom:4px">🚫 הסרת מנות מהמאגר</div><p style="font-size:12px;color:#aaa;margin-bottom:14px;line-height:1.6">מנות מושבתות לא יופיעו בתפריט.${S.disabledMeals.length>0?` <span style="color:#e8734a;font-weight:700">(${S.disabledMeals.length} מושבתות)</span>`:""}</p>
  ${["בוקר","צהריים","ערב"].map(mt=>`<div style="margin-bottom:16px"><div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;padding-bottom:6px;border-bottom:1.5px solid #fff3e0"><span>${MEAL_ICONS[mt]}</span><span style="font-weight:700;font-size:13px">${mt}</span></div>
  ${[...MEAL_DB[mt],...(S.customMeals[mt]||[])].map(meal=>{const dis=S.disabledMeals.includes(meal.name);return`<div style="display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:9px;margin-bottom:4px;cursor:pointer;background:${dis?"#fafafa":"#fff"};border:1px solid ${dis?"#eee":"#e0e0e0"};opacity:${dis?.5:1}" data-tog="${esc(meal.name)}"><div style="width:20px;height:20px;border-radius:5px;border:2px solid ${dis?"#ccc":"#ff8c69"};background:${dis?"#fff":"#fff8f5"};display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:12px;font-weight:700;color:#ff8c69">${dis?"":"✓"}</div><span style="font-size:13px;color:${dis?"#bbb":"#333"};text-decoration:${dis?"line-through":"none"};flex:1">${esc(meal.name)}</span>${meal.custom?`<span style="font-size:10px;color:#e8734a;font-weight:600">מותאם</span>`:""}</div>`;}).join("")}</div>`).join("")}</div>`:""}`;
}

function renderModal(){
  const root=q("#modal-root");
  if(!S.replaceTarget||!S.replaceMode){root.innerHTML="";return;}
  const{day,meal,data}=S.replaceTarget;
  const favs=S.favorites.filter(f=>f.meal===meal);
  root.innerHTML=`<div class="modal-bg" id="mbg"><div class="modal">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px">
      <span style="font-size:22px">${MEAL_ICONS[meal]}</span>
      <div><div style="font-weight:800;font-size:16px;color:#e8734a">שינוי ${meal} — ${day}</div><div style="font-size:12px;color:#aaa">כרגע: ${esc(data.name)}</div></div>
      <button id="mcl" style="margin-right:auto;background:none;border:none;font-size:22px;cursor:pointer;color:#bbb">×</button>
    </div>
    ${S.replaceMode==="choose"?S.replacing?`<div style="text-align:center;padding:20px 0"><div class="spin" style="width:36px;height:36px;border-width:3px;margin:0 auto 12px"></div><p style="color:#aaa;font-size:13px">מכין מנה...</p></div>`:`
      <div style="display:flex;flex-direction:column;gap:10px">
        <button style="background:linear-gradient(135deg,#ff8c69,#ffb347);color:#fff;border:none;border-radius:13px;padding:14px 16px;font-size:14px;font-weight:700;cursor:pointer;text-align:right" id="btn-auto"><div style="font-size:18px;margin-bottom:2px">🤖</div><div>הצע מנה אוטומטית</div></button>
        <button style="background:linear-gradient(135deg,#5c6bc0,#7986cb);color:#fff;border:none;border-radius:13px;padding:14px 16px;font-size:14px;font-weight:700;cursor:pointer;text-align:right" id="btn-man"><div style="font-size:18px;margin-bottom:2px">✍️</div><div>הזנה ידנית</div></button>
        <button style="background:${favs.length>0?"linear-gradient(135deg,#e91e63,#f06292)":"#f5f5f5"};color:${favs.length>0?"#fff":"#bbb"};border:none;border-radius:13px;padding:14px 16px;font-size:14px;font-weight:700;cursor:${favs.length>0?"pointer":"default"};text-align:right" id="btn-frfav" ${!favs.length?"disabled":""}><div style="font-size:18px;margin-bottom:2px">❤️</div><div>בחר ממועדפים</div><div style="font-size:12px;font-weight:400;opacity:.85;margin-top:2px">${favs.length>0?favs.length+" מנות שמורות":"אין מועדפים עדיין"}</div></button>
      </div>`:""}
    ${S.replaceError?`<p style="color:#e55;font-size:12px;margin-top:8px;text-align:center">${S.replaceError}</p>`:""}
    ${S.replaceMode==="manual"?`<button style="background:none;border:none;color:#aaa;font-size:13px;cursor:pointer;margin-bottom:14px;padding:0" id="btn-bk">← חזור</button>
      <label>שם המנה *</label><input id="mn" value="${esc(S.manualName)}" placeholder="מחית גזר ועוף">
      <label>מרכיבים (בפסיקים)</label><input id="mi" value="${esc(S.manualIngredients)}" placeholder="גזר, עוף">
      <label>הכנה (רשות)</label><input id="mp" value="${esc(S.manualPrep)}" placeholder="לבשל ולרסק" style="margin-bottom:0">
      ${S.replaceError?`<p style="color:#e55;font-size:12px;margin:6px 0">${S.replaceError}</p>`:""}
      <button style="background:linear-gradient(135deg,#ff8c69,#ffb347);color:#fff;border:none;border-radius:12px;padding:12px;width:100%;font-size:14px;font-weight:700;cursor:pointer;margin-top:14px" id="btn-svman">✔ שמור מנה</button>`:""}
    ${S.replaceMode==="fromFav"?`<button style="background:none;border:none;color:#aaa;font-size:13px;cursor:pointer;margin-bottom:14px;padding:0" id="btn-bk">← חזור</button>
      <p style="font-size:13px;color:#666;margin-bottom:12px">בחר מנת ${meal} מהמועדפים:</p>
      ${favs.map(fav=>`<div style="background:${MEAL_COLORS[fav.meal]||"#f9f9f9"};border-radius:12px;padding:14px;margin-bottom:8px;border:1.5px solid #ffb347;cursor:pointer" data-uf="${fav.key}">
        <div style="font-weight:700;font-size:14px;margin-bottom:5px">❤️ ${esc(fav.name)}</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px">${(fav.ingredients||[]).map(i=>{const n=i?.n||i;const q=i?.q;return`<span class="ing-tag"><span style="font-weight:600">${esc(n)}</span>${q?`<span class="ing-q">(${esc(q)})</span>`:""}</span>`;}).join("")}</div>
        ${fav.prep?`<p style="margin:5px 0 0;font-size:11px;color:#888;font-style:italic">🥄 ${esc(fav.prep)}</p>`:""}
      </div>`).join("")}`:""}
  </div></div>`;
  bindModalEvents();
}

// ═══════════════════════════
// EVENTS
// ═══════════════════════════
function bindEvents(){
  q("#btn-go")?.addEventListener("click",()=>{
    S.prefs=q("#prefs")?.value||S.prefs;
    S.pantry=q("#pantry")?.value||S.pantry;
    doGen();
  });
  q("#btn-retry")?.addEventListener("click",()=>{S.phase="idle";render();});
  qa("[data-tab]").forEach(b=>b.addEventListener("click",()=>{S.tab=b.dataset.tab;render();}));
  qa("[data-day]").forEach(b=>b.addEventListener("click",()=>{S.activeDay=b.dataset.day;render();}));
  q("#tip-nx")?.addEventListener("click",()=>{S.tipIdx=(S.tipIdx+1)%TIPS.length;render();});
  q("#tip-pv")?.addEventListener("click",()=>{S.tipIdx=(S.tipIdx-1+TIPS.length)%TIPS.length;render();});
  qa("[data-tip]").forEach(d=>d.addEventListener("click",()=>{S.tipIdx=parseInt(d.dataset.tip);render();}));
  let tx=null;
  q("#tips-box")?.addEventListener("touchstart",e=>{tx=e.touches[0].clientX;});
  q("#tips-box")?.addEventListener("touchend",e=>{if(tx===null)return;const d=tx-e.changedTouches[0].clientX;if(d>40){S.tipIdx=(S.tipIdx+1)%TIPS.length;render();}else if(d<-40){S.tipIdx=(S.tipIdx-1+TIPS.length)%TIPS.length;render();}tx=null;});
  q("#btn-reset")?.addEventListener("click",()=>{S.menu=null;S.mode=null;S.checked={};S.phase="idle";sv("menu",null);sv("mode",null);sv("checked",{});render();});
  q("#btn-cpday")?.addEventListener("click",()=>{cpText(fmtDay(S.activeDay,S.menu?.menu?.[S.activeDay])).then(()=>{S.dayShareMsg="הועתק ✓";render();setTimeout(()=>{S.dayShareMsg="";render();},2500);});});
  q("#btn-wa")?.addEventListener("click",()=>{window.open("https://wa.me/?text="+encodeURIComponent(fmtDay(S.activeDay,S.menu?.menu?.[S.activeDay])),"_blank");});
  q("#btn-cpshop")?.addEventListener("click",()=>{
    const sh=buildShopping(S.menu.menu);const lines=[];
    Object.entries(sh).forEach(([cat,items])=>{const rem=items.filter(i=>!S.checked[i]);if(rem.length>0){lines.push(CAT_ICONS[cat]+" "+cat+":");rem.forEach(i=>lines.push("  • "+i));lines.push("");}});
    cpText(lines.join("\n").trim()).then(()=>{S.copyMsg="הועתק ✓";render();setTimeout(()=>{S.copyMsg="";render();},2500);});
  });
  qa("[data-shop]").forEach(el=>el.addEventListener("click",()=>{S.checked[el.dataset.shop]=!S.checked[el.dataset.shop];sv("checked",S.checked);render();}));
  qa("[data-fav]").forEach(b=>b.addEventListener("click",()=>{
    const[day,meal]=b.dataset.fav.split("||");const key=day+"||"+meal;
    const d=S.menu.menu[day]?.[meal];const idx=S.favorites.findIndex(f=>f.key===key);
    if(idx>=0)S.favorites.splice(idx,1);else if(d)S.favorites.push({key,day,meal,...d});
    sv("favorites",S.favorites);render();
  }));
  qa("[data-rfav]").forEach(b=>b.addEventListener("click",()=>{S.favorites=S.favorites.filter(f=>f.key!==b.dataset.rfav);sv("favorites",S.favorites);render();}));
  qa("[data-rep]").forEach(b=>b.addEventListener("click",()=>{
    const[day,meal]=b.dataset.rep.split("||");
    S.replaceTarget={day,meal,data:S.menu.menu[day]?.[meal]};S.replaceMode="choose";S.replaceError="";S.manualName="";S.manualIngredients="";S.manualPrep="";renderModal();
  }));
  qa("[data-sec]").forEach(b=>b.addEventListener("click",()=>{S.settingsSection=b.dataset.sec;render();}));
  q("#ktext")?.addEventListener("input",e=>{S.customKnowledge=e.target.value;});
  q("#btn-svk")?.addEventListener("click",()=>{sv("knowledge",S.customKnowledge);S.settingsSaved=true;render();setTimeout(()=>{S.settingsSaved=false;render();},2000);});
  qa("[data-mt]").forEach(b=>b.addEventListener("click",()=>{S.newMealType=b.dataset.mt;render();}));
  q("#nn")?.addEventListener("input",e=>S.newMealName=e.target.value);
  q("#ni")?.addEventListener("input",e=>S.newMealIngredients=e.target.value);
  q("#np")?.addEventListener("input",e=>S.newMealPrep=e.target.value);
  q("#btn-addmeal")?.addEventListener("click",()=>{
    if(!S.newMealName.trim())return;
    const ings=S.newMealIngredients.split(",").map(s=>s.trim()).filter(Boolean).map(n=>({n,q:""}));
    S.customMeals[S.newMealType].push({name:S.newMealName.trim(),ingredients:ings,prep:S.newMealPrep.trim(),custom:true});
    sv("customeals",S.customMeals);S.newMealName="";S.newMealIngredients="";S.newMealPrep="";render();
  });
  qa("[data-rc]").forEach(b=>b.addEventListener("click",()=>{
    const[type,i]=b.dataset.rc.split("||");S.customMeals[type].splice(parseInt(i),1);sv("customeals",S.customMeals);render();
  }));
  qa("[data-tog]").forEach(el=>el.addEventListener("click",()=>{
    const n=el.dataset.tog;const idx=S.disabledMeals.indexOf(n);
    if(idx>=0)S.disabledMeals.splice(idx,1);else S.disabledMeals.push(n);
    sv("disabled",S.disabledMeals);render();
  }));
}

function bindModalEvents(){
  q("#mbg")?.addEventListener("click",e=>{if(e.target===q("#mbg")){S.replaceTarget=null;S.replaceMode=null;renderModal();}});
  q("#mcl")?.addEventListener("click",()=>{S.replaceTarget=null;S.replaceMode=null;renderModal();});
  q("#btn-auto")?.addEventListener("click",async()=>{
    S.replacing=true;S.replaceError="";renderModal();
    try{
      const r=await apiCall("replace_meal",{day:S.replaceTarget.day,meal:S.replaceTarget.meal,currentName:S.replaceTarget.data.name,prefs:S.prefs,customKnowledge:S.customKnowledge});
      const{day,meal}=S.replaceTarget;S.menu.menu[day][meal]={...r};sv("menu",S.menu);
      S.replaceTarget=null;S.replaceMode=null;S.replacing=false;render();
    }catch(e){S.replaceError="שגיאה. נסה שוב.";S.replacing=false;renderModal();}
  });
  q("#btn-man")?.addEventListener("click",()=>{S.replaceMode="manual";renderModal();});
  q("#btn-frfav")?.addEventListener("click",()=>{if(S.replaceMode!=="fromFav"){S.replaceMode="fromFav";renderModal();}});
  q("#btn-bk")?.addEventListener("click",()=>{S.replaceMode="choose";renderModal();});
  q("#mn")?.addEventListener("input",e=>S.manualName=e.target.value);
  q("#mi")?.addEventListener("input",e=>S.manualIngredients=e.target.value);
  q("#mp")?.addEventListener("input",e=>S.manualPrep=e.target.value);
  q("#btn-svman")?.addEventListener("click",()=>{
    if(!S.manualName.trim()){S.replaceError="נדרש שם המנה";renderModal();return;}
    const{day,meal}=S.replaceTarget;
    S.menu.menu[day][meal]={name:S.manualName.trim(),ingredients:S.manualIngredients.split(",").map(s=>s.trim()).filter(Boolean).map(n=>({n,q:""})),prep:S.manualPrep.trim()};
    sv("menu",S.menu);S.replaceTarget=null;S.replaceMode=null;render();
  });
  qa("[data-uf]").forEach(el=>el.addEventListener("click",()=>{
    const fav=S.favorites.find(f=>f.key===el.dataset.uf);if(!fav)return;
    const{day,meal}=S.replaceTarget;S.menu.menu[day][meal]={name:fav.name,ingredients:fav.ingredients,prep:fav.prep};
    sv("menu",S.menu);S.replaceTarget=null;S.replaceMode=null;render();
  }));
}

function doGen(){
  S.phase="generating";render();
  setTimeout(()=>{
    try{
      const combined=buildMenu();
      S.menu={menu:combined,tips:TIPS};
      S.mode=S.pantry.trim()?"with_shopping":null;
      S.checked={};
      sv("menu",S.menu);sv("mode",S.mode);sv("checked",{});
      S.phase="done";render();
    }catch(e){S.errorMsg=e.message;S.phase="error";render();}
  },100);
}

// ═══════════════════════════
// INIT
// ═══════════════════════════
loadAll();
render();
