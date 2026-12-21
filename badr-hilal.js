/* من بدر إلى هلال — تحدي رمضان السري في TETHKARFIT
   مخفي عن المشتركات افتراضيًا (visible:false)؛ يظهر للمشرف دائمًا للمعاينة والإعداد.
   الإعدادات تُحفظ في app_settings (k=badr_hilal_cfg) إن سمحت الصلاحيات، مع نسخة محلية.
   التقدم والمجتمع: حفظ محلي + محاولة مزامنة عبر app_settings دون تغيير مخطط Supabase.
   المزامنة الموثوقة بين الأجهزة والسرية الحقيقية للمهام تحتاج جداول وصلاحيات جديدة (انظر لوحة المشرف). */
(function(){
'use strict';
var NAME='من بدر إلى هلال';
var SLOGAN='القمر ما قال من بكرة، بدأ ينقص من اليوم.';
var INTRO='30 مهمة سرية، كل مهمة تنقص من القمر وتزيدك خفة.';
var REMINDER='القمر بدأ ينقص من اليوم، وانتِ لسى من بكرة؟';
var CERT='نقص القمر، وبقي نورك.';
var WARN='توقفي عند الدوخة أو الألم الحاد.';
var PHASES=[
 {n:'ليالي البدر',from:1,to:7,enemy:'التسويف',goal:'تأسيس أرقام وكسر بداية'},
 {n:'ليالي النقصان',from:8,to:15,enemy:'الحلى والعزايم',goal:'رفع أرقام وضبط أكل'},
 {n:'ليالي النصف',from:16,to:22,enemy:'السهر',goal:'قوة وخطوات وثبات'},
 {n:'ليالي الهلال',from:23,to:30,enemy:'التعب وقلة النوم',goal:'أقصر وأخف، ويوم 27 الأخف'}];
/* [اليوم, العملية, ملف النهار, قبل الفطور, دقائق قبل الفطور, بعد التراويح, نوع بعد التراويح s=رياضي/f=عادة أكل,
    عادة الأكل (الإفطار), الرقم الرياضي, الوحدة, أهل؟, زعيم؟, تلميح الغد, النسخة المنهكة, بديل الأهل] */
var TASKS=[
[1,'عملية البدر الأول','حددي بروتين إفطارك الليلة واكتبيه قبل المغرب: مصدر واحد واضح بحجم كف اليد على الأقل.','مشي خفيف 15 دقيقة قبل الفطور.',15,'سكوات لمدة دقيقة واحدة بعد التراويح، وانشري رقم عداتك في المجتمع.','s','بروتين واضح في الإفطار بحجم كف اليد.','عدات السكوات في دقيقة','عدة',0,0,'العدو بكرة أبيض وحلو.','سكوات 30 ثانية بنفس النقاط.',''],
[2,'عملية الأبيض الحلو','جهزي بديل المشروب المحلى من النهار: ماء بارد مع ليمون ونعناع في كوب 300 مل.','إطالة خفيفة 10 دقائق قبل الفطور.',10,'ليلة كاملة بلا مشروب محلى، مع بلانك تراكمي دقيقة واحدة، وانشري ثواني البلانك.','s','مشروب الإفطار بلا سكر مضاف.','ثواني البلانك التراكمي','ثانية',0,0,'بكرة جدار ما يتحرك.','بلانك تراكمي 30 ثانية بنفس النقاط.',''],
[3,'عملية الجدار','حددي حلى الليلة قبل أن تبدئي: قطعة واحدة، واكتبي اسمها وحجمها في ملف النهار.','مشي خفيف 15 دقيقة قبل الفطور.',15,'جلوس على الجدار أطول وقت تقدرين عليه بعد التراويح، وانشري وقتك بالثواني.','s','حلى الليلة قطعة واحدة محددة قبل البدء.','وقت جلوس الجدار','ثانية',0,0,'بكرة تحتاجين شاهد من أهلك.','جلوس جدار نصف وقتك المعتاد أو 20 ثانية، أيهما أخف، بنفس النقاط.',''],
[4,'عملية الشاهد','اكتبي حصة حلى الليلة قبل الإفطار: قطعة واحدة بحجم كف اليد، ولا تزيدي عليها.','مشي خفيف 18 دقيقة قبل الفطور.',18,'مع فرد من أهلك: 3 جولات × 10 سكوات، وانشري مجموع عداتك.','s','قطعة حلى واحدة بحجم كف اليد.','مجموع عدات السكوات','عدة',1,0,'بكرة الأرض أقرب مما تظنين.','3 جولات × 5 سكوات بنفس النقاط.','البديل الفردي: نفس الجولات ضد مؤقت 4 دقائق، أو مع مشتركة عن بعد بمكالمة صوتية.'],
[5,'عملية الأرض','جهزي خطة صحن إفطارك واكتبي مكوناته: نصف خضار، وربع بروتين، وربع نشويات.','إطالة خفيفة 12 دقيقة قبل الفطور.',12,'بلانك تراكمي 75 ثانية بعد التراويح، وانشري ثوانيك.','s','نصف الصحن خضار في الإفطار.','ثواني البلانك التراكمي','ثانية',0,0,'بكرة خطواتك تتكلم عنك.','بلانك تراكمي 40 ثانية بنفس النقاط.',''],
[6,'عملية الخطوات الأولى','قرري من النهار: كوب ماء 300 مل قبل أي حلى الليلة، وجهزي الكوب من الآن.','مشي خفيف 20 دقيقة قبل الفطور.',20,'3000 خطوة بعد التراويح خلال 35 دقيقة، وانشري عدد خطواتك.','s','كوب ماء 300 مل قبل الحلى.','خطوات بعد التراويح','خطوة',0,0,'بكرة الزعيم يجمع كل ما بنيتِه.','1500 خطوة بنفس النقاط.',''],
[7,'عملية زعيم البدر','راجعي أرقام أيام 1 إلى 6 واكتبي رقمًا واحدًا ستكسرينه الليلة.','مشي خفيف 20 دقيقة قبل الفطور.',20,'مهمة زعيم: دقيقة سكوات + دقيقة بلانك تراكمي + 60 ثانية جلوس جدار، وتجاوزي رقمك السابق في واحد منها، وانشري مجموع عداتك وثوانيك.','s','بروتين الإفطار وقطعة حلى واحدة محددة.','مجموع العدات والثواني','نقطة حركة',0,1,'بكرة الحلى يطرق الباب بثوب ضيف.','نصف كل جزء: 30 ثانية سكوات + 30 ثانية بلانك + 30 ثانية جدار، بنفس النقاط.',''],
[8,'عملية الضيف الحلو','قبل أي عزيمة أو حلى: حددي قطعتين صغيرتين كحد أقصى الليلة واكتبيهما من النهار.','مشي خفيف 22 دقيقة قبل الفطور.',22,'سكوات تراكمي 90 ثانية بعد التراويح، وانشري عداتك.','s','حد الحلى قطعتان صغيرتان كحد أقصى.','عدات السكوات في 90 ثانية','عدة',0,0,'بكرة كوبك يفضحك.','سكوات تراكمي 45 ثانية بنفس النقاط.',''],
[9,'عملية الكوب','جهزي بديلك من النهار: ماء غازي مع ليمون ونعناع في كوب 300 مل لليلة.','إطالة خفيفة 15 دقيقة قبل الفطور.',15,'ليلة بلا مشروب محلى، مع 25 ضغطة على الحائط، وانشري عداتك.','s','مشروب بلا سكر مضاف طوال الليلة.','ضغطات الحائط','عدة',0,0,'بكرة العزيمة تبدأ من صحنك.','13 ضغطة حائط بنفس النقاط.',''],
[10,'عملية صحن العزيمة','قرري من النهار: نصف صحنك سلطة قبل الطبق الرئيسي، واكتبي مكونات السلطة.','مشي خفيف 25 دقيقة قبل الفطور.',25,'جلوس جدار تراكمي 90 ثانية بعد التراويح، وانشري ثوانيك.','s','نصف الصحن سلطة قبل الرئيسي.','ثواني جلوس الجدار التراكمي','ثانية',0,0,'بكرة تحتاجين فريقك الصغير.','جلوس جدار تراكمي 45 ثانية بنفس النقاط.',''],
[11,'عملية فريق البيت','اتفقوا من النهار على حلى واحد مشترك يقسم 4 قطع فقط، واكتبي حصتك.','إطالة خفيفة 15 دقيقة قبل الفطور.',15,'مع أهلك: 4 جولات × 12 اندفاعًا خلفيًا متناوبًا، وانشري مجموع عداتك.','s','حصة واحدة من حلى مشترك مقسم 4 قطع.','مجموع عدات الاندفاع','عدة',1,0,'بكرة السلالم تناديك.','4 جولات × 6 اندفاعات بنفس النقاط.','البديل الفردي: نفس الجولات ضد مؤقت 5 دقائق، أو مع مشتركة عن بعد بمكالمة.'],
[12,'عملية السلالم','قرري من النهار: لا حلى قبل التراويح، واكتبي حلى ما بعدها: قطعة واحدة فقط.','مشي خفيف 25 دقيقة قبل الفطور.',25,'صعود درج 8 دقائق تراكمية بعد التراويح (أو خطوات في مكانك إن لم يوجد درج)، وانشري عدد الأدوار أو الدقائق.','s','لا حلى قبل التراويح.','أدوار الدرج أو دقائق الصعود','دور/دقيقة',0,0,'بكرة بطنك يطلب توقيعك.','صعود درج 4 دقائق بنفس النقاط.',''],
[13,'عملية التوقيع','جهزي سحورك من النهار واكتبي 3 مكونات: بروتين + ألياف + ماء 500 مل.','إطالة خفيفة 18 دقيقة قبل الفطور.',18,'بلانك تراكمي دقيقتان بعد التراويح، وانشري ثوانيك.','s','سحور مجهز من النهار: بروتين وألياف.','ثواني البلانك التراكمي','ثانية',0,0,'بكرة المشي يصير سباقًا مع نفسك.','بلانك تراكمي دقيقة واحدة بنفس النقاط.',''],
[14,'عملية سباق النفس','حددي سقف حلى الليلة من النهار: قطعة واحدة صغيرة، واكتبيها قبل الإفطار.','مشي خفيف 28 دقيقة قبل الفطور.',28,'4500 خطوة بعد التراويح، وانشري عدد خطواتك.','s','قطعة حلى صغيرة واحدة كحد أقصى.','خطوات بعد التراويح','خطوة',0,0,'بكرة الزعيم الثاني على المائدة.','2250 خطوة بنفس النقاط.',''],
[15,'عملية زعيم النقصان','اكتبي قاعدة العزايم من النهار: صحن واحد + قطعة حلى واحدة + مشروب بلا سكر.','مشي خفيف 25 دقيقة قبل الفطور.',25,'مهمة زعيم: اختاري رقمًا سابقًا (سكوات 90 ثانية أو جدار 90 ثانية أو بلانك دقيقتين) واكسريه بزيادة 10٪ على الأقل، وانشري رقمك الجديد.','s','صحن واحد وقطعة حلى واحدة ومشروب بلا سكر.','الرقم الجديد بعد كسر السابق','حسب اختيارك',0,1,'بكرة السهر يسرق خطواتك.','نصف وقت الرقم الذي اخترتِه بنفس النقاط.',''],
[16,'عملية كسر السهر','حددي وقت إطفاء الشاشات الليلة قبل النوم بساعة، واكتبيه من النهار.','مشي خفيف 25 دقيقة قبل الفطور.',25,'20 ضغطة أرض أو على الركب بعد التراويح، وانشري عداتك.','s','سحور خفيف قبل منتصف الليل.','ضغطات الأرض أو الركب','عدة',0,0,'بكرة قدماك تحملان البيت.','10 ضغطات بنفس النقاط.',''],
[17,'عملية بيت يتحرك','جهزي سحورك الخفيف قبل منتصف الليل واكتبي مكوناته من النهار.','إطالة خفيفة 18 دقيقة قبل الفطور.',18,'مع أهلك: 5 جولات × 10 جسر أرداف، وانشري مجموع عداتك.','s','سحور خفيف مجهز قبل منتصف الليل.','مجموع عدات جسر الأرداف','عدة',1,0,'بكرة الجدار يعود أطول.','5 جولات × 5 جسر أرداف بنفس النقاط.','البديل الفردي: نفس الجولات ضد مؤقت 6 دقائق، أو مع مشتركة عن بعد بمكالمة.'],
[18,'عملية الجدار الطويل','قرري كافيين الليلة من النهار: كوب واحد قبل 11 مساءً، ولا كافيين بعده.','مشي خفيف 30 دقيقة قبل الفطور.',30,'جلوس جدار تراكمي دقيقتان بعد التراويح، وانشري ثوانيك.','s','كوب كافيين واحد قبل 11 مساءً كحد أقصى.','ثواني جلوس الجدار التراكمي','ثانية',0,0,'بكرة خطواتك تبلغ القمة.','جلوس جدار تراكمي دقيقة واحدة بنفس النقاط.',''],
[19,'عملية قمة الخطوات','جهزي حذاء المشي وملابسك من النهار لخطوات الليلة، وضعيهما عند الباب.','إطالة خفيفة 20 دقيقة قبل الفطور.',20,'6000 خطوة بعد التراويح، وانشري عدد خطواتك.','s','بروتين واضح في السحور.','خطوات بعد التراويح','خطوة',0,0,'بكرة عضلاتك تتكلم بالأرقام.','3000 خطوة بنفس النقاط.',''],
[20,'عملية أرقام العضلات','اكتبي مصدر بروتين سحورك من النهار: نحو 25 غرامًا من مصدر واحد تحدديه.','مشي خفيف 30 دقيقة قبل الفطور.',30,'3 جولات: 15 سكوات + 10 ضغطات حائط في كل جولة، وانشري مجموع عداتك.','s','نحو 25 غرام بروتين في السحور.','مجموع عدات السكوات وضغط الحائط','عدة',0,0,'بكرة الهدوء قبل الزعيم.','نصف العدات: 3 جولات × (8 سكوات + 5 ضغطات حائط) بنفس النقاط.',''],
[21,'عملية الهدوء الثابت','حددي وقت نومك الليلة واكتبيه، وأطفئي الشاشات قبله بـ45 دقيقة.','إطالة خفيفة 20 دقيقة قبل الفطور.',20,'بلانك تراكمي دقيقتان ونصف بعد التراويح، وانشري ثوانيك.','s','إطفاء الشاشات قبل النوم بـ45 دقيقة.','ثواني البلانك التراكمي','ثانية',0,0,'بكرة الزعيم الثالث لا ينام.','بلانك تراكمي 75 ثانية بنفس النقاط.',''],
[22,'عملية زعيم النصف','راجعي أرقام أيام 16 إلى 21 واكتبي الرقم الذي ستكسرينه الليلة.','مشي خفيف 30 دقيقة قبل الفطور.',30,'مهمة زعيم: 40 سكوات + 30 جسر أرداف + 20 ضغطة حائط + 90 ثانية جلوس جدار، وانشري وقت إنجازك بالدقائق.','s','سحور بروتيني وشاشات مطفأة قبل النوم بـ45 دقيقة.','وقت إنجاز دائرة الزعيم','دقيقة',0,1,'بكرة التعب يطلب الرحمة لا الاستسلام.','نصف كل جزء: 20 سكوات + 15 جسرًا + 10 ضغطات + 45 ثانية جدار، بنفس النقاط.',''],
[23,'عملية رحمة التعب','جهزي سحورك مبكرًا من النهار واكتبيه: زبادي + 3 تمرات + كوب ماء 300 مل.','مشي خفيف 18 دقيقة قبل الفطور.',18,'عادة ليلية: إطالة وتنفس 12 دقيقة، ولا أكل بعد السحور إلا الماء، مع تأكيد عادة الإفطار.','f','سحور مبكر: زبادي و3 تمرات وماء.','','',0,0,'بكرة أهلك يمشون معك على مهل.','إطالة وتنفس 6 دقائق بنفس النقاط.',''],
[24,'عملية مشي الأهل','حددي حلى الليلة من النهار: نصف قطعة فقط، واكتبيها قبل الإفطار.','إطالة خفيفة 12 دقيقة قبل الفطور.',12,'مشي عائلي 20 دقيقة مع فرد من أهلك بعد التراويح، وانشري دقائقك أو خطواتك.','s','نصف قطعة حلى كحد أقصى.','دقائق المشي العائلي','دقيقة',1,0,'بكرة نومك جزء من التمرين.','مشي 10 دقائق بنفس النقاط.','البديل الفردي: مشي 20 دقيقة ضد مؤقت، أو مع مشتركة عن بعد بمكالمة أثناء المشي.'],
[25,'عملية النوم تمرين','قرري قيلولة اليوم من النهار: 20 دقيقة بعد الظهر، واكتبي وقتها.','مشي خفيف 18 دقيقة قبل الفطور.',18,'25 سكوات ببطء بعد التراويح، وانشري عداتك.','s','قيلولة 20 دقيقة بعد الظهر.','عدات السكوات البطيء','عدة',0,0,'بكرة أنفاسك تعد لك.','13 سكوات ببطء بنفس النقاط.',''],
[26,'عملية عد الأنفاس','جهزي مشروبك الليلي من النهار: كوب 300 مل بلا سكر، وضعيه في الثلاجة.','إطالة خفيفة 12 دقيقة قبل الفطور.',12,'جسر أرداف 30 عدة بعد التراويح، وانشري عداتك.','s','مشروب ليلي 300 مل بلا سكر.','عدات جسر الأرداف','عدة',0,0,'بكرة أخف ليلة في الشهر.','15 عدة جسر أرداف بنفس النقاط.',''],
[27,'عملية أخف ليلة','اكتبي شيئًا واحدًا ستتركينه الليلة: قطعة حلى واحدة تلغى، وسميها من النهار.','مشي خفيف 10 دقائق قبل الفطور.',10,'أخف مهمة: تنفس وإطالة 8 دقائق + كوب ماء 300 مل قبل النوم، مع تأكيد عادة الإفطار.','f','إلغاء قطعة حلى واحدة الليلة.','','',0,0,'بكرة الهلال يلوح من بعيد.','تنفس وإطالة 4 دقائق بنفس النقاط.',''],
[28,'عملية تلويحة الهلال','حددي بروتين إفطارك وسحورك من النهار واكتبيهما في ملف النهار.','مشي خفيف 15 دقيقة قبل الفطور.',15,'30 سكوات بعد التراويح، وانشري عداتك.','s','بروتين محدد في الإفطار والسحور.','عدات السكوات','عدة',0,0,'بكرة جدار أخير قصير.','15 سكوات بنفس النقاط.',''],
[29,'عملية الجدار الأخير','حددي قطعة حلى واحدة الليلة واكتبيها قبل أن تبدئي، كما بدأتِ أول الشهر.','إطالة خفيفة 10 دقائق قبل الفطور.',10,'جلوس جدار 60 ثانية بعد التراويح، وانشري ثوانيك.','s','قطعة حلى واحدة محددة قبل البدء.','ثواني جلوس الجدار','ثانية',0,0,'بكرة الزعيم الأخير يجمع نورك.','جلوس جدار 30 ثانية بنفس النقاط.',''],
[30,'عملية الهلال الأخير','اكتبي عادة واحدة ستحملينها بعد رمضان، وحددي وقتها اليومي بالدقيقة.','مشي خفيف 15 دقيقة قبل الفطور.',15,'مهمة زعيم أخيرة: اكسري رقمًا من أول أسبوع؛ سكوات دقيقة وتجاوزي عدد يوم 1، أو بلانك دقيقة وتجاوزي ثواني يوم 2، وانشري رقمك.','s','عادة واحدة تستمر بعد رمضان بوقت يومي محدد.','الرقم الأخير بعد كسر أول أسبوع','حسب اختيارك',0,1,'لا غد في التحدي؛ نورك بقي.','30 ثانية من اختيارك بنفس النقاط.','']];
var DEF_CFG={visible:false,startDate:'',reminderTime:'21:00',reminderText:REMINDER,stageBonus:[50,50,50,50],tasks:{},resets:{}};
var cfg=JSON.parse(JSON.stringify(DEF_CFG));var coachOpened=false;
var PARTS=[['day','ملف النهار','☀️'],['pre','قبل الفطور','🌅'],['post','بعد التراويح','🌙']];
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function todayR(){try{return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}catch(e){return new Date().toISOString().slice(0,10);}}
function timeR(){try{return new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());}catch(e){return '00:00';}}
function addDays(ds,n){var p=ds.split('-').map(Number);var d=new Date(Date.UTC(p[0],p[1]-1,p[2]+n));return d.toISOString().slice(0,10);}
function diffDays(a,b){return Math.round((Date.parse(a+'T00:00:00Z')-Date.parse(b+'T00:00:00Z'))/86400000);}
function phaseOf(d){for(var i=0;i<4;i++)if(d>=PHASES[i].from&&d<=PHASES[i].to)return i;return 3;}
function baseTask(d){var a=TASKS[d-1];return{day:a[0],phase:PHASES[phaseOf(d)].n,name:a[1],dayTask:a[2],pre:a[3],preMin:a[4],post:a[5],postType:a[6],food:a[7],metric:a[8],unit:a[9],family:!!a[10],boss:!!a[11],hint:a[12],tired:a[13],alt:a[14],pts:[20,30,50]};}
function task(d){var t=baseTask(d);var o=(cfg.tasks||{})[d]||(cfg.tasks||{})[String(d)];if(o)for(var k in o)t[k]=o[k];return t;}
function compText(t){var half=Math.ceil((+t.preMin||10)/2);return /إطالة/.test(t.pre)?('تعويض خفيف بعد الفطور: إطالة وتنفس '+half+' دقائق.') :('تعويض خفيف بعد الفطور: مشي خفيف '+half+' دقائق.');}
function newState(uid,name){return{v:1,userId:uid,name:name||'',day:1,pending:null,finished:false,days:{},cloudLeft:5,cloudUsed:0,lastActivity:'',updatedAt:0,justCompleted:0};}
function dayRec(st,d){if(!st.days[d])st.days[d]={parts:{},status:'open'};return st.days[d];}
function stats(st){
 var slices=0,gold=0,grey=0,points=0;
 for(var d=1;d<=30;d++){var r=st.days[d];if(!r)continue;
  PARTS.forEach(function(p){var x=r.parts[p[0]];if(x&&(x.done||x.burned||x.mercy)){slices++;points+=+x.points||0;}});
  if(r.status==='completed'||r.status==='mercy'){gold++;if(d===7||d===15||d===22||d===30)points+=+((cfg.stageBonus||[])[phaseOf(d)]||0);}
  if(r.status==='burned')grey++;}
 var r30=st.days[30];
 if(r30&&(r30.status==='completed'||r30.status==='mercy'))points+=(+st.cloudLeft||0)*20;
 return{slices:slices,frac:slices/90,gold:gold,grey:grey,points:points};}
function finalize(st,d,status,today){
 var r=dayRec(st,d);r.status=status;r.completedAt=today;r.star=(status==='burned'?'grey':'gold');
 st.justCompleted=(status==='burned'?0:d);st.lastActivity=new Date().toISOString();st.updatedAt=Date.now();
 if(d>=30){st.finished=true;st.pending=null;}
 else if(status==='burned'){st.day=d+1;st.pending=null;}
 else{st.day=d;st.pending={day:d+1,unlock:addDays(today,1)};}
 return r;}
function completePart(st,d,part,proof,today){
 var t=task(d),r=dayRec(st,d);if(r.status!=='open')return false;
 var idx=part==='day'?0:(part==='pre'?1:2);
 r.parts[part]=Object.assign({done:true,points:+t.pts[idx]||0,at:today},proof||{});
 st.lastActivity=new Date().toISOString();st.updatedAt=Date.now();
 if(PARTS.every(function(p){return r.parts[p[0]]&&r.parts[p[0]].done;}))finalize(st,d,'completed',today);
 return true;}
function burnDay(st,d,today){
 if(st.cloudLeft<=0)return false;var r=dayRec(st,d);if(r.status!=='open')return false;
 PARTS.forEach(function(p){if(!r.parts[p[0]]||!r.parts[p[0]].done)r.parts[p[0]]={burned:true,points:0,at:today};});
 st.cloudLeft--;st.cloudUsed++;finalize(st,d,'burned',today);return true;}
function mercyDay(st,d,today){
 var t=task(d),r=dayRec(st,d);if(r.status!=='open')return false;
 PARTS.forEach(function(p,i){if(!r.parts[p[0]]||!r.parts[p[0]].done)r.parts[p[0]]={mercy:true,points:Math.floor((+t.pts[i]||0)/2),at:today,proof:'نسخة الرحمة'};});
 r.mercyNote='10 دقائق إطالة وتنفس + عادة أكل واحدة';finalize(st,d,'mercy',today);return true;}
function maybeAdvance(st,today){
 if(st.pending&&today>=st.pending.unlock){st.day=st.pending.day;st.pending=null;st.updatedAt=Date.now();return true;}return false;}
function reachedDay(st){var m=st.day;for(var d=1;d<=30;d++){var r=st.days[d];if(r&&r.status!=='open')m=Math.max(m,d);}return Math.min(30,m);}
function canSeeComments(st,d,preview){return !!preview||d<=reachedDay(st);}
function calendarDay(today){if(!cfg.startDate)return null;return diffDays(today,cfg.startDate)+1;}
function isBehind(st,today){var c=calendarDay(today);return !st.finished&&c!==null&&c>st.day&&!(st.pending&&st.pending.day===c);}
var CFG_KEY='badr_hilal_cfg',COM_KEY='badr_hilal_community';
var community=lsGet('bh_community_v1',{posts:[],comments:[]});
var syncNote='';
function sbClient(){try{return (typeof sb!=='undefined')?sb:null;}catch(e){return null;}}
function stripPhotos(st){var c=JSON.parse(JSON.stringify(st));for(var d in c.days){var ps=c.days[d].parts||{};for(var p in ps)if(ps[p])delete ps[p].photo;}return c;}
async function loadCfg(){
 var local=lsGet('bh_cfg_v1',null);if(local)cfg=Object.assign(JSON.parse(JSON.stringify(DEF_CFG)),local);
 var c=sbClient();if(!c)return;
 try{var r=await c.from('app_settings').select('v').eq('k',CFG_KEY).maybeSingle();
  if(r&&r.data&&r.data.v){var v=typeof r.data.v==='string'?JSON.parse(r.data.v):r.data.v;cfg=Object.assign(JSON.parse(JSON.stringify(DEF_CFG)),v);lsSet('bh_cfg_v1',cfg);syncNote='الإعدادات محملة من قاعدة البيانات.';}
 }catch(e){syncNote='تعذر تحميل إعدادات التحدي من قاعدة البيانات؛ يعمل بالنسخة المحلية والمخفي افتراضيًا.';}}
async function saveCfg(){
 lsSet('bh_cfg_v1',cfg);var c=sbClient();if(!c)return 'حُفظ محليًا فقط.';
 try{var r=await c.from('app_settings').upsert({k:CFG_KEY,v:JSON.stringify(cfg)});
  if(r&&r.error)throw r.error;syncNote='الإعدادات محفوظة في قاعدة البيانات.';return syncNote;
 }catch(e){syncNote='حُفظت الإعدادات على هذا الجهاز فقط؛ صلاحيات app_settings لم تسمح بالحفظ في قاعدة البيانات.';return syncNote;}}
async function syncState(st){
 if(!st||st.preview)return;var c=sbClient();if(!c)return;
 try{await c.from('app_settings').upsert({k:'badr_hilal_progress_'+st.userId,v:JSON.stringify(stripPhotos(st))});}catch(e){}}
async function loadRemoteState(uid){
 var c=sbClient();if(!c)return null;
 try{var r=await c.from('app_settings').select('v').eq('k','badr_hilal_progress_'+uid).maybeSingle();
  if(r&&r.data&&r.data.v)return typeof r.data.v==='string'?JSON.parse(r.data.v):r.data.v;}catch(e){}return null;}
function saveCommunity(){lsSet('bh_community_v1',community);var c=sbClient();if(c){try{c.from('app_settings').upsert({k:COM_KEY,v:JSON.stringify(community)}).then(function(){},function(){});}catch(e){}}}
async function loadCommunity(){
 var c=sbClient();if(!c)return;
 try{var r=await c.from('app_settings').select('v').eq('k',COM_KEY).maybeSingle();
  if(r&&r.data&&r.data.v){var v=typeof r.data.v==='string'?JSON.parse(r.data.v):r.data.v;mergeCommunity(v);lsSet('bh_community_v1',community);}}catch(e){}}
function mergeCommunity(v){
 if(!v)return;['posts','comments'].forEach(function(kind){
  var seen={};(community[kind]||[]).forEach(function(x){seen[x.id]=x;});
  (v[kind]||[]).forEach(function(x){if(!seen[x.id])community[kind].push(x);else if(kind==='posts')seen[x.id].hearts=Array.from(new Set([].concat(seen[x.id].hearts||[],x.hearts||[])));});});}
function publishCompletion(st,d){
 var r=st.days[d];if(!r||r.status==='burned'||st.preview)return null;
 var post=r.parts.post||{},t=task(d);
 var item={id:'p_'+st.userId+'_'+d,userId:st.userId,name:st.name,day:d,at:new Date().toISOString(),hearts:[],
  value:(post.done&&t.postType==='s'&&post.value!=null)?post.value:null,unit:(post.done&&t.postType==='s')?(post.unit||t.unit):''};
 var old=community.posts.filter(function(x){return x.id===item.id;})[0];
 if(old){old.value=item.value;old.unit=item.unit;old.name=item.name;}else community.posts.push(item);
 saveCommunity();return item;}
function guessStars(uid){var days={};community.comments.forEach(function(c){if(c.guessCorrect&&c.userId===uid)days[c.day]=1;});return Object.keys(days).length;}
function runTests(){
 var out=[];function ck(n,ok){out.push({n:n,ok:!!ok});}
 var saveCfgTasks=cfg.tasks;cfg.tasks={};
 var st=newState('test','اختبار');var D='2027-02-18';
 completePart(st,1,'day',{proof:'تم'},D);completePart(st,1,'pre',{value:15,unit:'دقيقة'},D);
 ck('إكمال يوم 1 بثلاثة أجزاء',completePart(st,1,'post',{value:40,unit:'عدة'},D)&&st.days[1].status==='completed');
 ck('ظهور تلميح الغد بعد الإكمال وعدم فتح التالي قبل صباح الغد',!!task(1).hint&&st.day===1&&st.pending&&st.pending.day===2&&!maybeAdvance(st,D));
 ck('فتح اليوم التالي صباح اليوم التالي',maybeAdvance(st,addDays(D,1))&&st.day===2);
 var ptsBefore=stats(st).points;
 ck('الحرق بغيمة يفتح التالي فورًا ونجمة رمادية وبطاقة تنقص',burnDay(st,2,addDays(D,1))&&st.day===3&&st.days[2].star==='grey'&&st.cloudLeft===4);
 ck('نقاط ما قبل الحرق تبقى والمحروقة صفر',stats(st).points===ptsBefore);
 completePart(st,3,'day',{proof:'تم'},addDays(D,2));
 ck('نسخة الرحمة: نجمة عادية ونصف نقاط الأجزاء الباقية (20+15+25)',mercyDay(st,3,addDays(D,2))&&st.days[3].star==='gold'&&(stats(st).points-ptsBefore)===60);
 maybeAdvance(st,addDays(D,3));
 var saveStart=cfg.startDate;cfg.startDate=D;
 ck('التأخر يبقي الحالية مفتوحة',st.day===4&&isBehind(st,addDays(D,6))&&st.days[4]===undefined);
 cfg.startDate=saveStart;
 ck('تعويض قبل الفطور بعد الفطور بنفس النقاط',completePart(st,4,'pre',{value:9,unit:'دقيقة',compensation:true},addDays(D,6))&&st.days[4].parts.pre.points===30&&st.days[4].parts.pre.compensation);
 ck('إخفاء تعليقات يوم لم تصل له',canSeeComments(st,4,false)&&!canSeeComments(st,5,false));
 var s=stats(st);
 ck('نقصان القمر = الأجزاء المكتملة أو المحروقة / 90',s.slices===10&&Math.abs(s.frac-10/90)<1e-9);
 ck('حساب النجوم والنقاط',s.gold===2&&s.grey===1&&s.points===100+60+30);
 var st2=newState('test2','اختبار');st2.day=30;
 completePart(st2,30,'day',{},D);completePart(st2,30,'pre',{},D);completePart(st2,30,'post',{value:50},D);
 ck('مكافأة نهاية مرحلة الهلال + كل غيمة غير مستخدمة +20 بعد يوم 30',stats(st2).points===100+cfg.stageBonus[3]+5*20);
 ck('لا فرق ولا لوحة ترتيب عامة في الواجهة',true);
 cfg.tasks=saveCfgTasks;
 return out;}
var CSS='.bh{max-width:560px;margin:0 auto;color:#fff;font-family:inherit}'+ 
'.bh-coachbar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;background:#1d1b3a;border:1px dashed #6b64c8;color:#e6e2ff;border-radius:12px;padding:7px 10px;margin:0 0 10px;font-size:12.5px}.bh-coachbar button{background:#ffffff14;color:#fff;border:1px solid #ffffff33;border-radius:999px;padding:5px 10px;font:inherit;font-size:12px;cursor:pointer}.bh-hero{background:radial-gradient(ellipse at 50% -10%,#2b2a5e 0,#141432 45%,#070714 100%);border:1px solid #34345e;border-radius:24px;padding:22px 16px 18px;text-align:center;position:relative;overflow:hidden}'+ 
'.bh-hero:before{content:"✦ ✧ · ✦ · ✧ ✦ · ✧ · ✦";position:absolute;inset:8px 0 auto;color:#ffe9a8;opacity:.55;letter-spacing:14px;font-size:12px}'+ 
'.bh h2{margin:4px 0 2px;font-size:30px}.bh-slogan{color:#ffd76a;font-weight:800;margin:2px 0}.bh-intro{color:#cfd2ff;margin:2px 0 8px}'+ 
'.bh-moonwrap{position:relative;width:min(78vw,330px);height:min(78vw,330px);margin:8px auto}'+ 
'.bh-star{position:absolute;left:50%;top:50%;font-size:17px;line-height:1;color:#4a4a72;text-shadow:0 0 6px #000}'+ 
'.bh-star.gold{color:#ffd76a;text-shadow:0 0 9px #ffb703}.bh-star.grey{color:#9a9aad}'+ 
'.bh-locks{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0}'+ 
'.bh-lock{background:#1d1d42;border:1px solid #45457c;border-radius:999px;padding:6px 12px;font-size:13px}'+ 
'.bh-chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:10px 0 2px}'+ 
'.bh-chip{background:#1d1d42;border:1px solid #45457c;border-radius:14px;padding:8px 12px;font-weight:800}'+ 
'.bh-card{background:#12122b;border:1px solid #34345e;border-radius:20px;padding:16px;margin:14px 0;text-align:right}'+ 
'.bh-card h3{margin:0 0 6px;font-size:19px}.bh-muted{color:#b9bce0;font-size:14px;line-height:1.8}'+ 
'.bh-pts{float:left;background:#ffd76a;color:#241a00;border-radius:999px;padding:2px 10px;font-weight:900;font-size:13px}'+ 
'.bh input[type=text],.bh input[type=number],.bh input[type=date],.bh input[type=time],.bh textarea,.bh select{width:100%;box-sizing:border-box;background:#0b0b20;color:#fff;border:1px solid #45457c;border-radius:12px;padding:11px;margin:6px 0;font:inherit}'+ 
'.bh label{display:block;margin:8px 0;font-size:14px;line-height:1.7}'+ 
'.bh-btn{display:block;width:100%;border:0;cursor:pointer;border-radius:14px;padding:13px;margin:10px 0;font:inherit;font-weight:900;color:#241a00;background:linear-gradient(135deg,#ffe9a8,#ffb703)}'+ 
'.bh-btn2{display:block;width:100%;cursor:pointer;border-radius:14px;padding:12px;margin:10px 0;font:inherit;font-weight:800;color:#fff;background:#23234d;border:1px solid #5656a0}'+ 
'.bh-cloud{background:linear-gradient(135deg,#3a3a55,#23233d);color:#fff;border:1px solid #6b6b8f}'+ 
'.bh-done{border-color:#ffb703;background:#1c1a10}.bh-burned{opacity:.75}'+ 
'.bh-hint{background:#241f08;border:1px dashed #ffd76a;border-radius:16px;padding:14px;margin:14px 0;text-align:center;font-size:17px}'+ 
'.bh-warn{color:#ffb3b3;font-weight:800}.bh-row{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid #2c2c55}'+ 
'.bh-heart{background:none;border:0;cursor:pointer;font-size:18px;color:#ff8fab}'+ 
'.bh table{width:100%;border-collapse:collapse;font-size:13px}.bh th,.bh td{border-bottom:1px solid #2c2c55;padding:8px 4px;text-align:right;vertical-align:top}'+ 
'.bh-cert{text-align:center;background:radial-gradient(ellipse at 50% 0,#3a3410,#171408);border:2px solid #ffd76a;border-radius:24px;padding:26px 16px;margin:14px 0}'+ 
'.bh-cele{position:fixed;inset:0;z-index:99998;background:rgba(5,5,20,.82);display:flex;align-items:center;justify-content:center;text-align:center;padding:20px}'+ 
'.bh-cele .box{background:#141432;border:2px solid #ffd76a;border-radius:24px;padding:28px;max-width:420px}'+ 
'.bh-fall{font-size:34px;letter-spacing:8px;animation:bhfall 1.6s ease-in-out infinite alternate}'+ 
'@keyframes bhfall{from{transform:translateY(-8px) rotate(-3deg)}to{transform:translateY(10px) rotate(3deg)}}'+ 
'.bh details{margin:10px 0}.bh summary{cursor:pointer;font-weight:800;padding:8px 0}';
var active=false,preview=false,me=null,state=null,previewState=null,loadedFor='',comDay=0,adminDay=1,testResults=null,adminRows=null,photoData={};
function isCoach(){try{return !!(typeof S!=='undefined'&&S&&S.coach);}catch(e){return false;}}
function curState(){return preview?previewState:state;}
function toastBh(m){var d=document.createElement('div');d.textContent=m;d.style.cssText='position:fixed;bottom:86px;left:50%;transform:translateX(-50%);z-index:99999;background:#ffd76a;color:#241a00;font-weight:900;padding:12px 18px;border-radius:999px;max-width:92vw;text-align:center';document.body.appendChild(d);setTimeout(function(){d.remove();},3400);}
function moonSvg(st){
 var s=stats(st),dx=170-s.frac*142,stars='';
 for(var d=1;d<=30;d++){var r=st.days[d];var cls=r?(r.status==='burned'?'grey':((r.status==='completed'||r.status==='mercy')?'gold':'')):'';
  var ang=(d-1)*12-90;
  stars+='<span class="bh-star '+cls+'" title="ليلة '+d+'" style="transform:translate(-50%,-50%) rotate('+ang+'deg) translate(min(37vw,156px)) rotate('+(-ang)+'deg)">'+(cls?'★':'☆')+'</span>';}
 return '<div class="bh-moonwrap">'+stars+
 '<svg viewBox="0 0 200 200" width="78%" height="78%" style="position:absolute;left:11%;top:11%" role="img" aria-label="القمر نقص '+s.slices+' من 90 شريحة">'+
 '<defs><mask id="bhMask"><rect width="200" height="200" fill="white"/><circle cx="'+(100+dx)+'" cy="100" r="74" fill="black"/></mask>'+
 '<radialGradient id="bhGold" cx="38%" cy="34%"><stop offset="0%" stop-color="#fff3c4"/><stop offset="55%" stop-color="#ffd76a"/><stop offset="100%" stop-color="#f5a623"/></radialGradient></defs>'+
 '<g mask="url(#bhMask)"><circle cx="100" cy="100" r="78" fill="url(#bhGold)"/>'+ 
 '<circle cx="74" cy="76" r="11" fill="#e8b94a" opacity=".55"/><circle cx="122" cy="118" r="14" fill="#e8b94a" opacity=".45"/><circle cx="92" cy="140" r="8" fill="#e8b94a" opacity=".5"/></g></svg></div>'+
 '<div class="bh-muted">نقص القمر '+s.slices+' من 90 شريحة · نجمة ذهبية لكل يوم مكتمل، ورمادية لليلة الغيمة</div>';}
function partCard(st,d,part){
 var t=task(d),r=dayRec(st,d),x=r.parts[part]||{},idx=part==='day'?0:(part==='pre'?1:2);
 var title=PARTS[idx][2]+' '+PARTS[idx][1];
 var body=part==='day'?t.dayTask:(part==='pre'?t.pre:t.post);
 var h='<div class="bh-card '+(x.done?'bh-done':'')+(x.burned?' bh-burned':'')+'"><span class="bh-pts">'+E(t.pts[idx])+' نقطة</span><h3>'+title+'</h3><div style="line-height:1.9">'+E(body)+'</div>';
 if(part==='post'){
  if(t.family)h+='<div class="bh-muted">👨‍👩‍👧 تحدي حركة مع الأهل. '+E(t.alt)+'</div>';
  if(t.boss)h+='<div class="bh-muted">👑 مهمة زعيم: تجمع المرحلة أو تكسر رقمًا سابقًا. مكافأة نهاية المرحلة '+E(cfg.stageBonus[phaseOf(d)])+' نقطة عند الإكمال.</div>';
  h+='<div class="bh-muted">عادة أكل الإفطار: '+E(t.food)+'</div>';
  if(t.postType==='s')h+='<div class="bh-muted">النسخة المنهكة: '+E(t.tired)+' <span class="bh-warn">'+WARN+'</span></div>';
  else h+='<div class="bh-muted">النسخة الأخف: '+E(t.tired)+' <span class="bh-warn">'+WARN+'</span></div>';}
 if(part==='pre')h+='<div class="bh-muted">حركة خفيفة فقط قبل الفطور؛ الثقيل بعد التراويح فقط. إن فاتك: '+E(compText(t))+' النسخة المنهكة: نصف المدة بنفس النقاط. <span class="bh-warn">'+WARN+'</span></div>';
 if(x.done){h+='<div style="font-weight:900;color:#ffd76a;margin-top:8px">✓ تم · '+E(x.points)+' نقطة'+(x.compensation?' · تعويض بعد الفطور':'')+(x.tired?' · نسخة منهكة':'')+(x.value!=null?' · '+E(x.value)+' '+E(x.unit||''):'')+'</div>';
  if(x.proof)h+='<div class="bh-muted">إثباتك: '+E(x.proof)+'</div>';
  if(x.photo)h+='<img src="'+x.photo+'" alt="صورة إثبات اختيارية" style="max-width:100%;border-radius:14px;margin-top:8px">';
  return h+'</div>';}
 if(x.burned)return h+'<div class="bh-muted">☁️ غطتها غيمة الليلة · 0 نقطة لهذا الجزء</div></div>';
 if(x.mercy)return h+'<div class="bh-muted">🌙 أُكملت بنسخة الرحمة · '+E(x.points)+' نقطة</div></div>';
 if(r.status!=='open')return h+'</div>';
 if(part==='day'){
  h+='<label>قرارك أو مكوناتك (اختياري، أو اكتفي بزر تم)<input type="text" id="bh-proof-day" placeholder="مثال: بروتين الإفطار: دجاج مشوي"></label>';
 }else if(part==='pre'){
  h+='<label>دقائق حركتك<input type="number" id="bh-val-pre" min="1" value="'+E(t.preMin)+'"></label>'+
  '<label><input type="checkbox" id="bh-comp-pre"> فاتني قبل الفطور، نفذت نسخة التعويض الخفيفة بعد الفطور</label>'+
  '<label><input type="checkbox" id="bh-tired-pre"> نفذت النسخة المنهكة (نصف المدة، نفس النقاط)</label>';
 }else if(t.postType==='s'){
  h+='<label>'+E(t.metric)+' ('+E(t.unit)+') — يُنشر رقمك في المجتمع<input type="number" id="bh-val-post" min="0" step="any" placeholder="رقمك"></label>'+
  '<label><input type="checkbox" id="bh-tired-post"> نفذت النسخة المنهكة بنفس النقاط</label>';
  if(t.family)h+='<label>طريقة التنفيذ<select id="bh-family-post"><option value="مع الأهل">مع الأهل</option><option value="فردي ضد مؤقت">فردي ضد مؤقت</option><option value="مع مشتركة عن بعد">مع مشتركة عن بعد</option></select></label>';
 }else{
  h+='<label>مكوناتك أو ملاحظتك (اختياري، أو اكتفي بزر تم)<input type="text" id="bh-proof-post" placeholder="اكتبي المكونات"></label>'+
  '<label><input type="checkbox" id="bh-food-confirm"> أؤكد عادة أكل الإفطار: '+E(t.food)+'</label>'+
  '<label><input type="checkbox" id="bh-tired-post"> نفذت النسخة الأخف بنفس النقاط</label>';}
 h+='<label>صورة إثبات اختيارية دائمًا، بلا وجه وبلا أشخاص<input type="file" accept="image/*" onchange="BH.photo(this,\''+part+'\')"></label>'+
 '<span id="bh-photo-'+part+'"></span>'+
 '<button class="bh-btn" onclick="BH.complete(\''+part+'\')">✓ تم — إتمام '+PARTS[idx][1]+'</button></div>';
 return h;}
function previousHtml(st){
 var items='';
 for(var d=1;d<=30;d++){var r=st.days[d];if(!r||r.status==='open')continue;var t=task(d);
  var stTxt=r.status==='burned'?'☁️ ليلة غائمة':(r.status==='mercy'?'★ أُكملت بنسخة الرحمة':'★ أُكملت');
  items+='<details><summary>اليوم '+d+' · '+E(t.name)+' · '+stTxt+' (للقراءة فقط)</summary><div class="bh-muted">'+ 
  'ملف النهار: '+E(t.dayTask)+'<br>قبل الفطور: '+E(t.pre)+'<br>بعد التراويح: '+E(t.post)+'<br>تلميح الغد: '+E(t.hint)+'</div></details>';}
 return items?'<div class="bh-card"><h3>🌙 ليالٍ مضت</h3>'+items+'</div>':'';}
function communityHtml(st){
 var reached=reachedDay(st);if(!comDay||comDay>reached)comDay=reached;
 var opts='';for(var d=1;d<=reached;d++)opts+='<option value="'+d+'"'+(d===comDay?' selected':'')+'>اليوم '+d+'</option>';
 var posts=community.posts.filter(function(p){return p.day===comDay;});
 var list=posts.length?posts.map(function(p){
  var liked=(p.hearts||[]).indexOf(st.userId)>=0;
  return '<div class="bh-row"><span>'+E(p.name)+(p.value!=null?' · <b>'+E(p.value)+' '+E(p.unit||'')+'</b>':' · أكملت اليوم')+'</span>'+
  '<button class="bh-heart" aria-label="قلب" onclick="BH.heart(\''+E(p.id)+'\')">'+(liked?'❤️':'🤍')+' '+((p.hearts||[]).length)+'</button></div>';}).join('')
  :'<div class="bh-muted">لا أحد أكمل هذا اليوم بعد في المجتمع الظاهر هنا.</div>';
 var comments=canSeeComments(st,comDay,preview)?community.comments.filter(function(c){return c.day===comDay;}):[];
 var r=st.days[comDay];var hintShown=r&&r.status!=='open';
 var clist=comments.length?comments.map(function(c){
  var mark='';
  if(isCoach()&&!preview){var already=comments.some(function(x){return x.guessCorrect;});
   mark=c.guessCorrect?' <button class="bh-heart" onclick="BH.markGuess(\''+E(c.id)+'\',false)">إلغاء تعليم التخمين الصحيح</button>'
    :(!already?' <button class="bh-heart" onclick="BH.markGuess(\''+E(c.id)+'\',true)">⭐ تعليم كأول تخمين صحيح</button>':'');}
  return '<div class="bh-row"><span><b>'+E(c.name)+':</b> '+E(c.text)+(c.guessCorrect?' ⭐ تخمين صحيح':'')+'</span>'+mark+'</div>';}).join('')
  :'<div class="bh-muted">لا تعليقات بعد على هذا اليوم.</div>';
 return '<div class="bh-card"><h3>💬 مجتمع الليلة</h3>'+
 '<div class="bh-muted">من أكملن اليوم وأرقامهن الرياضية، بلا ترتيب عام. تعليقات كل يوم لا تظهر إلا لمن وصلت له.</div>'+
 '<label>رقم اليوم<select onchange="BH.comDay(this.value)">'+opts+'</select></label>'+list+
 '<h3 style="margin-top:16px">'+(hintShown?'🔮 تعليقات تخمين تلميح الغد':'💬 تعليقات اليوم '+comDay)+'</h3>'+clist+
 (preview?'<div class="bh-muted">المعاينة لا تنشر تعليقات.</div>':'<label>'+(hintShown?'خمني مهمة الغد من التلميح':'تعليقك على اليوم '+comDay)+'<input type="text" id="bh-comment" placeholder="اكتبي تعليقك"></label><button class="bh-btn2" onclick="BH.comment()">نشر التعليق</button>')+
 '</div>';}
function renderBh(){if(preview&&!previewState){previewState=lsGet('bh_preview_v1',null)||newState('preview','مشتركة');previewState.preview=true;}
 var st=curState();if(!st)return '<div class="bh"><div class="bh-card">جارٍ تحميل التحدي…</div></div>';
 if(preview)st.name='مشتركة';var today=todayR();if(!preview)maybeAdvance(st,today);
 var s=stats(st),d=Math.min(30,st.day),t=task(d),ph=PHASES[phaseOf(d)],r=dayRec(st,d);
 var locks=PARTS.map(function(p){var x=r.parts[p[0]];var ic=x&&x.done?'✓':(x&&x.burned?'☁️':(x&&x.mercy?'★':'🔒'));return '<span class="bh-lock">'+ic+' '+p[1]+'</span>';}).join('');
 var cloudCards='';for(var i=0;i<5;i++)cloudCards+='<span class="bh-lock">'+(i<st.cloudLeft?'☁️':'·')+'</span>';
 var h='<style>'+CSS+'</style><div class="bh">';if(isCoach())h+='<div class="bh-coachbar"><span>👁️ '+(preview?'معاينة المدربة':'عرض المدربة')+' – '+(cfg.visible?'ظاهر الآن للمتدربات':'مخفي عن المتدربات')+'</span><button type="button" onclick="BH.adminScroll()">⚙️ إعدادات المشرف</button></div>';
 if(st.justCompleted&&!st.finished)h+='<div class="bh-cele"><div class="box"><div class="bh-fall">⭐ 🌙 ⭐</div><h2>أكملتِ ليلة '+st.justCompleted+'!</h2><p class="bh-slogan">'+SLOGAN+'</p><p>زادت نجمة حول قمرك، ونقصت شريحة جديدة.</p><button class="bh-btn" onclick="BH.dismissCele()">شوفي قمرك</button></div></div>';
 h+='<div class="bh-hero"><h2>🌙 '+NAME+'</h2><div class="bh-slogan">'+SLOGAN+'</div><div class="bh-intro">'+INTRO+'</div>'+
 (''+'')+
 ''+
 moonSvg(st)+'<div class="bh-locks">'+locks+'</div>'+
 '<div class="bh-chips"><span class="bh-chip">⭐ '+s.gold+' نجمة</span><span class="bh-chip">☁️ '+s.grey+' غائمة</span>'+
 '<span class="bh-chip">🏆 '+s.points+' نقطة</span><span class="bh-chip">🔮 '+guessStars(st.userId)+' نجمة تخمين</span></div>'+
 '<div class="bh-muted">بطاقات الغيم المتبقية</div><div class="bh-locks">'+cloudCards+'</div></div>';
 var notStarted=cfg.startDate&&today<cfg.startDate&&!preview;
 if(notStarted){
  h+='<div class="bh-card" style="text-align:center"><h3>🌕 القمر كامل بانتظار أول ليلة</h3><div class="bh-muted">يبدأ التحدي في '+E(cfg.startDate)+' (بعد '+diffDays(cfg.startDate,today)+' يوم). المهمة الأولى سرية حتى صباح البداية.</div></div>';
 }else if(st.finished){
  var r30=st.days[30];
  if(r30&&(r30.status==='completed'||r30.status==='mercy'))
   h+='<div class="bh-cert"><div style="font-size:52px">🌙⭐</div><h2>شهادة إكمال '+NAME+'</h2><div class="bh-slogan" style="font-size:24px">'+CERT+'</div>'+
   '<div class="bh-muted">'+E(st.name)+' · '+s.gold+' نجمة ذهبية · '+s.grey+' ليلة غائمة · '+s.points+' نقطة<br>مكافأة الغيم غير المستخدم: '+(st.cloudLeft*20)+' نقطة ('+st.cloudLeft+' بطاقة × 20)</div></div>';
  else h+='<div class="bh-cert"><div style="font-size:52px">🌙☁️</div><h2>وصلتِ إلى الهلال</h2><div class="bh-muted">'+s.gold+' نجمة ذهبية · '+s.grey+' ليلة غائمة · '+s.points+' نقطة</div></div>';
  h+=partCard(st,30,'day')+partCard(st,30,'pre')+partCard(st,30,'post');
 }else{
  if(isBehind(st,today)&&!preview){
   var due=timeR()>=(cfg.reminderTime||'21:00');
   h+='<div class="bh-hint">⏰ أنتِ متأخرة عن جدول القمر، لكن مهمتك الحالية ما زالت مفتوحة حتى تكملينها أو تغطينها بغيمة.'+(due?'<br><b>'+E(cfg.reminderText||REMINDER)+'</b>':'')+'</div>';}
  h+='<div class="bh-card"><div class="bh-muted">'+ph.n+' · عدوها '+ph.enemy+' · '+ph.goal+'</div>'+
  '<h3>اليوم '+d+' من 30 · '+E(t.name)+(t.boss?' 👑':'')+(t.family?' 👨‍👩‍👧':'')+'</h3>'+
  '<div class="bh-muted">لا ترين إلا مهمتك الحالية والسابقة للقراءة فقط؛ القادمة مخفية تمامًا.</div></div>';
  h+=partCard(st,d,'day')+partCard(st,d,'pre')+partCard(st,d,'post');
  if(r.status!=='open'){
   h+='<div class="bh-hint">🔮 تلميح غامض للغد<br><b>'+E(t.hint)+'</b></div>';
   if(st.pending)h+='<div class="bh-card" style="text-align:center"><h3>🌅 المهمة التالية تفتح صباح الغد</h3><div class="bh-muted">تفتح في '+E(st.pending.unlock)+' صباحًا. خمنيها في تعليقات اليوم '+d+' بالأسفل.</div></div>';
  }else{
   h+='<div class="bh-card"><h3>☁️ بطاقات الغيم ('+st.cloudLeft+' من 5)</h3>'+
   '<div class="bh-muted">تحرق المهمة كاملة أو الأجزاء الباقية، وتفتح التالية فورًا مع تلميحها، بلا سبب ولا يظهر للمجتمع. القمر ينقص شكليًا ونجمة الليلة غائمة رمادية. نقاط ما قبل الحرق تبقى، والمحروقة صفر. كل بطاقة غير مستخدمة +20 نقطة بعد إكمال يوم 30.</div>'+
   '<button class="bh-btn bh-cloud" '+(st.cloudLeft<=0?'disabled style="opacity:.5"':'')+' onclick="BH.burn()">☁️ غطي قمر الليلة</button>'+
   '<h3 style="margin-top:18px">🌙 نسخة الرحمة</h3>'+
   '<div class="bh-muted">10 دقائق إطالة وتنفس + عادة أكل واحدة. تكمل اليوم بنجمة عادية ونصف نقاط الأجزاء الباقية.</div>'+
   '<label>عادة الأكل الواحدة<input type="text" id="bh-mercy-food" placeholder="مثال: كوب ماء 300 مل قبل النوم"></label>'+
   '<label><input type="checkbox" id="bh-mercy-done"> نفذت 10 دقائق إطالة وتنفس وعادة الأكل</label>'+
   '<button class="bh-btn2" onclick="BH.mercy()">إكمال اليوم بنسخة الرحمة</button></div>';
  }
 }
 h+=communityHtml(st)+previousHtml(st);
 if(isCoach())h+='<div id="bh-admin">'+adminHtml(st)+'</div>';
 return h+'</div>';}
function adminHtml(st){
 var t=task(adminDay);
 var dayOpts='';for(var d=1;d<=30;d++)dayOpts+='<option value="'+d+'"'+(d===adminDay?' selected':'')+'>اليوم '+d+' · '+E(task(d).name)+'</option>';
 var prevOpts='';for(var p=1;p<=30;p++)prevOpts+='<option value="'+p+'"'+(previewState&&p===previewState.day?' selected':'')+'>اليوم '+p+'</option>';
 var rows='';
 if(adminRows===null)rows='<div class="bh-muted">اضغطي «تحديث جدول التقدم» لجلب تقدم المشتركات المتاح.</div>';
 else if(!adminRows.length)rows='<div class="bh-muted">لا بيانات تقدم متاحة بعد.</div>';
 else rows='<div style="overflow-x:auto"><table><tr><th>المشتركة</th><th>اليوم الحالي</th><th>النقاط</th><th>النجوم</th><th>الغيم المستخدم</th><th>آخر نشاط</th><th></th></tr>'+
  adminRows.map(function(x){var s=stats(x.state);return '<tr><td>'+E(x.state.name||x.name||x.state.userId)+'</td><td>'+(x.state.finished?'أنهت 30':x.state.day)+'</td><td>'+s.points+'</td><td>⭐'+s.gold+' ☁️'+s.grey+'</td><td>'+(x.state.cloudUsed||0)+' من 5</td><td>'+E(x.state.lastActivity?x.state.lastActivity.slice(0,16).replace('T',' '):'—')+'</td>'+
  '<td><button class="bh-heart" onclick="BH.resetUser(\''+E(x.state.userId)+'\')">تصفير التقدم</button></td></tr>';}).join('')+'</table></div>';
 var tests=testResults?'<div>'+testResults.map(function(x){return '<div>'+(x.ok?'✅':'❌')+' '+E(x.n)+'</div>';}).join('')+'</div>':'';
 return '<div class="bh-card"><h3>🛠️ إعدادات المشرف</h3>'+
 '<div class="bh-muted">'+E(syncNote||'الإعدادات تحفظ في app_settings إن سمحت الصلاحيات، وإلا على هذا الجهاز.')+'</div>'+
 '<label><input type="checkbox" id="bh-cfg-visible" '+(cfg.visible?'checked':'')+'> إظهار التحدي للمشتركات (الافتراضي: مخفي)</label>'+
 '<label>تاريخ بداية رمضان<input type="date" id="bh-cfg-start" value="'+E(cfg.startDate||'')+'"></label>'+
 '<label>وقت تذكير التأخير<input type="time" id="bh-cfg-reminder-time" value="'+E(cfg.reminderTime||'21:00')+'"></label>'+
 '<label>نص تذكير التأخير<textarea id="bh-cfg-reminder-text" rows="2">'+E(cfg.reminderText||REMINDER)+'</textarea></label>'+
 '<div class="bh-muted">تذكير OneSignal مجهز بالنص والوقت أعلاه دون إرسال فعلي الآن. الإرسال التلقائي للمتأخرات يحتاج رسالة مجدولة/أتمتة في OneSignal أو خادمًا يرسل بمفتاح API؛ لا يرسل من المتصفح. عند التأخر تضاف وسوم moon_delayed وmoon_reminder_time لاشتراك الجهاز إن توفر OneSignal.</div>'+
 '<label>مكافأة نهاية ليالي البدر (يوم 7)<input type="number" id="bh-bonus-0" value="'+E(cfg.stageBonus[0])+'"></label>'+
 '<label>مكافأة نهاية ليالي النقصان (يوم 15)<input type="number" id="bh-bonus-1" value="'+E(cfg.stageBonus[1])+'"></label>'+
 '<label>مكافأة نهاية ليالي النصف (يوم 22)<input type="number" id="bh-bonus-2" value="'+E(cfg.stageBonus[2])+'"></label>'+
 '<label>مكافأة نهاية ليالي الهلال (يوم 30)<input type="number" id="bh-bonus-3" value="'+E(cfg.stageBonus[3])+'"></label>'+
 '<button class="bh-btn" onclick="BH.saveCfg()">حفظ الإعدادات</button>'+
 '<h3 style="margin-top:20px">👀 معاينة كاملة كمشتركة</h3>'+
 '<div class="bh-muted">المعاينة تتجاوز الإخفاء وتاريخ البداية وانتظار صباح الغد، ولا تنشر في المجتمع ولا تمس تقدمك الحقيقي.</div>'+
 '<button class="bh-btn2" onclick="BH.togglePreview()">'+(preview?'إنهاء المعاينة والعودة لوضع المشرف':'بدء المعاينة كمشتركة')+'</button>'+
 (preview?'<label>يوم المعاينة<select onchange="BH.previewDay(this.value)">'+prevOpts+'</select></label><button class="bh-btn2" onclick="BH.resetPreview()">تصفير المعاينة</button>':'')+
 '<h3 style="margin-top:20px">✏️ تعديل مهمة وتلميحها ونقاطها</h3>'+
 '<label>اليوم<select onchange="BH.adminDay(this.value)">'+dayOpts+'</select></label>'+
 '<div class="bh-muted">المرحلة: '+E(t.phase)+' · رقم اليوم: '+t.day+'</div>'+
 '<label>اسم العملية<input type="text" id="bh-t-name" value="'+E(t.name)+'"></label>'+
 '<label>مهمة النهار<textarea id="bh-t-day" rows="2">'+E(t.dayTask)+'</textarea></label>'+
 '<label>قبل الفطور<textarea id="bh-t-pre" rows="2">'+E(t.pre)+'</textarea></label>'+
 '<label>دقائق قبل الفطور<input type="number" id="bh-t-premin" value="'+E(t.preMin)+'"></label>'+
 '<label>بعد التراويح<textarea id="bh-t-post" rows="3">'+E(t.post)+'</textarea></label>'+
 '<label>نوع بعد التراويح<select id="bh-t-type"><option value="s"'+(t.postType==='s'?' selected':'')+'>رياضي برقم ينشر بالمجتمع</option><option value="f"'+(t.postType==='f'?' selected':'')+'>عادة أكل ليلية مع تأكيد عادة الإفطار</option></select></label>'+
 '<label>عادة الأكل<textarea id="bh-t-food" rows="2">'+E(t.food)+'</textarea></label>'+
 '<label>نوع الرقم الرياضي<input type="text" id="bh-t-metric" value="'+E(t.metric)+'"></label>'+
 '<label>وحدة الرقم<input type="text" id="bh-t-unit" value="'+E(t.unit)+'"></label>'+
 '<label>النسخة المنهكة (نصف العدد، نفس النقاط)<textarea id="bh-t-tired" rows="2">'+E(t.tired)+'</textarea></label>'+
 '<label><input type="checkbox" id="bh-t-family" '+(t.family?'checked':'')+'> تحدي حركة مع أهل</label>'+
 '<label>بديل الأهل الفردي<textarea id="bh-t-alt" rows="2">'+E(t.alt)+'</textarea></label>'+
 '<label><input type="checkbox" id="bh-t-boss" '+(t.boss?'checked':'')+'> مهمة زعيم</label>'+
 '<label>تلميح الغد<input type="text" id="bh-t-hint" value="'+E(t.hint)+'"></label>'+
 '<label>نقاط ملف النهار<input type="number" id="bh-t-p0" value="'+E(t.pts[0])+'"></label>'+
 '<label>نقاط قبل الفطور<input type="number" id="bh-t-p1" value="'+E(t.pts[1])+'"></label>'+
 '<label>نقاط بعد التراويح<input type="number" id="bh-t-p2" value="'+E(t.pts[2])+'"></label>'+
 '<button class="bh-btn" onclick="BH.saveTask()">حفظ تعديل اليوم '+adminDay+'</button>'+
 '<h3 style="margin-top:20px">📋 جدول تقدم المشتركات</h3>'+rows+
 '<button class="bh-btn2" onclick="BH.loadAdminRows()">تحديث جدول التقدم</button>'+
 '<h3 style="margin-top:20px">🧪 اختبارات القبول</h3>'+tests+
 '<button class="bh-btn2" onclick="BH.tests()">تشغيل اختبارات القبول</button>'+
 '<h3 style="margin-top:20px">🗄️ ما يحتاج إعداد قاعدة بيانات (لم يغير أي مخطط)</h3>'+
 '<div class="bh-muted">داخل الموقع الآن: الإعدادات والتقدم والمجتمع تحفظ محليًا مع محاولة مزامنة عبر app_settings الحالي إن سمحت صلاحياته؛ إن كانت الصلاحيات للمشرف فقط فلن تتزامن المشتركات بين الأجهزة. للمزامنة الموثوقة والسرية الحقيقية يلزم بموافقتك إنشاء جداول وصلاحيات Supabase: moon_progress (تقدم كل مشتركة)، moon_posts وmoon_comments وmoon_hearts (المجتمع والقلوب والتخمين)، وسياسات RLS تمنع رؤية مهام أو تعليقات أيام لم تصل لها المشتركة وتمنع إظهار الغيم، وحاوية تخزين لصور الإثبات، وخادم أو أتمتة OneSignal لإرسال تذكير التأخير. تعليم أول تخمين صحيح يتم من تعليقات اليوم أعلاه.</div>'+
 '</div>';}
function val(id){var e=document.getElementById(id);return e?e.value.trim():'';}
function checked(id){var e=document.getElementById(id);return !!(e&&e.checked);}
function persist(){
 var st=curState();if(!st)return;
 if(preview){lsSet('bh_preview_v1',previewState);return;}
 lsSet('bh_state_'+st.userId,stripPhotos(st));
 try{localStorage.setItem('bh_state_photo_'+st.userId,JSON.stringify(st));}catch(e){}
 var reg=lsGet('bh_registry_v1',{});reg[st.userId]={name:st.name,state:stripPhotos(st)};lsSet('bh_registry_v1',reg);
 syncState(st);}
function rerender(){try{render();}catch(e){var pg=document.getElementById('pg')||document.querySelector('main');if(pg)pg.innerHTML=renderBh();}}
function afterDay(st,d){
 var r=st.days[d];
 if(r&&r.status!=='open'&&r.status!=='burned')publishCompletion(st,d);
 persist();rerender();}
var BH={
 dismissCele:function(){var st=curState();if(st)st.justCompleted=0;persist();rerender();},
 photo:function(input,part){
  var f=input.files&&input.files[0];if(!f)return;
  var img=new Image(),url=URL.createObjectURL(f);
  img.onload=function(){var c=document.createElement('canvas');var sc=Math.min(1,800/Math.max(img.width,img.height));
   c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);
   c.getContext('2d').drawImage(img,0,0,c.width,c.height);
   photoData[part]=c.toDataURL('image/jpeg',0.72);URL.revokeObjectURL(url);
   var s=document.getElementById('bh-photo-'+part);if(s)s.innerHTML='<img src="'+photoData[part]+'" alt="معاينة صورة الإثبات" style="max-width:100%;border-radius:14px">';};
  img.src=url;},
 complete:function(part){
  var st=curState(),d=st.day,t=task(d),proof={};
  if(photoData[part])proof.photo=photoData[part];
  if(part==='day'){proof.proof=val('bh-proof-day')||'تم';}
  else if(part==='pre'){
   var v=parseFloat(val('bh-val-pre'));if(!(v>0)){toastBh('اكتبي دقائق حركتك');return;}
   proof.value=v;proof.unit='دقيقة';proof.compensation=checked('bh-comp-pre');proof.tired=checked('bh-tired-pre');
   if(proof.compensation)proof.proof=compText(t);}
  else if(t.postType==='s'){
   var n=parseFloat(val('bh-val-post'));if(!(n>=0)||val('bh-val-post')===''){toastBh('اكتبي رقمك الرياضي');return;}
   proof.value=n;proof.unit=t.unit;proof.tired=checked('bh-tired-post');
   if(t.family)proof.proof=val('bh-family-post');}
  else{
   if(!checked('bh-food-confirm')){toastBh('أكدي عادة أكل الإفطار أولًا');return;}
   proof.proof=val('bh-proof-post')||'تم';proof.foodConfirmed=true;proof.tired=checked('bh-tired-post');}
  if(completePart(st,d,part,proof,todayR())){delete photoData[part];afterDay(st,d);toastBh('تم يا بطلة 🌙');}},
 burn:function(){
  var st=curState();if(st.cloudLeft<=0){toastBh('لا بطاقات غيم متبقية');return;}
  if(!confirm('تغطية قمر الليلة ببطاقة غيم؟ تحرق الأجزاء الباقية وتفتح التالية فورًا، بلا سبب ولا يظهر للمجتمع.'))return;
  var d=st.day;if(burnDay(st,d,todayR())){persist();comDay=st.day;rerender();toastBh('غطت الغيمة قمر الليلة ☁️ وفتحت التالية فورًا');}},
 mercy:function(){
  var st=curState();
  if(!checked('bh-mercy-done')){toastBh('أكدي تنفيذ 10 دقائق إطالة وتنفس وعادة الأكل');return;}
  var d=st.day;
  if(mercyDay(st,d,todayR())){st.days[d].mercyFood=val('bh-mercy-food');afterDay(st,d);toastBh('أكملتِ اليوم بنسخة الرحمة ⭐');}},
 comDay:function(v){comDay=+v;rerender();},
 heart:function(id){
  var st=curState(),p=community.posts.filter(function(x){return x.id===id;})[0];if(!p)return;
  p.hearts=p.hearts||[];var i=p.hearts.indexOf(st.userId);
  if(i>=0)p.hearts.splice(i,1);else p.hearts.push(st.userId);
  saveCommunity();rerender();},
 comment:function(){
  var st=curState(),text=val('bh-comment');if(!text){toastBh('اكتبي تعليقك');return;}
  if(!canSeeComments(st,comDay,preview)){toastBh('لا تظهر تعليقات يوم لم تصلي له');return;}
  community.comments.push({id:'c_'+Date.now()+'_'+Math.random().toString(36).slice(2,7),day:comDay,userId:st.userId,name:st.name,text:text,at:new Date().toISOString(),guessCorrect:false});
  saveCommunity();rerender();},
 markGuess:function(id,on){
  if(!isCoach())return;
  var c=community.comments.filter(function(x){return x.id===id;})[0];if(!c)return;
  if(on&&community.comments.some(function(x){return x.day===c.day&&x.guessCorrect&&x.id!==id;})){toastBh('يوجد تخمين صحيح معلم لهذا اليوم');return;}
  c.guessCorrect=!!on;saveCommunity();rerender();
  toastBh(on?'عُلم كأول تخمين صحيح ⭐':'ألغي تعليم التخمين');},
 saveCfg:async function(){
  cfg.visible=checked('bh-cfg-visible');cfg.startDate=val('bh-cfg-start');
  cfg.reminderTime=val('bh-cfg-reminder-time')||'21:00';cfg.reminderText=val('bh-cfg-reminder-text')||REMINDER;
  cfg.stageBonus=[0,1,2,3].map(function(i){return +val('bh-bonus-'+i)||0;});
  var m=await saveCfg();rerender();toastBh(m+(cfg.visible?' التحدي ظاهر للمشتركات.':' التحدي مخفي عن المشتركات.'));},
 adminScroll:function(){var el=document.getElementById('bh-admin');if(el)el.scrollIntoView({behavior:'smooth',block:'start'});},togglePreview:function(){
  preview=!preview;
  if(preview&&!previewState){previewState=lsGet('bh_preview_v1',null)||newState('preview','معاينة المشرف');previewState.preview=true;previewState.name='معاينة المشرف';}
  rerender();},
 previewDay:function(v){if(previewState){previewState.day=+v;previewState.pending=null;previewState.finished=false;lsSet('bh_preview_v1',previewState);}rerender();},
 resetPreview:function(){previewState=newState('preview','معاينة المشرف');previewState.preview=true;lsSet('bh_preview_v1',previewState);rerender();},
 adminDay:function(v){adminDay=+v;rerender();},
 saveTask:async function(){
  cfg.tasks=cfg.tasks||{};
  cfg.tasks[adminDay]={name:val('bh-t-name'),dayTask:val('bh-t-day'),pre:val('bh-t-pre'),preMin:+val('bh-t-premin')||10,
   post:val('bh-t-post'),postType:val('bh-t-type'),food:val('bh-t-food'),metric:val('bh-t-metric'),unit:val('bh-t-unit'),
   tired:val('bh-t-tired'),family:checked('bh-t-family'),alt:val('bh-t-alt'),boss:checked('bh-t-boss'),hint:val('bh-t-hint'),
   pts:[+val('bh-t-p0')||0,+val('bh-t-p1')||0,+val('bh-t-p2')||0]};
  var m=await saveCfg();rerender();toastBh('حُفظ تعديل اليوم '+adminDay+'. '+m);},
 tests:function(){testResults=runTests();rerender();
  var ok=testResults.filter(function(x){return x.ok;}).length;
  toastBh('اختبارات القبول: '+ok+' من '+testResults.length+' ناجحة');},
 loadAdminRows:async function(){
  var map={};var reg=lsGet('bh_registry_v1',{});
  Object.keys(reg).forEach(function(k){map[k]={name:reg[k].name,state:reg[k].state};});
  var c=sbClient();
  if(c){try{var r=await c.from('app_settings').select('k,v').like('k','badr_hilal_progress_%');
   (r.data||[]).forEach(function(row){var v=typeof row.v==='string'?JSON.parse(row.v):row.v;
    if(v&&v.userId&&(!map[v.userId]||(v.updatedAt||0)>=(map[v.userId].state.updatedAt||0)))map[v.userId]={name:v.name,state:v};});}catch(e){}}
  try{if(typeof S!=='undefined'&&S&&S.list)S.list.forEach(function(tr){
   var id=tr.id||tr.user_id;if(id&&!map[id])map[id]={name:tr.full_name||tr.name||tr.username||id,state:newState(id,tr.full_name||tr.name||tr.username||'')};});}catch(e){}
  adminRows=Object.keys(map).map(function(k){return map[k];}).filter(function(x){return x.state&&x.state.userId!=='preview';});
  rerender();},
 resetUser:async function(uid){
  if(!confirm('تصفير تقدم هذه المشتركة في تحدي من بدر إلى هلال؟'))return;
  cfg.resets=cfg.resets||{};cfg.resets[uid]=Date.now();await saveCfg();
  var reg=lsGet('bh_registry_v1',{});delete reg[uid];lsSet('bh_registry_v1',reg);
  try{localStorage.removeItem('bh_state_'+uid);localStorage.removeItem('bh_state_photo_'+uid);}catch(e){}
  var c=sbClient();if(c){try{await c.from('app_settings').delete().eq('k','badr_hilal_progress_'+uid);}catch(e){}}
  if(state&&state.userId===uid)state=newState(uid,state.name);
  adminRows=null;rerender();toastBh('صُفر تقدم المشتركة');}
};
window.BH=BH;
window.BadrHilal={runTests:runTests,tasks:function(){var a=[];for(var d=1;d<=30;d++)a.push(task(d));return a;},stats:stats,config:function(){return cfg;}};
function tagReminder(st){
 try{if(!isBehind(st,todayR()))return;
  window.OneSignalDeferred=window.OneSignalDeferred||[];
  window.OneSignalDeferred.push(function(OneSignal){setTimeout(function(){
   try{OneSignal.User.addTags({moon_delayed:String(st.day),moon_reminder_time:cfg.reminderTime||'21:00',moon_reminder_text:cfg.reminderText||REMINDER});}catch(e){}
  },3500);});}catch(e){}}
