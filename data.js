/* فحل الفحول — بيانات التمارين والأنظمة
   كل التمارين من yuhonas/free-exercise-db (Unlicense، ملك عام) */
var EX = {
  bench: { name: "بنش برس بار", en: "Barbell Bench Press", muscle: "الصدر", steps: [
    "ارقد على البنش وامسك البار بمسكة أعرض من كتفك شوية، وثبّت كتفك لتحت.",
    "شيل البار من الحامل وخليه فوق صدرك، وخد نفس.",
    "نزّل البار بالراحة لحد ما يلمس نص صدرك، والكوع قريب من جسمك.",
    "اطلع بالبار لفوق لحد ما دراعك يقرب يتفرد، من غير ما تقفل الكوع بعنف."
  ]},
  incline_db: { name: "دمبل عالي", en: "Incline Dumbbell Press", muscle: "أعلى الصدر", steps: [
    "ارقد على بنش مايل 30 درجة والدمبلات على صدرك.",
    "لف الكفوف لقدام وثبّت كتفك لتحت.",
    "اطلع بالدمبلات لفوق وانت بتزفير لحد ما يقربوا من بعض.",
    "نزّلهم بالراحة لحد ما تحس بشد في أعلى الصدر، وكرر."
  ]},
  db_press: { name: "كتف دمبل", en: "Dumbbell Shoulder Press", muscle: "الكتف الأمامي", steps: [
    "اقعد على كرسي بظهر، والدمبلات واقفة على فخادك.",
    "ارفع الدمبلات لحد مستوى كتفك، ولف الكفوف لقدام.",
    "اطلع بيهم لفوق وانت بتزفير لحد ما يقربوا من بعض فوق.",
    "نزّلهم بالراحة لحد مستوى كتفك، وكرر."
  ]},
  lateral: { name: "رفرفة جانبي", en: "Side Lateral Raise", muscle: "الكتف الجانبي", steps: [
    "وقف والدمبلات جنب جسمك، والكوع مثني خفيف ثابت.",
    "اطلع بالدمبلات على الجنب لحد مستوى كتفك بالظبط.",
    "خلي كتفك لتحت ومترفعش الكتف ناحية ودنك.",
    "نزّل بالراحة في نفس المسار، وكرر."
  ]},
  crossover: { name: "كروس أوفر", en: "Cable Crossover", muscle: "الصدر", steps: [
    "امسك المقبضين من البكرتين العلويين وخد خطوة لقدام.",
    "ميّل جسمك شوية لقدام وثبّت كوعك مثني خفيف.",
    "لمّ إيديك في وش بعض قدام صدرك واقفش الصدر ثانية.",
    "ارجع بالراحة لحد ما تحس بشد في الصدر، وكرر."
  ]},
  pushdown: { name: "ترايسبس حبل", en: "Triceps Pushdown (Rope)", muscle: "الترايسبس", steps: [
    "امسك الحبل من البكرة العلوية، ووقف مستقيم والكفوف في وش بعض.",
    "ثبّت العضد جنب جسمك، وخلي الحركة كلها من الكوع.",
    "ادفع الحبل لتحت لحد ما دراعك يتفرد، وقف ثانية واقفش العضلة.",
    "ارجع بالحبل لفوق بالراحة من غير ما ترفع كتفك."
  ]},
  dips: { name: "متوازي", en: "Dips (Triceps Version)", muscle: "الترايسبس", steps: [
    "امسك المتوازي وارفع جسمك لحد ما دراعك يتفرد.",
    "ميّل جسمك لقدام شوية عشان الحمل يروح على الترايسبس.",
    "انزل بالراحة لحد ما الكوع يبقى 90 درجة، من غير ما تنزل أكتر.",
    "اطلع بجسمك لفوق بالترايسبس، وكرر."
  ]},
  bb_press: { name: "كتف بار", en: "Barbell Shoulder Press", muscle: "الكتف", steps: [
    "وقف والبار على أعلى صدرك بعرض كتفك، والكفوف لقدام.",
    "شد بطنك وثبّت وسطك، ومتفردش ضهرك لورا.",
    "اطلع بالبار لفوق لحد ما دراعك يتفرد، وراسك تعدّي من تحت البار.",
    "نزّل البار بالراحة لحد أعلى صدرك، وكرر."
  ]},
  pulldown: { name: "سحب علوي واسع", en: "Wide-Grip Lat Pulldown", muscle: "اللاتس", steps: [
    "اقعد على الجهاز وثبّت وسادة الرُكب على فخادك.",
    "امسك البار بمسكة واسعة، والكفوف لقدام.",
    "ارجع بجذعك لورا شوية واطلع صدرك، واسحب البار لحد أعلى صدرك.",
    "اقفش الضهر ثانية، وارجع البار لفوق بالراحة لحد ما دراعك يتفرد."
  ]},
  bb_row: { name: "سحب بار منحني", en: "Bent Over Barbell Row", muscle: "منتصف الظهر", steps: [
    "امسك البار بمسكة الكفوف لتحت، والمسافة بعرض كتفك.",
    "اثني ركبك خفيف ولف من وسطك لحد ما ضهرك يبقى قريب من الأفقي، وراسك مرفوعة.",
    "اسحب البار ناحية بطنك وانت بتزفير، والكوع جنب جسمك.",
    "اقفش عضلات الضهر فوق ثانية، وبعدها نزّل البار بالراحة."
  ]},
  cable_row: { name: "سحب أرضي", en: "Seated Cable Row", muscle: "منتصف الظهر", steps: [
    "اقعد على الجهاز وحط رجلك على المسند، وامسك المقبض.",
    "خلي ضهرك مستقيم وميّل جسمك لورا شوية بس.",
    "اسحب المقبض ناحية بطنك وانت بتزفير، والكوع جنب جسمك.",
    "ارجع بالراحة لحد ما دراعك يتفرد وانت حاسس بشد في الضهر."
  ]},
  facepull: { name: "فيس بول", en: "Face Pull", muscle: "الكتف الخلفي", steps: [
    "امسك الحبل من البكرة العلوية بإيديك الاتنين، والكفوف في وش بعض.",
    "خلي دراعك مفرود لقدام وثبّت جسمك.",
    "اسحب الحبل ناحية وشك وانت بتفرد كوعك على الجنب.",
    "اقفش الضهر العلوي ثانية، وارجع بالراحة."
  ]},
  curl: { name: "بايسبس بار", en: "Barbell Curl", muscle: "البايسبس", steps: [
    "وقف مستقيم وامسك البار بعرض كتفك، والكفوف لقدام.",
    "ثبّت العضد جنب جسمك، واطلع بالبار بالكوع بس.",
    "كمّل لحد ما البايسبس يتقفل والبار عند مستوى كتفك، واقفش ثانية.",
    "نزّل البار بالراحة لحد ما دراعك يتفرد."
  ]},
  hammer: { name: "مطرقة", en: "Hammer Curls", muscle: "البايسبس", steps: [
    "وقف والدمبلات جنبك، والكفوف في وش بعض.",
    "ثبّت العضد جنب جسمك ومتحركش كتفك.",
    "اطلع بالدمبل لفوق بالكوع بس، لحد ما يوصل قريب من كتفك.",
    "نزّل بالراحة لحد ما دراعك يتفرد، وكرر بالتبادل."
  ]},
  chinup: { name: "عقلة", en: "Chin-Up", muscle: "اللاتس", steps: [
    "امسك العقلة بمسكة الكفوف ليك، والمسافة بعرض كتفك.",
    "اتعلق وانت مفرود، واسحب كتفك لتحت قبل ما تبدأ.",
    "اسحب جسمك لفوق لحد ما ذقنك تعدّي البار.",
    "انزل بالراحة لحد ما دراعك يتفرد، من غير ما تتنطر في الآخر."
  ]},
  squat: { name: "سكوات بار", en: "Barbell Squat", muscle: "الكواد", steps: [
    "حط البار على كتافك جوه قفص السكوات، وامسكه بإيديك الاتنين.",
    "خد خطوة لورا، ووقف بعرض كتفك والضهر مستقيم.",
    "انزل بالراحة وانت مدفع وراك لورا، لحد ما فخدك يبقى موازي للأرض.",
    "اطلع بالكعب وانت بتزفير لحد ما تقف مستقيم."
  ]},
  rdl: { name: "رفعة رومانية", en: "Romanian Deadlift", muscle: "الهامسترنج", steps: [
    "امسك البار بمسكة أعرض من كتفك، والبار قدامك.",
    "اثني ركبك خفيف ومدّ وراك لورا، وخلي ضهرك مستقيم طول الوقت.",
    "نزّل البار على طول رجلك لحد نص السمانة، وانت حاسس بشد في الهامسترنج.",
    "اطلع بالوسط مش بالضهر، وكرر."
  ]},
  legpress: { name: "دفع أرجل", en: "Leg Press", muscle: "الكواد", steps: [
    "اقعد على الجهاز وحط رجلك على البلاتفورم بعرض كتفك.",
    "افتح قفل الأمان واطلع البلاتفورم لفوق، من غير ما تقفل ركبتك.",
    "انزل بالراحة لحد ما ركبتك تبقى 90 درجة.",
    "ادفع بكعبك وانت بتزفير لحد ما ترجع لوضع البداية."
  ]},
  legext: { name: "تمديد أرجل", en: "Leg Extensions", muscle: "الكواد", steps: [
    "اقعد على الجهاز وحط رجلك تحت الوسادة، والركبة على محور الجهاز.",
    "امسك المقبضين وثبّت جسمك في الكرسي.",
    "افرد رجلك لفوق لحد ما تبقى مستقيمة، واقفش الكواد ثانية.",
    "نزّل بالراحة من غير ما تسيب الوزن يقع."
  ]},
  legcurl: { name: "ثني أرجل", en: "Lying Leg Curls", muscle: "الهامسترنج", steps: [
    "نام على بطنك على الجهاز وحط كعبك تحت الوسادة.",
    "ثبّت وسطك على المسند ومترفعش وراك.",
    "اسحب كعبك ناحية وراك بالهامسترنج لحد ما تقرب منهم.",
    "نزّل بالراحة لحد ما رجلك تتفرد، وكرر."
  ]},
  calf: { name: "سمانة واقف", en: "Standing Calf Raises", muscle: "السمانة", steps: [
    "وقف على الجهاز وحط كتفك تحت المسند، والكعب طالع برا المنصة.",
    "نزّل كعبك لتحت لحد ما تحس بشد في السمانة.",
    "اطلع على أطراف صوابعك لفوق واقفش السمانة ثانية.",
    "نزّل بالراحة، وكرر من غير ما تنطر."
  ]},
  deadlift: { name: "رفعة ميتة", en: "Barbell Deadlift", muscle: "أسفل الظهر", steps: [
    "وقف والبار على الأرض قدامك، والمسكة بعرض كتفك.",
    "اثني ركبك ومدّ وراك لورا، وخلي ضهرك مستقيم وصدرك طالع.",
    "اطلع بالبار لفوق وانت دافع بالأرض برجلك، والبار لازق في رجلك.",
    "قف مستقيم ثانية، ونزّل البار بالراحة بنفس المسار."
  ]},
  lunge: { name: "لانجز دمبل", en: "Dumbbell Lunges", muscle: "الكواد", steps: [
    "وقف والدمبلات جنبك، والخطوة تكون أوسع من كتفك.",
    "خد خطوة لقدام وانزل بالراحة لحد ما الركبة الخلفية تقرب من الأرض.",
    "خلي جسمك مستقيم والركبة الأمامية على نفس خط صوابع رجلك.",
    "ادفع بالرجل الأمامية وارجع لوضع الوقوف، وبدّل الرجل."
  ]}
};

