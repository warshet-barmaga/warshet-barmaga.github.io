---
title: "الملفات والمجلدات والمسارات والامتدادات"
title_en: "Files, Folders, Paths & Extensions"
module: 0
lesson: 2
slug: "module-00-lesson-02"
language: "ar"
status: "published"
duration: "12–15 دقيقة"
youtubeId: ""
githubUrl: ""
description: "يعني إيه File وFolder، وإيه هو الـPath، والفرق بين Absolute Path وRelative Path، ووظيفة الـExtension، وإزاي تنظّم Files مشروع من الـTerminal."
prereq: "الدرس 01: الكمبيوتر بيشتغل إزاي؟"
quiz:
  - q: "عندك على جهازك photos/2026/trip.jpg. إيه بالظبط اللي ممكن يكون جواه حاجة تانية؟"
    options:
      - "trip.jpg بس"
      - "2026 وphotos"
      - "مفيش حاجة، الـFiles مبتحتويش حاجة"
    answer: 2
    explain: "الاتنين Folders، والـFolder هو اللي بيحتوي، والـFile هو اللي بيتحوى."
  - q: "عندك /home/sara/apps/main.py وmain.py. إيه اللي يخليك متأكد إن الأول absolute والتاني relative، من غير ما تشوف مكانك؟"
    options:
      - "الأول أطول"
      - "الأول بيبدأ بشرطة"
      - "التاني فيه Extension"
    answer: 2
    explain: "الطول مش دليل، والشرطة في الأول هي الدليل الوحيد."
  - q: "لو إنت داخل /home/user/project، إيه الـRelative Path لـFile اسمه app.py جوه Folder اسمه app؟"
    options:
      - "/home/user/project/app/app.py"
      - "app/app.py"
      - "/app.py"
    answer: 2
    explain: "الـRelative Path بيبدأ من المكان اللي إنت واقف فيه، ومش بيبدأ بشرطة."
  - q: "غيّرت اسم notes.txt لـnotes.pdf وحاولت تفتحه بقارئ PDF. إيه اللي هيحصل؟"
    options:
      - "هيتفتح عادي لأن الـExtension بقى PDF"
      - "غالبًا هيدّيك خطأ، لأن المحتوى لسه نص عادي"
      - "هيتحول تلقائيًا"
    answer: 2
    explain: "الـExtension لوحده مش بيحوّل تنسيق المحتوى."
  - q: "زميلك على Windows بيقول «أنا مش محتاج أتعلم Linux، أنا بشتغل على Windows». إيه أدق رد؟"
    options:
      - "غلطان، Linux هو النظام الوحيد"
      - "معاه حق، مفيش Linux في الشركات"
      - "أغلب السيرفرات والحاويات بتشغّل Linux، فمهاراته هتحتاجها حتى لو بيشتغل من Windows"
    answer: 3
    explain: "Linux واسع الاستخدام في البنية التحتية وبيئات تشغيل التطبيقات، لكنه مش النظام الوحيد."
---

## هتتعلم إيه في الدرس ده

في الدرس ده هنتكلم عن أربع حاجات: الملفات (Files)، المجلدات (Folders)، المسارات (Paths)، والامتدادات (Extensions)، وإزاي تتعامل معاهم من الـTerminal.

- ليه Linux مهارة أساسية في DevOps.
- تفرّق بين الـFile والـFolder، وتعرف إن Folder وDirectory اسمين لنفس الحاجة.
- تفهم معنى الـPath، وتعرف يعني إيه Root وإيه الـHome.
- تفرّق بين Absolute Path وRelative Path بقاعدة عملية تنفع مع أي Path.
- تفهم وظيفة الـExtension، وإن نظام Linux نفسه مش بيعتمد عليها.
- تنظّم Files مشروع برمجي بشكل منطقي.
- تتعامل مع الـFiles والـFolders من الـTerminal خطوة أولى.

**الفكرة المحورية:** قبل ما نشغّل تطبيق أو ننفّذ Command، لازم نعرف الـFiles موجودة فين وإزاي نوصل لها.

## الشرح

### 1. ليه Linux في DevOps؟