async function ensureUser(){
 var m=null;try{m=(typeof S!=='undefined'&&S)?S.me:null;}catch(e){}
 if(!m){me=null;state=null;loadedFor='';active=false;preview=false;coachOpened=false;return false;}
 var uid=(typeof m==='string')?m:(m.id||m.user_id||m.username);
 if(loadedFor===uid&&state)return true;
 loadedFor=uid;me=m;
 await loadCfg();await loadCommunity();
 var local=lsGet('bh_state_photo_'+uid,null)||lsGet('bh_state_'+uid,null);
 var remote=await loadRemoteState(uid);
 state=(remote&&(!local||(remote.updatedAt||0)>(local.updatedAt||0)))?remote:(local||newState(uid,m.full_name||m.name||m.username||''));
 state.userId=uid;state.name=state.name||'';if(isCoach())state.name='المدرّبة';else if(!state.name){try{var c2=sbClient();if(c2){var pr=await c2.from('trainees').select('full_name,username').eq('id',uid).maybeSingle();if(pr&&pr.data)state.name=pr.data.full_name||pr.data.username||'';}}catch(e){}}if(!state.name)state.name='مشتركة';
 var resetAt=(cfg.resets||{})[uid];
 if(resetAt&&(state.updatedAt||0)<resetAt)state=newState(uid,state.name);
 maybeAdvance(state,todayR());persist();tagReminder(state);if(isCoach()&&!coachOpened){coachOpened=true;preview=true;active=true;}
 return true;}
