---
title: "قراءة الملفات من الـTerminal"
title_en: "Reading Files from the Terminal"
module: 0
lesson: 5
slug: "module-00-lesson-05"
language: "ar"
status: "published"
duration: "12:44"
youtubeId: "3--E3PBwBMs"
githubUrl: ""
description: "إزاي تقرأ محتوى الملفات والـLogs من الـTerminal بأربع أوامر: cat لعرض الملف، less للتصفح والبحث، head لأول السطور، tail لآخرها وtail -f لمتابعة Log بيتحدث — بنتايج حقيقية خطوة بخطوة."
prereq: "الدرس 04: التعامل مع الملفات والمجلدات"
interactive: "terminal"
quiz:
  - q: "عايز تعرض ملف صغير بالكامل. أنسب أمر؟"
    options:
      - "tail"
      - "cat"
      - "head"
    answer: 2
    explain: "cat بيعرض محتوى الملف كله مرة واحدة، وده مناسب للملفات الصغيرة."
  - q: "عندك Log كبير وعايز تبحث جواه. تستخدم إيه؟"
    options:
      - "less"
      - "touch"
      - "mkdir"
    answer: 1
    explain: "less بيفتح الملف صفحة بصفحة، وجواه بتبحث بـ/pattern وتنتقل بـn."
  - q: "عايز أول 5 سطور من ملف. تستخدم إيه؟"
    options:
      - "tail -n 5"
      - "head -n 5"
      - "cat -n 5"
    answer: 2
    explain: "head بيعرض من بداية الملف، والرقم اللي بعد -n هو عدد السطور."
  - q: "عايز آخر 5 سطور من ملف. تستخدم إيه؟"
    options:
      - "head -n 5"
      - "less -n 5"
      - "tail -n 5"
    answer: 3
    explain: "tail بيعرض من نهاية الملف، و-n 5 بتحدد آخر خمس سطور."
  - q: "عايز تتابع أي سطور جديدة بتتضاف إلى Log. تستخدم إيه؟"
    options:
      - "tail -f"
      - "cat -f"
      - "head -f"
    answer: 1
    explain: "حرف f معناه Follow: الأمر بيفضل مفتوح وبيطبع كل سطر جديد، وللإيقاف Ctrl + C."
---

## هتتعلم إيه في الدرس ده

في الدرس اللي فات اتعلمنا ننشئ الملفات والمجلدات وننسخها وننقلها. لكن إنشاء الملف لوحده مش كفاية؛ لازم نعرف إزاي نقرأ محتواه.

- تعرض محتوى الملفات باستخدام `cat`.
- تعرض أرقام السطور باستخدام `cat -n`.
- تتصفح الملفات الطويلة وتبحث داخلها باستخدام `less`.
- تعرض أول سطور باستخدام `head`.
- تعرض آخر سطور باستخدام `tail`، وتتابع Log بيتحدث بـ`tail -f`.
- تختار الأمر المناسب حسب حجم الملف والمعلومة اللي بتدور عليها.
- تتعامل مع Logs وConfiguration Files بحذر من غير كشف Secrets.

**الفكرة المحورية:** في شغل DevOps، الـLogs والـConfiguration Files هي اللي بتحكيلك إيه اللي بيحصل على السيرفر. اللي بيعرف يقراها من الـTerminal بيوصل للمشكلة في ثواني، واللي بيفتح محرر نصوص لكل ملف بيضيع وقت، وأحيانًا بيلخبط الملف نفسه.

## تجهيز مجلد التدريب

هنستخدم مشروع `warsha-deploy` وبيانات تجريبية فقط. متستخدمش Passwords أو API Keys حقيقية في ملفات التدريب أو التسجيل.

```bash
mkdir -p /tmp/warsha-lab/warsha-deploy/{app,config,logs,scripts,backups}
cd /tmp/warsha-lab/warsha-deploy
pwd
```

إنشاء ملف Configuration تجريبي:

```bash
printf 'APP_NAME=warsha-deploy\nAPP_ENV=development\nAPP_PORT=8000\n' > config/app.example.env
```