لما شركة يكون عندها تطبيق وعايزة تشغّله لمستخدمين في دول مختلفة، التطبيق مش بيفضل شغال على جهاز المطور. بيشتغل على **Server**، وكتير جدًا من بيئات الـServers والبنية التحتية في DevOps بتعتمد على **Linux**.

مثال إنت بتستخدمه كل يوم: لما بتفتح يوتيوب، البرنامج اللي بيشغّل يوتيوب مش على موبايلك، هو على سيرفر بعيد، وأغلب الـServers دي بتشغّل Linux. يعني إنت بتستخدم Linux كل يوم وإنت مش واخد بالك.

وليه Linux بالذات؟

- **Servers:** Linux منتشر جدًا في تشغيل الـServers والتطبيقات، وفهمه هيساعدك تتعامل مع بيئات تشغيل حقيقية.
- **الأتمتة:** إحنا مش عاوزين نكرر نفس الخطوات بإيدينا كل يوم، فهنستخدم Commands وScripts تأتمت مهام زي تشغيل التطبيقات وإدارة الـFiles والنسخ الاحتياطي والنشر.
- **Containers:** الـContainers زي Docker بتشتغل أصلًا على Linux. ولو جربت تستخدمها على Windows هتلاقيها بتطلب منك تشغّل WSL، وده Linux جوه Windows. فمن الآخر، الـContainers بتوديك لـLinux.
- **حل المشاكل:** لما تطبيق يقع أو خدمة تتوقف، لازم تفحص الـFiles والعمليات والـLogs والـPermissions وتحدد المشكلة، وLinux أداة أساسية في ده.

### 2. إحنا رايحين فين؟ والـTerminal

هدفنا مش نحفظ Commands. هدفنا إنك تتعامل مع Linux من خلال الـ**Terminal**، وتتنقل بين الـFiles والـFolders، وتدير الـFiles وتفهم صلاحياتها، وتشغّل الخدمات وتفحصها، وتكتب Scripts تأتمت شغلك، وبعد كده تستخدم Docker وKubernetes بشكل واعي.

والـ**Terminal** ببساطة شباك بتكتب فيه الـCommands بتاعتك بالكلام، والجهاز ينفّذها. زي إنك تتكلم مع الجهاز بدل ما تدوس بالماوس. ده كل اللي فيه، مش حاجة مخيفة.

وهنوصل لكده خطوة خطوة، بالتطبيق على مشروعنا التراكمي **Warsha Deploy**.

### 3. يعني إيه File وFolder؟

أي جهاز تقريبًا بنستخدمه فيه Files وFolders.

- الـ**File** فيه بيانات: File نصي، صورة، كود Python، File إعدادات، أو File Log.
- الـ**Folder** أو الـ**Directory** هو المكان اللي بننظّم جواه الـFiles، وممكن يحتوي Folders تانية.

وتعالى نوضح حاجة بتلخبط ناس كتير: **Folder وDirectory نفس الحاجة بالظبط**، مفيش فرق تقني بينهم، الفرق في الاسم بس. اللي جاي من عالم Windows بيقول Folder، واللي شغال على Linux بيقول Directory. فلو حد قالك directory جوه Command من الـCommands، متتخضش، هو نفس الـFolder.

مثال من مشروعنا:

```text
warsha-deploy/
├── app/
│   └── main.py
├── config/
│   └── settings.json
└── logs/
    └── app.log
```

وارشا ديبلاي هو الـFolder الأب، وapp Folder فرعي، وmain.py هو الـFile. وده اسمه تنظيم الـFiles في شكل **Hierarchy**، أو هيكل شجري.

ومثال تاني غير المشروع: على موبايلك عندك Folder اسمه صور، جواه Folder اسمه 2026، جواه File صورة. نفس الشكل بالظبط: Folder جوه Folder جوه File.

### 4. يعني إيه Path؟

لو عندك آلاف الـFiles على الجهاز وعاوز توصل لـFile معين، هتعرف مكانه إزاي؟ هنا بييجي مفهوم الـ**Path**: العنوان اللي بيوصف مكان الـFile أو الـFolder على الـFilesystem.

```text
Linux:    /home/user/warsha-deploy/app/main.py
Windows:  C:\Users\User\warsha-deploy\app\main.py
```

تعالى نفكّك الـPath الأول حتة حتة:

- **الشرطة في الأول `/`** اسمها الـ**Root**. ده أول مكان في الـFilesystem كله، وكل حاجة على الجهاز جواه. وفي Linux فيه Root واحد بس.
- **`home`** الـFolder اللي جواه Folders المستخدمين.
- **`user`** مجرد مثال، هو مكان اسم المستخدم. لو اسمك سيف، هتبقى `home` وسيف.
- **`warsha-deploy`** جواه **`app`** جواه **`main.py`**.

وإزاي تقرا Path طويل من غير ما تتلخبط؟ اقراه من اليمين للشمال: الـFile اسمه إيه؟ `main.py`. موجود فين؟ في `app`. و`app` موجودة فين؟ في `warsha-deploy`. وفضل ماشي لحد ما توصل للـRoot.

وشكل الـPaths بيختلف حسب نظام التشغيل: في Windows الـPath غالبًا بيبدأ بحرف الدرايف زي `C:`، وبيستخدم شرطة مايلة. إنما في Linux مفيش درايفات، فيه Root واحد، وده اللي بيخلي الـPaths كلها تبدأ بنفس الشكل.

### 5. Absolute Path وRelative Path

عندنا نوعين من الـPaths:

- **Absolute Path:** الـPath الكامل اللي بيحدد مكان الـFile بداية من الـRoot. زي `/home/user/warsha-deploy/app/main.py`.
- **Relative Path:** Path بنكتبه بالنسبة للمكان اللي إحنا واقفين فيه حاليًا. لو إنت واقف جوه `warsha-deploy`، تقدر توصل لـFile بـ`app/main.py`.

والقاعدة اللي تحسم الفرق في ثانية: **الـAbsolute Path في Linux بيبدأ دايمًا بشرطة. أول حرف فيه شرطة يبقى absolute، والـRelative Path عمره ما بيبدأ بشرطة.**

وليه ده مهم؟ لأن الـAbsolute Path بيشتغل من أي مكان إنت واقف فيه. إنما الـRelative Path بيعتمد على مكانك: لو إنت واقف في مكان تاني، نفس الكتابة هتوديك لحاجة تانية خالص، أو مش هتلاقي حاجة أصلًا. فالـAbsolute أطول وأصعب في الكتابة لكنه أأمن، والـRelative أقصر لكنه بيطلب منك تعرف إنت واقف فين بالظبط.

### 6. يعني إيه File Extension؟

أسماء Files زي `notes.txt` و`main.py` و`report.pdf` و`config.json` كلها فيها Extension بعد النقطة:

| الـExtension | معناه |
|---|---|
| `.txt` | File نصي |
| `.py` | File Python |
| `.json` | بيانات بصيغة JSON |
| `.log` | File سجل، زي `app.log` |
| `.md` | File Markdown، زي `README.md` |

كل File فيهم فيه جزء في الآخر بعد النقطة، ده اسمه **Extension**، وغالبًا بيدينا فكرة عن نوع الـFile أو البرنامج اللي ممكن يتعامل معاه. وFile `app.log` الـExtension بتاعه `.log` ومعناه File سجل التطبيق بيكتب فيه كل اللي حصل، و`README.md` الـExtension بتاعه `.md` ومعناه File Markdown.

والأهم في درس Linux: **النظام نفسه مش بيعتمد على الـExtension**. ممكن تشغّل File من غير Extension خالص. الـExtension اتفاق بين الناس، مش شرط على النظام. وعشان كده لما تغيّر Extension File، إنت مش بتحوّل محتواه، إنت بس بتغيّر الاسم اللي الناس شايفينه.

### 7. حساسية حالة الأحرف في Linux

فيه حاجة صغيرة بس بتوجع ناس كتير على Linux: الأسماء حساسة لحالة الحروف. الـFile `Main.py` بحرف الميم الكبير مش زي الـFile `main.py` بحرف الميم الصغير. على Linux دول ممكن يكونوا Files مختلفة تمامًا، والنظام مش هيسامحك في الغلطة دي. خد بالك منها من أول يوم.

## التطبيق العملي: نفس النتيجة بطريقتين

### المرحلة الأولى: File Manager

