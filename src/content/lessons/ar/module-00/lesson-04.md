---
title: "التعامل مع الملفات والمجلدات"
title_en: "Working with Files & Directories"
module: 0
lesson: 4
slug: "module-00-lesson-04"
language: "ar"
status: "published"
duration: "10:48"
youtubeId: "_IsXxw4ElwQ"
githubUrl: ""
description: "إزاي تنشئ مجلدات وملفات من الـTerminal بـmkdir وtouch، وتنسخ بـcp وcp -r، وتنقل وتعيد تسمية بـmv، وتحذف بأمان بـrm وrmdir — كله بأوامر حقيقية ونتايج حقيقية."
prereq: "الدرس 03: الـTerminal: أول أداة في إيدك"
interactive: "terminal"
quiz:
  - q: "عايز تنشئ مسار متداخل حتى لو المجلدات الأب مش موجودة. تستخدم إيه؟"
    options:
      - "touch -p"
      - "mkdir -p"
      - "cp -p"
    answer: 2
    explain: "الخيار -p في mkdir بينشئ المجلدات الأب المطلوبة، ومش بيعتبر وجود المجلد خطأ."
  - q: "لو نفّذت touch على ملف موجود بالفعل، إيه اللي بيحصل؟"
    options:
      - "محتوى الملف يتمسح."
      - "الملف بيتحذف."
      - "الـtimestamps بتتحدّث والمحتوى بيفضل موجود."
    answer: 3
    explain: "touch بيحدّث وقت التعديل والوصول، ومش بيفرّغ الملف."
  - q: "عايز تنسخ Directory ومحتوياته. تستخدم إيه؟"
    options:
      - "cp -r"
      - "mv -r"
      - "touch -r"
    answer: 1
    explain: "نسخ المجلد محتاج Recursive، وده اللي بيعمله الخيار -r في cp."
  - q: "إيه الفرق بين cp وmv؟"
    options:
      - "مفيش فرق، الاتنين بينقلوا الملف"
      - "cp بيعمل نسخة ويحتفظ بالأصل، وmv بينقل العنصر أو يغيّر اسمه"
      - "mv بيعمل نسخة، وcp بيحذف الأصل"
    answer: 2
    explain: "cp بينسخ وبيسيب الأصل في مكانه، أما mv فبينقل أو يعيد التسمية."
  - q: "هل rmdir يقدر يحذف Directory فيه ملفات؟"
    options:
      - "نعم، بيحذف أي مجلد"
      - "لأ، هو مخصص للمجلدات الفارغة بس"
    answer: 2
    explain: "rmdir بيرفض المجلد اللي فيه ملفات أو مجلدات، ولازم تفهم تأثير rm -r قبل ما تستخدمه."
---

## هتتعلم إيه في الدرس ده

في الدرس اللي فات عرفنا نتحرك بين المجلدات: نعرف مكاننا بـ`pwd`، ونشوف اللي حوالينا بـ`ls`، ونتنقل بـ`cd`. في الدرس ده هنبدأ نغيّر محتويات المجلدات بإيدينا.

- تنشئ Directory واحد وأكتر بأمر `mkdir`، ومسار متداخل بـ`mkdir -p`.
- تنشئ ملف فارغ بـ`touch`، وتفهم إنه بيحدّث الـtimestamps لو الملف موجود.
- تنسخ ملف بـ`cp`، وتنسخ Directory ومحتوياته بـ`cp -r`.
- تنقل أو تعيد تسمية ملف أو مجلد بـ`mv`.
- تحذف ملف بـ`rm`، ومجلد فاضي بـ`rmdir`، ومجلد ومحتوياته بـ`rm -r` — وأنت فاهم النتيجة.
- تعرف الفرق بين `cp` و`mv`، وإمتى تستخدم كل واحد فيهم.

**الفكرة المحورية:** كل شغل الـDevOps تقريبًا فيه ملفات: Config Files، Logs، Backups، Scripts. اللي بيعرف يتعامل معاهم من الـTerminal بيشتغل أسرع وبأخطاء أقل، واللي مش عارف بيخاف يقرب من أي أمر.