إنشاء Log تجريبي فيه 48 سطر، بنفس النمط اللي بيظهر في أي Application حقيقي:

```bash
for i in 1 2 3 4; do
  printf '[INFO] Application starting\n[INFO] Loading configuration\n[INFO] Database connection established\n[WARNING] Cache is not configured\n[INFO] Application ready\n[ERROR] Example database timeout\n[INFO] Retrying database connection\n[INFO] Database connection restored\n[INFO] Health check passed\n[INFO] Request completed\n[WARNING] Slow response detected\n[INFO] Application running\n' >> logs/app.log
done
```

تأكد من الملفات:

```bash
ls -l config logs
wc -l logs/app.log
```

**ملاحظة:** الرمز `>` بيستبدل محتوى الملف، بينما `>>` بيضيف إلى نهايته. هنستخدم `>>` لمحاكاة وصول Log جديد.

## الشرح

### 1. `cat`: اعرض الملف كله

`cat` بيعرض محتوى الملف مباشرة في الـTerminal:

```bash
cat config/app.example.env
cat logs/app.log
```

اسمه أصله من **concatenate**، لأنه بيقدر يعرض أكتر من ملف ورا بعض في أمر واحد:

```bash
cat config/app.example.env logs/app.log
```

وفيه Option مفيد اسمه `-n` بيعرض أرقام السطور جنب المحتوى:

```bash
cat -n logs/app.log
```

أرقام السطور مهمة لما تلاقي مشكلة في سطر معين: تحتاج رقمه علشان ترجع له بسرعة.

**إمتى تستخدمه؟** لما يكون الملف صغير وعايز تشوف محتواه بسرعة، أو جوه Script لما تحب تمرر محتوى ملف لأمر تاني. لو الملف ضخم (تخيل Log فيه 50 ألف سطر) الشاشة هتغرق ومش هتقدر تقرا حاجة.

### 2. `less`: تصفّح وابحث داخل الملف

`less` بيفتح الملف صفحة بصفحة:

```bash
less logs/app.log
```

أهم الاختصارات:

| الاختصار | بيعمل إيه |
|---|---|
| `Space` | تنزل صفحة |
| `b` | ترجع صفحة |
| `/ERROR` | تبحث عن كلمة ERROR |
| `n` | تنتقل لنتيجة البحث التالية |
| `g` | تروح لبداية الملف |
| `G` | تروح لنهاية الملف |
| `q` | تخرج من `less` |

كلمة البحث ممكن تكون أي حاجة: `Error`، أو `Timeout`، أو اسم مستخدم، أو حتى IP.

**مهم:** `less` أداة للعرض والتصفح، مش لتحرير محتوى الملف. التعديل ليه أدوات تانية زي `nano` أو `vim`.

### 3. `head`: أول سطور

```bash
head logs/app.log
head -n 3 logs/app.log
```

بشكل افتراضي بيعرض أول 10 سطور، والرقم اللي بعد `-n` هو عدد السطور اللي عايزها بالظبط. تفيدك في بداية Configuration File، أو أول الأحداث المسجلة في Log: التطبيق بدأ إمتى، وفي أنهي Environment، وأنهي Version.

### 4. `tail`: آخر سطور

```bash
tail logs/app.log
tail -n 3 logs/app.log
```

بشكل افتراضي بيعرض آخر 10 سطور. آخر الأحداث هي اللي بتقولك إيه اللي بيحصل دلوقتي، علشان كده `tail` أهم من `head` في شغل DevOps.

### 5. `tail -f`: تابع Log بيتحدث

```bash
tail -f logs/app.log
```

حرف `f` معناه **Follow**: الأمر هيفضل متابع الملف، وكل ما سطور جديدة تتضاف هتظهر قدامك. افتح Terminal أول وشغّله وسيبه شغال، وافتح Terminal تاني ونفّذ:

```bash
printf '[INFO] New request received\n' >> logs/app.log
```