1. افتح الـFile Manager. على Windows اسمه **File Explorer**.
2. اعمل Folder اسمه `warsha-deploy`.
3. جواه اعمل `app` و`config` و`logs`.
4. جواهم اعمل `main.py` و`settings.json` و`app.log`.

> لو إنت على Windows، اتأكد إن خيار إظهار الـExtensions مفعّل، وإلا الـFile ممكن يطلع باسم `main.py.txt`.

### المرحلة الثانية: Terminal

افتح الـTerminal: على Windows دوّر على **PowerShell** في قائمة ابدأ، وعلى Mac دوّر على **Terminal**، وعلى Linux دوّر على تطبيق Terminal في قائمة التطبيقات.

```bash
# 1
mkdir warsha-deploy

# 2
mkdir warsha-deploy/app warsha-deploy/config warsha-deploy/logs

# 3
cd warsha-deploy

# 4
pwd

# 5
ls

# 6
ls -R

# 7
touch app/main.py
```

**شرح الـCommands:**

- `mkdir` معناها make directory، يعني اعمل Folder. وبعدها اسم الـFolder، ولو الـFolder جوه Path بنكتب الـPath كامل.
- `cd` معناها change directory، يعني ادخل جوه الـFolder. وهناخدها بالتفصيل في الدرس الجاي، ومذكورة هنا لأن التطبيق مش بيكمل من غيرها.
- `pwd` معناها print working directory، وبتطلع الـPath الكامل للمكان اللي إنت واقف فيه، يعني الـAbsolute Path بتاعك.
- `ls` بتعرض المحتويات. و`-R` معناها recursive، يعني انزل جوه كل Folder واعرض اللي فيه.
- `touch` بينشئ File فاضي لو مش موجود. **مش بيكتب جواه كود ولا إعدادات**، والـFile بيفضل فاضي لحد ما حد يكتب فيه.

**اختصار في bash بس:** لو عاوز تعمل التلات Folders بـCommand واحد فيه أقواس:

```bash
mkdir -p warsha-deploy/{app,config,logs}
```

الـ`-p` معناها لو الـFolder موجود متعملش خطأ وكمّل، والأقواس `{ }` اختصار بيكتب الأسماء الثلاثة مرة واحدة. **الاتنين دول مش بيشتغلوا في PowerShell**، فلو إنت على Windows استخدم `mkdir` العادي زي الخطوة 2.

**النتيجة المتوقعة:**

`pwd` جوه المشروع:

```text
/home/your-user/warsha-deploy
```

`ls`:

```text
app  config  logs
```

`ls -R`:

```text
.:
app  config  logs

./app:
main.py

./config:
settings.json

./logs:
app.log
```

السطر اللي فوق كل مجموعة (زي `./app:`) هو اسم الـFolder اللي جواه المحتويات اللي تحته.

**لو إنت على Windows (PowerShell):**

```powershell
New-Item -ItemType Directory -Force warsha-deploy
New-Item -ItemType Directory -Force warsha-deploy/app
New-Item -ItemType Directory -Force warsha-deploy/config
New-Item -ItemType Directory -Force warsha-deploy/logs

New-Item -ItemType File -Force warsha-deploy/app/main.py
New-Item -ItemType File -Force warsha-deploy/config/settings.json
New-Item -ItemType File -Force warsha-deploy/logs/app.log
```

`pwd` و`ls` و`cd` شغالين في PowerShell كاختصارات (aliases) للـCommands `Get-Location` و`Get-ChildItem` و`Set-Location`، فمش مضطر تغيّرهم، بس لازم تعرف إنهم اختصارات. أما `touch` فمش موجود، وبديله `New-Item -ItemType File`.

## تحدي: أول Project Structure

اعمل مشروع باسم `my-first-devops-project` بالهيكل ده:

```text
my-first-devops-project/
├── src/
│   └── app.py
├── config/
│   └── settings.json
├── logs/
│   └── app.log
└── docs/
    └── README.md
```

### خطوات التحقق

