// Single source of mock data. Used by the seed script and by the in-memory fallback.

export type SubjectId = "math" | "chemistry" | "ai";
export type Difficulty = "easy" | "medium" | "hard";

export interface SubjectData {
  id: SubjectId;
  nameKm: string;
  nameEn: string;
  icon: string;
  color: string;
  description: string;
}

export interface LessonData {
  id: string;
  subjectId: SubjectId;
  chapter: string;
  order: number;
  titleKm: string;
  titleEn: string;
  summaryKm: string;
  contentKm: string;
  examples: string[];
}

export interface QuestionData {
  id: string;
  subjectId: SubjectId;
  lessonId: string;
  questionKm: string;
  choices: string[];
  answerIndex: number;
  explanationKm: string;
  difficulty: Difficulty;
}

export interface UserData {
  id: string;
  name: string;
  gender: string;
  province: string;
  subjects: SubjectId[];
  xp: number;
  level: number;
  streak: number;
  lastActiveDate?: string;
  createdAt: string;
}

export interface ProgressData {
  userId: string;
  lessonId: string;
  completed: boolean;
  quizScores: number[];
  mastery: number;
  lastStudiedAt: string;
}

export type ReactionEffect = "bubbles" | "precipitate" | "color" | "heat";

export interface ReactionData {
  id: string;
  reagents: [string, string];
  colorBefore: string;
  colorAfter: string;
  effect: ReactionEffect;
  equation: string;
  reactionType: string;
  observationKm: string;
  safetyKm: string;
}

// ---------------------------------------------------------------- subjects
export const subjects: SubjectData[] = [
  {
    id: "math",
    nameKm: "គណិតវិទ្យា ថ្នាក់ទី១២",
    nameEn: "Mathematics Grade 12",
    icon: "sigma",
    color: "#059669",
    description: "ចំនួនកុំផ្លិច លីមីត ដេរីវេ អាំងតេក្រាល និងប្រូបាប",
  },
  {
    id: "chemistry",
    nameKm: "គីមីវិទ្យា ថ្នាក់ទី១២",
    nameEn: "Chemistry Grade 12",
    icon: "flask-conical",
    color: "#16A34A",
    description: "អាស៊ីត បាស ល្បឿនប្រតិកម្ម លំនឹងគីមី និងអេឡិចត្រូគីមី",
  },
  {
    id: "ai",
    nameKm: "AI Engineer",
    nameEn: "AI Engineer",
    icon: "bot",
    color: "#059669",
    description: "ពីមូលដ្ឋាន AI ដល់ LLM, Prompt Engineering, RAG និងការវាយតម្លៃ",
  },
];

