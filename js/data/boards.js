/* Exam boards for each subject and level. Edit here to add or change a board. */
window.SUBJECTS = window.SUBJECTS || {};
(function(){
  const U={aqa:"https://www.aqa.org.uk",pearson:"https://qualifications.pearson.com",ocr:"https://www.ocr.org.uk",eduqas:"https://www.eduqas.co.uk",cie:"https://www.cambridgeinternational.org"};
  const sciGCSE=(name,codes)=>[
    {id:"aqa",short:"AQA",name:"AQA",code:codes[0],url:U.aqa,papers:"2 papers × 1h 45m, Foundation and Higher tiers.",practicals:"Required practicals (questions on them in the written papers).",note:"Combined Science (Trilogy 8464) covers the same core topics, minus the triple-only content."},
    {id:"edexcel",short:"Edexcel",name:"Pearson Edexcel",code:codes[1],url:U.pearson,papers:"2 papers × 1h 45m, Foundation and Higher tiers.",practicals:"Core practicals (tested in the written papers).",note:"Combined Science (1SC0) covers the same core topics, minus the separate-science-only content."},
    {id:"ocrgw",short:"OCR Gateway",name:"OCR Gateway (A)",code:codes[2],url:U.ocr,practicals:"PAGs: Practical Activity Groups.",note:"Gateway is the context-light, topic-by-topic OCR course."},
    {id:"ocr21",short:"OCR 21C",name:"OCR Twenty First Century (B)",code:codes[3],url:U.ocr,practicals:"PAGs: Practical Activity Groups.",note:"21st Century is built around big questions and contexts, but the core science is the same."},
    {id:"eduqas",short:"Eduqas",name:"WJEC Eduqas",code:codes[4],url:U.eduqas,practicals:"Specified practicals."},
    {id:"igcse_ed",short:"Edexcel IGCSE",name:"Pearson Edexcel International GCSE",code:codes[5],url:U.pearson,papers:"Paper 1 (2h) plus Paper 2 (1h 15m) for the separate science; no tiers.",practicals:"Suggested practicals, assessed in the written papers.",note:"Content marked as triple science in your spec is only examined on Paper 2."},
    {id:"cie",short:"Cambridge",name:"Cambridge IGCSE",code:codes[6],url:U.cie,practicals:"Practical test or Alternative to Practical paper.",note:"Core and Extended (supplement) tiers. Extended content builds on Core."}
  ];
  const sciAL=(codes,extra)=>[
    {id:"aqa",short:"AQA",name:"AQA",code:codes.aqa,url:U.aqa,papers:"3 papers × 2h.",practicals:"Required practicals + CPAC practical endorsement."},
    ...(codes.edexcel?[{id:"edexcel",short:"Edexcel",name:"Pearson Edexcel",code:codes.edexcel,url:U.pearson,practicals:"Core practicals + CPAC practical endorsement."}]:[]),
    ...(codes.edexcelA?[{id:"edexcelA",short:"Edexcel A",name:"Pearson Edexcel A (Salters-Nuffield, SNAB)",code:codes.edexcelA,url:U.pearson,practicals:"Core practicals + CPAC practical endorsement.",note:"Context-led: topics are taught through stories (e.g. heart disease, sport). The biology is the same."},
                         {id:"edexcelB",short:"Edexcel B",name:"Pearson Edexcel B",code:codes.edexcelB,url:U.pearson,practicals:"Core practicals + CPAC practical endorsement."}]:[]),
    {id:"ocrA",short:"OCR A",name:"OCR A",code:codes.ocrA,url:U.ocr,practicals:"PAGs + CPAC practical endorsement."},
    {id:"ocrB",short:"OCR B",name:codes.ocrBname,code:codes.ocrB,url:U.ocr,practicals:"PAGs + CPAC practical endorsement.",note:"Context-led course. Same core science, organised around themes."},
    {id:"eduqas",short:"Eduqas",name:"WJEC Eduqas",code:codes.eduqas,url:U.eduqas,practicals:"Specified practicals + CPAC practical endorsement."},
    {id:"cie",short:"Cambridge",name:"Cambridge International AS & A Level",code:codes.cie,url:U.cie,practicals:"Separate practical papers (Paper 3 at AS, Paper 5 planning/analysis at A Level).",note:"AS content first, then A Level content."}
  ];
  window.BOARDS={
    maths:{
      gcse:[
        {id:"aqa",short:"AQA",name:"AQA",code:"8300",url:U.aqa,papers:"3 papers × 1h 30m (Paper 1 non-calculator), Foundation and Higher tiers."},
        {id:"edexcel",short:"Edexcel",name:"Pearson Edexcel",code:"1MA1",url:U.pearson,papers:"3 papers × 1h 30m (Paper 1 non-calculator), Foundation and Higher tiers."},
        {id:"ocr",short:"OCR",name:"OCR",code:"J560",url:U.ocr,papers:"3 papers × 1h 30m (one non-calculator), Foundation and Higher tiers."},
        {id:"eduqas",short:"Eduqas",name:"WJEC Eduqas",code:"C300",url:U.eduqas,papers:"2 papers × 2h 15m (Component 1 non-calculator), Foundation and Higher tiers."},
        {id:"igcse_ed",short:"Edexcel IGCSE",name:"Pearson Edexcel International GCSE (Maths A)",code:"4MA1",url:U.pearson,papers:"2 papers × 2h, calculator allowed in both, Foundation and Higher tiers."},
        {id:"cie",short:"Cambridge",name:"Cambridge IGCSE",code:"0580",url:U.cie,note:"Core and Extended tiers, with one non-calculator and one calculator paper at each."}
      ],
      alevel:[
        {id:"aqa",short:"AQA",name:"AQA",code:"7357",url:U.aqa,papers:"3 papers × 2h: Pure; Pure + Mechanics; Pure + Statistics."},
        {id:"edexcel",short:"Edexcel",name:"Pearson Edexcel",code:"9MA0",url:U.pearson,papers:"3 papers × 2h: Pure 1, Pure 2, Statistics & Mechanics."},
        {id:"ocrA",short:"OCR A",name:"OCR A",code:"H240",url:U.ocr,papers:"3 papers × 2h: Pure; Pure + Statistics; Pure + Mechanics."},
        {id:"ocrB",short:"OCR B (MEI)",name:"OCR B (MEI)",code:"H640",url:U.ocr,papers:"3 papers × 2h, the third including a comprehension on a pre-released article."},
        {id:"cie",short:"Cambridge",name:"Cambridge International AS & A Level",code:"9709",url:U.cie,note:"Built from Pure 1 and 3 plus a choice of Mechanics and Probability & Statistics 1 and 2. Same core content as UK A-level, chosen in modules."}
      ]
    },
    biology:{ gcse:sciGCSE("Biology",["8461","1BI0","J247","J257","C400QS","4BI1","0610"]),
      alevel:sciAL({aqa:"7402",edexcelA:"9BN0",edexcelB:"9BI0",ocrA:"H420",ocrB:"H422",ocrBname:"OCR B (Advancing Biology)",eduqas:"A400QS",cie:"9700"}) },
    chemistry:{ gcse:sciGCSE("Chemistry",["8462","1CH0","J248","J258","C410QS","4CH1","0620"]),
      alevel:sciAL({aqa:"7405",edexcel:"9CH0",ocrA:"H432",ocrB:"H433",ocrBname:"OCR B (Salters)",eduqas:"A410QS",cie:"9701"}) },
    physics:{ gcse:sciGCSE("Physics",["8463","1PH0","J249","J259","C420QS","4PH1","0625"]),
      alevel:sciAL({aqa:"7408",edexcel:"9PH0",ocrA:"H556",ocrB:"H557",ocrBname:"OCR B (Advancing Physics)",eduqas:"A420QS",cie:"9702"}) }
  };
})();