<ul class="check-list">
  <li><input type="checkbox" id="l2-mkdir" /><label for="l2-mkdir">إنشاء الـFolder الرئيسي.</label></li>
  <li><input type="checkbox" id="l2-dirs" /><label for="l2-dirs">إنشاء الـFolders الأربعة: <code>src</code> و<code>config</code> و<code>logs</code> و<code>docs</code>.</label></li>
  <li><input type="checkbox" id="l2-files" /><label for="l2-files">إنشاء الـFiles المطلوبة جوه كل Folder.</label></li>
  <li><input type="checkbox" id="l2-cd" /><label for="l2-cd">الدخول جوه المشروع بـ<code>cd</code> والتأكد من مكانك بـ<code>pwd</code>.</label></li>
  <li><input type="checkbox" id="l2-abs" /><label for="l2-abs">كتابة الـAbsolute Path لـFile <code>app.py</code>: ناتج <code>pwd</code> وبعده <code>/src/app.py</code>.</label></li>
  <li><input type="checkbox" id="l2-rel" /><label for="l2-rel">كتابة الـRelative Path من الـFolder الرئيسي لـFile <code>app.py</code>، وهو <code>src/app.py</code>.</label></li>
</ul>

**نموذج محلول:** ادخل جوه `my-first-devops-project`، اكتب `pwd`، هتلاقي مثلًا `/home/sara/my-first-devops-project`. يبقى الـAbsolute Path للـFile هو نفس الناتج وبعده `/src/app.py`.

## أخطاء شائعة

1. **الخلط بين Folder وFile:** الـFolder بيحتوي Files وFolders تانية، لكنه مش هو الـFile نفسه.
2. **الاعتقاد إن Folder وDirectory حاجتين مختلفين:** هما نفس الحاجة، والاسم بس اللي بيختلف حسب النظام اللي بتتكلم عنه.
3. **اعتبار الـRelative Path حاجة ثابتة:** الـRelative Path بيتغيّر تفسيره مع تغيير المكان اللي إنت واقف فيه.
4. **نسيان حساسية حالة الأحرف في Linux:** `Main.py` و`main.py` ممكن يكونوا Files مختلفة.
5. **الاعتقاد إن كل الـExtensions بتحدد نوع الـFile بدقة:** الـExtension مجرد مؤشر، ومحتوى الـFile هو اللي بيحدد تنسيقه الفعلي، وفي Linux النظام نفسه مش بيعتمد على الـExtension.
6. **نسخ الـPath من الفيديو حرفيًا:** كلمة `user` في الأمثلة مجرد اسم مستخدم افتراضي، ولازم تستبدلها باسمك الحقيقي.

## الخلاصة

- الـFile بيشيل بيانات، والـFolder بينظّم. مفيش File جواه File، لكن فيه Folder جواه Folder.
- الـPath هو عنوان الـFile: لو بدأ بشرطة يبقى absolute وشغال من أي مكان، ولو مبدأش بشرطة يبقى relative وبيتقاس من مكانك.
- الـExtension مؤشر على نوع الـFile، مش هو النوع نفسه، وتغييره مش بيغيّر المحتوى.
- على Linux الأسماء حساسة لحالة الحروف.

## Labs: تمارين عملية

سِت تمارين متدرجة على اللي في الدرس، من قراءة مكانك بـ`pwd` لحد بناء شجرة مشروع كاملة. كل لاب فيه هدفه، خطواته، النتيجة المتوقعة، وإزاي تتأكد إنك عملته صح. نفّذهم بالترتيب، ولو أمر فشل ارجع للخطوة اللي قبله.

<ul class="lab-nav">
  <li><a href="#lab-1">1 · اعرف مكانك</a></li>
  <li><a href="#lab-2">2 · أول شجرة Folders</a></li>
  <li><a href="#lab-3">3 · Files في مكانها</a></li>
  <li><a href="#lab-4">4 · Absolute وRelative لنفس الـFile</a></li>
  <li><a href="#lab-5">5 · الـRelative Path بيتكسر</a></li>
  <li><a href="#lab-6">6 · مشروعك الأول وحساسية الحروف</a></li>
</ul>

<a id="lab-1"></a>

### لاب 1: اعرف مكانك

**المستوى والوقت:** مبتدئ · 5 دقايق

**الهدف:** تفتح الـTerminal وتقرا مكانك الحالي ومحتوى الـFolder، وتتأكد إن اللي بيطلع Absolute Path.

```bash
pwd
ls
cd
pwd
```

**الخطوات:**