// ----------------------------------------------------------------- lessons
export const lessons: LessonData[] = [
  // ---------------- Math
  {
    id: "math-01",
    subjectId: "math",
    chapter: "ជំពូកទី១ ចំនួនកុំផ្លិច",
    order: 1,
    titleKm: "ចំនួនកុំផ្លិច",
    titleEn: "Complex Numbers",
    summaryKm: String.raw`ចំនួនកុំផ្លិចមានទម្រង់ $z=a+bi$ ដែល $i^2=-1$។ យើងអាចបូក ដក គុណ និងរកម៉ូឌុលនៃចំនួនកុំផ្លិចបាន។`,
    contentKm: String.raw`## ចំនួនកុំផ្លិច (Complex Numbers)

យើងកំណត់ **ឯកតានិមិត្ត** $i$ ដែល $i^2=-1$។ ចំនួនកុំផ្លិចមានទម្រង់

$$z=a+bi,\quad a,b\in\mathbb{R}$$

ដែល $a$ ជា **ផ្នែកពិត** និង $b$ ជា **ផ្នែកនិមិត្ត**។

### ប្រមាណវិធី
- បូក៖ $(a+bi)+(c+di)=(a+c)+(b+d)i$
- គុណ៖ $(a+bi)(c+di)=(ac-bd)+(ad+bc)i$
- ចំនួនឆ្លាស់ (Conjugate)៖ $\overline{z}=a-bi$
- ម៉ូឌុល (Modulus)៖ $|z|=\sqrt{a^2+b^2}$

ចំណាំ៖ $z\cdot\overline{z}=a^2+b^2$ ជាចំនួនពិតវិជ្ជមានជានិច្ច។`,
    examples: [
      String.raw`គណនា $(2+3i)(1-i)$៖ $=2-2i+3i-3i^2=2+i+3=5+i$`,
      String.raw`រកម៉ូឌុលនៃ $z=3+4i$៖ $|z|=\sqrt{9+16}=5$`,
    ],
  },
  {
    id: "math-02",
    subjectId: "math",
    chapter: "ជំពូកទី២ លីមីត",
    order: 2,
    titleKm: "លីមីត និងភាពជាប់",
    titleEn: "Limits and Continuity",
    summaryKm: String.raw`លីមីតប្រាប់ថា $f(x)$ ខិតទៅរកតម្លៃអ្វី នៅពេល $x$ ខិតទៅរក $a$។ អនុគមន៍ជាប់ត្រង់ $a$ ពេល $\lim_{x\to a}f(x)=f(a)$។`,
    contentKm: String.raw`## លីមីត (Limit)

$\lim_{x\to a}f(x)=L$ មានន័យថា $f(x)$ ខិតជិត $L$ តាមចិត្ត ពេល $x$ ខិតជិត $a$។

### លីមីតសំខាន់ៗ
- $\lim_{x\to a}(x^2+1)=a^2+1$ (ជំនួសដោយផ្ទាល់)
- $\lim_{x\to 0}\dfrac{\sin x}{x}=1$
- $\lim_{x\to\infty}\dfrac{1}{x}=0$

### ភាពមិនកំណត់ $\frac{0}{0}$
ត្រូវដាក់ជាកត្តា ឬសម្រួលសិន៖
$$\lim_{x\to 3}\frac{x^2-9}{x-3}=\lim_{x\to 3}(x+3)=6$$

### ភាពជាប់ (Continuity)
$f$ ជាប់ត្រង់ $a$ លុះត្រាតែ ១) $f(a)$ មាន ២) $\lim_{x\to a}f(x)$ មាន ៣) ពីរនេះស្មើគ្នា។`,
    examples: [
      String.raw`$\lim_{x\to 2}\dfrac{x^2-4}{x-2}=\lim_{x\to 2}(x+2)=4$`,
      String.raw`$f(x)=x+1$ ($x\neq1$), $f(1)=3$ មិនជាប់ត្រង់ $1$ ព្រោះ $\lim=2\neq3$`,
    ],
  },
  {
    id: "math-03",
    subjectId: "math",
    chapter: "ជំពូកទី៣ ដេរីវេ",
    order: 3,
    titleKm: "ដេរីវេ",
    titleEn: "Derivatives",
    summaryKm: String.raw`ដេរីវេ $f'(x)$ ជាអត្រាបម្រែបម្រួលភ្លាមៗ និងជាមេគុណប្រាប់ទិសនៃបន្ទាត់ប៉ះក្រាប។`,
    contentKm: String.raw`## ដេរីវេ (Derivative)

$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$$

### រូបមន្តដេរីវេ
| $f(x)$ | $f'(x)$ |
|---|---|
| $x^n$ | $nx^{n-1}$ |
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |
| $e^x$ | $e^x$ |
| $\ln x$ | $\dfrac1x$ |

### ក្បួន
- ផលបូក៖ $(u+v)'=u'+v'$
- ផលគុណ៖ $(uv)'=u'v+uv'$
- ផលចែក៖ $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$

ចំណាំ៖ សមីការបន្ទាត់ប៉ះត្រង់ $x=a$ គឺ $y=f(a)+f'(a)(x-a)$។`,
    examples: [
      String.raw`$f(x)=x^3-2x$ ⇒ $f'(x)=3x^2-2$`,
      String.raw`$g(x)=x e^x$ ⇒ $g'(x)=e^x+xe^x=(x+1)e^x$`,
    ],
  },
  {
    id: "math-04",
    subjectId: "math",
    chapter: "ជំពូកទី៤ អាំងតេក្រាល",
    order: 4,
    titleKm: "អាំងតេក្រាល",
    titleEn: "Integrals",
    summaryKm: String.raw`អាំងតេក្រាលជាប្រមាណវិធីច្រាសនៃដេរីវេ ហើយអាំងតេក្រាលកំណត់ផ្តល់ក្រឡាផ្ទៃក្រោមក្រាប។`,
    contentKm: String.raw`## អាំងតេក្រាល (Integral)

ព្រីមីទីវ៖ $F'(x)=f(x)$ ⇒ $\int f(x)\,dx=F(x)+C$

### រូបមន្ត
- $\int x^n\,dx=\dfrac{x^{n+1}}{n+1}+C$ ($n\neq-1$)
- $\int \cos x\,dx=\sin x+C$
- $\int e^x\,dx=e^x+C$

### អាំងតេក្រាលកំណត់
$$\int_a^b f(x)\,dx=F(b)-F(a)$$

ក្រឡាផ្ទៃរវាងក្រាប $y=f(x)\ge0$ និងអ័ក្ស $x$ ពី $a$ ដល់ $b$ ស្មើ $\int_a^b f(x)\,dx$។`,
    examples: [
      String.raw`$\int_0^2 x\,dx=\left[\dfrac{x^2}{2}\right]_0^2=2$`,
      String.raw`$\int (3x^2+1)\,dx=x^3+x+C$`,
    ],
  },
  {
    id: "math-05",
    subjectId: "math",
    chapter: "ជំពូកទី៥ ប្រូបាប",
    order: 5,
    titleKm: "ប្រូបាប",
    titleEn: "Probability",
    summaryKm: String.raw`ប្រូបាបនៃព្រឹត្តិការណ៍ $A$ គឺ $P(A)=\dfrac{\text{ករណីអំណោយ}}{\text{ករណីអាច}}$ ហើយ $0\le P(A)\le1$។`,
    contentKm: String.raw`## ប្រូបាប (Probability)

$$P(A)=\frac{\text{ចំនួនករណីអំណោយផល}}{\text{ចំនួនករណីអាចទាំងអស់}}$$

### លក្ខណៈ
- $0\le P(A)\le1$
- $P(\overline{A})=1-P(A)$
- ព្រឹត្តិការណ៍ឯករាជ្យ៖ $P(A\cap B)=P(A)\cdot P(B)$

### បន្សំ (Combination)
$$C(n,k)=\binom nk=\frac{n!}{k!\,(n-k)!}$$`,
    examples: [
      String.raw`បោះគ្រាប់ឡុកឡាក់ម្តង៖ $P(\text{គូ})=\dfrac36=\dfrac12$`,
      String.raw`ជ្រើស $2$ នាក់ក្នុង $5$ នាក់៖ $C(5,2)=10$ របៀប`,
    ],
  },

  // ---------------- Chemistry
  {
    id: "chem-01",
    subjectId: "chemistry",
    chapter: "ជំពូកទី១ អាស៊ីត និងបាស",
    order: 1,
    titleKm: "អាស៊ីត និងបាស",
    titleEn: "Acids and Bases",
    summaryKm: String.raw`អាស៊ីតបរិច្ចាគប្រូតុង $H^+$ ហើយបាសទទួលប្រូតុង។ $pH=-\log[H^+]$ ប្រាប់កម្រិតអាស៊ីត។`,
    contentKm: String.raw`## អាស៊ីត និងបាស (Acids and Bases)

តាមទ្រឹស្តី Brønsted–Lowry៖
- **អាស៊ីត** ជាសារធាតុបរិច្ចាគប្រូតុង ($H^+$)
- **បាស** ជាសារធាតុទទួលប្រូតុង

### pH
$$pH=-\log[H^+],\qquad pH+pOH=14$$

- $pH<7$ ជាអាស៊ីត
- $pH=7$ ជាអព្យាក្រឹត
- $pH>7$ ជាបាស

ឧទាហរណ៍ HCl $0{,}01\ M$ ជាអាស៊ីតខ្លាំង ដូច្នេះ $[H^+]=10^{-2}$ ហើយ $pH=2$។`,
    examples: [
      String.raw`$[H^+]=10^{-3}\ M$ ⇒ $pH=3$`,
      String.raw`NaOH $10^{-3}\ M$ ⇒ $pOH=3$ ⇒ $pH=11$`,
    ],
  },
  {
    id: "chem-02",
    subjectId: "chemistry",
    chapter: "ជំពូកទី២ ល្បឿនប្រតិកម្ម",
    order: 2,
    titleKm: "ល្បឿនប្រតិកម្ម",
    titleEn: "Reaction Rate",
    summaryKm: String.raw`ល្បឿនប្រតិកម្មជាអត្រាបម្រែបម្រួលកំហាប់ក្នុងមួយខ្នាតពេលវេលា ហើយអាស្រ័យលើសីតុណ្ហភាព កំហាប់ កាតាលីករ និងផ្ទៃប៉ះ។`,
    contentKm: String.raw`## ល្បឿនប្រតិកម្ម (Reaction Rate)

$$v=\frac{|\Delta[A]|}{\Delta t}\quad(\text{mol/L·s})$$

### កត្តាដែលប៉ះពាល់
1. **សីតុណ្ហភាព** ខ្ពស់ ⇒ ម៉ូលេគុលរើលឿន ⇒ ប៉ះគ្នាញឹក ⇒ ល្បឿនកើន
2. **កំហាប់** ខ្ពស់ ⇒ ប៉ះគ្នាច្រើន ⇒ ល្បឿនកើន
3. **ផ្ទៃប៉ះ** (កំទេចជាម្សៅ) ធំ ⇒ ល្បឿនកើន
4. **កាតាលីករ (Catalyst)** បន្ថយថាមពលធ្វើសកម្ម $E_a$ ដោយមិនប្រើអស់`,
    examples: [
      String.raw`កំហាប់ធ្លាក់ពី $0{,}6$ ទៅ $0{,}2\ M$ ក្នុង $20\ s$ ⇒ $v=\dfrac{0{,}4}{20}=0{,}02\ M/s$`,
    ],
  },
  {
    id: "chem-03",
    subjectId: "chemistry",
    chapter: "ជំពូកទី៣ លំនឹងគីមី",
    order: 3,
    titleKm: "លំនឹងគីមី",
    titleEn: "Chemical Equilibrium",
    summaryKm: String.raw`ពេលល្បឿនប្រតិកម្មទៅមុខស្មើល្បឿនប្រតិកម្មថយក្រោយ ប្រព័ន្ធស្ថិតក្នុងលំនឹង។ គោលការណ៍ Le Chatelier ទស្សន៍ទាយទិសរំកិល។`,
    contentKm: String.raw`## លំនឹងគីមី (Chemical Equilibrium)

សម្រាប់ $N_2+3H_2\rightleftharpoons 2NH_3$

$$K_c=\frac{[NH_3]^2}{[N_2][H_2]^3}$$

### គោលការណ៍ Le Chatelier
ពេលរំខានលំនឹង ប្រព័ន្ធរំកិលដើម្បីកាត់បន្ថយការរំខាននោះ៖
- បន្ថែមសារធាតុចូល ⇒ រំកិលទៅស្តាំ
- បង្កើនសម្ពាធ ⇒ រំកិលទៅខាងមានចំនួនម៉ូលឧស្ម័នតិច
- បង្កើនសីតុណ្ហភាព ⇒ រំកិលទៅទិសស្រូបកម្តៅ (endothermic)
- កាតាលីករ **មិនប្តូរ** ទីតាំងលំនឹង គ្រាន់តែឈានដល់លំនឹងលឿនជាង`,
    examples: [
      String.raw`ប្រតិកម្មកម្តៅចេញ បង្កើនសីតុណ្ហភាព ⇒ លំនឹងរំកិលទៅឆ្វេង`,
    ],
  },
  {
    id: "chem-04",
    subjectId: "chemistry",
    chapter: "ជំពូកទី៤ អេឡិចត្រូគីមី",
    order: 4,
    titleKm: "អេឡិចត្រូគីមី",
    titleEn: "Electrochemistry",
    summaryKm: String.raw`អុកស៊ីតកម្មគឺបាត់បង់អេឡិចត្រុង ហើយរេដុចស្យុងគឺទទួលអេឡិចត្រុង។ ថ្មហ្គាល់វ៉ានិចបំលែងថាមពលគីមីទៅជាអគ្គិសនី។`,
    contentKm: String.raw`## អេឡិចត្រូគីមី (Electrochemistry)

- **អុកស៊ីតកម្ម (Oxidation)**៖ បាត់បង់អេឡិចត្រុង កើតនៅ **អាណូត**
- **រេដុចស្យុង (Reduction)**៖ ទទួលអេឡិចត្រុង កើតនៅ **កាតូត**

### ថ្មដានីអែល (Zn–Cu)
$$Zn+Cu^{2+}\rightarrow Zn^{2+}+Cu$$

$$E^\circ_{cell}=E^\circ_{cathode}-E^\circ_{anode}$$

ជាមួយ $E^\circ_{Cu}=+0{,}34\ V$ និង $E^\circ_{Zn}=-0{,}76\ V$ ⇒ $E^\circ_{cell}=1{,}10\ V$

អេឡិចត្រូលីស (Electrolysis) ប្រើអគ្គិសនីបង្ខំឱ្យប្រតិកម្មកើតឡើង។`,
    examples: [
      String.raw`$E^\circ_{cell}=0{,}34-(-0{,}76)=1{,}10\ V$`,
    ],
  },
  {
    id: "chem-05",
    subjectId: "chemistry",
    chapter: "ជំពូកទី៥ គីមីសរីរាង្គ",
    order: 5,
    titleKm: "គីមីសរីរាង្គ",
    titleEn: "Organic Chemistry",
    summaryKm: String.raw`អាល់កាន មានរូបមន្តទូទៅ $C_nH_{2n+2}$ ហើយក្រុមមុខងារកំណត់លក្ខណៈគីមីនៃសមាសធាតុសរីរាង្គ។`,
    contentKm: String.raw`## គីមីសរីរាង្គ (Organic Chemistry)

### អ៊ីដ្រូកាបូន
- **អាល់កាន (Alkane)**៖ $C_nH_{2n+2}$ មានចំណងឯកតែប៉ុណ្ណោះ (មេតាន $CH_4$, អេតាន $C_2H_6$, ប្រូបាន $C_3H_8$)
- **អាល់កែន (Alkene)**៖ $C_nH_{2n}$ មានចំណងឌុប $C=C$ (អេតែន $C_2H_4$)

### ក្រុមមុខងារ
- $-OH$ ជា **អាល់កុល** (ឧ. អេតាណុល $C_2H_5OH$)
- $-COOH$ ជា **អាស៊ីតកាបូស៊ីលីក**

### ចំហេះនៃអ៊ីដ្រូកាបូន
$$CH_4+2O_2\rightarrow CO_2+2H_2O$$`,
    examples: [
      String.raw`អាល់កានមាន $n=3$ ⇒ $C_3H_8$ (ប្រូបាន)`,
    ],
  },

  // ---------------- AI Engineer
  {
    id: "ai-01",
    subjectId: "ai",
    chapter: "ជំពូកទី១ មូលដ្ឋាន AI",
    order: 1,
    titleKm: "តើ AI ជាអ្វី",
    titleEn: "What is AI",
    summaryKm: `AI (Artificial Intelligence) គឺប្រព័ន្ធកុំព្យូទ័រដែលធ្វើកិច្ចការត្រូវការបញ្ញា។ Machine Learning ជាផ្នែកមួយនៃ AI ដែលរៀនពីទិន្នន័យ។`,
    contentKm: `## តើ AI ជាអ្វី (What is AI)

**AI** ជាបច្ចេកវិទ្យាធ្វើឱ្យកុំព្យូទ័រអាចធ្វើកិច្ចការដែលជាទូទៅត្រូវការបញ្ញាមនុស្ស ដូចជាការស្គាល់រូបភាព និងការយល់ភាសា។

### ទំនាក់ទំនង
AI ⊃ Machine Learning ⊃ Deep Learning

### ប្រភេទនៃការរៀន
- **Supervised Learning**៖ រៀនពីទិន្នន័យមាន label (ឧ. ចាត់ថ្នាក់អ៊ីមែល spam)
- **Unsupervised Learning**៖ រកលំនាំក្នុងទិន្នន័យគ្មាន label
- **Reinforcement Learning**៖ រៀនតាមរង្វាន់ និងទណ្ឌកម្ម

### Training និង Inference
- **Training**៖ ដំណាក់កាលបង្រៀនម៉ូដែល
- **Inference**៖ ដំណាក់កាលប្រើម៉ូដែលទស្សន៍ទាយ

ប្រយ័ត្ន **Overfitting**៖ ម៉ូដែលចាំទិន្នន័យបង្រៀនល្អពេក តែទស្សន៍ទាយទិន្នន័យថ្មីមិនល្អ។`,
    examples: [
      `ការចាត់ថ្នាក់អ៊ីមែល spam / មិនមែន spam ជា Supervised Learning`,
    ],
  },
  {
    id: "ai-02",
    subjectId: "ai",
    chapter: "ជំពូកទី២ Large Language Models",
    order: 2,
    titleKm: "Large Language Models",
    titleEn: "Large Language Models",
    summaryKm: `LLM ជាម៉ូដែលភាសាធំដែលទស្សន៍ទាយ token បន្ទាប់ ដោយប្រើស្ថាបត្យកម្ម Transformer និង attention។`,
    contentKm: `## Large Language Models (LLM)

LLM ត្រូវបានបង្រៀនឱ្យ **ទស្សន៍ទាយ token បន្ទាប់** ក្នុងអត្ថបទ។ **Token** ជាបំណែកអត្ថបទ (ពាក្យ ឬផ្នែកនៃពាក្យ)។

### Transformer
ប្រើយន្តការ **Attention** ដើម្បីឱ្យម៉ូដែលផ្តោតលើពាក្យដែលពាក់ព័ន្ធក្នុងប្រយោគ។

### ប៉ារ៉ាម៉ែត្រពេលបង្កើតចម្លើយ
- **Temperature**៖ ខ្ពស់ ⇒ ចម្លើយច្នៃប្រឌិត/ចៃដន្យជាង, ទាប ⇒ ស្ថិរភាពជាង
- **Context window**៖ ចំនួន token អតិបរមាដែលម៉ូដែលមើលបានក្នុងពេលតែមួយ

### Hallucination
ម៉ូដែលអាចបង្កើតព័ត៌មានស្តាប់ទៅដូចពិត តែមិនពិត។ ត្រូវផ្ទៀងផ្ទាត់ជានិច្ច។`,
    examples: [
      `Temperature = 0 សមស្របសម្រាប់ការស្រង់ព័ត៌មានដែលត្រូវការចម្លើយដដែល`,
    ],
  },
  {
    id: "ai-03",
    subjectId: "ai",
    chapter: "ជំពូកទី៣ Prompt Engineering",
    order: 3,
    titleKm: "Prompt Engineering",
    titleEn: "Prompt Engineering",
    summaryKm: `Prompt Engineering គឺសិល្បៈសរសេរសេចក្តីណែនាំឱ្យ AI ច្បាស់លាស់ ដើម្បីទទួលបានលទ្ធផលល្អ។`,
    contentKm: `## Prompt Engineering

### បច្ចេកទេសសំខាន់ៗ
1. **ណែនាំឱ្យច្បាស់**៖ ប្រាប់តួនាទី ភារកិច្ច និងបរិបទ
2. **Few-shot**៖ ដាក់ឧទាហរណ៍ ២–៣ ក្នុង prompt
3. **Chain-of-Thought**៖ សុំឱ្យគិតជាជំហានៗមុនឆ្លើយ
4. **កំណត់ទម្រង់លទ្ធផល**៖ ឧ. "ឆ្លើយជា JSON"
5. **System prompt**៖ សេចក្តីណែនាំកម្រិតប្រព័ន្ធកំណត់អត្តចរិត និងច្បាប់

### ឧទាហរណ៍ prompt ល្អ
> អ្នកជាគ្រូគណិតវិទ្យា។ ពន្យល់ដេរីវេជាភាសាខ្មែរ ជា ៣ ជំហាន ហើយបញ្ចប់ដោយសំណួរតេស្តមួយ។`,
    examples: [
      `Few-shot៖ ផ្តល់ឧទាហរណ៍ "ចូល → ចេញ" ពីរបីមុនសួរសំណួរពិត`,
    ],
  },
  {
    id: "ai-04",
    subjectId: "ai",
    chapter: "ជំពូកទី៤ RAG",
    order: 4,
    titleKm: "RAG",
    titleEn: "Retrieval-Augmented Generation",
    summaryKm: `RAG ស្រាវជ្រាវឯកសារពាក់ព័ន្ធមកដាក់ក្នុង prompt មុនឱ្យ LLM ឆ្លើយ ដើម្បីកាត់បន្ថយ hallucination។`,
    contentKm: `## RAG (Retrieval-Augmented Generation)

### ដំណើរការ
1. **Chunking**៖ កាត់ឯកសារជាបំណែកតូចៗ
2. **Embedding**៖ បំលែងអត្ថបទជាវ៉ិចទ័រលេខតំណាងអត្ថន័យ
3. **Vector Database**៖ ផ្ទុកវ៉ិចទ័រ ហើយស្វែងរកតាមភាពស្រដៀងគ្នា (similarity search)
4. **Retrieve**៖ ទាញបំណែកដែលជិតនឹងសំណួរបំផុត
5. **Generate**៖ ដាក់បំណែកទាំងនោះក្នុង prompt ឱ្យ LLM ឆ្លើយ

### អត្ថប្រយោជន៍
- ឆ្លើយតាមទិន្នន័យថ្មី ឬឯកជន ដោយមិនចាំបាច់ train ម៉ូដែលឡើងវិញ
- កាត់បន្ថយ Hallucination ព្រោះមានប្រភពយោង`,
    examples: [
      `Study Buddy ទាញកថាខណ្ឌពីសៀវភៅសិក្សា មកជួយ AI ឆ្លើយត្រឹមត្រូវជាង`,
    ],
  },
  {
    id: "ai-05",
    subjectId: "ai",
    chapter: "ជំពូកទី៥ ការវាយតម្លៃ AI",
    order: 5,
    titleKm: "ការវាយតម្លៃ AI",
    titleEn: "AI Evaluation",
    summaryKm: `ត្រូវវាស់ម៉ូដែលជាមួយ test set ដាច់ដោយឡែក ដោយប្រើ metric ដូចជា accuracy, precision, recall ឬ LLM-as-a-judge។`,
    contentKm: `## ការវាយតម្លៃ AI (Evaluation)

### Metric សម្រាប់ចាត់ថ្នាក់
- **Accuracy** = ចំនួនទស្សន៍ទាយត្រូវ ÷ ចំនួនសរុប
- **Precision** = ក្នុងចំណោមអ្វីដែលទស្សន៍ទាយថា "វិជ្ជមាន" មានប៉ុន្មានពិតជាវិជ្ជមាន
- **Recall** = ក្នុងចំណោមវិជ្ជមានពិត រកឃើញបានប៉ុន្មាន

### គោលការណ៍
- ប្រើ **test set** ដែលមិនធ្លាប់ប្រើក្នុងការ train
- **Benchmark** ជាសំណុំតេស្តស្តង់ដារសម្រាប់ប្រៀបធៀបម៉ូដែល
- **LLM-as-a-judge**៖ ប្រើ LLM មួយទៀតដើម្បីវាយតម្លៃចម្លើយបើគ្មានចម្លើយតែមួយ
- វាយតម្លៃលើករណីប្រើប្រាស់ពិតរបស់អ្នកផងដែរ មិនមែនតែ benchmark ទូទៅ`,
    examples: [
      `ទស្សន៍ទាយត្រូវ ៩០ ក្នុង ១០០ ⇒ Accuracy = 90%`,
    ],
  },
];

