/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export type ScienceFlagshipCategory = 'bilingual' | 'cer' | 'bell-ringers';

export interface ScienceFlagshipPack {
  id: string;
  packNumber: string;
  category: ScienceFlagshipCategory;
  categoryLabel: string;
  series: string;
  grade: string;
  title: string;
  topic: string;
  standards: string;
  pages: string;
  price: string;
  bundleTier: string;
  summary: string;
  coverUrl: string;
  storeUrl: string;
  brandCredit: string;
}

export const SCIENCE_FLAGSHIP_TPT_STORE_URL =
  'https://www.teacherspayteachers.com/Store/Unbroken-Learning-By-Cj-Green';

export const SCIENCE_FLAGSHIP_TPT_PACKS: ScienceFlagshipPack[] = [
  {
    "id": "UL_SB_01_Grade6_Cells_Thermal_Bilingual_ELL",
    "packNumber": "01",
    "category": "bilingual",
    "categoryLabel": "Bilingual EN/ES ELL",
    "series": "Set A — Bilingual EN/ES ELL Science",
    "grade": "Grade 6",
    "title": "Grade 6 Bilingual Science EN/ES: Cells, Organelles & Thermal Energy | ELL",
    "topic": "Cells, Organelles & Thermal Energy",
    "standards": "NGSS MS-LS1-2, MS-PS3-4  |  AzSS 6.L2U1.13, 6.P1U1.2",
    "pages": "16 (8 Full-Color + 8 B&W Copier)",
    "price": "$5.99",
    "bundleTier": "Included in Complete Middle School Bilingual EN/ES Science 6-Pack Mega Bundle ($27.99)",
    "summary": "Support your English Language Learners and Dual-Language science students without watering down rigor! This turnkey Grade 6 Bilingual English/Spanish Science Pack (Cells, Organelles & Thermal Energy) delivers authentic, idiomatic scientific Spanish side-by-side with clear scaffolded English across 16 Dual-Tone pages (8 Full-Color Digital/Projection + 8 Ink-Saving B&W Copier mirror pages).",
    "coverUrl": "/src/assets/images/tpt_science_flagship_01.jpg",
    "storeUrl": "https://www.teacherspayteachers.com/Store/Unbroken-Learning-By-Cj-Green",
    "brandCredit": "UNBROKEN LEARNING ▪ CJ GREEN & SANDRA GREEN"
  },
  {
    "id": "UL_SB_02_Grade6_SolarSystem_Weather_Bilingual_ELL",
    "packNumber": "02",
    "category": "bilingual",
    "categoryLabel": "Bilingual EN/ES ELL",
    "series": "Set A — Bilingual EN/ES ELL Science",
    "grade": "Grade 6",
    "title": "Grade 6 Bilingual Science EN/ES: Solar System, Gravity & Weather | ELL",
    "topic": "Solar System Scale, Gravity & Weather",
    "standards": "NGSS MS-ESS1-2, MS-ESS2-5  |  AzSS 6.E2U1.7, 6.E1U1.6",
    "pages": "16 (8 Full-Color + 8 B&W Copier)",
    "price": "$5.99",
    "bundleTier": "Included in Complete Middle School Bilingual EN/ES Science 6-Pack Mega Bundle ($27.99)",
    "summary": "Support your English Language Learners and Dual-Language science students without watering down rigor! This turnkey Grade 6 Bilingual English/Spanish Science Pack (Solar System Scale, Gravity & Weather) delivers authentic, idiomatic scientific Spanish side-by-side with clear scaffolded English across 16 Dual-Tone pages (8 Full-Color Digital/Projection + 8 Ink-Saving B&W Copier mirror pages).",
    "coverUrl": "/src/assets/images/tpt_science_flagship_02.jpg",
    "storeUrl": "https://www.teacherspayteachers.com/Store/Unbroken-Learning-By-Cj-Green",
    "brandCredit": "UNBROKEN LEARNING ▪ CJ GREEN & SANDRA GREEN"
  },
  {
    "id": "UL_SB_03_Grade7_PlateTectonics_Rocks_Bilingual_ELL",
    "packNumber": "03",
    "category": "bilingual",
    "categoryLabel": "Bilingual EN/ES ELL",
    "series": "Set A — Bilingual EN/ES ELL Science",
    "grade": "Grade 7",
    "title": "Grade 7 Bilingual Science EN/ES: Plate Tectonics & Rock Cycle | ELL",
    "topic": "Plate Tectonics, Rock Cycle & Earth Systems",
    "standards": "NGSS MS-ESS2-2, MS-ESS2-3  |  AzSS 7.E1U1.5, 7.E1U1.6",
    "pages": "16 (8 Full-Color + 8 B&W Copier)",
    "price": "$5.99",
    "bundleTier": "Included in Complete Middle School Bilingual EN/ES Science 6-Pack Mega Bundle ($27.99)",
    "summary": "Support your English Language Learners and Dual-Language science students without watering down rigor! This turnkey Grade 7 Bilingual English/Spanish Science Pack (Plate Tectonics, Rock Cycle & Earth Systems) delivers authentic, idiomatic scientific Spanish side-by-side with clear scaffolded English across 16 Dual-Tone pages (8 Full-Color Digital/Projection + 8 Ink-Saving B&W Copier mirror pages).",
    "coverUrl": "/src/assets/images/tpt_science_flagship_03.jpg",
    "storeUrl": "https://www.teacherspayteachers.com/Store/Unbroken-Learning-By-Cj-Green",
    "brandCredit": "UNBROKEN LEARNING ▪ CJ GREEN & SANDRA GREEN"
  },
  {
    "id": "UL_SB_04_Grade7_Forces_NewtonsLaws_Bilingual_ELL",
    "packNumber": "04",
    "category": "bilingual",
    "categoryLabel": "Bilingual EN/ES ELL",
    "series": "Set A — Bilingual EN/ES ELL Science",
    "grade": "Grade 7",
    "title": "Grade 7 Bilingual Science EN/ES: Forces, Motion & Newton's Laws | ELL",
    "topic": "Forces, Motion & Newton's Laws",
    "standards": "NGSS MS-PS2-1, MS-PS2-2  |  AzSS 7.P3U1.4",
    "pages": "16 (8 Full-Color + 8 B&W Copier)",
    "price": "$5.99",
    "bundleTier": "Included in Complete Middle School Bilingual EN/ES Science 6-Pack Mega Bundle ($27.99)",
    "summary": "Support your English Language Learners and Dual-Language science students without watering down rigor! This turnkey Grade 7 Bilingual English/Spanish Science Pack (Forces, Motion & Newton's Laws) delivers authentic, idiomatic scientific Spanish side-by-side with clear scaffolded English across 16 Dual-Tone pages (8 Full-Color Digital/Projection + 8 Ink-Saving B&W Copier mirror pages).",
    "coverUrl": "/src/assets/images/tpt_science_flagship_04.jpg",
    "storeUrl": "https://www.teacherspayteachers.com/Store/Unbroken-Learning-By-Cj-Green",
    "brandCredit": "UNBROKEN LEARNING ▪ CJ GREEN & SANDRA GREEN"
  },
  {
    "id": "UL_SB_05_Grade8_Genetics_Evolution_Bilingual_ELL",
    "packNumber": "05",
    "category": "bilingual",
    "categoryLabel": "Bilingual EN/ES ELL",
    "series": "Set A — Bilingual EN/ES ELL Science",
    "grade": "Grade 8",
    "title": "Grade 8 Bilingual Science EN/ES: Genetics, Punnett & Selection | ELL",
    "topic": "Genetics, Punnett Squares & Natural Selection",
    "standards": "NGSS MS-LS3-2, MS-LS4-4  |  AzSS 8.L3U1.9, 8.L4U1.11",
    "pages": "16 (8 Full-Color + 8 B&W Copier)",
    "price": "$5.99",
    "bundleTier": "Included in Complete Middle School Bilingual EN/ES Science 6-Pack Mega Bundle ($27.99)",
    "summary": "Support your English Language Learners and Dual-Language science students without watering down rigor! This turnkey Grade 8 Bilingual English/Spanish Science Pack (Genetics, Punnett Squares & Natural Selection) delivers authentic, idiomatic scientific Spanish side-by-side with clear scaffolded English across 16 Dual-Tone pages (8 Full-Color Digital/Projection + 8 Ink-Saving B&W Copier mirror pages).",
    "coverUrl": "/src/assets/images/tpt_science_flagship_05.jpg",
    "storeUrl": "https://www.teacherspayteachers.com/Store/Unbroken-Learning-By-Cj-Green",
    "brandCredit": "UNBROKEN LEARNING ▪ CJ GREEN & SANDRA GREEN"
  },
  {
    "id": "UL_SB_06_Grade8_Matter_ChemReactions_Bilingual_ELL",
    "packNumber": "06",
    "category": "bilingual",
    "categoryLabel": "Bilingual EN/ES ELL",
    "series": "Set A — Bilingual EN/ES ELL Science",
    "grade": "Grade 8",
    "title": "Grade 8 Bilingual Science EN/ES: Chemical Reactions & Mass | ELL",
    "topic": "Atoms, Chemical Reactions & Conservation of Mass",
    "standards": "NGSS MS-PS1-2, MS-PS1-5  |  AzSS 8.P1U1.1, 8.P1U1.2",
    "pages": "16 (8 Full-Color + 8 B&W Copier)",
    "price": "$5.99",
    "bundleTier": "Included in Complete Middle School Bilingual EN/ES Science 6-Pack Mega Bundle ($27.99)",
    "summary": "Support your English Language Learners and Dual-Language science students without watering down rigor! This turnkey Grade 8 Bilingual English/Spanish Science Pack (Atoms, Chemical Reactions & Conservation of Mass) delivers authentic, idiomatic scientific Spanish side-by-side with clear scaffolded English across 16 Dual-Tone pages (8 Full-Color Digital/Projection + 8 Ink-Saving B&W Copier mirror pages).",
    "coverUrl": "/src/assets/images/tpt_science_flagship_06.jpg",
    "storeUrl": "https://www.teacherspayteachers.com/Store/Unbroken-Learning-By-Cj-Green",
    "brandCredit": "UNBROKEN LEARNING ▪ CJ GREEN & SANDRA GREEN"
  },
  {
    "id": "UL_SB_07_Grade6_Science_CER_DataCases",
    "packNumber": "07",
    "category": "cer",
    "categoryLabel": "CER Data & Case Studies",
    "series": "Set B1 — Science CER Data & Case Studies (10 Labs)",
    "grade": "Grade 6",
    "title": "Grade 6 Science CER Data & Case Studies | 10 Labs, Rubrics & Keys",
    "topic": "Grade 6 Science CER Data & Case-Study Pack",
    "standards": "NGSS MS-LS1, MS-PS3, MS-ESS1, MS-ESS2  |  AzSS 6.L2, 6.P1, 6.E1, 6.E2",
    "pages": "30 (15 Full-Color + 15 B&W Copier)",
    "price": "$5.50",
    "bundleTier": "Included in Grades 6–8 Science CER 30-Investigation Mega Bundle ($13.99)",
    "summary": "Build real scientific writing stamina with 10 rigorous, quantitative Grade 6 Science CER (Claim, Evidence, Reasoning) Data & Case-Study Investigations! Every single investigation features an authentic scientific phenomenon, real numeric data table with units, guiding question, and structured Claim–Evidence–Reasoning workspace across 30 Dual-Tone pages (15 Full-Color Projection + 15 Ink-Saving B&W Copier mirror pages).",
    "coverUrl": "/src/assets/images/tpt_science_flagship_07.jpg",
    "storeUrl": "https://www.teacherspayteachers.com/Store/Unbroken-Learning-By-Cj-Green",
    "brandCredit": "UNBROKEN LEARNING ▪ CJ GREEN & SANDRA GREEN"
  },
  {
    "id": "UL_SB_08_Grade7_Science_CER_DataCases",
    "packNumber": "08",
    "category": "cer",
    "categoryLabel": "CER Data & Case Studies",
    "series": "Set B1 — Science CER Data & Case Studies (10 Labs)",
    "grade": "Grade 7",
    "title": "Grade 7 Science CER Data & Case Studies | 10 Labs, Rubrics & Keys",
    "topic": "Grade 7 Science CER Data & Case-Study Pack",
    "standards": "NGSS MS-PS2, MS-ESS2, MS-LS1  |  AzSS 7.P3, 7.E1, 7.L1",
    "pages": "30 (15 Full-Color + 15 B&W Copier)",
    "price": "$5.50",
    "bundleTier": "Included in Grades 6–8 Science CER 30-Investigation Mega Bundle ($13.99)",
    "summary": "Build real scientific writing stamina with 10 rigorous, quantitative Grade 7 Science CER (Claim, Evidence, Reasoning) Data & Case-Study Investigations! Every single investigation features an authentic scientific phenomenon, real numeric data table with units, guiding question, and structured Claim–Evidence–Reasoning workspace across 30 Dual-Tone pages (15 Full-Color Projection + 15 Ink-Saving B&W Copier mirror pages).",
    "coverUrl": "/src/assets/images/tpt_science_flagship_08.jpg",
    "storeUrl": "https://www.teacherspayteachers.com/Store/Unbroken-Learning-By-Cj-Green",
    "brandCredit": "UNBROKEN LEARNING ▪ CJ GREEN & SANDRA GREEN"
  },
  {
    "id": "UL_SB_09_Grade8_Science_CER_DataCases",
    "packNumber": "09",
    "category": "cer",
    "categoryLabel": "CER Data & Case Studies",
    "series": "Set B1 — Science CER Data & Case Studies (10 Labs)",
    "grade": "Grade 8",
    "title": "Grade 8 Science CER Data & Case Studies | 10 AzSCI & NGSS Labs",
    "topic": "Grade 8 Science CER Data & Case-Study Pack",
    "standards": "NGSS MS-PS1, MS-PS4, MS-LS3, MS-LS4  |  AzSS 8.P1, 8.P4, 8.L3, 8.L4",
    "pages": "30 (15 Full-Color + 15 B&W Copier)",
    "price": "$5.50",
    "bundleTier": "Included in Grades 6–8 Science CER 30-Investigation Mega Bundle ($13.99)",
    "summary": "Build real scientific writing stamina with 10 rigorous, quantitative Grade 8 Science CER (Claim, Evidence, Reasoning) Data & Case-Study Investigations! Every single investigation features an authentic scientific phenomenon, real numeric data table with units, guiding question, and structured Claim–Evidence–Reasoning workspace across 30 Dual-Tone pages (15 Full-Color Projection + 15 Ink-Saving B&W Copier mirror pages).",
    "coverUrl": "/src/assets/images/tpt_science_flagship_09.jpg",
    "storeUrl": "https://www.teacherspayteachers.com/Store/Unbroken-Learning-By-Cj-Green",
    "brandCredit": "UNBROKEN LEARNING ▪ CJ GREEN & SANDRA GREEN"
  },
  {
    "id": "UL_SB_10_Grade6_Science_BellRingers_30Day",
    "packNumber": "10",
    "category": "bell-ringers",
    "categoryLabel": "30-Day Bell Ringers",
    "series": "Set B2 — 30-Day Science Bell Ringers & Error Analysis",
    "grade": "Grade 6",
    "title": "Grade 6 Science Bell Ringers & Error Analysis | 30-Day NGSS & AzSS",
    "topic": "Grade 6 Daily Science Bell Ringers & Error Analysis",
    "standards": "NGSS MS-LS1, MS-PS3, MS-ESS1, MS-ESS2  |  AzSS 6.L2, 6.P1, 6.E1, 6.E2",
    "pages": "26 (13 Full-Color + 13 B&W Copier)",
    "price": "$5.50",
    "bundleTier": "Included in Grades 6–8 90-Day Science Bell Ringers Mega Bundle ($13.99)",
    "summary": "Start every Grade 6 science period bell-to-bell with 30 zero-prep, standards-coded Daily Bell Ringers & Error-Analysis Warm-Ups! Designed on a purposeful 5-day cognitive rotation (Data Quick-Read, Find & Fix Misconceptions, Micro-CER Sprint, Variables Detective, and NGSS/AzSCI Phenomenon Check) across 26 Dual-Tone pages (13 Full-Color Projection + 13 Ink-Saving B&W Copier mirror pages).",
    "coverUrl": "/src/assets/images/tpt_science_flagship_10.jpg",
    "storeUrl": "https://www.teacherspayteachers.com/Store/Unbroken-Learning-By-Cj-Green",
    "brandCredit": "UNBROKEN LEARNING ▪ CJ GREEN & SANDRA GREEN"
  },
  {
    "id": "UL_SB_11_Grade7_Science_BellRingers_30Day",
    "packNumber": "11",
    "category": "bell-ringers",
    "categoryLabel": "30-Day Bell Ringers",
    "series": "Set B2 — 30-Day Science Bell Ringers & Error Analysis",
    "grade": "Grade 7",
    "title": "Grade 7 Science Bell Ringers & Error Analysis | 30-Day NGSS & AzSS",
    "topic": "Grade 7 Daily Science Bell Ringers & Error Analysis",
    "standards": "NGSS MS-PS2, MS-ESS2, MS-LS1, MS-LS2  |  AzSS 7.P3, 7.E1, 7.L1",
    "pages": "26 (13 Full-Color + 13 B&W Copier)",
    "price": "$5.50",
    "bundleTier": "Included in Grades 6–8 90-Day Science Bell Ringers Mega Bundle ($13.99)",
    "summary": "Start every Grade 7 science period bell-to-bell with 30 zero-prep, standards-coded Daily Bell Ringers & Error-Analysis Warm-Ups! Designed on a purposeful 5-day cognitive rotation (Data Quick-Read, Find & Fix Misconceptions, Micro-CER Sprint, Variables Detective, and NGSS/AzSCI Phenomenon Check) across 26 Dual-Tone pages (13 Full-Color Projection + 13 Ink-Saving B&W Copier mirror pages).",
    "coverUrl": "/src/assets/images/tpt_science_flagship_11.jpg",
    "storeUrl": "https://www.teacherspayteachers.com/Store/Unbroken-Learning-By-Cj-Green",
    "brandCredit": "UNBROKEN LEARNING ▪ CJ GREEN & SANDRA GREEN"
  },
  {
    "id": "UL_SB_12_Grade8_Science_BellRingers_30Day",
    "packNumber": "12",
    "category": "bell-ringers",
    "categoryLabel": "30-Day Bell Ringers",
    "series": "Set B2 — 30-Day Science Bell Ringers & Error Analysis",
    "grade": "Grade 8",
    "title": "Grade 8 Science Bell Ringers & Error Analysis | 30-Day AzSCI & NGSS",
    "topic": "Grade 8 Daily Science Bell Ringers & Error Analysis",
    "standards": "NGSS MS-PS1, MS-PS4, MS-LS3, MS-LS4  |  AzSS 8.P1, 8.P4, 8.L3, 8.L4",
    "pages": "26 (13 Full-Color + 13 B&W Copier)",
    "price": "$5.50",
    "bundleTier": "Included in Grades 6–8 90-Day Science Bell Ringers Mega Bundle ($13.99)",
    "summary": "Start every Grade 8 science period bell-to-bell with 30 zero-prep, standards-coded Daily Bell Ringers & Error-Analysis Warm-Ups! Designed on a purposeful 5-day cognitive rotation (Data Quick-Read, Find & Fix Misconceptions, Micro-CER Sprint, Variables Detective, and NGSS/AzSCI Phenomenon Check) across 26 Dual-Tone pages (13 Full-Color Projection + 13 Ink-Saving B&W Copier mirror pages).",
    "coverUrl": "/src/assets/images/tpt_science_flagship_12.jpg",
    "storeUrl": "https://www.teacherspayteachers.com/Store/Unbroken-Learning-By-Cj-Green",
    "brandCredit": "UNBROKEN LEARNING ▪ CJ GREEN & SANDRA GREEN"
  }
];