ارجع للـTerminal الأول: هتلاقي السطر الجديد ظهر تلقائيًا. ولما تحب توقف المتابعة اضغط `Ctrl + C`.

## تطبيق: نقرأ مشكلة من الـLogs

في الـLogs ظهر إن فيه مشكلة اتصال بقاعدة البيانات. هنبدأ بآخر الأحداث:

```bash
tail -n 5 logs/app.log
```

```text
[INFO] Health check passed
[INFO] Request completed
[WARNING] Slow response detected
[INFO] Application running
[INFO] New request received
```

خد بالك: آخر خمس سطور مش دايمًا فيها المشكلة نفسها، وممكن تكون بداية التعافي. عايزين نراجع البداية:

```bash
head -n 5 logs/app.log
```

```text
[INFO] Application starting
[INFO] Loading configuration
[INFO] Database connection established
[WARNING] Cache is not configured
[INFO] Application ready
```

ولو عايزين ندور على كلمة ERROR:

```bash
less logs/app.log
```

ثم داخل `less` نكتب `/ERROR`. كده استخدمنا أكتر من طريقة علشان نفهم اللي حصل. لكن قراءة الـLogs بتساعدنا نحدد المشكلة، مش بالضرورة تثبت سببها النهائي: لازم نربط الأحداث بباقي المعلومات والـConfiguration والـMonitoring.

## أشهر الأخطاء

| الخطأ | التصحيح |
|---|---|
| استخدام `cat` مع Log ضخم | استخدم `less` أو `tail` حسب احتياجك |
| الاعتقاد إن `head` يعرض آخر الملف | `head` للبداية |
| الاعتقاد إن `tail` يعرض أول الملف | `tail` للنهاية |
| الخروج من `less` باستخدام `Ctrl+C` | استخدم `q` |
| نسيان إيقاف `tail -f` | اضغط `Ctrl + C` |
| الخلط بين `tail` و`tail -f` | الأول يعرض آخر السطور، والتاني يتابع الإضافات |
| الاعتقاد إن ظهور Error يحدد السبب النهائي | محتاج تحقق إضافي من Logs وConfiguration وMonitoring |

## Security Corner: تعامل آمن مع الـLogs

الـLogs والـConfiguration Files ممكن تحتوي على بيانات حساسة.

- متعرضش ملفات `.env` أو Secrets على الشاشة أثناء التسجيل.
- متشاركش Logs فيها Tokens أو Passwords أو بيانات شخصية، ولا حتى لو حد طلبها منك في الشات.
- استخدم بيانات وهمية في الدروس والتجارب.
- متفترضش إن كل Log File آمن للنشر أو المشاركة.
- خليك حريص عند إرسال Logs إلى خدمات خارجية.

**قاعدة الورشة:** قبل ما تعرض Log أو Configuration لأي حد، راجع محتواه وتأكد إنه مفيهوش Secrets.

## الخلاصة

| Command | الاستخدام |
|---|---|
| `cat file` | عرض محتوى الملف |
| `cat -n file` | عرض المحتوى مع أرقام السطور |
| `less file` | تصفح الملف والبحث داخله |
| `head file` | عرض أول 10 سطور افتراضيًا |
| `head -n 5 file` | عرض أول 5 سطور |
| `tail file` | عرض آخر 10 سطور افتراضيًا |
| `tail -n 5 file` | عرض آخر 5 سطور |
| `tail -f file` | متابعة السطور الجديدة المضافة |

مش المطلوب تحفظ الأوامر بس؛ المطلوب تعرف تختار الأمر المناسب حسب حجم الملف والمعلومة اللي بتدور عليها.

## Labs: تمارين عملية

ست تمارين متدرجة على أوامر الدرس، من عرض ملف صغير لحد متابعة Log حي. كل لاب فيه هدفه، خطواته، النتيجة المتوقعة، وإزاي تتأكد إنك عملته صح. نفّذهم بالترتيب، وكلهم جوه مجلد التدريب `~/warsha-lab`.