// --------------------------------------------------------------- questions
function mk(
  lessonId: string,
  subjectId: SubjectId,
  rows: [string, [string, string, string, string], number, string, Difficulty][],
): QuestionData[] {
  return rows.map(([questionKm, choices, answerIndex, explanationKm, difficulty], i) => ({
    id: `${lessonId}-q${i + 1}`,
    subjectId,
    lessonId,
    questionKm,
    choices,
    answerIndex,
    explanationKm,
    difficulty,
  }));
}

export const questions: QuestionData[] = [
  // ---- math-01
  ...mk("math-01", "math", [
    [String.raw`តម្លៃនៃ $i^2$ ស្មើប៉ុន្មាន?`, ["$1$", "$-1$", "$i$", "$-i$"], 1,
      String.raw`តាមនិយមន័យ ឯកតានិមិត្ត $i$ ផ្ទៀងផ្ទាត់ $i^2=-1$។`, "easy"],
    [String.raw`គណនា $(2+3i)+(4-i)$`, ["$6+2i$", "$6+4i$", "$2+2i$", "$6-2i$"], 0,
      String.raw`បូកផ្នែកពិត៖ $2+4=6$។ បូកផ្នែកនិមិត្ត៖ $3i-i=2i$។ ដូច្នេះ $6+2i$។`, "easy"],
    [String.raw`ចំនួនឆ្លាស់ (conjugate) នៃ $3-4i$ គឺ?`, ["$-3+4i$", "$3+4i$", "$-3-4i$", "$4-3i$"], 1,
      String.raw`ចំនួនឆ្លាស់ប្តូរសញ្ញាផ្នែកនិមិត្តតែប៉ុណ្ណោះ៖ $\overline{3-4i}=3+4i$។`, "easy"],
    [String.raw`ម៉ូឌុល $|3+4i|$ ស្មើប៉ុន្មាន?`, ["$7$", "$5$", "$25$", "$1$"], 1,
      String.raw`$|z|=\sqrt{3^2+4^2}=\sqrt{25}=5$។`, "medium"],
    [String.raw`គណនា $(1+i)(1-i)$`, ["$0$", "$1$", "$2$", "$2i$"], 2,
      String.raw`$(1+i)(1-i)=1-i^2=1-(-1)=2$។`, "medium"],
  ]),
  // ---- math-02
  ...mk("math-02", "math", [
    [String.raw`$\lim_{x\to2}(x^2+1)$ ស្មើប៉ុន្មាន?`, ["$3$", "$4$", "$5$", "$6$"], 2,
      String.raw`អនុគមន៍ពហុធាជាប់ ដូច្នេះជំនួស $x=2$៖ $4+1=5$។`, "easy"],
    [String.raw`$\lim_{x\to3}\dfrac{x^2-9}{x-3}$ ស្មើប៉ុន្មាន?`, ["$0$", "$3$", "$6$", "មិនមាន"], 2,
      String.raw`ដាក់កត្តា $x^2-9=(x-3)(x+3)$ សម្រួល $(x-3)$ នៅសល់ $x+3\to6$។`, "medium"],
    [String.raw`$\lim_{x\to\infty}\dfrac1x$ ស្មើប៉ុន្មាន?`, ["$0$", "$1$", "$\\infty$", "$-1$"], 0,
      String.raw`ពេល $x$ កាន់តែធំ $\dfrac1x$ កាន់តែខិតទៅ $0$។`, "easy"],
    [String.raw`$\lim_{x\to0}\dfrac{\sin x}{x}$ ស្មើប៉ុន្មាន?`, ["$0$", "$1$", "$\\infty$", "មិនមាន"], 1,
      String.raw`នេះជាលីមីតគន្លឹះដែលស្មើ $1$។`, "medium"],
    [String.raw`ឲ្យ $f(x)=x+1$ ពេល $x\neq1$ និង $f(1)=3$។ តើ $f$ ជាប់ត្រង់ $x=1$ ដែរឬទេ?`,
      ["ជាប់ ព្រោះ $f(1)$ មាន", "ជាប់ ព្រោះលីមីតមាន", "មិនជាប់ ព្រោះ $\\lim=2\\neq f(1)=3$", "មិនអាចដឹង"], 2,
      String.raw`$\lim_{x\to1}f(x)=2$ តែ $f(1)=3$ មិនស្មើគ្នា ដូច្នេះមិនជាប់។`, "hard"],
  ]),
  // ---- math-03
  ...mk("math-03", "math", [
    [String.raw`ដេរីវេនៃ $f(x)=x^3$ គឺ?`, ["$x^2$", "$3x^2$", "$3x$", "$x^3$"], 1,
      String.raw`ប្រើ $(x^n)'=nx^{n-1}$ ជាមួយ $n=3$ ⇒ $3x^2$។`, "easy"],
    [String.raw`ដេរីវេនៃ $\sin x$ គឺ?`, ["$\\cos x$", "$-\\cos x$", "$-\\sin x$", "$\\tan x$"], 0,
      String.raw`$(\sin x)'=\cos x$។`, "easy"],
    [String.raw`រកតម្លៃ $f'(2)$ ពេល $f(x)=x^2+3x$`, ["$5$", "$7$", "$10$", "$4$"], 1,
      String.raw`$f'(x)=2x+3$ ដូច្នេះ $f'(2)=4+3=7$។`, "medium"],
    [String.raw`ដេរីវេនៃ $e^x$ គឺ?`, ["$xe^{x-1}$", "$e^{x-1}$", "$e^x$", "$\\ln x$"], 2,
      String.raw`អនុគមន៍ $e^x$ ជាអនុគមន៍តែមួយដែលដេរីវេរបស់វាស្មើខ្លួនឯង។`, "easy"],
    [String.raw`ដេរីវេនៃ $g(x)=xe^x$ គឺ?`, ["$e^x$", "$xe^x$", "$(x+1)e^x$", "$(x-1)e^x$"], 2,
      String.raw`ក្បួនផលគុណ៖ $(uv)'=u'v+uv'$ ⇒ $1\cdot e^x+x\cdot e^x=(x+1)e^x$។`, "hard"],
  ]),
  // ---- math-04
  ...mk("math-04", "math", [
    [String.raw`$\int 2x\,dx$ ស្មើ?`, ["$x^2+C$", "$2x^2+C$", "$2+C$", "$x+C$"], 0,
      String.raw`$\int2x\,dx=2\cdot\dfrac{x^2}{2}+C=x^2+C$។`, "easy"],
    [String.raw`$\int x^2\,dx$ ស្មើ?`, ["$2x+C$", "$\\dfrac{x^3}{3}+C$", "$x^3+C$", "$\\dfrac{x^2}{2}+C$"], 1,
      String.raw`$\int x^n dx=\dfrac{x^{n+1}}{n+1}+C$ ជាមួយ $n=2$។`, "easy"],
    [String.raw`$\int_0^1 2x\,dx$ ស្មើ?`, ["$0$", "$1$", "$2$", "$\\dfrac12$"], 1,
      String.raw`$F(x)=x^2$ ⇒ $F(1)-F(0)=1-0=1$។`, "medium"],
    [String.raw`$\int\cos x\,dx$ ស្មើ?`, ["$-\\sin x+C$", "$\\sin x+C$", "$\\cos x+C$", "$-\\cos x+C$"], 1,
      String.raw`ព្រោះ $(\sin x)'=\cos x$។`, "easy"],
    [String.raw`$\int_0^2 3x^2\,dx$ ស្មើ?`, ["$4$", "$6$", "$8$", "$12$"], 2,
      String.raw`$F(x)=x^3$ ⇒ $F(2)-F(0)=8-0=8$។`, "medium"],
  ]),
  // ---- math-05
  ...mk("math-05", "math", [
    [String.raw`បោះគ្រាប់ឡុកឡាក់ម្តង តើប្រូបាបចេញលេខគូប៉ុន្មាន?`, ["$\\dfrac16$", "$\\dfrac13$", "$\\dfrac12$", "$\\dfrac23$"], 2,
      String.raw`លេខគូមាន $2,4,6$ ($3$ ករណី) ក្នុង $6$ ករណី ⇒ $\dfrac36=\dfrac12$។`, "easy"],
    [String.raw`បើ $P(A)=0{,}3$ នោះ $P(\overline{A})$ ស្មើ?`, ["$0{,}3$", "$0{,}7$", "$0{,}5$", "$1{,}3$"], 1,
      String.raw`$P(\overline A)=1-P(A)=1-0{,}3=0{,}7$។`, "easy"],
    [String.raw`$C(5,2)$ ស្មើប៉ុន្មាន?`, ["$5$", "$10$", "$20$", "$25$"], 1,
      String.raw`$C(5,2)=\dfrac{5!}{2!\,3!}=\dfrac{5\cdot4}{2}=10$។`, "medium"],
    [String.raw`បោះកាក់ $2$ ដង តើប្រូបាបចេញក្បាលទាំងពីរប៉ុន្មាន?`, ["$\\dfrac14$", "$\\dfrac12$", "$\\dfrac13$", "$\\dfrac34$"], 0,
      String.raw`ករណីអាចមាន $4$ (HH, HT, TH, TT) ករណីអំណោយ $1$ ⇒ $\dfrac14$។`, "medium"],
    [String.raw`ព្រឹត្តិការណ៍ $A,B$ ឯករាជ្យ $P(A)=0{,}5$, $P(B)=0{,}4$។ $P(A\cap B)$ ស្មើ?`, ["$0{,}9$", "$0{,}1$", "$0{,}2$", "$0{,}45$"], 2,
      String.raw`ឯករាជ្យ ⇒ $P(A\cap B)=0{,}5\times0{,}4=0{,}2$។`, "hard"],
  ]),

  // ---- chem-01
  ...mk("chem-01", "chemistry", [
    [String.raw`HCl $0{,}01\ M$ មាន pH ស្មើប៉ុន្មាន?`, ["$1$", "$2$", "$7$", "$12$"], 1,
      String.raw`HCl ជាអាស៊ីតខ្លាំង $[H^+]=10^{-2}$ ⇒ $pH=2$។`, "easy"],
    ["សូលុយស្យុងមាន pH = 7 ជាសូលុយស្យុងប្រភេទអ្វី?", ["អាស៊ីត", "បាស", "អព្យាក្រឹត", "អំបិលតែប៉ុណ្ណោះ"], 2,
      "pH = 7 ត្រង់ 25°C ជាសូលុយស្យុងអព្យាក្រឹត។", "easy"],
    [String.raw`NaOH $10^{-3}\ M$ មាន pH ស្មើប៉ុន្មាន?`, ["$3$", "$11$", "$10$", "$13$"], 1,
      String.raw`$pOH=3$ ⇒ $pH=14-3=11$។`, "medium"],
    ["តាម Brønsted–Lowry អាស៊ីតគឺសារធាតុដែល៖", ["ទទួលប្រូតុង", "បរិច្ចាគប្រូតុង", "ទទួលអេឡិចត្រុង", "បរិច្ចាគនឺត្រុង"], 1,
      "អាស៊ីតបរិច្ចាគ $H^+$ (ប្រូតុង) ឯបាសទទួលប្រូតុង។", "easy"],
    [String.raw`បើ $[H^+]=10^{-3}\ M$ នោះ pH ស្មើ?`, ["$3$", "$-3$", "$11$", "$0{,}001$"], 0,
      String.raw`$pH=-\log(10^{-3})=3$។`, "medium"],
  ]),
  // ---- chem-02
  ...mk("chem-02", "chemistry", [
    ["ការបង្កើនសីតុណ្ហភាពធ្វើឱ្យល្បឿនប្រតិកម្មយ៉ាងដូចម្តេច?", ["យឺតជាង", "លឿនជាង", "មិនប្តូរ", "ឈប់ប្រតិកម្ម"], 1,
      "ម៉ូលេគុលមានថាមពលច្រើន ហើយប៉ះគ្នាញឹកជាង ដូច្នេះល្បឿនកើន។", "easy"],
    ["កាតាលីករ (Catalyst) ធ្វើអ្វី?", ["បង្កើនថាមពលធ្វើសកម្ម", "បន្ថយថាមពលធ្វើសកម្ម", "ប្តូរទីតាំងលំនឹង", "ត្រូវប្រើអស់"], 1,
      "កាតាលីករផ្តល់ផ្លូវប្រតិកម្មថ្មីដែលមាន $E_a$ ទាបជាង ហើយមិនត្រូវប្រើអស់។", "medium"],
    [String.raw`កំហាប់ធ្លាក់ពី $0{,}6$ ទៅ $0{,}2\ M$ ក្នុង $20\ s$។ ល្បឿនជាមធ្យមគឺ?`, ["$0{,}01\\ M/s$", "$0{,}02\\ M/s$", "$0{,}04\\ M/s$", "$0{,}4\\ M/s$"], 1,
      String.raw`$v=\dfrac{0{,}6-0{,}2}{20}=\dfrac{0{,}4}{20}=0{,}02\ M/s$។`, "medium"],
    ["ស័ង្កសីម្សៅមានប្រតិកម្មលឿនជាងដុំ ព្រោះ៖", ["ម៉ាស់តិចជាង", "ផ្ទៃប៉ះធំជាង", "ត្រជាក់ជាង", "ជាកាតាលីករ"], 1,
      "កំទេចជាម្សៅបង្កើនផ្ទៃប៉ះ ធ្វើឱ្យម៉ូលេគុលប៉ះគ្នាបានច្រើនជាង។", "easy"],
    ["ការបង្កើនកំហាប់សារធាតុចូលធ្វើឱ្យល្បឿនប្រតិកម្ម៖", ["ថយចុះ", "កើនឡើង", "ថេរ", "ស្មើសូន្យ"], 1,
      "កំហាប់ខ្ពស់ ⇒ ម៉ូលេគុលច្រើនក្នុងមាឌតែមួយ ⇒ ប៉ះគ្នាញឹក ⇒ ល្បឿនកើន។", "easy"],
  ]),
  // ---- chem-03
  ...mk("chem-03", "chemistry", [
    ["ក្នុងប្រព័ន្ធលំនឹង ការបន្ថែមសារធាតុចូលធ្វើឱ្យលំនឹងរំកិលទៅ៖", ["ឆ្វេង", "ស្តាំ", "មិនរំកិល", "បាត់លំនឹង"], 1,
      "តាម Le Chatelier ប្រព័ន្ធប្រើសារធាតុចូលបន្ថែមនោះ ដូច្នេះរំកិលទៅស្តាំ។", "easy"],
    [String.raw`កន្សោម $K_c$ របស់ $N_2+3H_2\rightleftharpoons2NH_3$ គឺ?`,
      [String.raw`$\dfrac{[NH_3]^2}{[N_2][H_2]^3}$`, String.raw`$\dfrac{[N_2][H_2]^3}{[NH_3]^2}$`, String.raw`$\dfrac{[NH_3]}{[N_2][H_2]}$`, String.raw`$[NH_3]^2[N_2][H_2]^3$`], 0,
      "ផលិតផលនៅភាគយក កម្លាំងស្មើមេគុណ ឯសារធាតុចូលនៅភាគបែង។", "medium"],
    ["កាតាលីករមានឥទ្ធិពលអ្វីលើទីតាំងលំនឹង?", ["រំកិលទៅស្តាំ", "រំកិលទៅឆ្វេង", "មិនប្តូរទីតាំង", "ធ្វើឱ្យ $K_c$ កើន"], 2,
      "កាតាលីករបង្កើនល្បឿនទាំងពីរទិសស្មើគ្នា ដូច្នេះគ្រាន់តែឈានដល់លំនឹងលឿន។", "medium"],
    ["ប្រតិកម្មកម្តៅចេញ (exothermic) ពេលបង្កើនសីតុណ្ហភាព លំនឹងរំកិលទៅ៖", ["ស្តាំ", "ឆ្វេង", "មិនប្តូរ", "ទាំងពីរ"], 1,
      "ការបង្កើនកម្តៅរំកិលទៅទិសស្រូបកម្តៅ គឺប្រតិកម្មថយក្រោយ (ឆ្វេង)។", "hard"],
    [String.raw`ពេលបង្កើនសម្ពាធលើ $N_2+3H_2\rightleftharpoons2NH_3$ លំនឹងរំកិលទៅ៖`, ["ឆ្វេង", "ស្តាំ", "មិនប្តូរ", "ចៃដន្យ"], 1,
      "ខាងស្តាំមានចំនួនម៉ូលឧស្ម័នតិចជាង ($2<4$) ដូច្នេះសម្ពាធខ្ពស់រំកិលទៅស្តាំ។", "hard"],
  ]),
  // ---- chem-04
  ...mk("chem-04", "chemistry", [
    ["អុកស៊ីតកម្ម (Oxidation) គឺ៖", ["ទទួលអេឡិចត្រុង", "បាត់បង់អេឡិចត្រុង", "ទទួលប្រូតុង", "បាត់បង់នឺត្រុង"], 1,
      "សូមចាំ OIL RIG៖ Oxidation Is Loss (of electrons)។", "easy"],
    ["ក្នុងថ្មហ្គាល់វ៉ានិច អុកស៊ីតកម្មកើតឡើងនៅ៖", ["កាតូត", "អាណូត", "ស្ពានអំបិល", "សូលុយស្យុង"], 1,
      "អុកស៊ីតកម្មនៅ **អាណូត** ឯរេដុចស្យុងនៅ **កាតូត**។", "medium"],
    [String.raw`ក្នុងប្រតិកម្ម $Zn+Cu^{2+}\to Zn^{2+}+Cu$ តើអ្វីត្រូវបានអុកស៊ីតកម្ម?`, ["$Cu^{2+}$", "$Zn$", "$Cu$", "$Zn^{2+}$"], 1,
      String.raw`$Zn\to Zn^{2+}+2e^-$ បាត់បង់អេឡិចត្រុង ដូច្នេះ $Zn$ ត្រូវអុកស៊ីតកម្ម។`, "medium"],
    [String.raw`$E^\circ_{Cu}=+0{,}34\ V$, $E^\circ_{Zn}=-0{,}76\ V$។ $E^\circ_{cell}$ ថ្ម Zn–Cu ស្មើ?`, ["$0{,}42\\ V$", "$1{,}10\\ V$", "$-1{,}10\\ V$", "$0{,}76\\ V$"], 1,
      String.raw`$E^\circ_{cell}=E^\circ_{cathode}-E^\circ_{anode}=0{,}34-(-0{,}76)=1{,}10\ V$។`, "hard"],
    ["អេឡិចត្រូលីស (Electrolysis) បំលែងថាមពល៖", ["គីមី → អគ្គិសនី", "អគ្គិសនី → គីមី", "កម្តៅ → ពន្លឺ", "ពន្លឺ → កម្តៅ"], 1,
      "អេឡិចត្រូលីសប្រើចរន្តអគ្គិសនីបង្ខំឱ្យប្រតិកម្មគីមីកើតឡើង។", "medium"],
  ]),
  // ---- chem-05
  ...mk("chem-05", "chemistry", [
    ["រូបមន្តម៉ូលេគុលនៃមេតានគឺ៖", ["$CH_4$", "$C_2H_6$", "$CO_2$", "$C_2H_4$"], 0,
      "មេតានជាអាល់កានសាមញ្ញបំផុត មាន $1$ កាបូន និង $4$ អ៊ីដ្រូសែន។", "easy"],
    ["ក្រុមមុខងារ $-OH$ ជាលក្ខណៈរបស់៖", ["អាល់ដេអ៊ីត", "អាល់កុល", "អាស៊ីតកាបូស៊ីលីក", "អេស្ទែរ"], 1,
      "$-OH$ (ហ៊ីដ្រុកស៊ីល) ជាក្រុមមុខងារនៃអាល់កុល ដូចជាអេតាណុល។", "easy"],
    ["អាល់កែនមានចំណងប្រភេទអ្វីជាចំបង?", ["ចំណងឯកទាំងអស់", "ចំណងឌុប $C=C$", "ចំណងទ្រី $C\\equiv C$", "ចំណងអ៊ីយ៉ុង"], 1,
      "អាល់កែនមានចំណងឌុប $C=C$ យ៉ាងតិចមួយ ឧ. អេតែន $C_2H_4$។", "medium"],
    [String.raw`អាល់កានមានកាបូន $n=3$ មានរូបមន្តអ្វី? (រូបមន្តទូទៅ $C_nH_{2n+2}$)`, ["$C_3H_6$", "$C_3H_8$", "$C_3H_4$", "$C_3H_{10}$"], 1,
      String.raw`$2n+2=2(3)+2=8$ ⇒ $C_3H_8$ (ប្រូបាន)។`, "medium"],
    ["ចំហេះពេញលេញនៃមេតានផ្តល់ផលិតផលអ្វី?", ["$CO$ និង $H_2$", "$CO_2$ និង $H_2O$", "$C$ និង $H_2O$", "$CO_2$ និង $H_2$"], 1,
      String.raw`$CH_4+2O_2\to CO_2+2H_2O$។`, "medium"],
  ]),

  // ---- ai-01
  ...mk("ai-01", "ai", [
    ["តើ Machine Learning មានទំនាក់ទំនងអ្វីជាមួយ AI?", ["ធំជាង AI", "ជាផ្នែកមួយនៃ AI", "មិនទាក់ទងគ្នា", "ជាភាសាសរសេរកម្មវិធី"], 1,
      "AI ⊃ Machine Learning ⊃ Deep Learning។", "easy"],
    ["Supervised Learning ប្រើទិន្នន័យប្រភេទអ្វី?", ["គ្មាន label", "មាន label", "រូបភាពតែប៉ុណ្ណោះ", "អត្ថបទតែប៉ុណ្ណោះ"], 1,
      "Supervised Learning រៀនពីឧទាហរណ៍ដែលមានចម្លើយត្រឹមត្រូវ (label) ជាប់មកជាមួយ។", "easy"],
    ["ការចាត់ថ្នាក់អ៊ីមែលថាជា spam ឬមិនមែន គឺជាបញ្ហាប្រភេទ៖", ["Classification", "Clustering", "Generation", "Compression"], 0,
      "ដោយមាន label ពីរថ្នាក់ (spam / not spam) វាជា Classification។", "medium"],
    ["Inference មានន័យថា៖", ["ការបង្រៀនម៉ូដែល", "ការប្រើម៉ូដែលដែលបានបង្រៀនដើម្បីទស្សន៍ទាយ", "ការសម្អាតទិន្នន័យ", "ការលុបម៉ូដែល"], 1,
      "Training = បង្រៀន, Inference = ប្រើទស្សន៍ទាយទិន្នន័យថ្មី។", "medium"],
    ["Overfitting គឺនៅពេលដែលម៉ូដែល៖", ["ទស្សន៍ទាយល្អលើទិន្នន័យបង្រៀន តែអន់លើទិន្នន័យថ្មី", "មិនរៀនអ្វីសោះ", "ទស្សន៍ទាយអន់គ្រប់ទិន្នន័យ", "ប្រើពេលតិចពេក"], 0,
      "ម៉ូដែលចាំទិន្នន័យបង្រៀនពេក ទើបមិនអាច generalize ទៅទិន្នន័យថ្មី។", "hard"],
  ]),
  // ---- ai-02
  ...mk("ai-02", "ai", [
    ["LLM ត្រូវបានបង្រៀនដើម្បីធ្វើអ្វីជាចម្បង?", ["ទស្សន៍ទាយ token បន្ទាប់", "ថតរូប", "បង្រួមឯកសារ", "រក IP"], 0,
      "ស្នូលនៃ LLM គឺទស្សន៍ទាយ token បន្ទាប់ម្តងមួយៗ។", "easy"],
    ["Token គឺជា៖", ["បំណែកអត្ថបទ (ពាក្យ ឬផ្នែកនៃពាក្យ)", "ពាក្យសម្ងាត់", "ប្រភេទ GPU", "ឯកសារ PDF"], 0,
      "LLM ដំណើរការជាមួយ token ជាខ្នាតមូលដ្ឋាននៃអត្ថបទ។", "easy"],
    ["ស្ថាបត្យកម្មសំខាន់នៅពីក្រោយ LLM ទំនើបគឺ៖", ["CNN", "Transformer", "Decision Tree", "K-Means"], 1,
      "Transformer ប្រើយន្តការ attention ដើម្បីយល់ទំនាក់ទំនងរវាងពាក្យ។", "medium"],
    ["Temperature ខ្ពស់ធ្វើឱ្យចម្លើយ៖", ["ស្ថិរភាពជាង", "ចៃដន្យ/ច្នៃប្រឌិតជាង", "ខ្លីជាង", "លឿនជាង"], 1,
      "Temperature ខ្ពស់បង្កើនភាពចៃដន្យនៃការជ្រើស token។", "medium"],
    ["Hallucination នៅក្នុង LLM មានន័យថា៖", ["ម៉ូដែលបង្កើតព័ត៌មានស្តាប់ទៅពិត តែមិនពិត", "ម៉ូដែលរត់លឿន", "ម៉ូដែលបិទ", "ម៉ូដែលបកប្រែបាន"], 0,
      "ត្រូវផ្ទៀងផ្ទាត់ចម្លើយ AI ជាមួយប្រភពជឿជាក់ជានិច្ច។", "easy"],
  ]),
  // ---- ai-03
  ...mk("ai-03", "ai", [
    ["Prompt ល្អគួរមានលក្ខណៈដូចម្តេច?", ["ខ្លីបំផុត", "ច្បាស់លាស់ មានបរិបទ និងទម្រង់លទ្ធផល", "ពោរពេញដោយពាក្យស្មុគស្មាញ", "គ្មានតួនាទី"], 1,
      "ការបញ្ជាក់តួនាទី ភារកិច្ច បរិបទ និងទម្រង់ជួយឱ្យចម្លើយល្អ។", "easy"],
    ["Few-shot prompting គឺ៖", ["មិនដាក់ឧទាហរណ៍", "ដាក់ឧទាហរណ៍ពីរបីក្នុង prompt", "បង្រៀនម៉ូដែលឡើងវិញ", "កាត់បន្ថយ token"], 1,
      "ឧទាហរណ៍ជួយឱ្យម៉ូដែលយល់ទម្រង់ និងស្ទីលដែលចង់បាន។", "medium"],
    ["Chain-of-Thought prompting សុំឱ្យម៉ូដែល៖", ["ឆ្លើយខ្លីបំផុត", "គិតជាជំហានៗមុនឆ្លើយ", "ឆ្លើយជាភាសាផ្សេង", "ប្រើ temperature 2"], 1,
      "ការវែកញែកជាជំហានជួយបញ្ហាគណិតវិទ្យា និងតក្កវិទ្យា។", "medium"],
    ["ដើម្បីឱ្យកម្មវិធីអានចម្លើយ AI ងាយស្រួល គួរសុំឱ្យឆ្លើយជា៖", ["កំណាព្យ", "ទម្រង់កំណត់ ដូចជា JSON", "រូបភាព", "សំឡេង"], 1,
      "ទម្រង់កំណត់ (JSON) ជួយឱ្យ parse និងផ្ទៀងផ្ទាត់ដោយកូដបាន។", "easy"],
    ["System prompt ប្រើសម្រាប់៖", ["កំណត់តួនាទី និងច្បាប់រួមរបស់ AI", "បង្កើនល្បឿន GPU", "រក្សាទុកទិន្នន័យ", "លុបប្រវត្តិ"], 0,
      "System prompt កំណត់អត្តចរិត និងព្រំដែននៃការឆ្លើយរបស់ AI។", "medium"],
  ]),
  // ---- ai-04
  ...mk("ai-04", "ai", [
    ["RAG មកពីពាក្យអ្វី?", ["Retrieval-Augmented Generation", "Random Access Graph", "Rapid AI Growth", "Recursive Agent Generator"], 0,
      "RAG = ទាញព័ត៌មានពាក់ព័ន្ធមកជួយបង្កើតចម្លើយ។", "easy"],
    ["Embedding គឺ៖", ["បំលែងអត្ថបទជាវ៉ិចទ័រលេខតំណាងអត្ថន័យ", "បង្ហាប់ឯកសារ", "បកប្រែភាសា", "លាក់ទិន្នន័យ"], 0,
      "អត្ថន័យស្រដៀងគ្នានឹងមានវ៉ិចទ័រនៅជិតគ្នា។", "medium"],
    ["Vector Database ប្រើសម្រាប់៖", ["ស្វែងរកតាមភាពស្រដៀងគ្នានៃ embedding", "រក្សាទុករូបភាពតែប៉ុណ្ណោះ", "បង្កើនល្បឿនអ៊ីនធឺណិត", "បង្រៀនម៉ូដែល"], 0,
      "វាស្វែងរកបំណែកឯកសារដែលអត្ថន័យជិតនឹងសំណួរបំផុត។", "medium"],
    ["ហេតុអ្វី RAG កាត់បន្ថយ hallucination បាន?", ["វាធ្វើឱ្យម៉ូដែលធំជាង", "វាផ្តល់ប្រភពទិន្នន័យពិតក្នុង prompt", "វាបិទ temperature", "វាលុប token"], 1,
      "ម៉ូដែលឆ្លើយដោយផ្អែកលើឯកសារដែលបានទាញមក មិនមែនតែការចងចាំរបស់ខ្លួន។", "hard"],
    ["Chunking ក្នុង RAG គឺ៖", ["កាត់ឯកសារជាបំណែកតូចៗ", "លុបឯកសារ", "បំលែងជារូបភាព", "បកប្រែឯកសារ"], 0,
      "បំណែកតូចជួយឱ្យទាញបានតែផ្នែកពាក់ព័ន្ធ ហើយសន្សំ token។", "easy"],
  ]),
  // ---- ai-05
  ...mk("ai-05", "ai", [
    ["ម៉ូដែលទស្សន៍ទាយត្រូវ ៩០ ក្នុង ១០០ ករណី។ Accuracy ស្មើប៉ុន្មាន?", ["9%", "19%", "90%", "100%"], 2,
      "Accuracy = $90\\div100=90\\%$។", "easy"],
    ["ហេតុអ្វីត្រូវប្រើ test set ដាច់ដោយឡែក?", ["ដើម្បីឱ្យលឿន", "ដើម្បីវាស់ការទស្សន៍ទាយលើទិន្នន័យដែលម៉ូដែលមិនធ្លាប់ឃើញ", "ដើម្បីសន្សំទំហំ", "ដើម្បីបង្កើនទិន្នន័យ train"], 1,
      "បើ test លើទិន្នន័យ train លទ្ធផលនឹងខុសពីការពិត (data leakage)។", "medium"],
    ["LLM-as-a-judge គឺ៖", ["ប្រើ LLM មួយទៀតវាយតម្លៃចម្លើយ", "ប្រើមនុស្សតែប៉ុណ្ណោះ", "ប្រើ accuracy តែប៉ុណ្ណោះ", "មិនអាចប្រើបាន"], 0,
      "មានប្រយោជន៍ពេលចម្លើយបើកចំហ គ្មានចម្លើយត្រឹមត្រូវតែមួយ។", "medium"],
    ["Precision វាស់អ្វី?", ["ក្នុងចំណោមអ្វីដែលទស្សន៍ទាយវិជ្ជមាន មានប៉ុន្មានពិតជាវិជ្ជមាន", "ក្នុងចំណោមវិជ្ជមានពិត រកឃើញប៉ុន្មាន", "ល្បឿនម៉ូដែល", "ទំហំម៉ូដែល"], 0,
      "Precision = TP ÷ (TP + FP)។ Recall = TP ÷ (TP + FN)។", "hard"],
    ["Benchmark គឺ៖", ["សំណុំតេស្តស្តង់ដារសម្រាប់ប្រៀបធៀបម៉ូដែល", "ប្រភេទ GPU", "ភាសាសរសេរកម្មវិធី", "ម៉ូដែលថ្មី"], 0,
      "ប៉ុន្តែគួរវាយតម្លៃលើករណីប្រើប្រាស់ពិតរបស់អ្នកផងដែរ។", "easy"],
  ]),
];

