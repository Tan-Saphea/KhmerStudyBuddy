// Display data for the Lab. Safe to import in the browser: it holds NO question answers.
// The prediction and quiz questions (with answers) live in lab-questions.js, server only.
export const LAB_SUBJECTS = {
  chemistry: { courseId: "chemistry", title: "គីមីវិទ្យា" },
  math: { courseId: "math12", title: "គណិតវិទ្យា" },
};

export const LAB_EXPERIMENTS = [
  {
    id: "hcl-naoh", subject: "chemistry", duration: 4500, icon: "droplets",
    titleKm: "HCl + NaOH ជាមួយ phenolphthalein",
    setupKm: "ពែងមាន NaOH និងដំណក់ phenolphthalein (ពណ៌ផ្កាឈូក)។ យើងនឹងស្រក់ HCl បន្តិចម្តងៗ។",
    equation: String.raw`$\mathrm{HCl} + \mathrm{NaOH} \rightarrow \mathrm{NaCl} + \mathrm{H_2O}$`,
    observationKm: "ពណ៌ផ្កាឈូកបាត់ទៅ ហើយ pH ធ្លាក់ពីប្រហែល 13 មក 7 (បន្សាប)។",
    safetyKm: "ពាក់វ៉ែនតា និងស្រោមដៃ ព្រោះ HCl និង NaOH ស៊ីសាច់។",
    fallbackKm: "HCl ជាអាស៊ីត ហើយ NaOH ជាបាស។ ពេលលាយគ្នា $\\mathrm{H^+}$ ផ្សំនឹង $\\mathrm{OH^-}$ ក្លាយជាទឹក ហើយសូលុយស្យុងលែងជាបាស។ Phenolphthalein មានពណ៌ផ្កាឈូកតែក្នុងបាស ដូច្នេះវាក្លាយជាគ្មានពណ៌ពេល pH ចុះមកជិត 7។ នេះហៅថាប្រតិកម្មបន្សាប (neutralization)។",
  },
  {
    id: "agno3-nacl", subject: "chemistry", duration: 4500, icon: "flask-conical",
    titleKm: "AgNO₃ + NaCl",
    setupKm: "ពែងមានសូលុយស្យុង NaCl គ្មានពណ៌។ យើងនឹងស្រក់សូលុយស្យុង AgNO₃ គ្មានពណ៌ ចូលទៅ។",
    equation: String.raw`$\mathrm{AgNO_3} + \mathrm{NaCl} \rightarrow \mathrm{AgCl}\downarrow + \mathrm{NaNO_3}$`,
    observationKm: "មានកករពណ៌ស (AgCl) កើតឡើង ហើយធ្លាក់ទៅបាតពែង។",
    safetyKm: "AgNO₃ ធ្វើឱ្យស្បែកប្រែជាខ្មៅ និងរលាកស្បែក។ ប្រើស្រោមដៃ។",
    fallbackKm: "$\\mathrm{Ag^+}$ ផ្សំនឹង $\\mathrm{Cl^-}$ បានជា $\\mathrm{AgCl}$ ដែលស្ទើរតែមិនរលាយក្នុងទឹក ទើបវាកកជាកករពណ៌ស (precipitate) ហើយធ្លាក់ទៅបាត។ $\\mathrm{NaNO_3}$ នៅតែរលាយក្នុងទឹក។",
  },
  {
    id: "cuso4-naoh", subject: "chemistry", duration: 4500, icon: "flask-conical",
    titleKm: "CuSO₄ + NaOH",
    setupKm: "ពែងមានសូលុយស្យុង CuSO₄ ពណ៌ខៀវ។ យើងនឹងស្រក់ NaOH ចូលទៅ។",
    equation: String.raw`$\mathrm{CuSO_4} + 2\mathrm{NaOH} \rightarrow \mathrm{Cu(OH)_2}\downarrow + \mathrm{Na_2SO_4}$`,
    observationKm: "កើតកករពណ៌ខៀវស្រាល Cu(OH)₂ ហើយពណ៌ខៀវនៃសូលុយស្យុងស្រាលទៅ។",
    safetyKm: "ស្ពាន់ស៊ុលហ្វាតមានជាតិពុល កុំស្រូប ឬលេប។",
    fallbackKm: "$\\mathrm{Cu^{2+}}$ ផ្សំនឹង $\\mathrm{OH^-}$ បានជា $\\mathrm{Cu(OH)_2}$ ដែលមិនរលាយក្នុងទឹក ដូច្នេះវាកកជាកករពណ៌ខៀវស្រាល។ ត្រូវការ NaOH 2 mol ក្នុង CuSO₄ 1 mol ដើម្បីតុល្យការសមីការ។",
  },
  {
    id: "zn-hcl", subject: "chemistry", duration: 5000, icon: "flame",
    titleKm: "Zn + HCl",
    setupKm: "ដាក់ដុំស័ង្កសី (Zn) ចូលក្នុងអាស៊ីត HCl។",
    equation: String.raw`$\mathrm{Zn} + 2\mathrm{HCl} \rightarrow \mathrm{ZnCl_2} + \mathrm{H_2}\uparrow$`,
    observationKm: "មានពពុះឧស្ម័នអ៊ីដ្រូសែន (H₂) ឡើងពីដុំស័ង្កសី។",
    safetyKm: "H₂ ងាយឆេះ។ កុំដុតភ្លើងជិតពែង។",
    fallbackKm: "Zn សកម្មជាងអ៊ីដ្រូសែន ដូច្នេះវាបាត់បង់អេឡិចត្រុង (ក្លាយជា $\\mathrm{Zn^{2+}}$) ហើយ $\\mathrm{H^+}$ ទទួលអេឡិចត្រុងបានជាឧស្ម័ន $\\mathrm{H_2}$ ជាពពុះ។ Zn ជាសារធាតុកាត់បន្ថយ (reducing agent)។",
  },
  {
    id: "vinegar-soda", subject: "chemistry", duration: 5000, icon: "wind",
    titleKm: "ជាតិខ្មេះ + ម្សៅដុតនំ",
    setupKm: "ពែងមានជាតិខ្មេះ (អាស៊ីតអាសេទិក)។ យើងនឹងបន្ថែមម្សៅដុតនំ NaHCO₃ ចូលទៅ។",
    equation: String.raw`$\mathrm{CH_3COOH} + \mathrm{NaHCO_3} \rightarrow \mathrm{CH_3COONa} + \mathrm{H_2O} + \mathrm{CO_2}\uparrow$`,
    observationKm: "មានពពុះ CO₂ ច្រើន ហើយពពុះក្រាស់ឡើងលើ។",
    safetyKm: "កុំបិតពែងឱ្យជិត ព្រោះឧស្ម័នអាចធ្វើឱ្យពែងបែក។",
    fallbackKm: "អាស៊ីតអាសេទិកបញ្ចេញ $\\mathrm{H^+}$ ទៅឱ្យ $\\mathrm{HCO_3^-}$ ក្លាយជា $\\mathrm{H_2CO_3}$ ដែលរលួយភ្លាមៗទៅជាទឹក និងឧស្ម័ន $\\mathrm{CO_2}$។ ពពុះដែលឃើញគឺ $\\mathrm{CO_2}$។",
  },
  {
    id: "rate-mg-hcl", subject: "chemistry", duration: 6000, icon: "gauge",
    titleKm: "ល្បឿនប្រតិកម្ម Mg + HCl",
    setupKm: "កែកំហាប់ HCl និងសីតុណ្ហភាពដោយ slider រួចមើលល្បឿនពពុះ H₂ ពីម៉ាញេស្យ៉ូម។",
    equation: String.raw`$\mathrm{Mg} + 2\mathrm{HCl} \rightarrow \mathrm{MgCl_2} + \mathrm{H_2}\uparrow$`,
    observationKm: "កំហាប់ និងសីតុណ្ហភាពកាន់តែខ្ពស់ ពពុះកាន់តែលឿន។",
    safetyKm: "ប្រតិកម្មអាចក្តៅ។ កុំប៉ះពែងពេលសីតុណ្ហភាពខ្ពស់។",
    controls: [
      { key: "conc", labelKm: "កំហាប់ HCl", unit: "M", min: 0.5, max: 2, step: 0.5, def: 1 },
      { key: "temp", labelKm: "សីតុណ្ហភាព", unit: "°C", min: 20, max: 60, step: 10, def: 20 },
    ],
    fallbackKm: "កំហាប់ខ្ពស់មានន័យថាមានភាគល្អិតច្រើនក្នុងមួយឯកតាមាឌ ដូច្នេះប៉ះគ្នាញឹកញាប់។ សីតុណ្ហភាពខ្ពស់ធ្វើឱ្យភាគល្អិតមានថាមពលច្រើន ប៉ះគ្នាមានប្រសិទ្ធភាពជាង។ ទាំងពីរបង្កើនល្បឿនប្រតិកម្ម ទើបពពុះ $\\mathrm{H_2}$ កើតលឿនជាង។",
  },
  {
    id: "zn-cu-cell", subject: "chemistry", duration: 4500, icon: "battery-charging",
    titleKm: "កោសិកាវ៉ុលតាអ៊ិច Zn/Cu",
    setupKm: "អេឡិចត្រូត Zn ក្នុង ZnSO₄ និង Cu ក្នុង CuSO₄ ភ្ជាប់ដោយខ្សែ និងស្ពានអំបិល។",
    equation: String.raw`$\mathrm{Zn} + \mathrm{Cu^{2+}} \rightarrow \mathrm{Zn^{2+}} + \mathrm{Cu}$ , $E^\circ = 0.34-(-0.76)=1.10\ \mathrm{V}$`,
    observationKm: "វ៉ុលម៉ែត្របង្ហាញប្រហែល 1.10 V ហើយអេឡិចត្រុងហូរពី Zn ទៅ Cu។",
    safetyKm: "ប្រើសូលុយស្យុងកំហាប់ទាប ហើយលាងដៃក្រោយពិសោធន៍។",
    fallbackKm: "Zn បាត់បង់អេឡិចត្រុងងាយជាង Cu (អាណូដ)។ អេឡិចត្រុងហូរតាមខ្សែទៅ Cu (កាតូដ)។ វ៉ុលស្មើ $E^\\circ_{Cu}-E^\\circ_{Zn}=0.34-(-0.76)=1.10\\ \\mathrm{V}$។ ស្ពានអំបិលរក្សាតុល្យភាពបន្ទុកអគ្គិសនី។",
  },
  {
    id: "tangent", subject: "math", duration: 4000, icon: "trending-up",
    titleKm: "បន្ទាត់ប៉ះ និងដេរីវេ",
    setupKm: "អនុគមន៍ $f(x)=x^2$។ យើងរំកិលចំណុចតាមក្រាប ហើយមើលជម្រាលនៃបន្ទាត់ប៉ះ។",
    equation: String.raw`$f(x)=x^2,\quad f'(x)=2x$`,
    observationKm: "ជម្រាលបន្ទាត់ប៉ះនៅ $x_0$ ស្មើ $2x_0$។",
    controls: [{ key: "x0", labelKm: "ចំណុច x₀", unit: "", min: -2.5, max: 2.5, step: 0.5, def: 1 }],
    fallbackKm: "ដេរីវេ $f'(x_0)$ គឺជម្រាលនៃបន្ទាត់ប៉ះក្រាបនៅចំណុច $x_0$។ ចំពោះ $f(x)=x^2$ យើងមាន $f'(x)=2x$ ដូច្នេះនៅ $x_0$ ជម្រាលស្មើ $2x_0$។ ពេល $x_0>0$ ក្រាបឡើង ពេល $x_0<0$ ក្រាបចុះ។",
  },
  {
    id: "riemann", subject: "math", duration: 4000, icon: "bar-chart-3",
    titleKm: "ផលបូករីម៉ាន និងអាំងតេក្រាល",
    setupKm: "គណនាផ្ទៃក្រោម $f(x)=x^2$ លើ $[0,2]$ ដោយចតុកោណ n ដើម។",
    equation: String.raw`$\sum_{i=0}^{n-1} f(x_i)\,\Delta x \;\longrightarrow\; \int_0^2 x^2\,dx=\frac{8}{3}$`,
    observationKm: "n កាន់តែធំ ផលបូកកាន់តែជិត 8/3 ≈ 2.67។",
    controls: [{ key: "n", labelKm: "ចំនួនចតុកោណ n", unit: "", min: 2, max: 50, step: 1, def: 8 }],
    fallbackKm: "ផលបូករីម៉ានប្រើចតុកោណតូចៗដើម្បីប៉ាន់ស្មានផ្ទៃក្រោមក្រាប។ ពេលចំនួនចតុកោណ $n$ កើនឡើង ទទឹង $\\Delta x$ តូចទៅៗ ហើយផលបូកខិតទៅរកអាំងតេក្រាលកំណត់ $\\int_0^2 x^2\\,dx=\\frac{8}{3}$។",
  },
  {
    id: "complex-rotation", subject: "math", duration: 3500, icon: "rotate-ccw",
    titleKm: "ការបង្វិលចំនួនកុំផ្លិច",
    setupKm: "ចំណុច $z=1+i$ លើប្លង់អាកង់ (Argand)។ យើងគុណវានឹង $i$ ហើយមើលការបង្វិល។",
    equation: String.raw`$(1+i)\cdot i = i + i^2 = -1 + i$`,
    observationKm: "ចំណុចបង្វិល 90° ច្រាសទ្រនិចនាឡិកា ហើយម៉ូឌុលនៅដដែល។",
    fallbackKm: "$(1+i)i=i+i^2=-1+i$។ ការគុណនឹង $i$ បង្វិលចំនួនកុំផ្លិច 90° ច្រាសទ្រនិចនាឡិកាជុំវិញគល់ ហើយម៉ូឌុល $|z|=\\sqrt{2}$ មិនប្រែប្រួល។",
  },
];

export const getExperiment = (id) => LAB_EXPERIMENTS.find((e) => e.id === id) ?? null;
export const labLessonId = (id) => `lab-${id}`;