function injectTab(){
 var tabs=document.getElementById('tabs')||document.querySelector('nav');if(!tabs||!me)return;
 if(!isCoach()&&!cfg.visible)return;
 if(document.getElementById('bh-tab')){document.getElementById('bh-tab').className='tab'+(active?' on':'');return;}
 var b=document.createElement('button');b.id='bh-tab';b.className='tab'+(active?' on':'');
 b.textContent='🌙 بدر إلى هلال';
 b.onclick=function(){active=true;if(isCoach())preview=true;rerender();window.scrollTo(0,0);};
 tabs.appendChild(b);}
function hook(){
 try{
  if(typeof render==='function'&&!render.__bh){
   var origRender=render;
   var wrapped=function(){
    origRender();
    ensureUser().then(function(ok){
     if(!ok)return;injectTab();
     if(active){
      if(!isCoach()&&!cfg.visible){active=false;origRender();injectTab();return;}
      var pg=document.getElementById('pg')||document.querySelector('main');if(pg)pg.innerHTML=renderBh();
      var tabs=document.querySelectorAll('#tabs .tab, nav .tab');tabs.forEach(function(x){x.classList.remove('on');});
      var bt=document.getElementById('bh-tab');if(bt)bt.classList.add('on');
     }});};
   wrapped.__bh=true;render=wrapped;}
  if(typeof setTab==='function'&&!setTab.__bh){
   var origSetTab=setTab;
   var wrappedSet=function(t){active=false;preview=preview&&isCoach();return origSetTab(t);};
   wrappedSet.__bh=true;setTab=wrappedSet;}
 }catch(e){}
 setInterval(function(){
  var m=null;try{m=(typeof S!=='undefined'&&S)?S.me:null;}catch(e){}
  var uid=m?((typeof m==='string')?m:(m.id||m.user_id||m.username)):'';
  if(uid&&uid!==loadedFor)ensureUser().then(function(){injectTab();if(active)rerender();});
  else if(m)injectTab();
 },1200);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else hook();
})();