<ul class="lab-nav">
  <li><a href="#lab-1">1 · cat</a></li>
  <li><a href="#lab-2">2 · cat -n</a></li>
  <li><a href="#lab-3">3 · less</a></li>
  <li><a href="#lab-4">4 · head</a></li>
  <li><a href="#lab-5">5 · tail</a></li>
  <li><a href="#lab-6">6 · tail -f</a></li>
</ul>

<h3 id="lab-1">لاب 1: cat — اعرض ملف Configuration</h3>

**المستوى والوقت:** مبتدئ · 5 دقايق

**الهدف:** تعرض ملف صغير بالكامل، وتفرّق بين ملف الـConfiguration والـLog.

```bash
mkdir -p ~/warsha-lab/sandbox
cd ~/warsha-lab/sandbox
printf 'APP_NAME=warsha-deploy\nAPP_ENV=development\nAPP_PORT=8000\n' > app.example.env
cat app.example.env
```

**الخطوات:**

1. ادخل مجلد تجارب فاضي `~/warsha-lab/sandbox`.
2. أنشئ ملف Configuration بثلاث متغيرات.
3. اعرضه بـ`cat`.

> **النتيجة المتوقعة:** تلات سطور: `APP_NAME=warsha-deploy` و`APP_ENV=development` و`APP_PORT=8000`، من غير أي رسالة إضافية.

**إزاي تتأكد:** لو ظهرت التلات متغيرات بنفس القيم، يبقى `cat` عرض الملف كله.

<h3 id="lab-2">لاب 2: cat -n — أرقام السطور</h3>

**المستوى والوقت:** مبتدئ · 6 دقايق

**الهدف:** تعرض ملف مع أرقام السطور، وتفهم ليه الأرقام مهمة في مراجعة الـLogs.

```bash
cd ~/warsha-lab/sandbox
printf '[INFO] start\n[WARNING] cache\n[ERROR] timeout\n' > app.log
cat app.log
cat -n app.log
```

**الخطوات:**

1. أنشئ Log صغير بتلات سطور.
2. اعرضه بـ`cat` مرة، وبـ`cat -n` مرة.
3. قارن الاتنين.

> **النتيجة المتوقعة:** `cat` بيعرض المحتوى بس، و`cat -n` بيحط رقم قبل كل سطر (`1` و`2` و`3`). سطر الـERROR رقمه 3.

**إزاي تتأكد:** لو رقم سطر الـERROR ظاهر جنبه في `cat -n` ومش ظاهر في `cat`، يبقى فهمت فايدة `-n`.

<h3 id="lab-3">لاب 3: less — تصفّح وابحث</h3>

**المستوى والوقت:** متوسط · 8 دقايق

**الهدف:** تتصفح ملف طويل صفحة بصفحة، وتدوّر جواه، وتخرج منه صح.

```bash
cd ~/warsha-lab/sandbox
for i in 1 2 3 4; do printf '[INFO] request ok\n[WARNING] slow response\n[ERROR] timeout\n' >> big.log; done
wc -l big.log
less big.log
```

**الخطوات:**

1. اعمل ملف 12 سطر فيه WARNING وERROR متكررين.
2. افتحه بـ`less`.
3. اضغط `Space` مرة، وبعدها `b` ترجع.
4. اكتب `/WARNING` واضغط Enter، وبعدها `n` مرتين.
5. اضغط `G` تروح للآخر، وبعدها `g` ترجع للأول.
6. اخرج بـ`q`.

> **النتيجة المتوقعة:** `wc -l` بتقول 12. جوه `less` الشاشة بتتحرك صفحة لتحت بـ`Space` ولفوق بـ`b`، والبحث بـ`/WARNING` بينقلك على أول WARNING، و`n` على اللي بعده، و`q` بيرجعك للـprompt.

**إزاي تتأكد:** لو خرجت من `less` بـ`q` ورجعت للـprompt من غير ما الملف يتغير، يبقى استخدمته صح: `less` للعرض مش للتحرير.

<h3 id="lab-4">لاب 4: head — أول السطور</h3>