// --------------------------------------------------------------- demo user
export const demoUser: UserData = {
  id: "demo-user",
  name: "សុខា",
  gender: "ស្រី",
  province: "សៀមរាប",
  subjects: ["math", "chemistry", "ai"],
  xp: 340,
  level: 4,
  streak: 5,
  lastActiveDate: "2026-12-04",
  createdAt: "2026-11-20T08:00:00.000Z",
};

const daysAgo = (n: number) => new Date(Date.UTC(2026, 11, 5) - n * 86400000).toISOString();

export const demoProgress: ProgressData[] = [
  { userId: "demo-user", lessonId: "math-01", completed: true, quizScores: [60, 80, 100], mastery: 90, lastStudiedAt: daysAgo(4) },
  { userId: "demo-user", lessonId: "math-02", completed: true, quizScores: [40, 60], mastery: 55, lastStudiedAt: daysAgo(3) },
  { userId: "demo-user", lessonId: "math-03", completed: false, quizScores: [40], mastery: 35, lastStudiedAt: daysAgo(1) },
  { userId: "demo-user", lessonId: "chem-01", completed: true, quizScores: [80, 100], mastery: 95, lastStudiedAt: daysAgo(2) },
  { userId: "demo-user", lessonId: "chem-02", completed: false, quizScores: [60], mastery: 60, lastStudiedAt: daysAgo(1) },
  { userId: "demo-user", lessonId: "ai-01", completed: true, quizScores: [100], mastery: 100, lastStudiedAt: daysAgo(0) },
];