1. افتح الـTerminal: PowerShell على Windows، أو Terminal على macOS وLinux.
2. اكتب `pwd` واضغط Enter، وسجّل السطر اللي طلع.
3. اكتب `ls`، وشوف الأسماء اللي ظهرت.
4. اكتب `cd` لوحدها من غير أي حاجة بعدها، وبعدين `pwd` تاني.

> **النتيجة المتوقعة:** `pwd` بترجع سطر واحد بيبدأ بشرطة `/`. و`ls` بتعرض أسماء Files وFolders، أو مفيش حاجة لو الـFolder فاضي. وبعد `cd` لوحدها، الـPath بيرجع لـHome بتاعك.

**إزاي تتأكد:** لو أول حرف في ناتج `pwd` شرطة، يبقى ده Absolute Path. ولو `ls` ما عرضتش حاجة، يبقى الـFolder فاضي فعلًا مش إنك غلطت.

<a id="lab-2"></a>

### لاب 2: أول شجرة Folders

**المستوى والوقت:** مبتدئ · 8 دقايق

**الهدف:** تنشئ Folders متداخلة وتتأكد من الشكل الشجري بنفسك.

```bash
mkdir -p lab-paths/src lab-paths/docs
cd lab-paths
pwd
ls
ls -R
```

**الخطوات:**

1. من الـHome، اكتب الـCommand `mkdir -p` اللي فوق مرة واحدة.
2. ادخل جوه الـFolder الجديد بـ`cd lab-paths`.
3. اكتب `pwd` علشان تشوف الـPath الجديد بتاعك.
4. اكتب `ls`، وبعدين `ls -R`.

> **النتيجة المتوقعة:** `pwd` بيرجع الـPath الحالي وبعده `/lab-paths`. و`ls` بيعرض `docs` و`src`. و`ls -R` بيعرض سطرين بأسماء الـFolders، وتحت كل واحد منهم مفيش حاجة لأنهم فاضيين.

**إزاي تتأكد:** لو `ls -R` عرض `./docs:` و`./src:` فاضيين، يبقى الشجرة اتعملت صح. ولو الـCommand طلع خطأ في PowerShell، استخدم `mkdir` العادي لكل Folder لوحده.

<a id="lab-3"></a>

### لاب 3: Files في مكانها

**المستوى والوقت:** متوسط · 8 دقايق

**الهدف:** تنشئ Files جوه Folders معينة بـRelative Path، وتشوف الفرق لما تكتب اسم الـFile لوحده.

```bash
touch src/app.py docs/README.md
ls src
ls docs
touch app.py
ls
```

**الخطوات:**

1. وإنت جوه `lab-paths`، اكتب الـCommand الأول علشان تعمل File في `src` وFile تاني في `docs`.
2. اتأكد بـ`ls` جوه كل Folder: `ls src` و`ls docs`.
3. دلوقتي اكتب `touch app.py` من غير Path، وبعدين `ls`.

> **النتيجة المتوقعة:** `ls src` بيعرض `app.py`. و`ls docs` بيعرض `README.md`. والـCommand التالت بيعمل File `app.py` في Folder `lab-paths` نفسه، فبيظهر معاك جنب `docs` و`src`.

**إزاي تتأكد:** لو `app.py` ظهر مرتين في مكانين مختلفين، يبقى فهمت إن الـRelative Path هو اللي بيحدد المكان. لو عايز تمسحه بعدين، سيبها للدرس الجاي.

<a id="lab-4"></a>

### لاب 4: Absolute Path وRelative Path لنفس الـFile

**المستوى والوقت:** متوسط · 10 دقايق

**الهدف:** توصل لنفس الـFile بطريقتين وتقارن بينهم.

```bash
cd lab-paths
pwd
ls src/app.py
ls /home/your-user/lab-paths/src/app.py
```

**الخطوات:**

1. ادخل Folder `lab-paths`.
2. اكتب `pwd` وخد الناتج بالظبط، ده بداية الـAbsolute Path بتاعك.
3. اكتب `ls src/app.py` وشوف الرد.
4. اكتب `ls`، وبعدها الصق ناتج `pwd` وبعده `/src/app.py`.