**المستوى والوقت:** مبتدئ · 5 دقايق

**الهدف:** تعرض أول 10 سطور افتراضيًا، وأول عدد تحدده بنفسك.

```bash
cd ~/warsha-lab/sandbox
head big.log
head -n 4 big.log
```

**الخطوات:**

1. اعرض بداية الملف بالأمر الافتراضي.
2. اعرض أول 4 سطور بس.
3. عدّ السطور اللي ظهرت في كل مرة.

> **النتيجة المتوقعة:** الأمر الأول بيعرض 10 سطور، والتاني 4 سطور بس، وأول سطر في الاتنين هو `[INFO] request ok`.

**إزاي تتأكد:** لو عدد السطور اللي ظهرت 10 في الأول و4 في التاني، يبقى `-n` بقت واضحة.

<h3 id="lab-5">لاب 5: tail — آخر السطور</h3>

**المستوى والوقت:** مبتدئ · 5 دقايق

**الهدف:** تعرض آخر السطور، وتشوف الفرق بينها وبين `head`.

```bash
cd ~/warsha-lab/sandbox
tail big.log
tail -n 4 big.log
```

**الخطوات:**

1. اعرض آخر 10 سطور.
2. اعرض آخر 4 سطور.
3. قارن آخر سطر في `tail` بأول سطر في `head`.

> **النتيجة المتوقعة:** آخر سطر في `tail` هو `[ERROR] timeout`، وأول سطر في `head` هو `[INFO] request ok`. الاتنين بيعرضوا من مكان مختلف في نفس الملف.

**إزاي تتأكد:** لو آخر سطر عندك مختلف عن أول سطر، يبقى `tail` بياخد من النهاية فعلًا.

<h3 id="lab-6">لاب 6: tail -f — تابع Log حي</h3>

**المستوى والوقت:** متوسط · 8 دقايق

**الهدف:** تتابع ملف بيتحدث، وتضيف سطر من Terminal تاني، وتوقف المتابعة صح.

```bash
cd ~/warsha-lab/sandbox
tail -f big.log
```

وفي Terminal تاني:

```bash
printf '[INFO] new request\n' >> ~/warsha-lab/sandbox/big.log
```

**الخطوات:**

1. شغّل `tail -f big.log` وسيبه مفتوح.
2. افتح Terminal تاني ونفّذ أمر الإضافة.
3. ارجع للـTerminal الأول وشوف السطر الجديد.
4. أوقف المتابعة بـ`Ctrl + C`.

> **النتيجة المتوقعة:** بعد أمر الإضافة، سطر `[INFO] new request` بيظهر لوحده في الـTerminal الأول من غير ما تكتب أي حاجة، ولما تضغط `Ctrl + C` بترجع للـprompt.

**إزاي تتأكد:** لو السطر ظهر تلقائيًا وبعدين رجعت للـprompt بـ`Ctrl + C`، يبقى `tail -f` اشتغل صح.

## معيار النجاح

1. تعرض ملفًا صغيرًا باستخدام `cat`.
2. تعرض أرقام السطور باستخدام `cat -n`.
3. تتصفح ملفًا طويلًا باستخدام `less`.
4. تبحث داخل `less` باستخدام `/pattern`.
5. تعرض أول سطور باستخدام `head`.
6. تعرض آخر سطور باستخدام `tail`.
7. تتابع Log حي باستخدام `tail -f`، وتوقف المتابعة بـ`Ctrl + C`.
8. تشرح إمتى تختار كل أمر.

**الدرس الجاي:** هنكمل أساسيات التعامل مع Linux والـTerminal، ونبني على المهارات اللي اتعلمناها لحد دلوقتي بتطبيقات عملية جديدة جوه مشروع `warsha-deploy`.

**جرّب بنفسك:** تحت فيه Terminal تفاعلي شغال في الصفحة، وفيه نفس مجلد التدريب اللي في الدرس. اكتب الأوامر بإيدك، وكل مهمة بتتحقق لوحدها أول ما تنفّذها.