/* الأنظمة: كل يوم فيه قائمة تمارين، و ss معناها سوبر سيت */
var SYSTEMS = [
  {
    key: "ppl",
    name: "Push Pull Legs",
    ar: "دفع / سحب / أرجل",
    desc: "كل مجموعة عضلية لها يوم لوحدها، وأعلى تكرار أسبوعي لكل عضلة.",
    daysPerWeek: 6,
    days: [
      { key: "push-a", name: "دفع A", focus: "صدر · كتف · ترايسبس", items: [
        { s: "bench", sets: 4, reps: "6-8", rest: "120 ث" },
        { s: "db_press", sets: 3, reps: "8-10", rest: "90 ث" },
        { s: "lateral", sets: 3, reps: "12-15", rest: "60 ث" },
        { s: "pushdown", sets: 3, reps: "12-15", rest: "60 ث" }
      ]},
      { key: "pull-a", name: "سحب A", focus: "لاتس · منتصف الظهر · بايسبس", items: [
        { s: "pulldown", sets: 4, reps: "8-10", rest: "90 ث" },
        { s: "bb_row", sets: 4, reps: "6-8", rest: "120 ث" },
        { s: "facepull", sets: 3, reps: "15-20", rest: "60 ث" },
        { s: "curl", sets: 3, reps: "10-12", rest: "60 ث" }
      ]},
      { key: "legs-a", name: "أرجل A", focus: "كواد · هامسترنج · سمانة", items: [
        { s: "squat", sets: 4, reps: "6-8", rest: "150 ث" },
        { s: "rdl", sets: 3, reps: "8-10", rest: "120 ث" },
        { s: "legpress", sets: 3, reps: "10-12", rest: "90 ث" },
        { s: "calf", sets: 4, reps: "12-15", rest: "60 ث" }
      ]},
      { key: "push-b", name: "دفع B", focus: "صدر أعلى · كتف · ترايسبس", ss: true, items: [
        { s: "incline_db", sets: 4, reps: "8-10", rest: "90 ث" },
        { s: "crossover", sets: 3, reps: "12-15", rest: "60 ث" },
        { s: "lateral", sets: 3, reps: "12-15", rest: "بعد A2", ss: "A1" },
        { s: "pushdown", sets: 3, reps: "12-15", rest: "بعد A2", ss: "A2" }
      ]},
      { key: "pull-b", name: "سحب B", focus: "عقلة · سحب أرضي · بايسبس", ss: true, items: [
        { s: "chinup", sets: 3, reps: "6-10", rest: "90 ث" },
        { s: "cable_row", sets: 4, reps: "10-12", rest: "90 ث" },
        { s: "facepull", sets: 3, reps: "15-20", rest: "بعد A2", ss: "A1" },
        { s: "hammer", sets: 3, reps: "10-12", rest: "بعد A2", ss: "A2" }
      ]},
      { key: "legs-b", name: "أرجل B", focus: "كواد · هامسترنج · سمانة", ss: true, items: [
        { s: "legpress", sets: 4, reps: "10-12", rest: "90 ث" },
        { s: "rdl", sets: 3, reps: "8-10", rest: "120 ث" },
        { s: "legext", sets: 3, reps: "12-15", rest: "بعد A2", ss: "A1" },
        { s: "legcurl", sets: 3, reps: "12-15", rest: "بعد A2", ss: "A2" },
        { s: "calf", sets: 4, reps: "15-20", rest: "60 ث" }
      ]}
    ]
  },
  {
    key: "upper-lower",
    name: "Upper / Lower",
    ar: "علوي / سفلي",
    desc: "النص العلوي من الجسم يوم، والنص السفلي يوم، وأربع أيام في الأسبوع.",
    daysPerWeek: 4,
    days: [
      { key: "upper-a", name: "علوي A", focus: "صدر · ظهر · كتف", items: [
        { s: "bench", sets: 4, reps: "6-8", rest: "120 ث" },
        { s: "bb_row", sets: 4, reps: "6-8", rest: "120 ث" },
        { s: "db_press", sets: 3, reps: "8-10", rest: "90 ث" },
        { s: "pulldown", sets: 3, reps: "10-12", rest: "90 ث" }
      ]},
      { key: "lower-a", name: "سفلي A", focus: "كواد · هامسترنج", items: [
        { s: "squat", sets: 4, reps: "6-8", rest: "150 ث" },
        { s: "rdl", sets: 3, reps: "8-10", rest: "120 ث" },
        { s: "legpress", sets: 3, reps: "10-12", rest: "90 ث" },
        { s: "calf", sets: 4, reps: "12-15", rest: "60 ث" }
      ]},
      { key: "upper-b", name: "علوي B", focus: "كتف · ظهر · دراعات", ss: true, items: [
        { s: "bb_press", sets: 4, reps: "6-8", rest: "120 ث" },
        { s: "chinup", sets: 3, reps: "6-10", rest: "90 ث" },
        { s: "lateral", sets: 3, reps: "12-15", rest: "بعد A2", ss: "A1" },
        { s: "curl", sets: 3, reps: "10-12", rest: "بعد A2", ss: "A2" },
        { s: "facepull", sets: 3, reps: "15-20", rest: "بعد B2", ss: "B1" },
        { s: "pushdown", sets: 3, reps: "12-15", rest: "بعد B2", ss: "B2" }
      ]},
      { key: "lower-b", name: "سفلي B", focus: "خلفية · كواد · سمانة", ss: true, items: [
        { s: "deadlift", sets: 3, reps: "5", rest: "180 ث" },
        { s: "lunge", sets: 3, reps: "10 لكل رجل", rest: "90 ث" },
        { s: "legext", sets: 3, reps: "12-15", rest: "بعد A2", ss: "A1" },
        { s: "legcurl", sets: 3, reps: "12-15", rest: "بعد A2", ss: "A2" }
      ]}
    ]
  },
  {
    key: "full-body",
    name: "Full Body",
    ar: "جسم كامل",
    desc: "كل يوم بتدرّب جسمك كله، وثلاث أيام في الأسبوع بتغطي كل حاجة.",
    daysPerWeek: 3,
    days: [
      { key: "full-a", name: "جسم كامل A", focus: "كواد · صدر · ظهر", items: [
        { s: "squat", sets: 3, reps: "8-10", rest: "120 ث" },
        { s: "bench", sets: 3, reps: "8-10", rest: "120 ث" },
        { s: "bb_row", sets: 3, reps: "8-10", rest: "90 ث" },
        { s: "calf", sets: 3, reps: "15", rest: "60 ث" }
      ]},
      { key: "full-b", name: "جسم كامل B", focus: "خلفية · كتف · لاتس", items: [
        { s: "deadlift", sets: 3, reps: "5", rest: "180 ث" },
        { s: "db_press", sets: 3, reps: "10-12", rest: "90 ث" },
        { s: "pulldown", sets: 3, reps: "10-12", rest: "90 ث" },
        { s: "facepull", sets: 3, reps: "15", rest: "60 ث" }
      ]},
      { key: "full-c", name: "جسم كامل C", focus: "أرجل · كتف · دراعات", ss: true, items: [
        { s: "legpress", sets: 3, reps: "12", rest: "90 ث" },
        { s: "lateral", sets: 3, reps: "12-15", rest: "بعد A2", ss: "A1" },
        { s: "pushdown", sets: 3, reps: "12-15", rest: "بعد A2", ss: "A2" },
        { s: "curl", sets: 3, reps: "10-12", rest: "بعد B2", ss: "B1" },
        { s: "calf", sets: 3, reps: "15-20", rest: "بعد B2", ss: "B2" }
      ]}
    ]
  },
  {
    key: "bro",
    name: "Bro Split",
    ar: "عضلة في اليوم",
    desc: "كل يوم عضلة واحدة بحمل عالي، وخمس أيام في الأسبوع.",
    daysPerWeek: 5,
    days: [
      { key: "chest", name: "صدر", focus: "صدر · ترايسبس", items: [
        { s: "bench", sets: 4, reps: "6-8", rest: "120 ث" },
        { s: "incline_db", sets: 3, reps: "10-12", rest: "90 ث" },
        { s: "crossover", sets: 3, reps: "12-15", rest: "60 ث" }
      ]},
      { key: "back", name: "ظهر", focus: "لاتس · منتصف الظهر", items: [
        { s: "pulldown", sets: 4, reps: "8-10", rest: "90 ث" },
        { s: "bb_row", sets: 4, reps: "8-10", rest: "120 ث" },
        { s: "cable_row", sets: 3, reps: "10-12", rest: "90 ث" }
      ]},
      { key: "shoulders", name: "كتف", focus: "كتف · ضهر علوي", ss: true, items: [
        { s: "bb_press", sets: 4, reps: "6-8", rest: "120 ث" },
        { s: "lateral", sets: 3, reps: "12-15", rest: "بعد A2", ss: "A1" },
        { s: "facepull", sets: 3, reps: "15-20", rest: "بعد A2", ss: "A2" }
      ]},
      { key: "legs", name: "أرجل", focus: "كواد · هامسترنج · سمانة", items: [
        { s: "squat", sets: 4, reps: "6-8", rest: "150 ث" },
        { s: "legpress", sets: 3, reps: "10-12", rest: "90 ث" },
        { s: "legcurl", sets: 3, reps: "12", rest: "60 ث" },
        { s: "calf", sets: 4, reps: "15", rest: "60 ث" }
      ]},
      { key: "arms", name: "دراعات", focus: "بايسبس · ترايسبس", ss: true, items: [
        { s: "curl", sets: 3, reps: "10-12", rest: "بعد A2", ss: "A1" },
        { s: "pushdown", sets: 3, reps: "12-15", rest: "بعد A2", ss: "A2" },
        { s: "hammer", sets: 3, reps: "10-12", rest: "بعد B2", ss: "B1" },
        { s: "dips", sets: 3, reps: "8-12", rest: "بعد B2", ss: "B2" }
      ]}
    ]
  },
  {
    key: "arnold",
    name: "Arnold Split",
    ar: "أرنولد",
    desc: "صدر وظهر مع بعض، كتف وذراع مع بعض، وأرجل، والدورة بتتكرر مرتين في الأسبوع.",
    daysPerWeek: 6,
    days: [
      { key: "chest-back-a", name: "صدر وظهر", focus: "صدر · ظهر", items: [
        { s: "bench", sets: 4, reps: "6-8", rest: "120 ث" },
        { s: "bb_row", sets: 4, reps: "6-8", rest: "120 ث" },
        { s: "incline_db", sets: 3, reps: "10-12", rest: "90 ث" },
        { s: "pulldown", sets: 3, reps: "10-12", rest: "90 ث" }
      ]},
      { key: "shoulders-arms-a", name: "كتف وذراع", focus: "كتف · بايسبس · ترايسبس", ss: true, items: [
        { s: "bb_press", sets: 4, reps: "6-8", rest: "120 ث" },
        { s: "lateral", sets: 3, reps: "12-15", rest: "بعد A2", ss: "A1" },
        { s: "facepull", sets: 3, reps: "15-20", rest: "بعد A2", ss: "A2" },
        { s: "curl", sets: 3, reps: "10-12", rest: "بعد B2", ss: "B1" },
        { s: "pushdown", sets: 3, reps: "12-15", rest: "بعد B2", ss: "B2" }
      ]},
      { key: "legs-a", name: "أرجل", focus: "كواد · هامسترنج · سمانة", items: [
        { s: "squat", sets: 4, reps: "6-8", rest: "150 ث" },
        { s: "rdl", sets: 3, reps: "8-10", rest: "120 ث" },
        { s: "legpress", sets: 3, reps: "10-12", rest: "90 ث" },
        { s: "calf", sets: 4, reps: "15", rest: "60 ث" }
      ]},
      { key: "chest-back-b", name: "صدر وظهر", focus: "صدر · ظهر", items: [
        { s: "incline_db", sets: 4, reps: "8-10", rest: "90 ث" },
        { s: "cable_row", sets: 4, reps: "10-12", rest: "90 ث" },
        { s: "crossover", sets: 3, reps: "12-15", rest: "60 ث" },
        { s: "chinup", sets: 3, reps: "6-10", rest: "90 ث" }
      ]},
      { key: "shoulders-arms-b", name: "كتف وذراع", focus: "كتف · بايسبس · ترايسبس", ss: true, items: [
        { s: "db_press", sets: 4, reps: "8-10", rest: "90 ث" },
        { s: "lateral", sets: 3, reps: "15", rest: "بعد A2", ss: "A1" },
        { s: "hammer", sets: 3, reps: "10-12", rest: "بعد A2", ss: "A2" },
        { s: "curl", sets: 3, reps: "10-12", rest: "بعد B2", ss: "B1" },
        { s: "dips", sets: 3, reps: "8-12", rest: "بعد B2", ss: "B2" }
      ]},
      { key: "legs-b", name: "أرجل", focus: "خلفية · كواد · سمانة", ss: true, items: [
        { s: "deadlift", sets: 3, reps: "5", rest: "180 ث" },
        { s: "lunge", sets: 3, reps: "10 لكل رجل", rest: "90 ث" },
        { s: "legext", sets: 3, reps: "12-15", rest: "بعد A2", ss: "A1" },
        { s: "legcurl", sets: 3, reps: "12-15", rest: "بعد A2", ss: "A2" },
        { s: "calf", sets: 4, reps: "15-20", rest: "60 ث" }
      ]}
    ]
  },
  {
    key: "strength-5x5",
    name: "Strength 5x5",
    ar: "قوة 5×5",
    desc: "خمس جولات × خمس تكرارات على الحركات الأساسية، وثلاث أيام في الأسبوع.",
    daysPerWeek: 3,
    days: [
      { key: "a", name: "يوم A", focus: "سكوات · بنش · سحب", items: [
        { s: "squat", sets: 5, reps: "5", rest: "180 ث" },
        { s: "bench", sets: 5, reps: "5", rest: "180 ث" },
        { s: "bb_row", sets: 5, reps: "5", rest: "180 ث" }
      ]},
      { key: "b", name: "يوم B", focus: "سكوات · كتف · رفعة ميتة", items: [
        { s: "squat", sets: 5, reps: "5", rest: "180 ث" },
        { s: "bb_press", sets: 5, reps: "5", rest: "180 ث" },
        { s: "deadlift", sets: 1, reps: "5", rest: "180 ث" }
      ]}
    ]
  }
];