## الشرح

### 1. `mkdir`: أنشئ مجلد

`mkdir` اختصار **Make Directory**، وبيُستخدم لإنشاء مجلد:

```bash
mkdir projects
ls
```

وتقدر تنشئ أكتر من مجلد في أمر واحد، بإنك تكتب الأسماء ورا بعض مفصولة بمسافة:

```bash
mkdir app config logs
ls
```

ولو عايز تنشئ مسار متداخل، وفيه مجلدات أب لسه مش موجودة:

```bash
mkdir -p warsha-deploy/app/src/tests
ls -R warsha-deploy
```

الخيار `-p` بينشئ الـParent Directories المطلوبة، ومش بيعتبر وجود المجلدات خطأ، فتقدر تنفّذ نفس الأمر تاني من غير ما يشتكي.

### 2. `touch`: أنشئ ملف فاضي

`touch` ينشئ ملف فارغ لو الملف مش موجود:

```bash
touch README.md
touch app.py requirements.txt
ls -l
```

ولو الملف موجود بالفعل، `touch` بيحدّث الـtimestamps، لكنه **مش بيمسح محتوى الملف**. جرّبه على ملف فيه كلام، هتلاقي المحتوى زي ما هو والوقت بس اللي اتغير.

### 3. `cp`: انسخ

`cp` اختصار **Copy**، والصيغة الأساسية:

```bash
cp source destination
```

مثال:

```bash
mkdir -p backups
cp README.md backups/
```

ونسخ الملف باسم مختلف:

```bash
cp README.md backups/README-backup.md
ls -l backups
```

ولنسخ Directory ومحتوياته استخدم `-r`:

```bash
cp -r app app-backup
```

والخيار `-i` بيطلب تأكيدًا قبل الاستبدال عند انطباق الحالة:

```bash
cp -i README.md backups/
```

افتكر: `cp` بيعمل نسخة وبيسيب الأصل مكانه.

### 4. `mv`: انقل أو غيّر الاسم

`mv` اختصار **Move**. لنقل ملف:

```bash
mv README.md backups/
```

ولإعادة تسمية ملف، من غير ما تغيّر مكانه:

```bash
touch old-name.txt
mv old-name.txt new-name.txt
```

ونقل مجلد:

```bash
mv app-backup backups/
```

والخيار `-i` بيطلب تأكيدًا قبل استبدال ملف موجود عند انطباق الحالة:

```bash
mv -i file.txt backups/
```

**الفرق الأساسي:** `cp` بينسخ وبيسيب الأصل، أما `mv` بينقل أو يعيد التسمية، فالأصل مش بيفضل مكانه.

### 5. `rm` و`rmdir`: احذف بحذر

لحذف ملف:

```bash
rm old-file.txt
```

لحذف Directory فاضي:

```bash
mkdir empty-folder
rmdir empty-folder
```

`rmdir` لا يحذف مجلدًا يحتوي على ملفات أو مجلدات أخرى، ولو حاولت هيرفض ويقولك إن المجلد مش فاضي.

لحذف Directory ومحتوياته بشكل Recursive:

```bash
rm -r folder-name
```

ولطلب تأكيد قبل حذف ملف:

```bash
rm -i file.txt
```

**تحذير:** أوامر الحذف في Linux مباشرة، والملفات مش بالضرورة تروح إلى Trash. مفيش Recycle Bin ترجع منه. راجع `pwd` و`ls` والمسار قبل الحذف، واستخدم `rm -r` فقط لما تكون فاهم النتيجة، وتجنب `rm -rf` العشوائي أو تشغيل الحذف بـ`sudo` من غير سبب واضح.

## التطبيق العملي: مشروع `warsha-deploy`

هنطبّق كل ده على هيكل مشروع حقيقي. ابدأ من مجلد التدريب بتاعك:

```bash
mkdir -p ~/warsha-lab
cd ~/warsha-lab
mkdir -p warsha-deploy/{app,config,logs,scripts,backups}
cd warsha-deploy
pwd
```

1. أنشئ الملفات:

```bash
touch app/main.py requirements.txt README.md
touch config/app.example.env scripts/deploy.sh
ls -R
```

2. انسخ ملف الإعدادات باسم مختلف:

```bash
cp config/app.example.env backups/app.example.env.backup
```

3. انسخ مجلد `app` كامل:

```bash
cp -r app app-backup
```

4. أعد تسمية `README.md`:

```bash
mv README.md PROJECT-README.md
```

5. انقل النسخة الاحتياطية جوه `backups`:

```bash
mv app-backup backups/
```

6. راجع النتيجة:

```bash
ls -R
```

هيكون شكل المشروع كده:

```text
warsha-deploy/
├── app/
│   └── main.py
├── backups/
│   ├── app.example.env.backup
│   └── app-backup/
│       └── main.py
├── config/
│   └── app.example.env
├── logs/
├── scripts/
│   └── deploy.sh
├── PROJECT-README.md
└── requirements.txt
```

قد يختلف ترتيب العرض، لكن المهم وجود الملفات والمجلدات في أماكنها.

## تحدي: نظّم مجلد الاختبارات

**المهمة:** وأنت داخل `warsha-deploy`، نفّذ الخطوات دي بالترتيب:

<ul class="check-list">
  <li><input type="checkbox" id="l4-1" /><label for="l4-1">أنشئ Directory اسمه <code>tests</code>.</label></li>
  <li><input type="checkbox" id="l4-2" /><label for="l4-2">أنشئ داخله <code>test_main.py</code>.</label></li>
  <li><input type="checkbox" id="l4-3" /><label for="l4-3">انسخ الملف إلى <code>backups</code>.</label></li>
  <li><input type="checkbox" id="l4-4" /><label for="l4-4">أعد تسمية النسخة إلى <code>test_main.backup.py</code>.</label></li>
  <li><input type="checkbox" id="l4-5" /><label for="l4-5">أنشئ <code>archive</code> جوه <code>backups</code>.</label></li>
  <li><input type="checkbox" id="l4-6" /><label for="l4-6">انقل النسخة الاحتياطية إلى <code>backups/archive</code>.</label></li>
  <li><input type="checkbox" id="l4-7" /><label for="l4-7">اعرض الهيكل بـ<code>ls -R</code>.</label></li>
</ul>

**شرط النجاح:** كل أمر بيتنفّذ من غير أخطاء، والهيكل النهائي فيه `tests/test_main.py` و`backups/archive/test_main.backup.py`.

**الحل المقترح:**

```bash
mkdir -p tests
touch tests/test_main.py
cp tests/test_main.py backups/test_main.py
mv backups/test_main.py backups/test_main.backup.py
mkdir -p backups/archive
mv backups/test_main.backup.py backups/archive/
ls -R
```

الجزء المهم من النتيجة:

```text
tests/
└── test_main.py

backups/
├── app.example.env.backup
├── app-backup/
│   └── main.py
└── archive/
    └── test_main.backup.py
```

## لمسة أمنية

- استخدم مجلد تجارب منفصل، وكل الحذف في الدرس ده جوه مجلد التدريب بس.
- راجع مكانك بـ`pwd` قبل أي أمر بيغيّر أو ينقل ملفات.
- اعرض المحتويات بـ`ls` قبل الحذف أو النقل، عشان تشوف إيه اللي هيتأثر.
- استخدم `-i` مع `cp` أو `mv` أو `rm` لما تحتاج تأكيد تفاعلي.
- افهم تأثير `-r` قبل استخدامه. الـRecursive معناها إن الأمر بينزل جوه كل المجلدات.
- ما تستخدمش `sudo` مع الحذف من غير سبب واضح.
- ما تنسخش أوامر حذف من الإنترنت قبل ما تراجع المسار والخيارات.

