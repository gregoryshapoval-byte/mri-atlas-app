// Stage 6. Only explicit teaching examples and known illustrations get a comparison.
// The reference is background reading. No network request is needed to read the comparison.
const reading = {
 "v221-neck": ["Insufficiency fracture after radiation therapy","https://pmc.ncbi.nlm.nih.gov/articles/PMC4282995/"],
 "v221-angle": ["Guidelines for Management of Idiopathic Normal Pressure Hydrocephalus (Third Edition): Endorsed by the Japanese Society of Normal Pressure Hydrocephalus","https://pmc.ncbi.nlm.nih.gov/articles/PMC7905302/"],
 "v221-optic": ["Magnetic resonance imaging of optic nerve","https://pmc.ncbi.nlm.nih.gov/articles/pmid/26752822/"],
 "v221-track": ["All-Arthroscopic Treatment of Off-Track Hill–Sachs Lesions Using Fresh Osteochondral Allograft Plugs: “Rocks in a Stream”","https://pmc.ncbi.nlm.nih.gov/articles/PMC10628156/"],
 "v221-tfcc": ["The triangular fibrocartilage complex (TFCC): updated anatomy, variants, and MRI diagnostic pitfalls","https://pmc.ncbi.nlm.nih.gov/articles/PMC13652943/"],
 "v221-psad": ["EAU Guidelines on Prostate Cancer - DIAGNOSTIC EVALUATION","https://uroweb.org/guidelines/prostate-cancer/chapter/diagnostic-evaluation"],
 "v221-epe": ["ESR Essentials: MRI-based T-staging in prostate cancer—practice recommendations by the European Society of Urogenital Radiology","https://pmc.ncbi.nlm.nih.gov/articles/PMC13282209/"],
 "v221-rr": ["PI-RR: A Reporting System for Local Prostate Cancer Recurrence Evaluation After Radiation Therapy or Radical Prostatectomy","https://pmc.ncbi.nlm.nih.gov/articles/PMC12710292/"],
 "v221-kid": ["Bosniak Classification of Cystic Renal Masses, Version 2019: An Update Proposal and Needs Assessment","https://pmc.ncbi.nlm.nih.gov/articles/PMC6677285/"],
 "v221-nodes": ["MRI to guide clinical management of rectal cancer: updated consensus recommendations from the European Society of Gastrointestinal and Abdominal Radiology (ESGAR) — PART I primary staging","https://pmc.ncbi.nlm.nih.gov/articles/PMC13212678/"],
 "v221-disc": ["Imaging of lumbar spinal surgery complications","https://pmc.ncbi.nlm.nih.gov/articles/PMC4656239/"],
 "v221-sup": ["Imaging on the painful and compressed nerve: upper extremity","https://pmc.ncbi.nlm.nih.gov/articles/PMC11971187/"],
 "v221-head": ["Rapid Destructive Arthrosis Due to Subchondral Insufficiency Fracture of the Shoulder: Clinical Characteristics, Radiographic Appearances, and Outcomes of Treatment","https://pmc.ncbi.nlm.nih.gov/articles/PMC7693670/"],
 "v221-kien": ["Imaging and staging of avascular osteonecroses at the wrist and hand.","https://pubmed.ncbi.nlm.nih.gov/9283837/"],
 "v221-zip": ["Lateral Meniscus Zip Lesion of Knee: Classification and Repair Methods","https://pmc.ncbi.nlm.nih.gov/articles/PMC11056721/"],
 "v221-bcg": ["Granulomatous prostatitis following Bacillus Calmette–Guérin therapy","https://pmc.ncbi.nlm.nih.gov/articles/PMC11450486/"],
 "v221-torsion": ["Spectrum of magnetic resonance imaging findings in ovarian torsion","https://pmc.ncbi.nlm.nih.gov/articles/PMC6384404/"],
 "v221-roots": ["Pelvic nerve endometriosis: MRI features and key findings for surgical decision","https://pmc.ncbi.nlm.nih.gov/articles/PMC12179019/"],
 "v221-psc": ["ESGAR consensus statement on MR imaging in primary sclerosing cholangitis","https://pmc.ncbi.nlm.nih.gov/articles/PMC12417234/"],
 "v221-li2": ["Liver Imaging Reporting and Data System (LI-RADS) Version 2018: Imaging of Hepatocellular Carcinoma in At-Risk Patients","https://pmc.ncbi.nlm.nih.gov/articles/PMC6677371/"],
 "v221-rect": ["Local Recurrences in Rectal Cancer: MRI vs. CT","https://pmc.ncbi.nlm.nih.gov/articles/PMC10296819/"],
 "v221-hydro": ["Diffusion Imaging in Obstructive Hydrocephalus","https://pmc.ncbi.nlm.nih.gov/articles/PMC8148995/"],
 "v221-orb": ["Optic perineuritis","https://pmc.ncbi.nlm.nih.gov/articles/PMC8144033/"],
 "v221-sheath": ["Magnetic resonance imaging of the orbit, Part 2: Characterization of orbital pathologies","https://pmc.ncbi.nlm.nih.gov/articles/PMC8597442/"],
 "v221-ccf": ["Imaging Lesions of the Cavernous Sinus","https://pmc.ncbi.nlm.nih.gov/articles/PMC7051469/"],
 "v221-cuff": ["Classifications in Brief: Goutallier Classification of Fatty Infiltration of the Rotator Cuff Musculature","https://pmc.ncbi.nlm.nih.gov/articles/PMC4814439/"],
 "v221-ac": ["Post-traumatic and stress-induced osteolysis of the distal clavicle: MR imaging findings in 17 patients.","https://pubmed.ncbi.nlm.nih.gov/10384990/"],
 "v221-pron": ["Nerve entrapment around elbow","https://pmc.ncbi.nlm.nih.gov/articles/PMC8190494/"],
 "v221-wrist": ["SLAC and SNAC Wrist: The Top Five Things That General Radiologists Need to Know","https://pmc.ncbi.nlm.nih.gov/articles/PMC8544666/"],
 "v221-men": ["A Current Review of the Meniscus Imaging: Proposition of a Useful Tool for Its Radiologic Analysis","https://pmc.ncbi.nlm.nih.gov/articles/PMC4766355/"],
 "v221-acl": ["Review of magnetic resonance imaging features of complications after anterior cruciate ligament reconstruction","https://pmc.ncbi.nlm.nih.gov/articles/PMC6395843/"],
 "v221-dwi": ["PI-QUAL version 2: an update of a standardised scoring system for the assessment of image quality of prostate MRI","https://pmc.ncbi.nlm.nih.gov/articles/PMC11519155/"],
 "v221-focal": ["Prostate Cancer and Its Mimics—A Pictorial Review","https://pmc.ncbi.nlm.nih.gov/articles/PMC10378330/"],
 "v221-testis": ["Identifying the deceiver: the non-neoplastic mimickers of genital system neoplasms","https://pmc.ncbi.nlm.nih.gov/articles/PMC8263845/"],
 "v221-sb2": ["Findings beyond Crohn’s disease encountered on magnetic resonance enterography: a pictorial review of diseases inside and outside the bowel","https://pmc.ncbi.nlm.nih.gov/articles/PMC8801825/"],
 "v221-pan": ["Imaging lexicon for acute pancreatitis: 2012 Atlanta Classification revisited","https://pmc.ncbi.nlm.nih.gov/articles/PMC4760067/"],
 "v221-gb": ["Gallbladder adenomyomatosis: imaging findings, tricks and pitfalls","https://pmc.ncbi.nlm.nih.gov/articles/PMC5359147/"],
 "v221-breast": ["Beyond N Staging in Breast Cancer: Importance of MRI and Ultrasound-based Imaging","https://pmc.ncbi.nlm.nih.gov/articles/PMC9454572/"],
 "v221-ach": ["Partial Achilles Tendon Rupture—A Neglected Entity: A Narrative Literature Review on Diagnostics and Treatment Options","https://pmc.ncbi.nlm.nih.gov/articles/PMC7589987/"],
 "v221-pf": ["Magnetic resonance imaging of the ankle and foot","https://pmc.ncbi.nlm.nih.gov/articles/PMC7571512/"],
 "v221-tal": ["Traumatic and non-traumatic bone marrow edema in ankle MRI: a pictorial essay","https://pmc.ncbi.nlm.nih.gov/articles/PMC7431516/"],
 "v221-marrow": ["Imaging of bone marrow pitfalls with emphasis on MRI","https://pmc.ncbi.nlm.nih.gov/articles/PMC9975530/"],
 "v221-pnst": ["Pictorial essay: imaging of peripheral nerve sheath tumours.","https://pubmed.ncbi.nlm.nih.gov/20510574/"],
 "v221-shoulder": ["Parsonage-Turner Syndrome","https://pmc.ncbi.nlm.nih.gov/articles/PMC10143934/"],
 "v221-fist": ["Guidelines on postoperative magnetic resonance imaging in patients operated for cryptoglandular anal fistula: Experience from 2404 scans","https://pmc.ncbi.nlm.nih.gov/articles/PMC8433608/"],
 "v221-adn2": ["Adrenal hemorrhage and hemorrhagic masses; diagnostic workup and imaging findings","https://pmc.ncbi.nlm.nih.gov/articles/PMC8553189/"],
 abd: ["I thought it was a hemangioma! A pictorial essay about common and uncommon liver hemangiomas’ mimickers", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11413281/"],
 acl: ["Review of magnetic resonance imaging features of complications after anterior cruciate ligament reconstruction", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6395843/"],
 aden: ["MRI for adenomyosis: a pictorial review", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5707223/"],
 adren: ["Magnetic resonance imaging of adrenal gland: state of the art", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6755942/"],
 ain: ["Anterior Interosseous Nerve Syndrome: Is it a Compressive Neuropathy?", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7474031/"],
 arth: ["Magnetic resonance imaging of the hip: anatomy and pathology", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7571513/"],
 bpe: ["Breast MRI for Evaluation of Response to Neoadjuvant Therapy.", "https://pubmed.ncbi.nlm.nih.gov/33939542/"],
 brain: ["MR Imaging of Neoplastic Central Nervous System Lesions: Review and Recommendations for Current Practice", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7968800/"],
 brain2: ["MR Imaging of Pediatric Brain Tumors", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9029699/"],
 breast: ["Pearls and pitfalls in breast MRI", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3473994/"],
 breast2: ["Magnetic resonance imaging of breast augmentation: a pictorial review", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4877348/"],
 burs: ["MRI characteristics of cysts and “cyst-like” lesions in and around the knee: what the radiologist needs to know", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3675245/"],
 cervix: ["ESUR consensus MRI for endometriosis: protocol, lexicon, and compartment-based analysis", "https://doi.org/10.1007/s00330-025-11611-3"],
 cns: ["Neuroimaging Patterns of Intracranial Infections", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10904173/"],
 crohn: ["Magnetic resonance enterography: A stepwise interpretation approach and role of imaging in management of adult Crohn's disease", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4931774/"],
 ct: ["Benign incidental do-not-touch bone lesions", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9975527/"],
 cuff2: ["Artifacts and pitfalls in shoulder magnetic resonance imaging*", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4567363/"],
 des: ["Non-neoplastic conditions mimicking peritoneal carcinomatosis at CT imaging", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7465865/"],
 elbow: ["Magnetic Resonance Imaging of the Elbow", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3548664/"],
 epe: ["Staging of Locally Advanced Rectal Cancer Beyond TME", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7500963/"],
 epil: ["Neuroimaging in Investigation of Patients With Epilepsy", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10564042/"],
 figo: ["MRI", "https://www.figofibroids.org/mri"],
 fist: ["Magnetic Resonance Imaging of the Anal Region: Clinical Applications", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7708963/"],
 floor: ["ESR Essentials: pelvic floor imaging—practice recommendations by the European Society of Urogenital Radiology", "https://pmc.ncbi.nlm.nih.gov/articles/PMC13661720/"],
 foot: ["Magnetic resonance imaging of the ankle and foot", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7571512/"],
 gall: ["Breast MRI Findings: Non Mass Enhancement (NME) - Radiology | UCLA Health", "https://www.uclahealth.org/departments/radiology/education/breast-imaging-teaching-resources/birads/breast-mri-findings-non-mass-enhancement-nme"],
 gyn: ["Role of MRI in staging and follow-up of endometrial and cervical cancer: pitfalls and mimickers", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6375059/"],
 hand: ["Magnetic resonance imaging of the wrist and hand", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7509702/"],
 hepatic: ["Focal hepatic lesions in Gd-EOB-DTPA enhanced MRI: the atlas", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3443279/"],
 hip: ["Imaging of the Hip", "https://www.ncbi.nlm.nih.gov/books/NBK570150/"],
 hydro: ["Guidelines for Management of Idiopathic Normal Pressure Hydrocephalus (Third Edition): Endorsed by the Japanese Society of Normal Pressure Hydrocephalus", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7905302/"],
 infect: ["MRI nomenclature for musculoskeletal infection", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8789645/"],
 ipmn: ["Imaging considerations in intraductal papillary mucinous neoplasms of the pancreas", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2999202/"],
 joint: ["Diagnostic and interventional radiology fundamentals of synovial pathology", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7944671/"],
 knee: ["Common Mistakes and Pitfalls in Magnetic Resonance Imaging of the Knee", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6100447/"],
 leg: ["MR imaging of entrapment neuropathies of the lower extremity. Part 2. The knee, leg, ankle, and foot.", "https://pubmed.ncbi.nlm.nih.gov/20631365/"],
 lipo: ["MRI imaging of soft tissues tumours and tumour like lesions-SLAM approach", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9046452/"],
 mal: ["Spontaneous Intracranial Hypotension: Atypical Radiologic Appearances, Imaging Mimickers, and Clinical Look-Alikes", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7658881/"],
 marrow: ["Imaging of bone marrow pitfalls with emphasis on MRI", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9975530/"],
 mets: ["DSC Perfusion MRI–Derived Fractional Tumor Burden and Relative CBV Differentiate Tumor Progression and Radiation Necrosis in Brain Metastases Treated with Stereotactic Radiosurgery", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9089266/"],
 mor: ["Morel-Lavallee Lesions-Review of Pathophysiology, Clinical Findings, Imaging Findings and Management", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5449878/"],
 mr: ["Magnetic resonance cholangiopancreatography: the ABC of MRCP", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3292642/"],
 mrf: ["ESGAR · MRI to guide clinical management of rectal cancer, Part I. Primary staging", "https://doi.org/10.1007/s00330-025-12274-w"],
 mrs: ["Vascular Malformations of the Brain and Its Coverings", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10370599/"],
 ms: ["Assessment of lesions on magnetic resonance imaging in multiple sclerosis: practical guidelines", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6598631/"],
 neck: ["Branchial cleft cyst and branchial cleft cyst carcinoma, or cystic lymph node and cystic nodal metastasis?", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9834707/"],
 nerve: ["Entrapment Neuropathies in the Upper and Lower Limbs: Anatomy and MRI Features", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3483739/"],
 nerve2: ["Pelvic nerve endometriosis: MRI features and key findings for surgical decision", "https://pmc.ncbi.nlm.nih.gov/articles/PMC12179019/"],
 neuro: ["Imaging evaluation of trigeminal neuralgia", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5750829/"],
 orbit: ["Orbital masses: CT and MRI of common vascular lesions, benign tumors, and malignancies", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3729513/"],
 orbit2: ["Eye Globe Abnormalities on MR and CT in Adults: An Anatomical Approach", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5007393/"],
 ov: ["O-RADS MRI Risk Stratification System: Guide for Assessing Adnexal Lesions from the ACR O-RADS Committee", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8962917/"],
 pan: ["MRI of the pancreas: tumours and tumour-simulating processes", "https://pmc.ncbi.nlm.nih.gov/articles/PMC1766565/"],
 perf: ["RANO 2.0: Update to the Response Assessment in Neuro-Oncology Criteria for High- and Low-Grade Gliomas in Adults", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10860967/"],
 pi: ["The Role of mpMRI in the Assessment of Prostate Cancer Recurrence Using the PI-RR System: Diagnostic Accuracy and Interobserver Agreement in Readers with Different Expertise", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9914595/"],
 pit: ["Differentiation of pure cystic sellar lesions on magnetic resonance imaging", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10569204/"],
 pns: ["Mimics of perineural tumor spread in the head and neck", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8631026/"],
 prostate: ["An update of pitfalls in prostate mpMRI: a practical approach through the lens of PI-RADS v. 2 guidelines", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5825307/"],
 rect: ["A Primer on Rectal MRI in Patients on Watch-and-Wait Treatment for Rectal Cancer", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11210452/"],
 rect2: ["Imaging of presacral masses—a multidisciplinary approach", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4985447/"],
 renal: ["Update on MRI of cystic renal masses including Bosniak version 2019", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8017011/"],
 retro: ["Benign Sclerosing and Fibrosing Conditions of the Abdomen and Their Potential Mimics", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5998607/"],
 rheum: ["Basic radiological assessment of synovial diseases: a pictorial essay", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5473458/"],
 sacro: ["Main Diagnostic Pitfalls in Reading the Sacroiliac Joints on MRI", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8624408/"],
 sal: ["Diagnostic work-up in obstructive and inflammatory salivary gland disorders", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5463527/"],
 scrot: ["When to ask for an MRI of the scrotum", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8596813/"],
 sdavf: ["Spinal Dural Arteriovenous Fistula: Imaging Features and Its Mimics", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4559784/"],
 shoulder: ["Postoperative Knee and Shoulder", "https://www.ncbi.nlm.nih.gov/books/NBK570149/"],
 sial: ["Differential diagnosis of parotid gland tumours: which magnetic resonance findings should be taken in account?", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4720931/"],
 sif2: ["Subchondral insufficiency fractures, subchondral insufficiency fractures with osteonecrosis, and other apparently spontaneous subchondral bone lesions of the knee—pathogenesis and diagnosis at imaging", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10545656/"],
 spine: ["Spinal disorders mimicking infection", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8643376/"],
 spine2: ["Magnetic resonance imaging of the spine", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7571515/"],
 spl: ["The Spectrum of Solitary Benign Splenic Lesions—Imaging Clues for a Noninvasive Diagnosis", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10297606/"],
 stroke: ["Magnetic resonance imaging of arterial stroke mimics: a pictorial review", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6206386/"],
 temporal: ["Imaging of Temporal Bone Mass Lesions: A Pictorial Review", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10453603/"],
 tfcc: ["MR imaging of the traumatic triangular fibrocartilaginous complex tear", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5594018/"],
 trauma: ["Neuroimaging Characterization of Acute Traumatic Brain Injury with Focus on Frontline Clinicians: Recommendations from the 2024 National Institute of Neurological Disorders and Stroke Traumatic Brain Injury Classification and Nomenclature Initiative Imaging Working Group", "https://pmc.ncbi.nlm.nih.gov/articles/PMC12409119/"],
 traumaf: ["Traumatic and non-traumatic bone marrow edema in ankle MRI: a pictorial essay", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7431516/"],
 tum: ["Intra-articular and Peri-articular Tumours and Tumour Mimics- What a Clinician and Onco-imaging Radiologist Should Know", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4028566/"],
 ur: ["A multimodality review of male urethral imaging: pearls and pitfalls with an update on urethral stricture treatment", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10996428/"],
 uterus: ["Mullerian anomalies: revisiting imaging and classification", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11832971/"],
 vessel: ["Intracranial Vessel Wall MRI: Principles and Expert Consensus Recommendations of the American Society of Neuroradiology", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7963837/"],
 vi: ["Pitfalls and Limitations of the Vesical Imaging-Reporting and Data System (VI-RADS): Challenges in the Multiparametric Magnetic Resonance Imaging (mpMRI) Assessment of Bladder Cancer", "https://pmc.ncbi.nlm.nih.gov/articles/PMC12800710/"],
 wrist: ["Pitfalls that may mimic injuries of the triangular fibrocartilage and proximal intrinsic wrist ligaments at MR imaging.", "https://pubmed.ncbi.nlm.nih.gov/21257933/"],
};

const byExample = new Map();
function group(ids,ref,title,sign,pitfall){
 const [article,url]=reading[ref];
 const item=Object.freeze({title,sign,pitfall,article,url});
 for(const id of ids.split(' '))byExample.set(id,item);
}

group("abs gbm", "brain",
 "Абсцесс или некротическая опухоль",
 "Сравните центр полости и стенку на DWI и карте ИКД. Выраженное центральное ограничение при тонком ровном ободке поддерживает абсцесс. Узловая гиперперфузируемая стенка подозрительна на опухоль.",
 "Вязкое содержимое метастаза тоже может ограничивать диффузию. Проверьте SWI и клинический контекст.");
group("lymph v22-40", "brain",
 "Лимфома или глиальная опухоль",
 "Сопоставьте ИКД в солидной ткани и перфузию. Для лимфомы характерны выраженное ограничение диффузии и относительно невысокий rCBV при интенсивном усилении.",
 "Глюкокортикоиды могут резко уменьшить усиление лимфомы. Уточните лечение до оценки динамики.");
group("met", "brain",
 "Метастазы или мультифокальная глиома",
 "Ищите инфильтративную связь по FLAIR, вовлечение мозолистого тела и коры. Изолированные узлы у кортикомедуллярной границы с вазогенным отёком больше характерны для метастазов.",
 "Множественность очагов сама по себе не определяет происхождение.");
group("metfu v22-38", "mets",
 "Лучевые изменения или рост метастаза",
 "Сопоставьте каждый узел с полем облучения и прежними сериями. Рост перфузируемой солидной части настораживает в отношении прогрессирования.",
 "После радиохирургии увеличение зоны усиления и отёка бывает временным. Кровоизлияние искажает DSC.");
group("glioma v22-29 v22-58", "perf",
 "Прогрессирование или эффект лечения",
 "Сравните узловое усиление, rCBV и динамику FLAIR с исходным исследованием. Уточните срок после ХЛТ и отношение к зоне облучения.",
 "Раннее увеличение усиления в поле облучения допускает псевдопрогрессирование. Единичное значение rCBV не решает вопрос.");
group("v22-39", "brain",
 "Инфильтрация или постишемический глиоз",
 "Оцените объём извилин, кортико-медуллярную границу и динамику. Экспансивный рост поддерживает опухоль, локальная потеря объёма — глиоз.",
 "Отсутствие усиления не определяет степень злокачественности.");
group("men v22-41", "brain",
 "Менингиома или дуральный метастаз",
 "Сопоставьте характер изменения кости, границу с мозгом и другие очаги. Для парасагиттальной локализации отдельно оцените просвет синуса.",
 "Дуральный хвост неспецифичен. Контакт с синусом сам по себе не доказывает инвазию.");
group("cyst v22-42", "temporal",
 "Арахноидальная киста или эпидермоид",
 "При арахноидальной кисте сигнал повторяет ликвор, включая подавление на FLAIR. Для эпидермоида характерны неоднородное подавление и высокий сигнал DWI относительно ликвора.",
 "В основании черепа оцените артефакты DWI и сверьте ИКД с ликвором.");
group("atrophy hipp", "epil",
 "Склероз гиппокампа или атрофия",
 "На корональных T2 поперёк длинной оси гиппокампа сопоставьте объём, внутреннюю архитектонику и сигнал. Сочетание атрофии с гиперинтенсивностью поддерживает склероз.",
 "Косой срез создаёт асимметрию. Изолированное расширение височного рога неспецифично.");
group("vent v22-33", "hydro",
 "DESH или расширение ex vacuo",
 "Сопоставьте тесные борозды высокой конвекситальной поверхности с расширенными сильвиевыми щелями. При атрофии борозды обычно расширены и у свода.",
 "Индекс Эванса отражает вентрикуломегалию. Исключите окклюзию ликворных путей и сопоставьте с клиникой.");
group("ms wm v22-35", "ms",
 "Демиелинизация или микроангиопатия",
 "Проверьте прямой контакт очагов с желудочком или корой, каллозосептальный интерфейс и ориентацию перпендикулярно стенке желудочка.",
 "Мелкие очаги глубинного белого вещества и симметричные перивентрикулярные шапочки неспецифичны. Сравнивайте сопоставимые FLAIR.");
group("stroke v22-34", "stroke",
 "Инфаркт или перииктальные изменения",
 "Сопоставьте DWI и ИКД с артериальным бассейном и ангиографией. Корковые изменения вне одного бассейна с гиперперфузией возможны при приступе.",
 "Судороги встречаются и при инсульте. При остром дефиците не задерживайте экстренную оценку.");
group("trauma v22-36", "trauma",
 "Ушиб или травматическое аксональное повреждение",
 "Для ушиба типичны корковые очаги у костных выступов. Проверьте SWI и DWI на границе серого и белого вещества, в мозолистом теле и стволе.",
 "Возможны оба механизма. Аксональные повреждения бывают негеморрагическими.");
group("hypoxia v22-37", "stroke",
 "Гипоксия или токсико-метаболическое поражение",
 "Сопоставьте симметричное поражение глубоких ядер с изменениями коры и гиппокампов на DWI. Уточните эпизоды гипоксии, гликемию и экспозиции.",
 "Изолированное поражение бледных шаров неспецифично. По топографии нельзя установить токсин.");
group("fcd dnet v22-57", "epil",
 "Кортикальная дисплазия или глионейрональная опухоль",
 "Проследите границу коры с белым веществом. Радиальная полоса к желудочку поддерживает дисплазию, многокистозный корковый узел — глионейрональную опухоль.",
 "Дисплазия может соседствовать с опухолью. Отсутствие усиления не исключает новообразование.");
group("sellar cran v22-54", "pit",
 "Киста кармана Ратке, аденома или краниофарингиома",
 "Найдите нормальную ткань гипофиза. Срединная киста с неусиливающимся внутренним узелком характерна для кисты Ратке. Оцените солидную ткань, перегородки и кальцинаты.",
 "Белковое содержимое яркое на T1 до контраста. Тонкий ободок может соответствовать распластанной железе.");
group("epend v22-56", "brain2",
 "Эпендимома или медуллобластома",
 "Определите эпицентр относительно дна IV желудочка и червя. Распространение через отверстия желудочка поддерживает эпендимому. Сопоставьте ИКД солидной части.",
 "Признаки перекрываются. После операции сравните с дооперационной опухолью и ранней DWI, учитывая ишемию краёв ложа.");
group("neuro v22-55", "brain2",
 "Коллоидная киста или солидный узел у отверстия Монро",
 "Определите связь с крышей III желудочка и прозрачной перегородкой. Сравните собственный T1-сигнал с постконтрастным и проверьте оба боковых желудочка.",
 "Даже небольшое образование способно нарушить ликвороотток. Яркость на T1 не равнозначна усилению.");
group("pil hemang", "brain2",
 "Пилоцитарная астроцитома или гемангиобластома",
 "Уточните возраст, локализацию пристеночного узла, наличие крупных сосудов и выраженность перфузии. Выраженная васкуляризация у взрослого поддерживает гемангиобластому.",
 "Киста с узлом встречается и при метастазах. Проверьте остальные отделы мозга.");
group("avn v22-43", "mrs",
 "Кавернома или венозная аномалия развития",
 "На SWI ищите ободок гемосидерина. На постконтрастной 3D T1 проследите радиально сходящиеся вены до коллектора.",
 "Обе находки могут сосуществовать. Размер зоны выпадения сигнала на SWI преувеличивает размер очага.");
group("vein", "stroke",
 "Тромбоз синуса или медленный кровоток",
 "Проследите синус на исходных срезах, оцените сигнал тромба, коллатерали и венозную паренхиматозную реакцию. При сомнении сопоставьте с контрастной венографией.",
 "Выпадение сигнала на TOF бывает при потоке в плоскости среза и гипоплазии поперечного синуса.");
group("moya", "vessel",
 "Ангиопатия мойамойа или атеросклероз",
 "Проверьте терминальные отделы ВСА, проксимальные сегменты СМА и ПМА и базальную сеть коллатералей. Оцените наружный диаметр артерий и наличие бляшек.",
 "Стеноз на MIP требует сверки с исходными изображениями. Выраженность коллатералей зависит от стадии.");
group("rcvs pacns v22-44", "vessel",
 "Обратимая вазоконстрикция или васкулит",
 "Сопоставьте характер головной боли, ликвор, МРТ сосудистой стенки и обратимость сужений в динамике. Стойкое интенсивное усиление стенки поддерживает воспаление.",
 "Чередование стенозов и расширений неспецифично. Умеренное усиление бывает при вазоконстрикции.");
group("davf", "mrs",
 "Дуральная фистула или расширенные вены без шунта",
 "Ищите раннее контрастирование вен, признаки кортикального венозного рефлюкса и отёк. При подозрении на шунт нужна ангиографическая верификация.",
 "Асимметрия калибра вен неспецифична. Отрицательная рутинная МРА не исключает малопоточный шунт.");
group("chiari v22-45", "mal",
 "Киари I или вторичное опущение миндалин",
 "Оцените тесноту большого затылочного отверстия, положение ствола, препонтинную цистерну и твёрдую оболочку. Провисание мозга с диффузным пахименингеальным усилением предполагает ликворную гипотензию.",
 "Глубина опущения миндалин в миллиметрах сама по себе не объясняет симптомы.");
group("nf vest v22-48", "temporal",
 "Вестибулярная шваннома или менингиома",
 "Проверьте центр образования относительно внутреннего слухового прохода, его расширение и широкое дуральное основание. Сопоставьте тонкие 3D T2 с T1 после контраста.",
 "Сосудистая петля на отдельном срезе имитирует узел. При двусторонних находках проверьте оба прохода целиком.");
group("nvc v22-47", "neuro",
 "Сосудистый контакт или компрессия нерва",
 "Совместите тонкосрезовую 3D T2 с МРА. Укажите сегмент нерва, смещение, уплощение и соответствие стороне симптомов.",
 "Прилежание сосуда без деформации часто встречается бессимптомно.");
group("chol v22-49", "temporal",
 "Холестеатома или послеоперационные изменения",
 "Сопоставьте неэхопланарную DWI с T1, T2 и данными об операции. Локальное ограничение диффузии в нужном компартменте поддерживает холестеатому.",
 "Материал тампонады и детрит могут быть яркими на DWI. Очень малый остаточный очаг может не определяться.");
group("petro", "temporal",
 "Апицит или задержка секрета в верхушке пирамиды",
 "Оцените усиление костного мозга и прилежащих оболочек, распространение в мягкие ткани и состояние трабекул по КТ.",
 "Жидкость в пневматизированной верхушке при сохранённых трабекулах сама по себе не доказывает инфекцию.");
group("sac", "temporal",
 "Опухоль эндолимфатического мешка или параганглиома",
 "Определите эпицентр костной деструкции. Для первой характерна ретролабиринтная поверхность пирамиды, для югулярной параганглиомы — яремное отверстие.",
 "Гиперваскулярность бывает в обоих случаях. Отделяйте исходно яркие участки T1 от усиления.");
group("fac", "temporal",
 "Шваннома лицевого нерва или физиологическое усиление",
 "Проследите лабиринтный сегмент, коленчатый узел и барабанный сегмент. Проверьте узловое утолщение и расширение канала по КТ.",
 "Усиление коленчатого узла без объёмного компонента может быть нормальным.");
group("v22-30", "cns",
 "Эмпиема или стерильный выпот",
 "Проверьте содержимое субдурального скопления на DWI и ИКД, усиление оболочек и реакцию прилежащей коры.",
 "Субдуральная кровь тоже может ограничивать диффузию. Сопоставьте с SWI. При подозрении на эмпиему необходима срочная оценка.");
group("v22-31", "cns",
 "Вентрикулит или внутрижелудочковая кровь",
 "Оцените зависимый детрит на DWI и ИКД, усиление эпендимы и перивентрикулярный сигнал. Сопоставьте с SWI.",
 "Подавление ликвора на FLAIR бывает неоднородным из-за пульсации. Проверьте признаки нарушения ликворооттока.");
group("v22-32", "cns",
 "Энцефалит или последствия приступа",
 "Ищите асимметричное вовлечение медиальных височных отделов, островка и орбитофронтальной коры. Сопоставьте с клиникой, ликвором и ЭЭГ.",
 "Симптомы и МР-признаки перекрываются. При подозрении на герпетический энцефалит нужна срочная клиническая оценка.");
group("optic v22-46", "orbit",
 "Неврит или глиома зрительного пути",
 "Проверьте калибр нерва по всей длине, вовлечение хиазмы и динамику. Стойкое веретенообразное расширение при NF1 поддерживает глиому.",
 "Активный неврит тоже сопровождается утолщением и усилением. Оцените темп снижения зрения.");
group("ted v22-50", "orbit",
 "Тиреоидная орбитопатия или миозит",
 "Сопоставьте обе орбиты, мышечные брюшки и сухожилия. Остро болезненное поражение одной мышцы с перифокальной реакцией поддерживает миозит.",
 "Сохранность сухожилия не абсолютна. Отдельно оцените тесноту верхушки и компрессию зрительного нерва.");
group("orb", "orbit",
 "Венозная мальформация или шваннома",
 "Для кавернозной венозной мальформации типично прогрессирующее заполнение от фокуса к центру на последовательных фазах. Для шванномы ищите связь с нервом.",
 "Единственной отсроченной фазы недостаточно для оценки характера заполнения.");
group("apex", "orbit",
 "Воспаление или опухоль верхушки орбиты",
 "Проследите пазухи, зрительный канал, верхнюю глазничную щель и кавернозный синус. Проверьте периневральное распространение и участки некроза.",
 "Резкое снижение зрения или распространение из пазух у иммунокомпрометированного пациента требует срочного исключения инвазивной инфекции.");
group("globe v22-52", "orbit2",
 "Отслойка сетчатки или кровоизлияние",
 "Проследите мембрану к диску зрительного нерва. Для отслойки сетчатки типична V-образная конфигурация. Кровь может образовать уровень в стекловидном теле.",
 "Оба процесса могут сочетаться. Сверьте с офтальмологическим осмотром и УЗИ.");
group("dac v22-51", "orbit",
 "Дакриоаденит или лимфома",
 "Сопоставьте ИКД, инфильтрацию окружающего жира, болезненность и динамику. Стойкое пластичное образование с низким ИКД подозрительно на лимфому.",
 "Хроническое воспаление может давать сходную картину. Единого порога ИКД для верификации нет.");
group("orbabs", "orbit",
 "Субпериостальный абсцесс или флегмона",
 "Ищите оттеснение периорбиты от костной стенки и полость без центрального усиления с ограничением диффузии. Проверьте соседнюю пазуху.",
 "Газ и граница с костью искажают DWI. При клиническом подозрении на осложнение синусита требуется срочная оценка.");
group("gland", "sial",
 "Плеоморфная аденома или опухоль Уортина",
 "Резко высокий T2 и постепенное усиление типичнее для плеоморфной аденомы. Низкий ИКД, раннее усиление с вымыванием и нижний полюс поддерживают опухоль Уортина.",
 "Низкий ИКД возможен у доброкачественного узла. Проверьте инвазию и ход лицевого нерва.");
group("neck v22-133", "neck",
 "Реактивный узел, кистозный метастаз или киста шеи",
 "Оцените стенку, солидные участки, некроз, признаки экстранодального распространения и другие лимфоузлы. Осмотрите миндалины и корень языка.",
 "У взрослого боковая киста шеи требует исключения кистозного метастаза даже при гладкой стенке и признаках воспаления.");
group("v22-53", "sal",
 "Сиалоаденит или опухоль железы",
 "Проследите проток до устья. Диффузный отёк с расширением протока поддерживает обструкцию. Проверьте наличие локального узла и полости с периферическим усилением.",
 "Мелкий конкремент может быть незаметен на МРТ. При сохраняющемся узле требуется дообследование.");
group("pharynx", "pns",
 "Гиперплазия или рак носоглотки",
 "Сравните латеральные карманы, симметрию лимфоидной ткани и сохранность глубоких границ. Проследите основание черепа и ход V2 и V3.",
 "При небольшом первичном очаге патологический заглоточный узел или односторонний выпот в среднем ухе могут быть заметнее самой опухоли.");
group("tongue", "pns",
 "Опухолевая инфильтрация или реактивный отёк",
 "Сравните границы на T1, T2 и постконтрастной серии. Уточните вовлечение дна рта, сосудисто-нервного пучка и средней линии.",
 "После биопсии отёк завышает размеры. Не приравнивайте максимальную толщину узла к глубине инвазии.");
group("disc v22-59", "spine2",
 "Субартикулярная или фораминальная грыжа",
 "На уровне L4–L5 проверьте проходящий корешок L5 в латеральном кармане и выходящий L4 в отверстии. Проследите миграцию фрагмента.",
 "Контакт с корешком без смещения и деформации недостаточен для уверенного вывода о компрессии.");
group("sten v22-60", "spine2",
 "Центральный стеноз или стеноз латерального кармана",
 "На аксиальной T2 оцените ликвор между корешками, затем оба кармана и отверстия. Отдельно укажите деформацию конкретного корешка.",
 "Сагиттальный размер канала не отражает степень асимметричной компрессии. Schizas характеризует центральный стеноз поясничного отдела.");
group("trans v22-61", "spine2",
 "Сакрализация или люмбализация",
 "Пересчитайте позвонки от C2 на обзорной серии. Уточните число рёбер и отличите гипопластическое ребро от поперечного отростка.",
 "Castellvi описывает морфологию переходного позвонка. При ограниченном охвате укажите способ и условность нумерации.");
group("cord", "spine2",
 "Компрессионная миелопатия или миелит",
 "Сопоставьте эпицентр интрамедуллярного сигнала с максимальным стенозом и деформацией спинного мозга, проверьте протяжённость на аксиальных срезах.",
 "Дегенеративные изменения распространены. При несоответствии уровней ищите дополнительную причину.");
group("sdavf v22-134", "sdavf",
 "Венозная миелопатия или миелит",
 "При длинном участке отёка до конуса ищите извитые перимедуллярные сосуды на тонких T2 и после контраста. При высокой вероятности шунта показана ангиографическая оценка.",
 "Уровень отёка не локализует фистулу. После лечения остаточный сигнал T2 сам по себе не доказывает персистенцию шунта.");
group("infection modic", "spine",
 "Modic I или спондилодисцит",
 "Оцените целостность замыкательных пластинок, сигнал диска и паравертебральные ткани. Парные чёткие полосы на DWI по границе отёка поддерживают дегенеративный процесс.",
 "Контрастирование пластинок возможно в обоих случаях. Отсутствие абсцесса не исключает раннюю инфекцию.");
group("v22-65", "spine",
 "Эпидуральный абсцесс или секвестр диска",
 "Проследите связь с диском, распространение вдоль эпидурального пространства, изменения замыкательных пластинок и паравертебральных тканей. Проверьте диффузию в центре.",
 "Периферически усиливаться может и секвестр. При компрессии конского хвоста необходима срочная клиническая оценка.");
group("tether v22-62", "spine2",
 "Фиксация конуса или жир терминальной нити",
 "После проверки нумерации укажите уровень конуса, толщину нити и сочетанные аномалии. Подтвердите жировой сигнал на серии с жироподавлением.",
 "Небольшое включение жира при нормальном положении конуса может быть случайной находкой. Учитывайте неврологическую и урологическую симптоматику.");
group("spond v22-63", "spine2",
 "Стрессовая реакция или спондилолиз",
 "Проследите межсуставную часть дуги на T1 и чувствительных к жидкости сериях. Ищите кортикальный дефект на смежных срезах, при необходимости сопоставьте с КТ.",
 "Отёк ножки без видимого дефекта не доказывает сформированный лиз. Хроническая щель бывает без отёка.");
group("sacro v22-64", "sacro",
 "Сакроилиит или механические изменения",
 "Сопоставьте распределение отёка с эрозиями и склерозом. Треугольный склероз в передненижних отделах подвздошных костей с сохранной щелью поддерживает конденсирующий остеит.",
 "После родов и интенсивных нагрузок возможен выраженный отёк. Изолированного участка STIR недостаточно для диагноза спондилоартрита.");
group("liver v22-67", "abd",
 "Гемангиома или метастаз",
 "Сравните периферические узелки усиления с кровяным пулом во всех фазах. Постепенное центрипетальное заполнение типично для гемангиомы. Сплошной ободок требует другой оценки.",
 "Высокий сигнал DWI при высоком ИКД может отражать длительный T2. По одной T2 нельзя подтвердить характер сосудистого очага.");
group("fnh", "hepatic",
 "ФНГ или гепатоцеллюлярная аденома",
 "Оцените однородность артериального усиления, жир, кровоизлияние и накопление гепатоспецифического препарата в гепатобилиарную фазу. Сохранённое накопление характерно для ФНГ.",
 "Некоторые аденомы тоже накапливают препарат. Центральный рубец встречается не во всех ФНГ.");
group("fat v22-66", "hepatic",
 "Локальное изменение содержания жира или узел",
 "Сравните синфазную и противофазную серии. При локальном сохранении паренхимы сигнал теряет окружающая печень. Проверьте ход сосудов через участок.",
 "Отдельные опухоли содержат жир. При масс-эффекте или самостоятельном паттерне усиления нужна оценка очага.");
group("stone", "mr",
 "Конкремент или потоковый дефект",
 "Сверьте тонкие исходные срезы МРХПГ с аксиальной T2. Проверьте устойчивость дефекта, зависимое положение, диаметр протоков и наличие газа.",
 "Толстый блок или MIP может скрывать мелкий камень. Центральное выпадение сигнала в широком протоке бывает потоковым.");
group("ipmn v22-68", "ipmn",
 "Пристеночный узел или сгусток муцина",
 "Проследите сообщение кисты с протоком. На совмещённых сериях до и после контраста подтвердите усиление выступающей ткани и измерьте её отдельно.",
 "Сгусток имитирует узел на T2. Дыхательное смещение даёт ложное усиление на субтракции.");
group("pancr", "pan",
 "Протоковая аденокарцинома или фокальный панкреатит",
 "Проследите главный проток через изменённую ткань. Резкий обрыв с атрофией дистальной паренхимы подозрителен на опухоль, плавное сужение со сквозным ходом поддерживает воспаление.",
 "Одновременное расширение двух протоков неспецифично. Проверьте ампулу и дистальный холедох.");
group("v22-69", "pan",
 "Нейроэндокринная опухоль или гиперваскулярный метастаз",
 "Оцените раннюю артериальную фазу, множественность и анамнез почечно-клеточного рака. Для узла в хвосте дополнительно сравните сигнал с селезёнкой во всех фазах.",
 "Гиперваскулярность не определяет гистологический тип или функциональную активность.");
group("renal rcc v22-70", "renal",
 "Геморрагическая киста или гиповаскулярная опухоль",
 "Проверьте собственный T1-сигнал, усиление стенки, перегородок и узлов. Для слабого усиления используйте корректно совмещённую субтракцию.",
 "Смещение почки создаёт краевой артефакт. Систему Bosniak применяют к кистозным образованиям после исключения воспаления и сосудистой природы.");
group("adrenal v22-71", "adren",
 "Аденома или другое образование надпочечника",
 "Оцените потерю сигнала на противофазных изображениях в солидной части, исключив кровоизлияние и некроз. Сверьте нативную плотность на КТ и динамику.",
 "Отсутствие потери сигнала не исключает бедную липидами аденому. МРТ не определяет гормональную активность.");
group("spleen v22-72", "spl",
 "Инфаркт или киста селезёнки",
 "Клиновидная зона без усиления с основанием у капсулы поддерживает инфаркт. Для простой кисты типичны округлая форма и однородный жидкостный сигнал.",
 "Мозаичность артериальной фазы физиологична. Проверьте сохранение дефекта в венозную фазу.");
group("retro v22-73", "retro",
 "Ретроперитонеальный фиброз или лимфома",
 "Оцените протяжённость периаортальной ткани, смещение аорты, ход мочеточников и отдельные узлы выше почечных сосудов. Проверьте обструкцию мочевых путей.",
 "Охват сосудов встречается при обоих процессах. При нетипичном распределении одной МРТ для верификации недостаточно.");
group("crohn v22-74", "crohn",
 "Активное воспаление или фиброзный компонент стриктуры",
 "Убедитесь в достаточном растяжении кишки. Сравните отёк стенки, характер усиления, мезентериальную гиперваскуляризацию и престенотическое расширение.",
 "Спавшаяся петля имитирует утолщение. Воспаление и фиброз часто сочетаются.");
group("perit", "des",
 "Импланты или воспалительные изменения брюшины",
 "Подтвердите очаги DWI на T2 и постконтрастных сериях. Ищите отдельные узлы, инфильтрацию сальника и вовлечение серозных поверхностей.",
 "Кишечное содержимое и воспаление дают высокий сигнал на DWI. Асцит сам по себе неспецифичен.");
group("rect rectfull", "epe",
 "Десмоплазия или экстрамуральный рост",
 "На тонких T2 перпендикулярно стенке ищите узловой компонент промежуточного сигнала за мышечным слоем. Измерьте глубину выхода и расстояние до MRF раздельно.",
 "Тонкие гипоинтенсивные спикулы могут отражать десмоплазию. На косом срезе мышечный слой ложно прерывается.");
group("rectfu v22-10", "rect",
 "Постлучевой фиброз или остаточная опухоль",
 "Сравните с исходным ложем. Фокус промежуточного T2-сигнала с высоким сигналом на высоких b и снижением ИКД подозрителен на остаточную ткань.",
 "Плотный рубец бывает тёмным и на ИКД, и на DWI. Газ деформирует DWI. Полный клинический ответ оценивают вместе с эндоскопией и осмотром.");
group("fist v22-12", "fist",
 "Межсфинктерный или транссфинктерный ход",
 "Проследите ход от внутреннего отверстия по косо-аксиальным T2. Подтвердите пересечение наружного сфинктера и проверьте высоту на корональных срезах.",
 "По положению кожного отверстия нельзя определить тип. Ищите слепые ветви и скопления над леватором.");
group("absf", "fist",
 "Абсцесс или воспалительный инфильтрат",
 "Проверьте наличие жидкостного центра с периферическим усилением и ограничением диффузии. Укажите компартмент, размеры и связь с основным ходом.",
 "Грануляционная ткань усиливается диффузно. Изолированная яркость на T2 не подтверждает полость с гноем.");
group("pilons v22-75", "fist",
 "Пилонидальный синус или анальный свищ",
 "Определите эпицентр в подкожной клетчатке межъягодичной складки. Ищите сообщение с анальным каналом и межсфинктерное продолжение.",
 "Каудальный затёк может подходить вплотную к сфинктеру. Прилежание не равно пересечению.");
group("presac v22-76", "rect2",
 "Ретроректальная киста или опухоль крестца",
 "Определите эпицентр относительно кортикального слоя. Проверьте деструкцию, усиливающиеся узлы и связь с дуральным мешком.",
 "Хордома бывает резко гиперинтенсивной на T2. Жидкостный сигнал не гарантирует кистозную природу.");
group("stric v22-77", "ur",
 "Периуретральный фиброз или абсцесс",
 "Низкий сигнал на T2 вокруг суженного сегмента поддерживает спонгиофиброз. Ищите полость с периферическим усилением и связь с просветом.",
 "Спавшаяся уретра имитирует стриктуру. Уточните протяжённость по уретрографии.");
group("tes v22-78", "scrot",
 "Киста придатка или осумкованное гидроцеле",
 "Проследите связь с головкой придатка и листками влагалищной оболочки. Проверьте отделимость жидкости от паренхимы яичка.",
 "Внутренний детрит встречается при сперматоцеле. Усиливающийся узел требует отдельной оценки.");
group("pi v22-14", "prostate",
 "Рак периферической зоны или простатит",
 "Сопоставьте форму и фокальность изменения на T2, высоких b и ИКД. Для воспаления типичнее полосовидное или клиновидное распределение без масс-эффекта.",
 "Фокальный простатит тоже ограничивает диффузию. Для повышения DWI 3 в периферической зоне раннее усиление должно совпасть с очагом.");
group("pzt", "prostate",
 "Стромальный узел ДГПЖ или рак транзиторной зоны",
 "На T2 в трёх плоскостях оцените форму, капсулу и инвазивный край. Линзовидный однородный гипоинтенсивный участок с нечёткими границами подозрителен.",
 "Выраженное ограничение диффузии бывает в стромальном узле. Учитывайте ведущую роль T2 в транзиторной зоне.");
group("rr v22-16", "pi",
 "Рецидив в ложе простаты или рубец",
 "В области анастомоза ищите растущий узел с фокальным ранним усилением. Сопоставьте с динамикой ПСА и исходной локализацией опухоли.",
 "Сосуды, грануляции и остатки семенных пузырьков имитируют рецидив. Проверьте ход структуры на соседних срезах.");
group("@rt", "pi",
 "Рецидив после лучевой терапии или диффузный фиброз",
 "На фоне общего снижения сигнала T2 ищите фокальное ограничение диффузии с ранним усилением в зоне исходной опухоли. Сопоставьте с ПСА.",
 "Не переносите на облучённую железу алгоритм PI-RADS для первичной диагностики. Низкий T2 после лечения неспецифичен.");
group("adt v22-17", "pi",
 "Ответ на АДТ или малозаметная остаточная опухоль",
 "Сопоставьте исходный очаг по анатомическим ориентирам, учитывая уменьшение железы. Проверьте остаточную асимметрию DWI и DCE.",
 "На фоне АДТ снижается контрастность очага. Исчезновение видимой мишени не подтверждает полный патоморфологический ответ.");
group("vi v22-19", "vi",
 "Инвазия детрузора или реакция подслизистого слоя",
 "На T2 перпендикулярно основанию проверьте непрерывность мышечного слоя. Сопоставьте глубину ограничения диффузии и раннего усиления с контуром мышцы.",
 "Тонкая ножка может исчезнуть при частичном объёме. Недостаточное наполнение и изменения после ТУР повышают риск гиперстадирования.");
group("cc v22-21", "gyn",
 "Инвазия параметрия или перитуморальный отёк",
 "На косо-аксиальной T2 перпендикулярно шейке ищите узловое продолжение опухоли за наружный контур, вовлечение сосудов и соответствие на DWI.",
 "Локальная утрата тёмного стромального кольца и тяжистость после биопсии сами по себе недостаточны для T2b.");
group("ec v22-23", "gyn",
 "Поверхностная или глубокая инвазия миометрия",
 "Измеряйте глубину от реконструированной границы эндометрия с миометрием к серозе. Сравните с полной толщиной миометрия в том же месте на T2, DWI и контрастных сериях.",
 "В углах матки миометрий тонкий. Аденомиоз и компрессия полиповидной опухолью искажают границу.");
group("vag v22-82", "gyn",
 "Рецидив в культе влагалища или фиброз",
 "Сравните с ранними послеоперационными изображениями. Рост узловой ткани промежуточного сигнала T2 с ограничением диффузии и усилением повышает подозрение на рецидив.",
 "Воспаление и грануляции усиливаются. Учитывайте срок после лечения и результаты осмотра.");
group("adeno v22-79", "aden",
 "Аденомиоз или лейомиома",
 "Ищите нечётко очерченное утолщение переходной зоны с мелкими кистами и геморрагическими включениями. Экспансивный узел с чёткой границей типичнее для миомы.",
 "Транзиторное сокращение миометрия имитирует утолщение. Сравните серии, выполненные в разное время.");
group("myo myo3 v22-27", "figo",
 "Подслизистая миома или интрамуральный узел с контактом",
 "Оцените полость в двух плоскостях. FIGO 0 — внутриполостной узел на ножке. При выступании узла в полость оцените его интрамуральную долю. Менее 50% соответствует типу 1, от 50% — типу 2. Полностью интрамуральный узел с контактом с эндометрием относится к типу 3.",
 "Смещение полости не доказывает внутриполостной компонент. При контакте с серозой проверьте гибридный тип.");
group("sept v22-80", "uterus",
 "Перегородка или двурогая матка",
 "На истинной корональной реконструкции через оба трубных угла измерьте наружную выемку дна, внутреннее углубление и угол. Укажите использованную классификацию.",
 "По форме полости без наружного контура тип аномалии определить нельзя. Пороги разных систем различаются.");
group("floor v22-81", "floor",
 "Ректоцеле, цистоцеле или энтероцеле",
 "Проследите переднюю стенку прямой кишки, основание пузыря и содержимое грыжевого мешка в покое, при натуживании и эвакуации.",
 "Недостаточное натуживание занижает пролапс. Проверьте все компартменты, включая конец эвакуации.");
group("ov", "ov",
 "Эндометриома, геморрагическая киста или дермоид",
 "Сравните T1 до и после жироподавления. Для крови характерно сохранение высокого сигнала. Затем оцените затенение на T2, тёмные точки и усиление на субтракции.",
 "Затенение неспецифично. Сгусток без усиления и усиливающаяся папиллярная ткань имеют разное значение для O-RADS MRI.");
group("v22-25", "ov",
 "Гладкая перегородка или солидный компонент",
 "На тонких T2 и субтракциях ищите усиливающиеся папиллярные разрастания, узлы и неровные стенки или перегородки.",
 "Тонкая гладкая усиливающаяся перегородка сама по себе не считается солидной тканью. Проверьте смещение между фазами.");
group("endo", "cervix",
 "Серозные спайки или инвазия мышечного слоя кишки",
 "На T2 перпендикулярно стенке проследите мышечный слой. Фокальное веерообразное утолщение с втяжением поддерживает глубокое поражение.",
 "Подтягивание кишки к матке не доказывает инвазию. Отёк подслизистого слоя может завышать оценку глубины.");
group("sci hip22-sci", "nerve2",
 "Эндометриоз седалищного нерва или соседний фиброз",
 "Сравните нервы у больших седалищных отверстий. Ищите утолщение, утрату пучковой структуры, геморрагические включения T1 FS и денервацию мышц.",
 "Прилежание инфильтрата не доказывает интраневральный рост. Отсутствие крови не исключает фиброзный очаг.");
group("bpe v22-7", "breast",
 "Фоновое усиление или локальное NME",
 "Сравните обе железы на ранней фазе, проверьте распределение усиления относительно протоков и симметрию. Сверьте субтракцию с исходными изображениями.",
 "Движение создаёт ложные яркие контуры. Выраженный фон может маскировать небольшой рак.");
group("mass extent", "breast",
 "Истинный узел или локальное усиление паренхимы",
 "Подтвердите объёмный компонент и контур в двух плоскостях. Сопоставьте T2, DWI с ИКД, раннее усиление и прицельное УЗИ.",
 "Сосуд в поперечнике имитирует узел. Дополнительный очаг, меняющий объём операции, требует верификации.");
group("nme v22-3", "gall",
 "Clumped или clustered ring",
 "Увеличьте раннюю фазу. При clumped видны неоднородные сливающиеся глыбки усиления, при clustered ring — группы мелких колец с менее интенсивным центром. Отдельно определите распределение.",
 "По MIP кольца могут сливаться. Проверьте исходные срезы и субтракции. По паттерну нельзя установить гистотип.");
group("scar v22-8", "breast",
 "Рубец, жировой некроз или рецидив",
 "Сравните с прежними исследованиями. Подтвердите жир на T1 без подавления и с подавлением. Новое узловое усиление по краю рубца требует прицельной оценки.",
 "Тонкий ободок вокруг жирового центра возможен при некрозе. Усиление зависит от срока после операции и облучения.");
group("resp v22-5", "bpe",
 "Остаточная опухоль или реакция на лечение",
 "Сопоставьте раннюю фазу с исходным распространением и положением маркера. Проверьте протяжённость разрозненных фокусов и остаточного NME во всём ложе.",
 "Снижение усиления после терапии может маскировать остаточную опухоль. Полный МР-ответ не равнозначен патоморфологическому.");
group("implant v22-6", "breast2",
 "Радиальная складка или разрыв оболочки",
 "Проследите складку до периферии на соседних срезах. Множественные свободно лежащие линии оболочки поддерживают внутрикапсульный разрыв. Проверьте силикон за фиброзной капсулой.",
 "Изолированная складка неспецифична. Для подтверждения свободного силикона сопоставьте силикон-селективные серии и анамнез замены импланта.");
group("v22-132", "breast",
 "Простая киста или кистозно-солидное образование",
 "Проверьте однородность жидкости, тонкую стенку и отсутствие усиливающегося пристеночного компонента. Сопоставьте с УЗИ.",
 "Резко высокий T2 бывает и в солидных опухолях. При исходно ярком T1 оцените корректную субтракцию.");
group("bone v22-86 focal-0", "ct",
 "Энхондрома или атипичная хрящевая опухоль",
 "Сравните глубину эндостального фестончатого дефекта, целостность кортикального слоя, мягкотканное распространение и динамику. Сопоставьте с рентгенограммами или КТ.",
 "Дольчатый гиперинтенсивный T2-сигнал встречается при обоих процессах. Разрушение кортикального слоя требует исключения злокачественной опухоли.");
group("red v22-87 spread", "marrow",
 "Красный костный мозг или опухолевая инфильтрация",
 "Сравните T1 с мышцей, симметрию и потерю сигнала на противофазной серии. Сохранённый микроскопический жир поддерживает доброкачественную природу.",
 "Неоднородная реконверсия бывает очаговой. Высокого сигнала на чувствительных к жидкости сериях недостаточно для диагноза метастазов.");
group("v22-88", "marrow",
 "Прогрессирование или изменение костного мозга на фоне терапии",
 "Сопоставьте T1, ИКД, объём мягкотканного компонента и появление новых очагов. Уточните сроки химиотерапии и введение колониестимулирующих факторов.",
 "Реактивация кроветворения может имитировать диффузное опухолевое поражение.");
group("bcyst v22-89", "tum",
 "Простая или аневризмальная костная киста",
 "Оцените центральное или эксцентричное положение, вздутие, уровни жидкости и характер усиления перегородок. Ищите солидные узлы.",
 "Уровни жидкости неспецифичны. Агрессивная деструкция с узловым усилением требует исключения телеангиэктатической остеосаркомы.");
group("ost v22-90 focal-4", "infect",
 "Остеомиелит или реактивный отёк",
 "Ищите сливное замещение жирового сигнала на T1, дефект кортикального слоя и связь с язвой, свищом либо абсцессом. Оцените мягкие ткани.",
 "При ранней инфекции T1 может меняться мало. Близость язвы и признаки распространения повышают настороженность.");
group("sacrum v22-142", "marrow",
 "Недостаточностный или опухолевый перелом",
 "Проследите линию в зоне нагрузки на T1 и STIR. При поражении крестца проверьте обе боковые массы и поперечный компонент. Ищите отдельный очаг деструкции и мягкотканную массу.",
 "Отёк и усиление встречаются при обычном заживлении. Отсутствие классической Н-образной конфигурации не исключает перелом.");
group("footstress v22-91 foot-stress v22-154", "traumaf",
 "Стрессовая реакция, ушиб или перелом",
 "На T1 и PD FS ищите воспроизводимую линию в отёчном костном мозге и нарушение кортикального слоя. Сопоставьте распределение с механизмом травмы и нагрузкой.",
 "Сосудистый канал может имитировать линию. При сохраняющемся подозрении на кортикальный дефект полезна прицельная КТ.");
group("on v22-84 v22-135 v22-136 v22-139 hip22-mak7 hip22-mak8 hip22-mak11 hip22-edema hip22-chen4 hip22-chen5", "hip",
 "Остеонекроз, субхондральный перелом или синдром отёка",
 "На корональных T1 проследите полосу. Гладкая граница географического сегмента типичнее для некроза, неровная субхондральная линия — для недостаточностного перелома. При диффузном отёке ищите скрытый перелом.",
 "Форма линии вариабельна. Разделение ARCO I и II требует сопоставления с рентгенограммами.");
group("collapse v22-137 v22-138 arco-no-depth hip22-arco3a hip22-arco3b hip22-chen6 hip22-chen7", "hip",
 "Субхондральный перелом, коллапс или вторичный артроз",
 "Сопоставьте сферичность головки, линию перелома и состояние суставной щели с рентгенограммами и КТ. Измерьте максимальную депрессию относительно ожидаемого контура.",
 "Без измерения нельзя уверенно разделить ARCO IIIA и IIIB. Деформация головки без признаков артроза недостаточна для IV стадии.");
group("neckfx hip22-neck hip22-mak6", "arth",
 "Перелом шейки или нагрузочный отёк",
 "Проверьте нижнемедиальную и верхнелатеральную кортикальные пластинки. Укажите сторону компрессии или растяжения, длину линии и смещение.",
 "Слабо выраженный отёк не исключает опасный перелом на стороне растяжения. При подозрении необходима срочная клиническая оценка.");
group("cam hip22-mak16 hip22-mak21 hip22-mak22 hip22-mak24", "arth",
 "Морфология или симптомный импинджмент",
 "На радиальных или косо-аксиальных срезах оцените переход головки в шейку. Сопоставьте форму края впадины, передней нижней подвздошной ости и локализацию повреждения губы.",
 "Изменение костной формы без соответствующих симптомов и клинических тестов не устанавливает синдром импинджмента.");
group("v22-85 hip22-mak18 hip22-mak19 hip22-mak14 hip22-mak17", "arth",
 "Разрыв губы или нормальная борозда",
 "Ищите неровную щель с выходом к поверхности, отрыв основания, паралабральную кисту и повреждение прилежащего хряща. Проверьте покрытие головки.",
 "Гладкое углубление без деформации губы бывает вариантом нормы. Сверьте соседние радиальные срезы.");
group("hip22-mak12", "arth",
 "Разрыв связки головки бедра или неоднородность пучков",
 "Проверьте непрерывность от вырезки впадины до ямки головки, жидкостный дефект и смещение волокон на двух плоскостях.",
 "Нормальная многопучковость и частичный объём могут имитировать частичный разрыв.");
group("hip22-mak30", "arth",
 "Ишиофеморальный конфликт или мышечная травма",
 "Сравните оба ишиофеморальных промежутка при сопоставимой ротации. Оцените отёк квадратной мышцы бедра в зоне сужения и целостность волокон.",
 "Ширина промежутка зависит от положения бедра. Изолированное сужение не определяет источник боли.");
group("hip22-mak31", "arth",
 "Подвздошно-поясничная сумка или паралабральная киста",
 "Проследите жидкость глубже подвздошно-поясничного сухожилия и её связь с передним отделом губы. Оцените само сухожилие.",
 "Сообщение сумки с полостью сустава возможно и без разрыва губы.");
group("glut hip22-min hip22-mak33 hip22-mak32", "arth",
 "Разрыв ягодичного сухожилия или бурсальная жидкость",
 "Проследите каждое сухожилие до соответствующей фасетки большого вертела. Ищите жидкостный дефект внутри сухожилия, ретракцию и атрофию.",
 "Небольшое количество жидкости поверх сухожилия неспецифично. Бурсит и разрыв могут сочетаться.");
group("ham hip22-ham hip22-add", "arth",
 "Отрыв сухожилия или мышечно-сухожильное повреждение",
 "Определите эпицентр относительно костного прикрепления. Проследите отдельные пучки, измерьте ретракцию и проверьте костный фрагмент.",
 "Гематома маскирует культю. Протяжённость отёка не равна расстоянию ретракции.");
group("hip22-post", "arth",
 "Перипротезный перелом или остеолиз без перелома",
 "На сериях с уменьшением металлических артефактов проследите кортикальный слой. Сопоставьте с рентгенограммами и КТ, оцените положение компонентов.",
 "Сигнальный провал у металла имитирует дефект. Остеолиз и перелом могут сосуществовать.");
group("mov", "mor",
 "Повреждение Мореля–Лавалле или гематома",
 "Проследите скопление между подкожным жиром и глубокой фасцией. Ищите жировые дольки, протяжённость вдоль фасции и капсулу.",
 "При увеличении образования или узловом усилении нельзя объяснять находку одной травмой.");
group("lip alt", "lipo",
 "Липома или атипичная липоматозная опухоль",
 "Проверьте соответствие подкожному жиру на всех сериях, толщину и усиление перегородок, наличие нежировых узлов. Оцените глубокое распространение.",
 "Размер и глубина по отдельности неспецифичны. Сомнительная опухоль требует профильной оценки и морфологической верификации.");
group("arth v22-93 v22-94 v22-96 v22-98 v22-99 v22-100 v22-102 hip22-mak26 inflammation-0 inflammation-1 inflammation-3", "joint",
 "Синовит или простой выпот",
 "Проверьте утолщение оболочки и её раннее усиление на T1 FS. Укажите эрозии и теносиновит, сравните с предыдущим исследованием.",
 "На поздней фазе контраст попадает в жидкость. По объёму выпота нельзя судить об активности синовита.");
group("v22-95 v22-101 v22-103 foot-oa hip22-mak25", "joint",
 "Остеоартроз с реактивным синовитом или воспалительная артропатия",
 "Сопоставьте распределение потери хряща, остеофиты и субхондральные изменения с краевыми эрозиями, синовитом и поражением соседних суставов.",
 "Синовит возможен и при артрозе. При остром моноартрите исключайте инфекцию.");
group("spaces-1 spaces-2 spaces-3", "burs",
 "Бурсит, выпот или отёк мягких тканей",
 "Определите, соответствует ли жидкость анатомическим границам сумки. Проследите капсулу сустава, сухожилие и подкожную клетчатку.",
 "Содержимое сумки бывает неоднородным при крови и воспалении. МРТ не подтверждает стерильность жидкости.");
group("hip22-mak27 inflammation-4", "infect",
 "Септический или асептический артрит",
 "Ищите периартикулярный абсцесс, эрозии, замещение костного мозга на T1 и распространение вдоль мягких тканей.",
 "Выпот и синовит неспецифичны. При подозрении на инфекцию нужна срочная клиническая оценка с исследованием синовиальной жидкости.");
group("foot-syn hip22-mak28 hip22-mak29 inflammation-5", "rheum",
 "Хондроматоз, дегенеративные тела или гигантоклеточная опухоль",
 "Оцените число и однотипность тел, минерализацию по рентгенограммам и узловую синовию. Усиление эффекта магнитной восприимчивости на GRE поддерживает отложение гемосидерина.",
 "Кальцинаты тоже дают низкий сигнал. Ранние хрящевые тела могут быть неминерализованными.");
group("acl aclall cruciate-acl-normal cruciate-acl-complete cruciate-acl-partial cruciate-acl-mucoid", "knee",
 "Разрыв ПКС или мукоидная дегенерация",
 "На косых сагиттальных и корональных PD проследите оба пучка до бедренного прикрепления. Непрерывные продольные волокна в утолщённой связке поддерживают мукоидную дегенерацию.",
 "Отёк скрывает сохранённые волокна. Передняя трансляция голени и ушибы поддерживают механизм травмы, но не определяют полноту разрыва.");
group("cruciate-pcl-normal cruciate-pcl-partial cruciate-pcl-mucoid cruciate-pcl-complete cruciate-pcl-chronic", "knee",
 "Разрыв ЗКС или внутрисвязочные изменения",
 "Проверьте толщину, непрерывность волокон, большеберцовое прикрепление и заднее смещение голени. Уточните срок травмы.",
 "После хронического повреждения ЗКС может выглядеть непрерывной и оставаться функционально несостоятельной.");
group("cruciate-acl-avulsion cruciate-pcl-avulsion meniscus-root-avulsion collateral-proximal-avulsion", "knee",
 "Костный отрыв или внутритканевый разрыв",
 "Проследите волокна до смещённого фрагмента и найдите соответствующее донорское ложе. Сопоставьте с рентгенограммой или КТ.",
 "Сохранные волокна до фрагмента не означают сохранённую фиксацию к кости.");
group("aclpost post-node post-roof", "acl",
 "Узел циклопа или конфликт трансплантата с крышей",
 "Ищите узел перед дистальной частью трансплантата, оцените положение большеберцового канала и контакт с крышей вырезки. Уточните дефицит разгибания.",
 "Бессимптомный фиброзный узел не равнозначен синдрому циклопа.");
group("v22-104 post-intact post-tear", "acl",
 "Лигаментизация или разрыв трансплантата ПКС",
 "Уточните срок после операции. Ищите прерывание пучков, жидкостную щель, изменение направления и вторичные признаки нестабильности.",
 "Повышенный сигнал без дефекта бывает при перестройке трансплантата. Сверьте со стабильностью колена.");
group("medmen meniscus-horizontal meniscus-longitudinal meniscus-partial-thickness meniscus-radial meniscus-extrusion", "knee",
 "Разрыв мениска или дегенерация",
 "Проследите выход линейного сигнала к суставной поверхности на соседних срезах и проверьте форму свободного края в другой плоскости.",
 "Внутритканевое повышение сигнала и экструзия сами по себе не доказывают разрыв. При экструзии оцените корень.");
group("meniscus-vertical-flap meniscus-horizontal-flap meniscus-bucket-handle meniscus-flipped-posterior-horn", "knee",
 "Смещённый фрагмент или нормальная связка",
 "Найдите дефицит ткани в исходном сегменте и проследите фрагмент к мениску. Проверьте межмыщелковую вырезку и оба суставных кармана.",
 "Менискофеморальная связка может имитировать второй контур ЗКС. Нужна проверка донорской зоны.");
group("root meniscus-posterior-root-three-planes", "knee",
 "Разрыв корня или частичный объём",
 "Проверьте исчезновение треугольника на сагиттальных срезах, радиальную щель аксиально и обрыв у прикрепления коронально.",
 "Один пустой срез недостаточен. При выраженной экструзии ищите сопутствующий субхондральный перелом.");
group("ramp meniscus-ramp post-ramp meniscus-ramp-type1 meniscus-ramp-type2 meniscus-ramp-type3a meniscus-ramp-type3b meniscus-ramp-type4a meniscus-ramp-type4b meniscus-ramp-type5", "knee",
 "RAMP-повреждение или физиологическое углубление",
 "Ищите жидкостную щель с нарушением менискокапсулярного или менискотибиального соединения заднего рога медиального мениска. Сопоставьте с состоянием ПКС.",
 "При исследовании в разгибании края могут сблизиться. Отрицательная МРТ не исключает скрытое повреждение.");
group("meniscus-zip-lateral spaces-4", "knee",
 "Периферический разрыв или подколенный заворот",
 "Проследите сухожилие подколенной мышцы через щель. Проверьте непрерывность подколенно-менисковых пучков и наличие дефекта ткани мениска.",
 "Нормальная жидкость вдоль сухожилия имитирует разрыв и параменисковую кисту.");
group("post-resection post-retear post-repair", "shoulder",
 "Повторный разрыв или послеоперационный контур",
 "Сверьте объём резекции и исходную МРТ. Ищите новый жидкостный сигнал до поверхности, смещённый фрагмент или изменение формы вне зоны вмешательства.",
 "Стойкий линейный сигнал после шва и усечённый край после резекции не доказывают повторный разрыв.");
group("mcl collateral-mcl-edema collateral-mcl-partial collateral-mcl-full collateral-mcl-both collateral-deep-mcl collateral-pol", "knee",
 "Разрыв медиального комплекса или реактивный отёк",
 "Раздельно проследите поверхностную и глубокую части МКС и заднюю косую связку. Ищите перерыв, волнистость и ретракцию волокон.",
 "Отёк вдоль МКС сопутствует экструзии мениска и артрозу. По одному отёку степень повреждения не устанавливают.");
group("collateral-stener collateral-entrapment", "knee",
 "Смещение культи МКС или обычный дистальный разрыв",
 "На корональных и аксиальных срезах определите положение культи относительно сухожилий гусиной лапки и суставной щели.",
 "При интерпозиции тканей концы связки могут не соприкасаться. Укажите точное положение культи.");
group("v22-105 collateral-lcl-partial collateral-lcl-distal collateral-pfl collateral-popliteus collateral-multi collateral-arcuate-uncertain", "knee",
 "Изолированное повреждение ЛКС или заднелатерального комплекса",
 "От головки малоберцовой кости проследите ЛКС, подколенную мышцу и подколенно-малоберцовую связку. Проверьте крестообразные связки и малоберцовый нерв.",
 "Невизуализация тонкой дугообразной связки на одном срезе не доказывает её разрыв.");
group("baker spaces-0 inflammation-2 nerves-2 nerves-4", "burs",
 "Киста Бейкера или другое подколенное скопление",
 "Ищите шейку между медиальной головкой икроножной и полуперепончатой мышцами, затёки на голень и смещение сосудисто-нервного пучка.",
 "Разрыв кисты может имитировать тромбоз. При клиническом подозрении нужна оценка вен, даже если киста видна.");
group("quad v22-107 motion-0 motion-1", "knee",
 "Тендинопатия или разрыв разгибательного аппарата",
 "Раздельно проследите сухожильные слои, жидкостный дефект, ретракцию и положение надколенника. Оцените удерживатели.",
 "Отёк вокруг сухожилия и слоистое строение не означают полный разрыв.");
group("motion-2 motion-3", "knee",
 "Мышечно-сухожильный надрыв или ушиб",
 "Ищите локальный дефект перистого рисунка вдоль апоневроза, гематому и ретракцию. Проследите сухожилие до прикрепления.",
 "Диффузный отёк без дефекта неспецифичен. Проверьте прилежащий заднелатеральный комплекс.");
group("pat motion-6 cartilage-dislocation", "knee",
 "Перенесённый вывих надколенника или прямой ушиб",
 "Сопоставьте ушиб медиального отдела надколенника с переднелатеральным отделом наружного мыщелка бедра. Оцените MPFL и донорское ложе фрагмента.",
 "После самовправления надколенник может располагаться обычно. Изолированный наклон не доказывает вывих.");
group("motion-4 spaces-5 spaces-6 spaces-7 spaces-8", "knee",
 "Симптомная складка или случайная находка",
 "Оцените утолщение складки, контакт с хрящом, локальный отёк жирового тела и признаки нарушения трекинга надколенника.",
 "Видимая складка и отёк жирового тела неспецифичны. Требуется совпадение с локализацией боли.");
group("cart cart2 cartilage-normal cartilage-signal cartilage-shallow cartilage-deep cartilage-full cartilage-patella-chondropathy cartilage-patella-full cartilage-medial-full cartilage-full-femoral subchondral-cartilage", "knee",
 "Частичный или полнослойный дефект хряща",
 "Оцените остаточный слой хряща по дну дефекта на срезе перпендикулярно поверхности. Проверьте смежную плоскость и субхондральную пластинку.",
 "Костномозговой отёк не определяет глубину хрящевого дефекта. На криволинейной поверхности возможен частичный объём.");
group("cartilage-chondral-fragment cartilage-delamination cartilage-osteochondral cartilage-ocd focal-6 post-flap", "knee",
 "Деламинация или остеохондральный фрагмент",
 "Проследите жидкостную щель под хрящом, целостность субхондральной пластинки и костную часть фрагмента. Осмотрите завороты в поисках свободного тела.",
 "Сохранённая суставная поверхность не исключает отслоение глубоких слоёв.");
group("sif v22-106 subchondral-sifk subchondral-sifk-root subchondral-sifk-healing subchondral-borderline subchondral-sif-early subchondral-sif-osteomalacia subchondral-sif-plateau2025 subchondral-sif-on subchondral-pd-zone subchondral-pd-progression subchondral-early-on subchondral-on-evolution subchondral-on-enhancement subchondral-on-dissect subchondral-on-and-sif subchondral-on-late subchondral-on-small subchondral-on-pd2025", "sif2",
 "SIFK или перелом с вторичным остеонекрозом",
 "На PD FS или T2 FS оцените ткань между линией и суставной поверхностью. Измерьте толщину и длину субхондральной зоны низкого сигнала, проверьте депрессию контура.",
 "Протяжённость отёка не определяет прогноз. Отдельно опишите тонкую линию перелома и прилежащую субхондральную зону низкого сигнала.");
group("subchondral-avn", "sif2",
 "Системный остеонекроз или недостаточностный перелом",
 "Ищите географический контур с сохранённым центральным жиром на T1 и дополнительные очаги вне зоны нагрузки. При SIF оцените корень мениска и экструзию.",
 "Оба процесса могут осложняться коллапсом. Учитывайте факторы риска и прежние исследования.");
group("focal-1 focal-2", "tum",
 "Хондробластома или гигантоклеточная опухоль",
 "Уточните зрелость скелета, эпицентр по отношению к зоне роста и наличие склеротического ободка. Оцените субхондральное распространение.",
 "Реактивный отёк и уровни жидкости возможны в обоих случаях. Требуется сопоставление с рентгенограммами и морфологией.");
group("focal-3 focal-5", "tum",
 "Нидус, внутрикостный ганглий или абсцесс Броди",
 "Проверьте мелкий очаг на тонкосрезовой КТ. Минерализованный нидус поддерживает остеоид-остеому. Уточните связь кисты с суставом и характер усиления.",
 "Выраженный отёк может скрывать небольшой нидус. Кольцевое усиление не специфично для инфекции.");
group("nerves-3", "burs",
 "Тромбированная аневризма или киста",
 "Проследите подколенную артерию выше и ниже образования, проверьте сохранённый просвет и слоистый тромб. Уточните кровоток по УЗДС.",
 "При тромбозе типичное выпадение сигнала от потока может отсутствовать. Исключите сосудистую природу до пункции.");
group("motion-5", "knee",
 "Трение подвздошно-большеберцового тракта или суставной заворот",
 "Проследите жидкость между трактом и латеральным надмыщелком кзади. Для синдрома трения характерен отёк глубже тракта с распространением позади надмыщелка.",
 "Жидкость из латерального заворота может прилежать к тракту. Проверьте её связь с полостью сустава.");
group("cartilage-mosaic post-mosaic", "shoulder",
 "Интеграция трансплантата или осложнение пластики",
 "Сравните уровень суставной поверхности трансплантатов и соседнего хряща, прилегание костных столбиков, наличие жидкостных щелей и свободных тел.",
 "Послеоперационный отёк сам по себе не доказывает нестабильность. Учитывайте срок и динамику.");
group("post-cyst", "acl",
 "Жидкость в канале или киста после пластики ПКС",
 "Оцените расширение канала, границы скопления, выход в претибиальные ткани и непрерывность трансплантата.",
 "Жидкость в канале не доказывает разрыв трансплантата. При воспалительных изменениях исключайте инфекцию.");
group("meniscus-transverse-ligament meniscus-meniscofemoral", "knee",
 "Псевдоразрыв у прикрепления связки или разрыв мениска",
 "Проследите тёмный тяж от рога мениска на соседних срезах до второго прикрепления. Проверьте, продолжается ли щель в вещество мениска в другой плоскости.",
 "Граница связки и рога может выглядеть как линия разрыва на одном срезе.");
group("peroneal nerves-0 nerves-1", "leg",
 "Ганглий внутри нерва или внешняя компрессия",
 "Проследите общий малоберцовый нерв вокруг шейки и суставную ветвь до проксимального межберцового сустава. Внутри нерва киста раздвигает пучки, снаружи смещает нерв целиком.",
 "Сообщение с суставом возможно в обоих случаях. Нужен поперечный срез самого нерва.");
group("nerves-5 nerves-6", "leg",
 "Глубокая или поверхностная ветвь малоберцового нерва",
 "Сопоставьте отёк передней группы голени с глубокой ветвью, латеральной группы с поверхностной. При сочетании проверьте общий ствол проксимальнее бифуркации.",
 "По одной зоне отёка мышц уровень компрессии устанавливать нельзя. Осмотрите нерв и исключите травму мышц.");
group("nerves-8", "leg",
 "Неврома поднадколенниковой ветви или рубец",
 "В зоне боли найдите локальное веретенообразное утолщение с переходом в ветвь подкожного нерва. Сверьте ход ветви с доступом при операции.",
 "Ветвь чувствительная. Отсутствие денервации ожидаемо, а мелкая ветвь на обычной МРТ может быть неразличима.");
group("v22-108 nerves-7", "leg",
 "Компрессия под дугой камбаловидной мышцы или выше",
 "Проследите большеберцовый нерв от подколенной ямки под сухожильную дугу. Ищите локальное уплощение, проксимальное утолщение и изменения мышц глубокого заднего ложа.",
 "Близость нерва к дуге физиологична. Проверьте объёмные образования в подколенной ямке.");
group("obt hip22-obt hip22-kumar10", "nerve",
 "Невропатия запирательного нерва или травма аддукторов",
 "Сопоставьте распределение отёка нескольких приводящих мышц с ходом нерва через запирательный канал. При травме ищите эпицентр у сухожилия и нарушение волокон.",
 "Изолированный отёк одной мышцы неспецифичен. У большой приводящей мышцы двойная иннервация.");
group("v22-140 hip22-glut", "nerve",
 "Денервация абдукторов или разрыв сухожилия",
 "Проверьте среднюю и малую ягодичные мышцы, напрягатель широкой фасции и прикрепления к большому вертелу. Распределение по бассейну верхнего ягодичного нерва поддерживает денервацию.",
 "Жировая атрофия возможна и при хроническом разрыве. Оцените непрерывность и ретракцию сухожилий.");
group("hip22-fem", "nerve",
 "Бедренный нерв или поражение корешков L2–L4",
 "Проследите нерв в подвздошной ямке и под паховой связкой, исключите гематому. Проверьте четырёхглавую мышцу и вовлечение мышц вне бассейна бедренного нерва.",
 "Ограниченное поле обзора и артефакты от протеза могут скрыть причину. Для локализации сопоставьте с ЭНМГ.");
group("hip22-lfc", "nerve",
 "Парестетическая мералгия или поражение бедренного нерва",
 "Сверьте зону чувствительных нарушений с переднелатеральной поверхностью бедра. Проверьте латеральный кожный нерв у передней верхней подвздошной ости.",
 "Изолированное поражение чувствительного нерва не объясняет денервацию четырёхглавой мышцы.");
group("hip22-kumar1", "nerve",
 "Вариант хода седалищного нерва или компрессия",
 "Сравните калибр и сигнал пучков выше и ниже грушевидной мышцы, оцените их деформацию, окружающий фиброз и изменения мышц.",
 "Прохождение части нерва сквозь мышцу само по себе не подтверждает синдром глубокой ягодичной области.");
group("ulnar", "nerve",
 "Кубитальный канал или более дистальное поражение",
 "Осмотрите локтевой нерв позади медиального надмыщелка и между головками локтевого сгибателя кисти. Проверьте мышцы предплечья и кисти в зоне иннервации.",
 "Повышенный сигнал нерва без изменения калибра и структуры неспецифичен. Статическая МРТ может пропустить подвывих.");
group("v22-119", "nerve",
 "Канал Гийона или кубитальный канал",
 "Проследите глубокую ветвь у крючка крючковидной кости, найдите источник компрессии. Сопоставьте изменения межкостных мышц с сохранностью локтевых мышц предплечья.",
 "При изолированном поражении глубокой ветви чувствительность может сохраняться. Проверьте уровень относительно ветвей гипотенара.");
group("median", "nerve",
 "Запястный канал или проксимальная невропатия",
 "Сравните срединный нерв у гороховидной кости и крючка крючковидной кости. Оцените уплощение, пучки, мышцы тенара и доступные мышцы предплечья.",
 "Изолированная денервация длинного сгибателя большого пальца не объясняется поражением в запястном канале.");
group("pin", "nerve",
 "Задний межкостный нерв или проксимальная лучевая невропатия",
 "Проверьте нерв на входе в супинатор и внутри него. Сопоставьте изменения разгибателей пальцев с состоянием плечелучевой мышцы и длинного лучевого разгибателя кисти.",
 "Поражение мышц проксимальнее супинатора требует проверки лучевого нерва выше локтя. Отёк одной мышцы неспецифичен.");
group("tars foot-nerve", "leg",
 "Тарзальный канал или случайный ганглий",
 "На аксиальных срезах проверьте деформацию большеберцового нерва и его ветвей под удерживателем сгибателей. Сопоставьте распределение изменений подошвенных мышц.",
 "Соседство кисты и нерва не доказывает компрессию. Проверьте сосуды и дистальные участки ветвей.");
group("ac v22-115", "cuff2",
 "Травма АКС или активный артроз",
 "Сопоставьте смещение ключицы и состояние акромиально-ключичных и клювовидно-ключичных связок с остеофитами, сужением щели и субхондральными кистами.",
 "Отёк костного мозга встречается при обоих состояниях. Учтите механизм травмы и давность симптомов.");
group("caps", "cuff2",
 "Адгезивный капсулит или патология манжеты",
 "Оцените толщину и сигнал капсулы подмышечного кармана и ткани ротаторного интервала. Отдельно проследите сухожилия до мест прикрепления.",
 "Изолированное исчезновение жировой клетчатки неспецифично. Важно клиническое ограничение пассивных движений.");
group("supra v22-113", "nerve",
 "Надлопаточная или спиногленоидальная вырезка",
 "Сочетание изменений надостной и подостной мышц предполагает поражение до отхождения ветвей к надостной. При изолированных изменениях подостной осмотрите спиногленоидальную вырезку.",
 "Проверьте манжету, верхнюю и заднюю губу и паралабральную кисту. Атрофия мышцы возможна при хроническом разрыве сухожилия.");
group("@ax", "nerve",
 "Поражение подмышечного нерва или изолированная атрофия",
 "Оцените малую круглую и дельтовидную мышцы. Проследите нерв в четырёхстороннем отверстии, исключите объёмное образование и последствия вывиха.",
 "Изолированная жировая атрофия малой круглой мышцы не доказывает синдром четырёхстороннего отверстия.");
group("retear v22-114", "shoulder",
 "Повторный разрыв или перестройка после шва",
 "На T2 с подавлением жира ищите жидкостный дефект через всю толщину, отсутствие волокон у фиксаторов и ретракцию. Сверьте с протоколом операции.",
 "Повышенный сигнал и неоднородность восстановленного сухожилия могут сохраняться длительно. Проверьте артефакты от анкеров.");
group("lhb v22-116", "cuff2",
 "Подвывих длинной головки бицепса или разрыв",
 "Проследите сухожилие от якоря до межбугорковой борозды. При медиальном смещении оцените верхние волокна подлопаточной мышцы и стабилизирующую петлю.",
 "Пустая борозда бывает после тенотомии и тенодеза. Ищите смещённое сухожилие и уточните анамнез.");
group("biceps v22-117", "elbow",
 "Частичный или полный отрыв дистального бицепса",
 "Проследите оба компонента до бугристости лучевой кости. Укажите остаточные волокна, длину ретракции и целостность апоневроза бицепса.",
 "Сохранный апоневроз может ограничивать ретракцию при полном отрыве. Жидкость в двуглаво-лучевой сумке не равнозначна разрыву.");
group("epic", "elbow",
 "Латеральная эпикондилопатия или повреждение связок",
 "Разделите общее сухожилие разгибателей и расположенный глубже латеральный связочный комплекс. Проследите латеральную локтевую коллатеральную связку до локтевой кости.",
 "Разрывы могут сочетаться. По одному отёку у надмыщелка нельзя диагностировать нестабильность.");
group("v22-97", "elbow",
 "Бурсит локтевого отростка или повреждение трицепса",
 "Проверьте, ограничено ли скопление поверхностной сумкой. Проследите глубокие и поверхностные волокна трицепса до локтевого отростка.",
 "Содержимое сумки не позволяет надёжно исключить инфекцию. Уточните состояние кожи и клинические признаки.");
group("rc cuff partial", "cuff2",
 "Частичный или полнослойный разрыв манжеты",
 "На жидкостно-чувствительной серии с длинным TE проследите дефект от суставной поверхности к бурсальной. Опишите глубину, ширину и сохранные волокна.",
 "Повышение сигнала на коротком TE может быть эффектом магического угла. Полнослойный дефект необязательно занимает всю ширину сухожилия.");
group("labrum v22-112", "cuff2",
 "Передний или задний вывих плеча",
 "Сопоставьте заднелатеральную импрессию головки с передненижней губой. При переднемедиальной импрессии ищите повреждение задней губы и заднего края гленоида.",
 "Физиологическое уплощение ниже уровня клювовидного отростка может имитировать дефект Хилла–Сакса.");
group("slap", "cuff2",
 "Верхний подгубный карман или SLAP",
 "Проследите щель относительно якоря бицепса. Гладкая щель вдоль гленоида характернее для кармана, латеральное ветвление в толщу губы поддерживает повреждение.",
 "Протяжённость за якорь сама по себе ненадёжна. Проверьте форму края в двух плоскостях.");
group("central fovea", "wrist",
 "Центральная перфорация ТФХК или фовеальный отрыв",
 "Проследите диск между суставными поверхностями и глубокие волокна до ямки локтевой кости. Уточните, где именно жидкость прерывает волокна.",
 "Нормальная сосудистая ткань между локтевыми прикреплениями бывает яркой. Центральная перфорация не определяет стабильность дистального лучелоктевого сустава.");
group("sl scaphol", "hand",
 "Мембранозный дефект или повреждение тыльной порции",
 "На аксиальной серии проверьте непрерывность тыльных волокон ладьевидно-полулунной связки. На сагиттальной оцените оси костей, на корональной — межкостный промежуток.",
 "Изолированный дефект проксимальной части может быть дегенеративным. Нормальный промежуток в покое не исключает динамической нестабильности.");
group("scaph", "hand",
 "Перелом ладьевидной кости или ушиб",
 "На T1 в плоскости длинной оси ладьевидной кости ищите линию с нарушением трабекул, подтвердите её в другой плоскости. Оцените кортикальный контур.",
 "Отёк без уверенной линии неспецифичен. Для оценки смещения и кортикальной ступеньки может потребоваться КТ.");
group("lunate imp", "hand",
 "Болезнь Кинбёка или ульнокарпальная импакция",
 "Сравните распространённость изменений полулунной кости с состоянием трёхгранной кости и ТФХК. Для импакции характерна нагрузка на локтевой край полулунной кости с хондропатией.",
 "Локтевая вариация модифицирует вероятность, но не определяет диагноз. Оцените высоту кости и признаки перелома.");
group("gang", "hand",
 "Тыльный ганглий или солидный узел",
 "Проверьте жидкостный сигнал, шейку к капсуле и отсутствие внутреннего узлового усиления. Оцените отношение к разгибателям и ладьевидно-полулунной связке.",
 "Яркий сигнал на T2 сам по себе не доказывает кистозную природу образования.");
group("deq", "hand",
 "Де Кервен или синдром перекрёста",
 "Найдите эпицентр отёка. При де Кервене он расположен у шиловидного отростка лучевой кости в I канале, при проксимальном перекрёсте — выше, в месте пересечения сухожилий I и II каналов.",
 "Проксимальный перекрёст может не попасть в стандартное поле обзора запястья.");
group("v22-120", "hand",
 "Теносиновит VI канала или нестабильность сухожилия",
 "Проверьте сухожилие локтевого разгибателя кисти, его влагалище и удерживающую оболочку в борозде локтевой кости. Уточните ротацию предплечья.",
 "При супинации возможно физиологическое смещение. Для оценки воспроизводимого щелчка информативно динамическое УЗИ.");
group("v22-121", "hand",
 "Дефект хряща или частичный объём",
 "Оцените дно дефекта на тонком срезе перпендикулярно поверхности ладьевидной ямки. Подтвердите контакт жидкости с субхондральной пластинкой в смежной плоскости.",
 "В запястье слой хряща тонкий. Субхондральный отёк не позволяет определить глубину дефекта.");
group("morton v22-122", "foot",
 "Неврома Мортона или межплюсневый бурсит",
 "На короткой оси найдите глубокую поперечную плюсневую связку. Ищите солидный узел по ходу нерва с подошвенной стороны и жидкость в сумке с тыльной стороны.",
 "Бурсит и неврома могут сосуществовать. Измеряйте солидный компонент отдельно от жидкости.");
group("v22-125 foot-olt", "foot",
 "Фрагмент на месте или со смещением",
 "Проследите хрящ, субхондральную пластинку и контур ложа. При отделении уточните положение фрагмента, осмотрите передний и задний завороты.",
 "Выраженный отёк не доказывает смещения. Для Hepple IV покажите смещённый фрагмент.");
group("v22-130 foot-lat", "foot",
 "Частичный или полный разрыв латеральных связок",
 "Проследите каждую связку от начала до прикрепления, при необходимости на косых срезах. Покажите сохранный пучок или дефект всей толщины с расхождением концов.",
 "Невизуализация косо идущей пяточно-малоберцовой связки на одном срезе не доказывает разрыв.");
group("foot-synd", "foot",
 "Повреждение синдесмоза или латеральных связок",
 "На аксиальных срезах разделите переднюю нижнюю межберцовую и переднюю таранно-малоберцовую связки по дистальному прикреплению. Проверьте межкостную и заднюю межберцовую связки.",
 "Повреждения могут сочетаться. По МРТ без нагрузки нельзя надёжно оценить динамическую нестабильность.");
group("foot-del", "foot",
 "Нормальная исчерченность или разрыв дельтовидной связки",
 "Раздельно проследите поверхностные и глубокие волокна на корональных и аксиальных срезах. Ищите жидкостный дефект и нарушение непрерывности.",
 "Промежутки с жиром между глубокими пучками и отёк вокруг связки не равнозначны разрыву.");
group("foot-spring", "foot",
 "Разрыв spring-связки или патология соседнего сухожилия",
 "Проследите верхнемедиальный пучок от опоры таранной кости до ладьевидной, отдельно от сухожилия задней большеберцовой мышцы. Оцените положение головки таранной кости.",
 "Поражения нередко сочетаются. Не переносите дефект одной структуры на другую.");
group("foot-sinus", "foot",
 "Изменения в пазухе предплюсны или костный конфликт",
 "Проверьте связки и жировую клетчатку пазухи, взаимное положение костей заднего отдела и парный субхондральный отёк у зон контакта.",
 "Снижение сигнала жира в пазухе неспецифично. Сопоставьте с локализацией боли и осью стопы под нагрузкой.");
group("foot-ach v22-131", "foot",
 "Тендинопатия или разрыв ахиллова сухожилия",
 "На сагиттальных и аксиальных срезах проследите остаточные волокна. При полном разрыве измерьте диастаз и укажите положение стопы.",
 "Тонкое сухожилие подошвенной мышцы может пересекать зону полного разрыва и имитировать сохранный пучок.");
group("foot-per", "foot",
 "Продольный разрыв или добавочное малоберцовое сухожилие",
 "Проследите обе части сухожилия короткой малоберцовой мышцы за лодыжкой, их отношение к длинной малоберцовой мышце и дистальное прикрепление. У добавочного сухожилия ищите отдельное брюшко.",
 "Уплощённая форма короткого сухожилия и повышение сигнала на коротком TE могут быть физиологическими.");
group("foot-tib", "foot",
 "Тендинопатия или продольный разрыв",
 "Проверьте сухожилие задней большеберцовой мышцы за лодыжкой и до бугристости ладьевидной кости. Подтвердите жидкостную щель на протяжённом участке и в другой плоскости.",
 "Нормальное веерообразное разделение дистальных волокон и эффект магического угла могут имитировать расщепление.");
group("foot-ant", "foot",
 "Разрыв сухожилия передней большеберцовой мышцы или вариант прикрепления сухожилия",
 "Проследите сухожилие под удерживателями до медиальной клиновидной кости и основания I плюсневой кости. Ищите проксимальную культю и диастаз.",
 "Раздельные дистальные пучки могут быть нормой. Сохранное тыльное сгибание за счёт разгибателей пальцев не исключает разрыва.");
group("foot-coal", "foot",
 "Коалиция или дегенеративная перестройка",
 "Ищите костный мостик с непрерывным костным мозгом либо аномально сближенные и деформированные фасетки с промежуточной тканью. Уточните локализацию в двух плоскостях.",
 "При некостной коалиции суставная щель может прослеживаться. Реактивный отёк неспецифичен.");
group("foot-imp", "foot",
 "Задний импинджмент или бессимптомная треугольная кость",
 "Оцените отёк по обе стороны синхондроза, синовит задних заворотов и влагалище длинного сгибателя большого пальца. Уточните связь боли с подошвенным сгибанием.",
 "Наличие треугольной кости без сопутствующих изменений не объясняет симптомы автоматически.");
group("foot-mass", "lipo",
 "Подошвенный фиброматоз или неопределённый узел",
 "Определите, исходит ли узел из подошвенного апоневроза. Оцените фасциальное распространение, структуру, усиление и отношение к нервам и сосудам.",
 "Малый размер и ровные контуры не исключают злокачественность. При нетипичной картине не присваивайте гистологический диагноз по МРТ.");
group("foot-fas", "foot",
 "Фасциопатия или разрыв апоневроза",
 "Проследите центральный пучок от пяточного бугра. При утолщении отличайте сохранную волокнистую структуру от локального жидкостного дефекта и ретракции.",
 "Перифасциальный отёк и энтезофит встречаются без разрыва. Учитывайте острое начало боли.");
group("foot-bursa", "foot",
 "Ретрокальканеальный или подкожный бурсит",
 "На сагиттальном срезе локализуйте жидкость относительно ахиллова сухожилия. Глубокая сумка лежит между сухожилием и пяточной костью, поверхностная — под кожей.",
 "Небольшое количество жидкости в глубокой сумке возможно в норме. Для синдрома Хаглунда оцените также энтезис и костный контур.");
group("@ain", "ain",
 "Передний межкостный нерв или проксимальное поражение срединного нерва",
 "Оцените квадратный пронатор, длинный сгибатель большого пальца и лучевую часть глубокого сгибателя пальцев. Проверьте, вовлечены ли круглый пронатор и поверхностный сгибатель пальцев.",
 "Распределение денервации указывает на поражённые волокна, но не доказывает локальную механическую компрессию ветви.");
group("@radial", "tfcc",
 "Лучевой отрыв ТФХК или центральная перфорация",
 "Проследите прикрепление диска к краю сигмовидной вырезки лучевой кости. При центральной перфорации между дефектом и костью остаётся ободок диска.",
 "Расположение дефекта ближе к лучевой стороне ещё не означает отрыва. Оцените костный край и лучелоктевые связки.");
group("@distal", "tfcc",
 "Дистальный отрыв или повреждение самого диска",
 "Проследите ладонные локтезапястные связки до полулунной и трёхгранной костей. Отдельно оцените волокна, отёк и отрывной фрагмент у каждого прикрепления.",
 "Сохранный диск не исключает повреждения связок. Укажите пострадавшую связку и уровень дефекта.");
group("@mrf", "mrf",
 "Глубина инвазии или расстояние до фасции",
 "Измерьте выход опухоли за наружный контур мышечного слоя и отдельно кратчайшее расстояние от опухолевой ткани до мезоректальной фасции. Укажите, какой компонент ближе всего к фасции.",
 "Большая глубина экстрамуральной инвазии не равнозначна вовлечению фасции. Проверьте уровень опухоли и толщину мезоректума.");

group("v221-fragment", "v221-disc",
 "Дисковый материал или послеоперационная ткань",
 "Неусиливающийся центр отграниченного фрагмента среди диффузно усиливающейся ткани говорит в пользу дискового материала.",
 "Без данных об исходе операции и бессимптомном интервале нельзя уверенно называть грыжу рецидивной.");
group("v221-scar", "v221-disc",
 "Рубец или рецидив грыжи",
 "Рубец обычно усиливается диффузно, у фрагмента диска возможно тонкое периферическое усиление.",
 "На отсроченных сериях контраст может проникать в дисковый материал. Оценивать прежде всего ранние серии.");
group("v221-infra", "v221-sup",
 "Денервация или разрыв манжеты",
 "Сохранность сухожилия и надостной мышцы помогает локализовать возможное поражение нерва дистальнее ветви к надостной мышце.",
 "Изолированная атрофия сама по себе не доказывает текущую компрессию нерва.");
group("v221-head", "v221-head",
 "Перелом или остеонекроз",
 "При остеонекрозе ищут географически очерченный сегмент с извилистым ободком и сохранённым жиром в центре.",
 "Один лишь отёк костного мозга не позволяет диагностировать перелом.");
group("v221-kien", "v221-kien",
 "Болезнь Кинбека или локтезапястная импакция",
 "Для импакции типичнее изменения с локтевой стороны полулунной кости, в трёхгранной кости и центральной части ТФХК.",
 "Изолированное снижение сигнала на T1 неспецифично. Стадию уточняют с учётом геометрии запястья.");
group("v221-zip", "v221-zip",
 "Разрыв или прикрепление связки Врисберга",
 "При ZIP вертикальная щель продолжается латеральнее прикрепления менискофеморальной связки в задний рог мениска.",
 "Короткую щель между связкой и мениском проверять на последовательных срезах во второй плоскости.");
group("v221-bcg", "v221-bcg",
 "Гранулематозное воспаление или опухоль",
 "Сопоставить двусторонние изменения с исходной МРТ до инстилляций и сроками БЦЖ-терапии.",
 "Снижение ИКД и раннее усиление возможны при обоих процессах. Для гранулематозного воспаления некроз не обязателен.");
group("v221-torsion", "v221-torsion",
 "Перекрут или геморрагическая киста",
 "Закрученная сосудистая ножка и диффузный отёк стромы имеют большее значение, чем содержимое отдельной кисты.",
 "Сохранённое контрастирование части стромы не исключает перекрута.");
group("v221-roots", "v221-roots",
 "Контакт с корешком или его вовлечение",
 "Асимметричное утолщение корешка и изменение его структуры повышают подозрение на поражение нерва.",
 "Отсутствие видимой жировой прослойки само по себе не доказывает интраневральное распространение.");
group("v221-psc", "v221-psc",
 "Первичный или вторичный процесс",
 "Многоуровневость изменений требует сопоставления с анамнезом ишемического повреждения, операций и инфекций.",
 "Проекционные реконструкции могут имитировать стриктуры. Подтвердить их по исходным тонким срезам.");
group("v221-lr5", "v221-li2",
 "LR-5 или мишеневидное образование",
 "Для этого примера существенны популяция высокого риска, размер узла, неободковое гиперусиление и непериферическое вымывание.",
 "Гипоинтенсивность только в гепатобилиарную фазу не равнозначна вымыванию.");
group("v221-recurrence", "v221-rect",
 "Рецидив или стабильный рубец",
 "В пользу рецидива говорит появление нового узла при сравнении с первым послеоперационным исследованием.",
 "Короткий интервал после операции сам по себе не позволяет отличить рецидив от остаточной опухоли.");
group("v221-rect", "v221-rect",
 "Рубец или местный рецидив",
 "Нарастающий узловой компонент промежуточного сигнала на T2 с ограничением диффузии подозрителен на рецидив.",
 "Малый объём опухоли и муцинозный компонент могут снижать информативность DWI. Сравнить с предыдущей МРТ.");
group("v221-hydro", "v221-hydro",
 "Интерстициальный отёк или микроангиопатия",
 "Появление перивентрикулярных изменений одновременно с нарастанием вентрикуломегалии поддерживает ликворный механизм.",
 "Изолированный перивентрикулярный гиперинтенсивный сигнал на FLAIR неспецифичен.");
group("v221-perioptic", "v221-orb",
 "Периневрит или неврит",
 "На T1 FS после контрастирования в двух плоскостях уточнить, усиливаются оболочки или вещество зрительного нерва.",
 "Усиление оболочек бывает и при опухолевой инфильтрации. Учитывать темп снижения зрения.");
group("v221-sheath", "v221-sheath",
 "Менингиома или периневрит",
 "За опухоль говорят фокальный объёмный компонент и медленное безболезненное прогрессирование симптомов.",
 "Симптом трамвайных рельсов не специфичен для менингиомы.");
group("v221-ccf", "v221-ccf",
 "Соустье или венозный застой",
 "Раннее артериальное заполнение венозных структур указывает на шунтирование.",
 "По одному диаметру вены нельзя установить тип соустья и пути венозного оттока.");
group("v221-gout", "v221-cuff",
 "Goutallier II или III",
 "При II степени мышечной ткани больше, чем жира, при III их доли сопоставимы.",
 "Уменьшение объёма и жировую инфильтрацию оценивать раздельно.");
group("v221-ac", "v221-ac",
 "Остеолиз или артроз АКС",
 "Преобладание резорбции со стороны ключицы и расширение щели отличают этот вариант от типичного артроза с остеофитами.",
 "Изолированный отёк дистального конца ключицы недостаточен для вывода об остеолизе.");
group("v221-pron", "v221-pron",
 "Синдром пронатора или переднего межкостного нерва",
 "Вовлечение лучевого сгибателя запястья выходит за пределы иннервации переднего межкостного нерва.",
 "Повышенный сигнал нерва оценивать вместе с изменением калибра и распределением мышечного отёка.");
group("v221-snac", "v221-wrist",
 "SNAC или SLAC",
 "Для SNAC определяющим признаком служит несращение ладьевидной кости, для SLAC — хроническая ладьевидно-полулунная нестабильность.",
 "По одному распределению артроза различить эти варианты удаётся не всегда.");
group("v221-slac", "v221-wrist",
 "Связочная нестабильность или несращение",
 "Для SLAC важны состояние ладьевидно-полулунной связки и взаимное положение костей при целой ладьевидной кости.",
 "Оценить лучеполулунное и головчато-полулунное сочленения до определения распространённости артроза.");
group("v221-bucket", "v221-men",
 "Смещённый фрагмент или нормальная связка",
 "Фрагмент в вырезке следует проследить до мениска и найти соответствующий дефект его тела.",
 "Менискофеморальная связка также может создавать картину второй ЗКС.");
group("v221-tunnels", "v221-acl",
 "Импинджмент или разрыв трансплантата",
 "Учитывать положение отверстий обоих каналов, деформацию трансплантата у крыши вырезки и непрерывность его волокон.",
 "Повышение сигнала в период перестройки трансплантата само по себе не означает разрыв.");
group("v221-qual", "v221-dwi",
 "Артефакт или ограничение диффузии",
 "Деформация контуров на DWI относительно T2 и границы артефакта у прямой кишки помогают распознать искажение.",
 "Высокое качество T2 не компенсирует недиагностическую DWI в этом бесконтрастном исследовании.");
group("v221-prostatitis", "v221-focal",
 "Очаговый простатит или опухоль",
 "Фокальное воспаление может сочетать выраженное ограничение диффузии и раннее усиление. Полезно сравнение с предыдущей МРТ.",
 "Вероятность воспаления сама по себе не основание для понижения категории подозрительного очага.");
group("v221-testis", "v221-testis",
 "Инфаркт или гиповаскулярная опухоль",
 "Клиновидная форма, отсутствие внутренней перфузии и последующее уменьшение очага поддерживают диагноз инфаркта.",
 "На одном исследовании отсутствие усиления не исключает опухоль с некрозом.");
group("v221-sbo", "v221-sb2",
 "Механическая непроходимость или парез",
 "Локальная смена калибра с декомпрессией дистальных петель поддерживает механическую обструкцию.",
 "Без оценки стенки и брыжейки нельзя исключить ишемию. Проверить наличие второй точки перехода.");
group("v221-won", "v221-pan",
 "Отграниченный некроз или псевдокиста",
 "После некротизирующего панкреатита искать внутри сформированной капсулы нежидкостный некротический компонент.",
 "По одному сроку и наличию капсулы назвать скопление псевдокистой нельзя. Отсутствие газа не исключает инфицирование.");
group("v221-gb", "v221-gb",
 "Аденомиоматоз или опухоль",
 "Цепочка интрамуральных жидкостных полостей соответствует расширенным синусам Рокитанского — Ашоффа.",
 "При неровности наружного контура или солидном компоненте требуется отдельная оценка подозрительной зоны.");
group("v221-lrm", "v221-li2",
 "LR-M или типичный ГЦР",
 "Ободковое артериальное гиперусиление и отсроченное центральное усиление формируют мишеневидный паттерн.",
 "Категория LR-M не определяет гистологический тип опухоли и не исключает атипичный ГЦР.");
group("v221-node", "v221-breast",
 "Реактивный узел или метастатическое поражение",
 "Фокальное выбухание коры и изменение жировых ворот важнее изолированного увеличения длинной оси узла.",
 "Учесть недавнюю вакцинацию и воспаление. По МРТ метастатическая природа не доказана.");
group("v221-ach", "v221-ach",
 "Частичный разрыв или тендинопатия",
 "При частичном разрыве часть волокон прерывается, а остальные волокна прослеживаются до пяточной кости.",
 "Неоднородность и утолщение сухожилия без дефекта волокон не доказывают разрыв.");
group("v221-pf", "v221-pf",
 "Разрыв или выраженная фасциопатия",
 "Подтвердить прерывание пучка в двух плоскостях и уточнить, какие волокна сохраняют непрерывность.",
 "Разрыв одного пучка не равнозначен полному разрыву всей фасции.");
group("v221-tal", "v221-tal",
 "Инфаркт кости или линия перелома",
 "Географическую зону с извилистой границей оценить отдельно от линейного дефекта трабекулярной структуры.",
 "Проверить субхондральную пластинку и контур блока. Не каждую линию в таранной кости объясняет остеонекроз.");
group("v221-marrow", "v221-marrow",
 "Замещение или реконверсия костного мозга",
 "При сохранении микроскопического жира в красном костном мозге сигнал обычно снижается в противофазе.",
 "Отсутствие снижения сигнала в противофазе не доказывает метастатическое поражение.");
group("v221-pnst", "v221-pnst",
 "Шваннома или нейрофиброма",
 "Эксцентричный рост с оттеснением пучков чаще характерен для шванномы, центральное включение пучков в узел — для нейрофибромы.",
 "Чёткие контуры не гарантируют доброкачественность. Учитывать темп роста, боль и неврологический дефицит.");
group("v221-plexus", "v221-shoulder",
 "Невралгическая амиотрофия или локальная компрессия",
 "Поражение дельтовидной мышцы не объясняется изолированной невропатией надлопаточного нерва.",
 "Распределение отёка не исключает поражения корешков C5–C6. Нужна клинико-электрофизиологическая корреляция.");
group("v221-fist", "v221-fist",
 "Фиброз или сохраняющийся активный ход",
 "Сопоставить с исходной картой свища, отдельно проверить внутреннее отверстие и межсфинктерный компонент.",
 "В ранние сроки после вмешательства отёк и грануляции могут имитировать сохраняющийся свищ.");
group("v221-bleed", "v221-adn2",
 "Гематома или кровоизлияние в опухоль",
 "Усиливающийся узел на субтракции либо отсутствие уменьшения образования в динамике требуют исключения опухоли.",
 "Высокий исходный сигнал крови на T1 может скрыть усиление. Сверить совмещение серий.");
group("v221-pheo", "v221-adn2",
 "Феохромоцитома или другая опухоль с кровоизлиянием",
 "Контрастирующийся тканевый компонент отличает этот вариант от простой гематомы, но не определяет тип опухоли.",
 "До инвазивных манипуляций необходимо биохимически исключить феохромоцитому.");

group("v221-neck", "v221-neck",
 "Недостаточностный или опухолевый перелом",
 "Сопоставить ход линии на T1 с распределением отёка на STIR, оценить наличие очага костной деструкции и мягкотканного компонента.",
 "Сам факт лучевой терапии не исключает метастатического поражения.");
group("v221-angle", "v221-angle",
 "Гидроцефалия или заместительная вентрикуломегалия",
 "Оценить соотношение размеров сильвиевых щелей и борозд высокой конвекситальной поверхности.",
 "Значение угла зависит от плоскости реконструкции. Изолированное измерение не устанавливает диагноз.");
group("v221-optic", "v221-optic",
 "Неврит или периневрит",
 "На постконтрастных T1 с жироподавлением различают усиление самого нерва и усиление вдоль его оболочек.",
 "По серии T2 нельзя судить о наличии контрастного усиления.");
group("v221-track", "v221-track",
 "On-track или off-track",
 "Сопоставить ширину дорожки с суммой ширины дефекта головки и ширины костного мостика до прикрепления манжеты.",
 "Ширина самого дефекта Хилла–Сакса не равна интервалу Хилла–Сакса.");
group("v221-tfcc", "v221-tfcc",
 "Сосудистая прослойка или отрыв",
 "Проследить глубокие волокна до ямки головки локтевой кости на смежных срезах. Оценить наличие дефекта с сигналом жидкости.",
 "Промежуточный сигнал между интактными пучками не следует принимать за разрыв.");
group("v221-psad", "v221-psad",
 "Объём железы и оценка риска",
 "Разделить концентрацию общего ПСА на объём всей железы в см³, включая переходную и периферическую зоны.",
 "Плотность ПСА не определяет категорию отдельного очага и не исключает рак.");
group("v221-epe", "v221-epe",
 "Контакт или видимый выход опухоли",
 "Оценить непрерывность контура, определяемую за его пределами ткань и отношение опухоли к сосудисто-нервному пучку.",
 "Протяжённость контакта сама по себе не доказывает макроскопическую инвазию.");
group("v221-rr", "v221-rr",
 "Рецидив или постлучевые изменения",
 "Сопоставить локализацию очага на DWI, картах ИКД и ранних фазах контрастирования с картой исходной опухоли.",
 "После облучения оценивают сохранённую железу. Критерии для ложа после простатэктомии отличаются.");
group("v221-kid", "v221-kid",
 "Кровь или усиливающийся узел",
 "Проверить однородность содержимого на нативной T1 FS и отсутствие усиливающегося компонента по субтракционным изображениям.",
 "Смещение почки между фазами создаёт ложное краевое усиление. Неоднородное содержимое требует отдельной оценки.");
group("v221-nodes", "v221-nodes",
 "Реактивный узел или метастатическое поражение",
 "Оценить короткую ось, округлость, неоднородность сигнала и неровность контура узла в совокупности.",
 "Признаки первичного стадирования нельзя автоматически переносить на оценку после неоадъювантного лечения.");

// Keep the tile in the key. A composite figure can illustrate several different topics.
const figures=new Map([
 ["frame22:spine6/op5.jpg::0", "v22-65"],
 ["frame22:spine6/op5.jpg::1", "v22-65"],
 ["frame22:spine6/op5.jpg::2", "v22-65"],
 ["frame22:spine6/op5.jpg::3", "v22-65"],
 ["frame22:spine6/op12.jpg::0", "v22-65"],
 ["frame22:spine6/op12.jpg::1", "v22-65"],
 ["frame22:spine6/op12.jpg::2", "v22-65"],
 ["frame22:brain-images/ax-044.jpg::0", "wm"],
 ["frame22:neuro288/dwmh2.png::0", "wm"],
 ["frame22:neuro288/pvh3.png::0", "wm"],
 ["frame22:demy286/ms-pv.png::0", "wm"],
 ["frame22:brain-images/ax-057.jpg::0", "vent"],
 ["frame22:neuro288/nph.png::0", "vent"],
 ["frame22:neuro288/exvacuo.png::0", "vent"],
 ["frame22:neuro288/aqueduct1.png::0", "vent"],
 ["frame22:brain-images/cor-025.jpg::0:II · Зрительный нерв", "optic"],
 ["frame22:optic-cases/neuritis.png::0", "optic"],
 ["frame22:optic-cases/neuritis.png::1", "optic"],
 ["frame22:optic-cases/neuritis.png::2", "optic"],
 ["frame22:optic-cases/neuritis.png::3", "optic"],
 ["frame22:optic-cases/neuritis.png::4", "optic"],
 ["frame22:optic-cases/neuritis.png::5", "optic"],
 ["frame22:optic-cases/mog.jpg::0", "optic"],
 ["frame22:optic-cases/mog.jpg::1", "optic"],
 ["frame22:optic-cases/mog.jpg::2", "optic"],
 ["frame22:optic-cases/mog.jpg::3", "optic"],
 ["frame22:brain-images/cor-025.jpg::0:Мышечный конус", "orb"],
 ["frame22:orbit-vascular-cases/cvm.jpg::0", "orb"],
 ["frame22:orbit-vascular-cases/cvm.jpg::1", "orb"],
 ["frame22:orbit-vascular-cases/cvm.jpg::2", "orb"],
 ["frame22:orbit-vascular-cases/cvm.jpg::3", "orb"],
 ["frame22:orbit-vascular-cases/cvm.jpg::4", "orb"],
 ["frame22:orbit-vascular-cases/cvm.jpg::5", "orb"],
 ["frame22:orbit-tumor-cases/schwannoma.jpg::0", "orb"],
 ["frame22:orbit-tumor-cases/schwannoma.jpg::1", "orb"],
 ["frame22:orbit-tumor-cases/schwannoma.jpg::2", "orb"],
 ["frame22:orbit-tumor-cases/malt.png::0", "dac"],
 ["frame22:orbit-tumor-cases/malt.png::1", "dac"],
 ["frame22:orbit-tumor-cases/malt.png::2", "dac"],
 ["frame22:orbit-tumor-cases/malt.png::3", "dac"],
 ["frame22:shoulder-mri-source/b6d5ed8f3ea27db561af816db27be04b12e27c8a85cacd5d8f8f87d951a39f05.jpg::0", "labrum"],
 ["frame22:shoulder380/bankart-native.webp::0", "labrum"],
 ["frame22:shoulder380/hill.jpg::0", "labrum"],
 ["frame22:shoulder-mri-source/8db4d71990b86d48c615660eaca1a691c4f4454a9b5e1d00718fc95b8cdd3e09.jpg::0", "supra"],
 ["frame22:shoulder-stage11/notch-cyst-t2.jpg::0", "supra"],
 ["frame22:shoulder321/nerve-1.jpg::0", "supra"],
 ["frame22:shoulder-nerve-mri/fig9.png::0", "@ax"],
 ["frame22:wrist-images/pd-ax-036.jpg::0", "central"],
 ["frame22:wrist-comparisons/borstel-fig11.jpg::0", "central"],
 ["frame22:wrist-comparisons/borstel-fig11.jpg::1", "central"],
 ["frame22:wrist-comparisons/borstel-fig11.jpg::2", "central"],
 ["frame22:wrist-comparisons/radial-avulsion.webp::0", "@radial"],
 ["frame22:wrist-images/pd-ax-040.jpg::0", "sl"],
 ["frame22:wrist-comparisons/sl-tilt.jpg::0", "sl"],
 ["frame22:wrist-comparisons/sl-tilt.jpg::1", "sl"],
 ["frame22:wrist-comparisons/sl-tilt.jpg::2", "sl"],
 ["frame22:wrist-comparisons/distal-avulsion.png::0", "@distal"],
 ["frame22:wrist-comparisons/distal-avulsion.png::1", "@distal"],
 ["frame22:wrist-comparisons/distal-avulsion.png::2", "@distal"],
 ["frame22:wrist-comparisons/distal-avulsion.png::3", "@distal"],
 ["frame22:knee-mri-source/66457507966d7a3630458db1ba98652ce3582ecb5c6b7b80027edfa30658a18b.jpg::0", "sif"],
 ["frame22:stress269/knee-fig4-a.png::0", "sif"],
 ["frame22:stress269/on-fig17-a.png::0", "sif"],
 ["frame22:knee-mri-source/fb31794a1d55db8e50420015be033b0f13b839f93e2282591a490da26a3dfc5f.jpg::0", "ramp"],
 ["frame22:meniscus266/ssr-fig5-a.jpg::0", "ramp"],
 ["frame22:knee-zip/zip-sag-a.webp::0", "meniscus-zip-lateral"],
 ["frame22:knee-mri-source/aed2148d39c20c61bbeac23cc5407b6c147fcd5b3f8e3209aabda39530250caf.jpg::0", "cart"],
 ["frame22:chondral326/tomo2024-4-pdf.jpeg::1", "cart"],
 ["frame22:chondral326/tomo2024-4-pdf.jpeg::2", "cart"],
 ["frame22:chondral326/tomo2024-4-pdf.jpeg::3", "cart"],
 ["frame22:male-pelvis-mri-images/ax-023.jpg::0", "pi"],
 ["frame22:prostate-stage4/esur-1.jpg::0", "pi"],
 ["frame22:prostate-stage4/esur-6.jpg::0", "pi"],
 ["frame22:prostate-stage4/hamm-5.jpg::0", "pi"],
 ["frame22:male-pelvis-mri-images/ax-019.jpg::0", "rr"],
 ["frame22:prostate-stage5/rp-scar-1.jpg::0", "rr"],
 ["frame22:prostate338/pirr-6-5.jpg::0", "rr"],
 ["frame22:prostate-stage5/rt-after-1.jpg::0", "@rt"],
 ["frame22:prostate338/pirr-3-6.jpg::0", "@rt"],
 ["frame22:female-pelvis-mri-images/630-contraste_-0034.jpg::0", "myo"],
 ["frame22:myoma-stage7/esur3.jpg::0", "myo"],
 ["frame22:myoma-stage7/esur4.jpg::2", "myo"],
 ["frame22:myoma-stage7/umd-fig5.png::3", "myo"],
 ["frame22:female-pelvis-mri-images/629-contraste_-0005.jpg::0", "ov"],
 ["frame22:ovary280/endo-D.jpg::0", "ov"],
 ["frame22:ovary-stage4/elged2.jpg::0", "ov"],
 ["frame22:ovary280/mucinous-C.jpg::0", "v22-25"],
 ["frame22:foot-mri-source/831b431ecae1523aba9c18a998510fcc40b975c9ef166c3cb48b9edd7bc1d095.jpg::0", "foot-lat"],
 ["frame22:ankle-console/ligaments-9.jpg::2", "foot-lat"],
 ["frame22:ankle-console/ligaments-7.jpg::2", "foot-lat"],
 ["frame22:foot-mri-source/980306654f41c2f5f6d15e2910f4eaf68bb16817efdc4bcd43b0c0d3b7080fd7.jpg::0", "v22-125"],
 ["frame22:hepple276/rungprai-2.jpg::0", "v22-125"],
 ["frame22:hepple276/rungprai-2.jpg::2", "v22-125"],
 ["frame22:hepple276/rungprai-2.jpg::4", "v22-125"],
 ["frame22:breast-bpe/bpe-mild.webp::0", "bpe"],
 ["frame22:breast-real/fibroadenoma-dce.webp::0", "mass"],
 ["frame22:breast-real/invasive-mass-dce.webp::0", "mass"],
 ["frame22:breast-real/segmental-dcis-post.webp::0", "nme"],
 ["frame22:breast-real/clumped-ilc-sub.webp::0", "nme"],
 ["frame22:breast-real/linear-inflammation-sub.webp::0", "nme"],
 ["frame22:temporal-bone/iac-fiesta-ax.jpg::0", "vest"],
 ["frame22:neuro300/koos-0.jpg::0", "vest"],
 ["frame22:neuro300/koos-2.jpg::0", "vest"],
 ["frame22:spine-mri-source/fed56c7b31e52d18e4d60243075ed9a88830b54a66f3582152963ef25e7686e5.jpg::0", "disc"],
 ["frame22:spine6/zones.jpg::0", "disc"],
 ["frame22:spine6/zones.jpg::1", "disc"],
 ["frame22:spine6/zones.jpg::2", "disc"],
 ["frame22:spine6/29.jpg::0", "sten"],
 ["frame22:spine-mri-source/d2bfbfb5b934a4d9042c08ec7fe2d17d5175949a28d6a1207584ea0f0853c49b.jpg::0", "modic"],
 ["frame22:spine246/infection-5.png::0", "modic"],
 ["frame22:spine246/infection-5.png::1", "modic"],
 ["frame22:spine246/infection-1.png::0", "modic"],
 ["frame22:spine246/infection-1.png::1", "modic"],
 ["frame22:spine246/infection-1.png::2", "modic"],
 ["frame22:face-neck-mri-source/e0139437cb4f553fb0418ba2ed01a007fc26888d77afe7c4ba6808e383ec79a3.jpg::0", "gland"],
 ["frame22:face-neck-mri-source/bc08ba5eae68495cdf9f5b49711c578c1c17305acb176deb03edcb3c2e51f152.jpg::0", "gland"],
 ["frame22:evidence21/pleo.jpg::0", "gland"],
 ["frame22:evidence21/war.jpg::0", "gland"],
 ["frame22:evidence21/pleo-adc.jpg::0", "gland"],
 ["frame22:evidence21/war-adc.jpg::0", "gland"],
 ["frame22:face-neck-mri-source/1458244d68aaf9c662013a58dc7284b8447fe2d28d48cccd53bbc9e61d291621.jpg::0", "neck"],
 ["frame22:face-neck-mri-source/c61e4a85ff17c442e1b8c59b04e2ed36ae45f2cb67dde0d1e726f1ced7bea19e.jpg::0", "neck"],
 ["frame22:evidence21/node0.jpg::0", "neck"],
 ["frame22:evidence21/cyst0.jpg::0", "neck"],
 ["frame22:evidence21/node1.jpg::0", "neck"],
 ["frame22:evidence21/cyst1.jpg::0", "neck"],
 ["frame22:evidence21/node2.jpg::0", "neck"],
 ["frame22:evidence21/cyst2.jpg::0", "neck"],
 ["frame22:elbow-images/pd-ax1-017.jpg::0", "ulnar"],
 ["frame22:elbow-nerves-synovium/cubital-axial.jpg::0", "ulnar"],
 ["frame22:elbow-nerves-synovium/pin-fs.jpg::0", "pin"],
 ["frame22:elbow-images/pd-ax2-012.jpg::0", "biceps"],
 ["frame22:elbow-tendons/biceps-tend-axial.jpg::0", "biceps"],
 ["frame22:elbow-tendons/biceps-full.jpg::0", "biceps"],
 ["frame22:elbow-tendons/biceps-full.jpg::1", "biceps"],
 ["frame22:hip-mri-source/c6399755725230d38c8935826cf8f28f06305b1a5c59fb094d5717a0953e7f98.jpg::0", "on"],
 ["frame22:hip275/mak-8.jpg::0", "on"],
 ["frame22:hip275/mak-8.jpg::1", "on"],
 ["frame22:hip275/mak-7.jpg::0", "on"],
 ["frame22:hip275/mak-7.jpg::1", "on"],
 ["frame22:hip275/mak-11.jpg::0", "on"],
 ["frame22:hip-mri-source/cac7f7aa30474aa07be05466517b6d5618888254b19f8d5ba3b2f1f78f7d9da9.jpg::0", "hip22-kumar1"],
 ["frame22:hip275/kumar-1.jpg::0", "hip22-kumar1"],
 ["frame22:hip275/kumar-1.jpg::1", "hip22-kumar1"],
 ["frame22:hip275/kumar-10.jpg::0", "obt"],
 ["frame22:hip275/kumar-10.jpg::1", "obt"],
 ["frame22:hip275/kumar-10.jpg::2", "obt"],
 ["frame22:hip275/kumar-10.jpg::3", "obt"],
 ["frame22:abd-mr1.webp:18:0", "renal"],
 ["frame22:renal-adrenal-mri/renal-cyst.jpg::0", "renal"],
 ["frame22:renal-adrenal-mri/renal-cyst.jpg::1", "renal"],
 ["frame22:renal-adrenal-mri/renal-cyst.jpg::2", "renal"],
 ["frame22:renal-adrenal-mri/renal-subtraction.jpg::0", "renal"],
 ["frame22:renal-adrenal-mri/renal-subtraction.jpg::1", "renal"],
 ["frame22:renal-adrenal-mri/renal-subtraction.jpg::2", "renal"],
 ["frame22:renal-adrenal-mri/renal-subtraction.jpg::3", "renal"],
 ["frame22:abd-mr1.webp:9:0", "liver"],
 ["frame22:liver-mri/hemangioma-t2.jpg::0", "liver"],
 ["frame22:liver-mri/hemangioma-t2.jpg::1", "liver"],
 ["frame22:liver-mri/hemangioma-t2.jpg::2", "liver"],
 ["frame22:liver-mri/hemangioma-t2.jpg::3", "liver"],
 ["frame22:abd-mr1.webp:12:0", "pancr"],
 ["frame22:pancreas-mri/pdac-head.jpg::0", "pancr"],
 ["frame22:pancreas-mri/pdac-head.jpg::1", "pancr"],
 ["frame22:pancreas-mri/pdac-head.jpg::2", "pancr"],
 ["frame22:pancreas-mri/pdac-head.jpg::3", "pancr"],
 ["frame22:retroperitoneum-imaging/anatomy-mr.jpg::0", "retro"],
 ["frame22:retroperitoneum-imaging/dedifferentiated.jpg::0", "lip"],
 ["frame22:retroperitoneum-imaging/dedifferentiated.jpg::1", "lip"],
 ["frame22:retroperitoneum-imaging/fibrosis-mr.jpg::0", "retro"],
 ["frame22:retroperitoneum-imaging/fibrosis-mr.jpg::1", "retro"],
 ["frame22:hip275/mak-6.jpg::0", "neckfx"],
 ["frame22:hip275/mak-6.jpg::1", "neckfx"],
 ["frame22:wrist-images/pd-ax-012.jpg::0", "v22-119"],
 ["frame22:wrist-comparisons/guyon-compression.webp::0", "v22-119"],
 ["frame22:wrist-comparisons/guyon-compression.webp::1", "v22-119"],
 ["frame22:wrist-comparisons/guyon-compression.webp::2", "v22-119"],
 ["frame22:evidence21/pin.jpg::0", "pin"],
 ["frame22:evidence21/pin.jpg::1", "pin"],
 ["frame22:evidence21/ain.jpg::0", "@ain"],
 ["frame22:evidence21/ain.jpg::1", "@ain"],
 ["frame22:evidence21/sup.jpg::0", "lip"],
 ["frame22:evidence21/alt-arm.jpg::0", "lip"],
 ["frame22:lower-limb-mri-source/58ca45e50ecb4b114b1e080e82bfd500b9e7d60c4ed101d15a7fde56e448d800.jpg::0", "peroneal"],
 ["frame22:knee272/chien-fig40.jpeg::0", "peroneal"],
 ["frame22:evidence21/obt.jpg::0", "obt"],
 ["frame22:evidence21/obt.jpg::1", "obt"],
 ["frame22:evidence21/obt.jpg::2", "obt"],
 ["frame22:evidence21/obt.jpg::3", "obt"],
 ["frame22:evidence21/glute.jpg::0", "lip"],
 ["frame22:evidence21/glute.jpg::1", "lip"],
 ["frame22:evidence21/alt-leg.jpg::0", "lip"],
 ["frame22:evidence21/alt-leg.jpg::1", "lip"],
 ["frame22:male-pelvis-mri-images/sag-001.jpg::0", "fist"],
 ["frame22:perianal-cases/aly-1.jpg::0", "fist"],
 ["frame22:perianal-cases/aly-1.jpg::1", "fist"],
 ["frame22:perianal-cases/aly-1.jpg::2", "fist"],
 ["frame22:perianal-cases/aly-1.jpg::3", "fist"],
 ["frame22:perianal-cases/aly-2.jpg::0", "absf"],
 ["frame22:perianal-cases/aly-2.jpg::1", "absf"],
 ["frame22:perianal-cases/aly-2.jpg::2", "absf"],
 ["frame22:male-pelvis-mri-images/sag-007.jpg::0", "rect"],
 ["frame22:rectal-cases/anatomy-01.jpg::0", "rect"],
 ["frame22:rectal-cases/anatomy-01.jpg::1", "rect"],
 ["frame22:rectal-cases/staging-13.png::0", "@mrf"],
 ["frame22:rectal-cases/staging-13.png::1", "@mrf"],
 ["frame22:infect287/abscess-gd.png::0", "abs"],
 ["frame22:infect287/gbm-gd.png::0", "abs"],
 ["frame22:davf/spine-a.webp::0", "sdavf"],
 ["frame22:davf/spine-b.webp::0", "sdavf"],
 ["frame22:wrist-comparisons/kienbock.jpg::0", "lunate"],
 ["frame22:wrist-comparisons/kienbock.jpg::1", "lunate"],
 ["frame22:wrist-comparisons/kienbock.jpg::2", "lunate"],
 ["frame22:wrist-comparisons/kienbock.jpg::3", "lunate"],
 ["frame22:wrist-comparisons/impaction-wear.jpg::0", "lunate"],
 ["frame22:uterine281/cc-6-a.jpg::0", "cc"],
 ["frame22:uterine281/cc-6-b.jpg::0", "cc"],
 ["frame22:evidence21/npc.jpg::0", "pharynx"],
 ["frame22:evidence21/npc.jpg::1", "pharynx"],
 ["frame22:evidence21/hyper.jpg::0", "pharynx"],
 ["frame22:evidence21/hyper.jpg::1", "pharynx"],
 ["frame22:evidence21/v2.jpg::0", "pharynx"],
 ["frame22:evidence21/v2.jpg::1", "pharynx"],
 ["frame22:evidence21/v2.jpg::2", "pharynx"],
 ["frame22:evidence21/v2.jpg::3", "pharynx"],
 ["frame22:evidence21/tongue.jpg::0", "tongue"],
 ["frame22:evidence21/tongue.jpg::1", "tongue"],
 ["frame22:evidence21/tongue.jpg::2", "tongue"],
 ["frame22:evidence21/tongue.jpg::3", "tongue"],
 ["frame22:evidence21/morel.jpg::0", "mov"],
 ["frame22:evidence21/morel.jpg::1", "mov"],
 ["frame22:evidence21/ham.jpg::0", "ham"],
 ["frame22:evidence21/ham.jpg::1", "ham"],
 ["frame22:evidence21/ham.jpg::2", "ham"],
 ["frame22:evidence21/ham.jpg::3", "ham"],
 ["frame22:evidence21/ham.jpg::4", "ham"],
 ["frame22:evidence21/ham.jpg::5", "ham"],
]);

export function differentialFor(id,title){
 if(typeof id!=='string')return;
 if(id.startsWith('frame22:')){
  // The same coronal reference slice is used for both nerve and orbital mass localisation.
  const key=id.startsWith('frame22:brain-images/cor-025.jpg:')?id+':'+title:id;
  return byExample.get(figures.get(key));
 }
 return byExample.get(id);
}

export function appendDifferential(host,id,title){
 const row=differentialFor(id,title);
 if(!row)return;
 const node=(tag,text,css)=>{
  const el=document.createElement(tag);
  el.textContent=text;
  el.style.cssText=css;
  return el;
 };
 const box=document.createElement('details');
 box.dataset.differential=id;
 box.style.cssText='display:block;margin:8px 0;padding:0 10px;border:1px solid #40636d;border-radius:10px;background:#102832;color:#edf4f8;text-align:left;overflow-wrap:anywhere;white-space:normal;font:15px/1.45 system-ui';
 const summary=node('summary','Сравнить · '+row.title,'display:list-item;cursor:pointer;min-height:44px;box-sizing:border-box;padding:11px 0;border:none;background:transparent;white-space:normal;color:#a6e9db;font:600 15px/1.4 system-ui');
 const link=node('a','Публикация по теме ↗','display:inline-block;padding:11px 0;color:#aed8ff;text-decoration:underline;font:14px/1.55 system-ui');
 link.href=row.url;
 link.title=row.article;
 link.setAttribute('aria-label','Публикация по теме · '+row.article);
 const p='margin:3px 0 9px;color:inherit;font:inherit';
 box.append(summary,node('b','Как различить','color:#a6e9db'),node('p',row.sign,p),
  node('b','Ловушка','color:#ffcf98'),node('p',row.pitfall,p),link);
 host.append(box);
}