// ------------------------------------------------------------ lab reactions
export const reactions: ReactionData[] = [
  {
    id: "hcl-naoh",
    reagents: ["HCl", "NaOH"],
    colorBefore: "#E2E8F0",
    colorAfter: "#E2E8F0",
    effect: "heat",
    equation: "HCl + NaOH → NaCl + H₂O",
    reactionType: "ប្រតិកម្មអព្យាក្រឹតកម្ម (Neutralization)",
    observationKm: "សូលុយស្យុងមិនប្តូរពណ៌ តែក្តៅឡើងបន្តិច ព្រោះប្រតិកម្មបញ្ចេញកម្តៅ។ ផលិតផលជាអំបិល NaCl និងទឹក។",
    safetyKm: "HCl និង NaOH ជាសារធាតុកាត់ស្បែក។ ត្រូវពាក់ស្រោមដៃ និងវ៉ែនតាការពារ។",
  },
  {
    id: "agno3-nacl",
    reagents: ["AgNO₃", "NaCl"],
    colorBefore: "#E2E8F0",
    colorAfter: "#F8FAFC",
    effect: "precipitate",
    equation: "AgNO₃ + NaCl → AgCl↓ + NaNO₃",
    reactionType: "ប្រតិកម្មជំនួសទ្វេ និងបង្កើតសារធាតុធ្លាក់ (Precipitation)",
    observationKm: "កើតសារធាតុធ្លាក់ AgCl ពណ៌ស ដូចទឹកដោះគោ។",
    safetyKm: "AgNO₃ ជ្រលក់ស្បែកឱ្យខ្មៅ និងពុល។ កុំប៉ះដោយដៃទទេ។",
  },
  {
    id: "zn-hcl",
    reagents: ["Zn", "HCl"],
    colorBefore: "#E2E8F0",
    colorAfter: "#E2E8F0",
    effect: "bubbles",
    equation: "Zn + 2HCl → ZnCl₂ + H₂↑",
    reactionType: "ប្រតិកម្មជំនួសធម្មតា និងរេដុក (Redox)",
    observationKm: "មានពពុះឧស្ម័នអ៊ីដ្រូសែន $H_2$ ផុសឡើងពីដុំស័ង្កសី ហើយដុំស័ង្កសីរលាយបន្តិចម្តងៗ។",
    safetyKm: "អ៊ីដ្រូសែនងាយឆេះ។ ធ្វើតេស្តឆ្ងាយពីភ្លើង និងក្នុងកន្លែងមានខ្យល់ចេញចូល។",
  },
  {
    id: "cuso4-naoh",
    reagents: ["CuSO₄", "NaOH"],
    colorBefore: "#38BDF8",
    colorAfter: "#2563EB",
    effect: "precipitate",
    equation: "CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄",
    reactionType: "ប្រតិកម្មជំនួសទ្វេ និងបង្កើតសារធាតុធ្លាក់ (Precipitation)",
    observationKm: "សូលុយស្យុងពណ៌ខៀវស្រាល កើតសារធាតុធ្លាក់ Cu(OH)₂ ពណ៌ខៀវចាស់ជាជុំៗ។",
    safetyKm: "សមាសធាតុទង់ដែងពុលបើលេប។ លាងដៃឱ្យស្អាតបន្ទាប់ពីធ្វើការ។",
  },
  {
    id: "vinegar-baking-soda",
    reagents: ["ទឹកខ្មេះ (CH₃COOH)", "សូដាដុតនំ (NaHCO₃)"],
    colorBefore: "#E2E8F0",
    colorAfter: "#F8FAFC",
    effect: "bubbles",
    equation: "CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑",
    reactionType: "ប្រតិកម្មអាស៊ីត–បាស បញ្ចេញឧស្ម័ន",
    observationKm: "មានពពុះ $CO_2$ ផុសខ្លាំង ហើយពពុះហូរពេញធុង។ សុវត្ថិភាពល្អសម្រាប់ធ្វើពិសោធន៍នៅផ្ទះ។",
    safetyKm: "ប្រើកែវធំព្រោះពពុះអាចហៀរ។ កុំបិទគម្របជិត ព្រោះសម្ពាធអាចកើនឡើង។",
  },
  {
    id: "phenolphthalein-naoh",
    reagents: ["Phenolphthalein", "NaOH"],
    colorBefore: "#F8FAFC",
    colorAfter: "#EC4899",
    effect: "color",
    equation: "Phenolphthalein (មិនពណ៌, pH < 8,2) + OH⁻ → ទម្រង់ពណ៌ផ្កាឈូក (pH > 10)",
    reactionType: "សន្ទស្សន៍អាស៊ីត–បាស (Acid–Base Indicator)",
    observationKm: "សូលុយស្យុងប្តូរពី គ្មានពណ៌ ទៅជា ពណ៌ផ្កាឈូកខ្ចី ដែលបង្ហាញថាមជ្ឈដ្ឋានជាបាស។",
    safetyKm: "NaOH កាត់ស្បែក និងភ្នែក។ ពាក់វ៉ែនតាការពារ។",
  },
  {
    id: "mg-hcl",
    reagents: ["Mg", "HCl"],
    colorBefore: "#E2E8F0",
    colorAfter: "#E2E8F0",
    effect: "heat",
    equation: "Mg + 2HCl → MgCl₂ + H₂↑",
    reactionType: "ប្រតិកម្មជំនួសធម្មតា និងរេដុក (Redox)",
    observationKm: "ម៉ាញេស្យូមរលាយលឿន មានពពុះ $H_2$ និងបញ្ចេញកម្តៅច្រើន ធ្វើឱ្យបំពង់ក្តៅ។",
    safetyKm: "ប្រតិកម្មបញ្ចេញកម្តៅ និងឧស្ម័នងាយឆេះ។ ប្រើបរិមាណតិច ហើយកុំប៉ះបំពង់ដោយដៃទទេ។",
  },
];

export const reagentList: string[] = Array.from(new Set(reactions.flatMap((r) => r.reagents)));