**قاعدة الورشة:** قبل أي أمر Destructive اسأل نفسك: أنا واقف فين؟ هحذف إيه؟ وهل عندي Backup لو احتجته؟

## أخطاء شائعة

1. **`mkdir` لمسار متداخل غير موجود الأب:** الأمر بيفشل. استخدم `mkdir -p`.
2. **`cp` لمجلد من غير `-r`:** نسخ المجلد محتاج Recursive، و`cp` بيرفض ينسخ مجلد من غير `-r`.
3. **الاعتقاد إن `touch` بيمسح المحتوى:** هو بيحدّث الـtimestamps بس، والمحتوى بيفضل زي ما هو.
4. **استخدام `mv` لعمل نسخة:** `mv` للنقل وإعادة التسمية. لو عايز نسخة، استخدم `cp`.
5. **`rmdir` لمجلد غير فارغ:** بيرفض. افحص المحتويات وحدد الإجراء المناسب.
6. **الحذف من غير مراجعة المسار:** ممكن تحذف في مكان مش مقصود. راجع `pwd` و`ls` الأول.
7. **اسم ملف فيه مسافات من غير Quotes:** الـShell هيفسره كأكتر من Argument. استخدم `"my file.txt"`.

## الخلاصة

- `mkdir` لإنشاء Directory، و`mkdir -p` لإنشاء مسار متداخل.
- `touch` لإنشاء ملف أو تحديث الـtimestamps.
- `cp` لنسخ ملف، و`cp -r` لنسخ Directory ومحتوياته، و`cp -i` للتأكيد قبل الاستبدال.
- `mv` لنقل أو إعادة تسمية، و`mv -i` للتأكيد قبل الاستبدال.
- `rm` لحذف ملف، و`rm -i` للتأكيد قبل الحذف، و`rm -r` لحذف Directory ومحتوياته.
- `rmdir` لحذف Directory فارغ بس.

## Labs: تمارين عملية

ست تمارين متدرجة على أوامر الدرس، من إنشاء مجلد واحد لحد تنظيم مجلد اختبارات كامل. كل لاب فيه هدفه، خطواته، النتيجة المتوقعة، وإزاي تتأكد إنك عملته صح. نفّذهم بالترتيب، وكلهم جوه مجلد التدريب `~/warsha-lab`.

<ul class="lab-nav">
  <li><a href="#lab-1">1 · mkdir</a></li>
  <li><a href="#lab-2">2 · mkdir -p</a></li>
  <li><a href="#lab-3">3 · touch</a></li>
  <li><a href="#lab-4">4 · cp وcp -r</a></li>
  <li><a href="#lab-5">5 · mv</a></li>
  <li><a href="#lab-6">6 · rm وrmdir</a></li>
</ul>

<h3 id="lab-1">لاب 1: mkdir — أنشئ مجلدات</h3>

**المستوى والوقت:** مبتدئ · 5 دقايق

**الهدف:** تنشئ مجلد واحد وأكتر من مجلد في أمر واحد، وتشوف النتيجة بـ`ls`.

```bash
mkdir -p ~/warsha-lab/sandbox
cd ~/warsha-lab/sandbox
mkdir projects
ls
mkdir app config logs
ls
```

**الخطوات:**

1. ادخل مجلد تجارب فاضي `~/warsha-lab/sandbox`.
2. اكتب `mkdir projects`، وبعدها `ls`.
3. اكتب `mkdir app config logs`، وبعدها `ls` تاني.

> **النتيجة المتوقعة:** بعد الأمر الأول `ls` بتعرض `projects` بس. وبعد التاني بتعرض `app` و`config` و`logs` و`projects`. الأمر التاني ما طبعش أي رسالة، وده معناه إنه نجح.

**إزاي تتأكد:** لو الأربع أسماء ظهرت في `ls`، يبقى `mkdir` أنشأهم كلهم في أمر واحد.

<h3 id="lab-2">لاب 2: mkdir -p — مسار متداخل</h3>