> **النتيجة المتوقعة:** الـCommands الاتنين بيطبعوا نفس اسم الـFile: `src/app.py`. الأول Relative وبيتقاس من مكانك، والتاني Absolute وبيبدأ من الـRoot.

**إزاي تتأكد:** لو الـCommand الـAbsolute فشل، يبقى إنت لازقت Path مش بتاعك إنت. ارجع لناتج `pwd` واستخدمه بالحرف.

<a id="lab-5"></a>

### لاب 5: الـRelative Path بيتكسر

**المستوى والوقت:** متوسط · 8 دقايق

**الهدف:** تحس بنفسك ليه الـRelative Path بيتقاس من مكانك، وتشوف رسالة الخطأ الحقيقية.

```bash
cd lab-paths/src
ls docs
cd /home/your-user/lab-paths
ls docs
```

**الخطوات:**

1. ادخل جوه Folder `src`.
2. اكتب `ls docs` وإنت جوه `src`.
3. اطلع لـFolder المشروع بـAbsolute Path (ناتج `pwd` بتاعك وبعده `/lab-paths`).
4. اكتب `ls docs` تاني.

> **النتيجة المتوقعة:** المرة الأولى هترجع رسالة زي `ls: cannot access docs: No such file or directory`، وهي نفس الرسالة اللي شفتها في أول الدرس. والمرة التانية بعد ما رجعت لـFolder المشروع، الـCommand هيشتغل عادي.

**إزاي تتأكد:** نفس الـCommand بالحرف فشل من مكان ونجح من مكان تاني. ده بالظبط معنى إن الـRelative Path بيتقاس من مكانك، مش من مكان الـFile.

<a id="lab-6"></a>

### لاب 6: مشروعك الأول وحساسية حالة الأحرف

**المستوى والوقت:** متوسط–متقدم · 15 دقيقة

**الهدف:** تبني شجرة مشروع كاملة، تتأكد منها، وتجرّب بنفسك إن Linux بيفرّق بين الحروف الكبيرة والصغيرة.

```bash
mkdir -p my-first-devops-project/src my-first-devops-project/config my-first-devops-project/logs my-first-devops-project/docs
cd my-first-devops-project
touch src/app.py config/settings.json logs/app.log docs/README.md
ls -R
pwd
touch src/Main.py src/main.py
ls src
```

**الخطوات:**

1. من الـHome، اعمل الـFolders الأربعة بـCommand `mkdir -p` واحد.
2. ادخل المشروع بـ`cd my-first-devops-project`.
3. اعمل الـFiles الأربعة بـCommand `touch` واحد بـRelative Paths.
4. اكتب `ls -R` واتأكد من الشجرة كلها، وبعدين `pwd` وخد الـPath.
5. اعمل File في `src` اسمه `Main.py`، وFile تاني في نفس الـFolder اسمه `main.py`.
6. اكتب `ls src` وقارن.

> **النتيجة المتوقعة:** `ls -R` بيعرض الـFolders الأربعة، وتحت كل واحد الـFile بتاعه. و`pwd` بيرجع Path المشروع، فالـAbsolute Path لـ`app.py` هو ناتج `pwd` وبعده `/src/app.py`. و`ls src` في الآخر بيعرض تلات أسماء: `Main.py` و`main.py` و`app.py`.

**إزاي تتأكد:** لو `ls src` عرض `Main.py` و`main.py` كأنهم حاجتين مختلفين، يبقى أثبتت إن Linux حساس لحالة الأحرف، وإن الـPath الكامل لازم يطابق الاسم بالحرف.

## معيار النجاح

1. تقدر تعمل شجرة المشروع من غير ما تفتح File Manager.
2. تشرح الفرق بين الـAbsolute Path والـRelative Path بمثال من جهازك إنت.
3. تحدد الـAbsolute Path لأي File جوه مشروعك باستخدام `pwd`.
4. تعرف إن اسم الـFile على Linux لازم يطابق حالة الحروف.

**الدرس الجاي:** الـ Terminal: أول أداة في إيدك — هنبدأ نستخدم بإيدينا Commands زي `pwd` و`ls` و`cd`، ونضيف عليهم Commands جديدة، ونتحرك بين الـFolders وننشئ وننسخ وننقل ونحذف من غير ما نفتح File Manager.