**المستوى والوقت:** مبتدئ · 7 دقايق

**الهدف:** تفرّق بين `mkdir` و`mkdir -p`، وتشوف بنفسك إن `-p` بينشئ الأب لو مش موجود.

```bash
cd ~/warsha-lab/sandbox
mkdir warsha-deploy/app/src/tests
mkdir -p warsha-deploy/app/src/tests
ls -R warsha-deploy
```

**الخطوات:**

1. جرّب الأمر من غير `-p` الأول.
2. جرّب نفس الأمر بـ`-p`.
3. اعرض الهيكل بـ`ls -R warsha-deploy`.

> **النتيجة المتوقعة:** الأمر من غير `-p` بيفشل برسالة زي `No such file or directory`، لأن `warsha-deploy` مش موجود. والأمر بـ`-p` بينجح من غير أي رسالة، و`ls -R` بتعرض الشجرة كاملة لحد `tests`.

**إزاي تتأكد:** لو `ls -R` عرضت `app` جوه `warsha-deploy` و`src` جوه `app` و`tests` جوه `src`، يبقى `-p` عمل شغله.

<h3 id="lab-3">لاب 3: touch — أنشئ ملفات</h3>

**المستوى والوقت:** مبتدئ · 6 دقايق

**الهدف:** تنشئ ملفات فاضية بـ`touch`، وتشوف بنفسك إنه بيحدّث الـtimestamps من غير ما يمسح المحتوى.

```bash
cd ~/warsha-lab/sandbox
touch README.md
touch app.py requirements.txt
ls -l
echo "hello" > notes.txt
ls -l notes.txt
touch notes.txt
ls -l notes.txt
```

**الخطوات:**

1. أنشئ ملف واحد، وبعده أكتر من ملف في أمر واحد.
2. اعرض التفاصيل بـ`ls -l` وسجّل وقت `notes.txt`.
3. اكتب كلام جوه `notes.txt`، وبعدها نفّذ `touch notes.txt`.
4. اعرض التفاصيل تاني، وبعدها `cat notes.txt`.

> **النتيجة المتوقعة:** كل الملفات حجمها صفر في `ls -l`. وبعد `touch` على `notes.txt`، وقت التعديل بيتغيّر، وحجم الملف بيفضل زي ما هو، و`cat` بيعرض `hello` زي ما هي.

**إزاي تتأكد:** لو المحتوى فضل موجود بعد `touch`، يبقى `touch` ما بيمسحش حاجة، هو بيلمس الوقت بس.

<h3 id="lab-4">لاب 4: cp وcp -r — انسخ</h3>

**المستوى والوقت:** متوسط · 10 دقايق

**الهدف:** تنسخ ملف باسمه وباسم مختلف، وتنسخ مجلد كامل بـ`-r`.

```bash
cd ~/warsha-lab/sandbox
mkdir -p backups
cp README.md backups/
cp README.md backups/README-backup.md
ls -l backups
mkdir -p app
cp -r app app-backup
ls
```

**الخطوات:**

1. أنشئ مجلد `backups`، وانسخ `README.md` جواه.
2. انسخه تاني باسم `README-backup.md`.
3. اعرض `ls -l backups`، واتأكد إن الأصل لسه في مكانه.
4. جرّب `cp app app-backup` من غير `-r`، وبعدها بـ`-r`.

> **النتيجة المتوقعة:** `backups` فيها `README.md` و`README-backup.md`. و`cp app app-backup` من غير `-r` بيرفض ويقولك إن `app` مجلد (omitting directory). وبـ`-r` بينجح ويظهر `app-backup` في `ls`.

**إزاي تتأكد:** لو الأصل `README.md` لسه موجود في المجلد الحالي بعد النسخ، يبقى `cp` بيعمل نسخة ومش بينقل.

<h3 id="lab-5">لاب 5: mv — انقل واعمل Rename</h3>

**المستوى والوقت:** متوسط · 8 دقايق

**الهدف:** تنقل ملف لمجلد تاني، وتعيد تسمية ملف، وتنقل مجلد.

```bash
cd ~/warsha-lab/sandbox
touch old-name.txt
mv old-name.txt new-name.txt
ls
mv new-name.txt backups/
mv app-backup backups/
ls -R backups
```

**الخطوات:**

1. أنشئ ملف `old-name.txt`، وسمّيه `new-name.txt` بـ`mv`.
2. انقل الملف لمجلد `backups`.
3. انقل مجلد `app-backup` لمجلد `backups`.
4. اعرض النتيجة بـ`ls -R backups`.

> **النتيجة المتوقعة:** بعد إعادة التسمية، `old-name.txt` اختفى و`new-name.txt` ظهر. وبعد النقل، الملف والمجلد الاتنين جوه `backups`، ومش موجودين في المجلد الحالي.

**إزاي تتأكد:** لو الاسم القديم مش موجود بعد `mv`، يبقى `mv` نقل مش نسخ. وده الفرق بينه وبين `cp`.

<h3 id="lab-6">لاب 6: rm وrmdir — احذف بأمان</h3>

**المستوى والوقت:** متوسط · 12 دقيقة

**الهدف:** تحذف ملف، وتشوف إن `rmdir` بيرفض مجلد مش فاضي، وتستخدم `rm -r` جوه مجلد تدريب بس.

```bash
mkdir -p ~/warsha-lab/delete-lab
cd ~/warsha-lab/delete-lab
touch file.txt
rm file.txt
mkdir empty-folder
rmdir empty-folder
mkdir notempty
touch notempty/a.txt
rmdir notempty
rm -r notempty
ls
```

**الخطوات:**

1. ادخل مجلد `delete-lab` جوه مجلد التدريب.
2. احذف ملف بـ`rm`.
3. أنشئ مجلد فاضي واحذفه بـ`rmdir`.
4. أنشئ مجلد فيه ملف، وجرّب `rmdir` عليه.
5. احذفه بـ`rm -r`، واعرض `ls` في الآخر.

> **النتيجة المتوقعة:** `rm file.txt` بينجح من غير رسالة. و`rmdir empty-folder` بينجح. و`rmdir notempty` بيفشل برسالة `Directory not empty`. و`rm -r notempty` بينجح، وبعدها `ls` مش بيعرض أي حاجة.

**إزاي تتأكد:** لو `rmdir` رفض المجلد اللي فيه ملفات، يبقى فهمت الفرق: `rmdir` للفاضي بس، و`rm -r` للمجلد ومحتوياته، وأي حذف بره مجلد التدريب ممنوع في التمارين دي.

## معيار النجاح

1. تنشئ مجلد واحد وأكتر، ومسار متداخل بـ`mkdir -p` من غير أخطاء.
2. تنشئ ملفات بـ`touch`، وتشرح سلوكه مع ملف موجود.
3. تنسخ ملف وDirectory بـ`cp` و`cp -r`، وتشرح الفرق بينهم.
4. تنقل أو تعيد تسمية ملف أو مجلد بـ`mv`، وتفرّق بينه وبين `cp`.
5. تحذف ملف ومجلد فاضي ومجلد بمحتوياته جوه مجلد تدريب، وتفرّق بين `rm` و`rmdir` و`rm -r`.
6. تراجع المسار بـ`pwd` و`ls` قبل أي أمر حذف.

**الدرس الجاي:** مش هنكتفي بالملفات الفاضية. هنبدأ نقرأ محتواها من غير ما نفتح محرر نصوص: `cat` و`less` و`head` و`tail`، وده اللي هنحتاجه لما نتعامل مع Config Files وLogs على السيرفرات.

**جرّب بنفسك:** تحت فيه Terminal تفاعلي شغال في الصفحة، وفيه نفس مجلد التدريب اللي في الدرس. اكتب الأوامر بإيدك، وكل مهمة بتتحقق لوحدها أول ما تنفّذها.
