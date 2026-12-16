// Consolidated map of India's major Central scholarships and West Bengal State schemes
// Includes 2026-27 NSP overlap rules (1 merit-based + multiple welfare-based schemes)

export const SCHOLARSHIPS_DATA = [
  // ==========================================
  // CENTRAL SCHOLARSHIPS — MERIT-BASED SCHEMES
  // ==========================================
  {
    id: 'central-csss',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Merit-Based',
    provider: 'Dept. of Higher Education (NSP)',
    name: 'PM-USP Central Sector Scheme of Scholarship (CSSS)',
    description: 'Central Sector Scheme supporting meritorious students from low-income families pursuing regular degree and postgraduate/professional courses.',
    eligibility_summary: 'Above 80th percentile in Class XII board exams; regular degree course; family income up to ₹4.5 lakh; no other scholarship.',
    benefit_amount: '₹12,000/yr (UG 1–3 yrs); ₹20,000/yr (PG / 4–5th yr)',
    numeric_benefit: 20000,
    income_limit: 450000,
    target_categories: ['ALL'],
    education_levels: ['UG_GENERAL', 'UG_PRO', 'PG_GENERAL', 'PG_TECH'],
    min_percentage: 80,
    requires_no_other_scholarship: true,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-10-31',
    key_documents: ['Class 12 Marksheet', 'Income Certificate', 'Aadhaar Card', 'Bank Passbook', 'College Bonafide'],
  },
  {
    id: 'central-nmms',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Merit-Based',
    provider: 'Dept. of School Education & Literacy (NSP)',
    name: 'National Means-cum-Merit Scholarship (NMMS)',
    description: 'Awarded to meritorious students of economically weaker sections to arrest drop-out at Class VIII and encourage continuation through Class XII.',
    eligibility_summary: 'Class VIII (benefits for IX–XII); parental income up to ₹3.5 lakh; minimum 55% in Class VII (5% relaxation for SC/ST).',
    benefit_amount: '₹12,000/year (₹1,000/month) for Classes IX–XII',
    numeric_benefit: 12000,
    income_limit: 350000,
    target_categories: ['ALL'],
    education_levels: ['CLASS_8', 'CLASS_9_10', 'CLASS_11_12'],
    min_percentage: 55,
    sc_st_relaxation: 5,
    requires_no_other_scholarship: false,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-10-31',
    key_documents: ['Class 7 Marksheet', 'Income Certificate', 'Caste Certificate (if SC/ST)', 'School ID'],
  },
  {
    id: 'central-nsp-pg',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Merit-Based',
    provider: 'UGC / Ministry of Education (NSP)',
    name: 'National Scholarship for Post Graduate Studies',
    description: 'Supports meritorious postgraduate students pursuing full-time first PG degree programs in recognised Indian universities.',
    eligibility_summary: 'PG students in recognised universities; merit-based selection.',
    benefit_amount: 'Monthly stipend for postgraduate study (NSP)',
    numeric_benefit: 36000,
    income_limit: null,
    target_categories: ['ALL'],
    education_levels: ['PG_GENERAL', 'PG_TECH'],
    min_percentage: 60,
    requires_no_other_scholarship: true,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-11-30',
    key_documents: ['UG Degree/Marksheet', 'PG Admission Proof', 'Aadhaar Card', 'Bank Passbook'],
  },
  {
    id: 'central-pmss-capf',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Merit-Based',
    provider: 'Ministry of Home Affairs (WARB / NSP)',
    name: "Prime Minister's Scholarship Scheme (CAPF/Assam Rifles)",
    description: 'Encourages higher technical and professional education for dependent wards and widows of CAPF & Assam Rifles personnel.',
    eligibility_summary: 'Wards of CAPF and Assam Rifles personnel; merit-based.',
    benefit_amount: 'Monthly scholarship (₹2,500–₹3,000/mo) for professional degrees',
    numeric_benefit: 36000,
    income_limit: null,
    target_categories: ['ALL'],
    education_levels: ['UG_PRO', 'PG_TECH'],
    min_percentage: 60,
    special_condition: 'capf_ward',
    requires_no_other_scholarship: false,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-11-30',
    key_documents: ['Service Certificate (CAPF/AR)', 'Class 12/Prev Marksheet', 'Bonafide Certificate'],
  },
  {
    id: 'central-pmss-police',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Merit-Based',
    provider: 'Ministry of Home Affairs (NSP)',
    name: 'PMSS for Wards of Martyred Police Personnel',
    description: 'Supports higher education of wards of State/UT Police personnel martyred during terror or Naxal attacks.',
    eligibility_summary: 'Wards of police personnel martyred in terror/Naxal attacks; merit-based.',
    benefit_amount: 'Scholarship for higher education',
    numeric_benefit: 36000,
    income_limit: null,
    target_categories: ['ALL'],
    education_levels: ['UG_GENERAL', 'UG_PRO', 'PG_GENERAL', 'PG_TECH'],
    min_percentage: 50,
    special_condition: 'martyr_ward',
    requires_no_other_scholarship: false,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-11-30',
    key_documents: ['Martyrdom Certificate', 'Prev Marksheet', 'Bonafide Certificate'],
  },
  {
    id: 'central-pmusp-jk',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Merit-Based',
    provider: 'AICTE / Ministry of Education',
    name: 'PM-USP Special Scholarship for J&K and Ladakh',
    description: 'Special Scholarship Scheme enabling youth from Jammu & Kashmir and Ladakh to pursue degree courses outside the UTs.',
    eligibility_summary: 'Students domiciled in Jammu & Kashmir and Ladakh; merit-based.',
    benefit_amount: 'Tuition fee + Maintenance allowance for college/university',
    numeric_benefit: 100000,
    income_limit: 800000,
    target_categories: ['ALL'],
    education_levels: ['UG_GENERAL', 'UG_PRO'],
    min_percentage: 50,
    required_domicile: ['Jammu and Kashmir', 'Ladakh'],
    requires_no_other_scholarship: true,
    official_portal: 'https://www.aicte-india.org',
    deadline: '2026-10-31',
    key_documents: ['J&K / Ladakh Domicile Certificate', 'Class 12 Marksheet', 'Income Certificate'],
  },

  // ==========================================
  // CENTRAL SCHOLARSHIPS — WELFARE-BASED SCHEMES
  // ==========================================
  {
    id: 'central-prematric-welfare',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'Ministry of Tribal Affairs / Social Justice',
    name: 'Pre-Matric Scholarship for SC/ST/OBC/Minority',
    description: 'Financial assistance to SC/ST/OBC/Minority students in Classes IX–X to reduce dropout rates and strengthen school retention.',
    eligibility_summary: 'Classes IX–X; family income limits vary by category (typically up to ₹2.5 lakh).',
    benefit_amount: 'Academic allowance + book grant (varies by state/category)',
    numeric_benefit: 3500,
    income_limit: 250000,
    target_categories: ['ST', 'SC', 'OBC', 'MINORITY'],
    education_levels: ['CLASS_9_10'],
    min_percentage: null,
    requires_no_other_scholarship: false,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-10-31',
    key_documents: ['Caste/Community Certificate', 'Income Certificate', 'School Bonafide', 'Aadhaar'],
  },
  {
    id: 'central-postmatric-scst',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'Ministry of Tribal Affairs / Social Justice',
    name: 'Post-Matric Scholarship for SC/ST',
    description: 'Flagship central welfare scheme supporting ST and SC students pursuing Class XI to PhD programs across India.',
    eligibility_summary: 'Class XI to PhD; ST/SC category; family income up to ₹2.5 lakh.',
    benefit_amount: 'Maintenance allowance + book grant + full compulsory fee reimbursement',
    numeric_benefit: 15000,
    income_limit: 250000,
    target_categories: ['ST', 'SC'],
    education_levels: ['CLASS_11_12', 'UG_GENERAL', 'UG_PRO', 'PG_GENERAL', 'PG_TECH', 'MPHIL_PHD'],
    min_percentage: null,
    requires_no_other_scholarship: false,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-11-15',
    key_documents: ['ST/SC Caste Certificate', 'Income Certificate', 'Fee Receipt', 'Previous Marksheet', 'Aadhaar'],
  },
  {
    id: 'central-pmyasasvi-post',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'Ministry of Social Justice & Empowerment',
    name: 'Post-Matric Scholarship for OBC/EBC/DNT (PM-YASASVI)',
    description: 'Supports OBC, Economically Backward Class (EBC), and De-notified Tribe (DNT) students in post-matric courses.',
    eligibility_summary: 'OBC/EBC/DNT students; Class XI to PhD; family income up to ₹2.5 lakh.',
    benefit_amount: '₹5,000–₹20,000 academic allowance depending on course group',
    numeric_benefit: 20000,
    income_limit: 250000,
    target_categories: ['OBC', 'EBC_DNT'],
    education_levels: ['CLASS_11_12', 'UG_GENERAL', 'UG_PRO', 'PG_GENERAL', 'PG_TECH', 'MPHIL_PHD'],
    min_percentage: null,
    requires_no_other_scholarship: false,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-11-15',
    key_documents: ['OBC/EBC/DNT Certificate', 'Income Certificate', 'Fee Receipt', 'Aadhaar'],
  },
  {
    id: 'central-pmyasasvi-pre',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'Ministry of Social Justice & Empowerment',
    name: 'PM-YASASVI Pre-Matric (OBC/EBC/DNT)',
    description: 'Pre-matric financial support for OBC/EBC/DNT students enrolled full-time in government schools in Classes IX and X.',
    eligibility_summary: 'Classes IX–X in government schools; OBC/EBC/DNT; income up to ₹2.5 lakh.',
    benefit_amount: '₹4,000/year consolidated academic allowance',
    numeric_benefit: 4000,
    income_limit: 250000,
    target_categories: ['OBC', 'EBC_DNT'],
    education_levels: ['CLASS_9_10'],
    min_percentage: null,
    requires_no_other_scholarship: false,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-10-31',
    key_documents: ['OBC/EBC/DNT Certificate', 'Income Certificate', 'Govt School Bonafide'],
  },
  {
    id: 'central-pmyasasvi-school',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'Ministry of Social Justice & Empowerment',
    name: 'PM-YASASVI Top Class School Education',
    description: 'Funds tuition and hostel expenses for OBC/EBC/DNT students admitted to identified top-performing schools.',
    eligibility_summary: 'OBC/EBC/DNT students in identified top schools; income below ₹2.5 lakh.',
    benefit_amount: 'Up to ₹75,000/yr (IX–X) & ₹1.25 lakh/yr (XI–XII)',
    numeric_benefit: 125000,
    income_limit: 250000,
    target_categories: ['OBC', 'EBC_DNT'],
    education_levels: ['CLASS_9_10', 'CLASS_11_12'],
    min_percentage: 60,
    special_condition: 'top_institution',
    requires_no_other_scholarship: false,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-10-31',
    key_documents: ['Top School Admission Proof', 'OBC/EBC/DNT Certificate', 'Income Certificate'],
  },
  {
    id: 'central-pmyasasvi-college',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'Ministry of Social Justice & Empowerment',
    name: 'PM-YASASVI Top Class College Education',
    description: 'Comprehensive tuition, living, and book support for OBC/EBC/DNT students in notified premier institutions (IITs, NITs, IIMs, etc.).',
    eligibility_summary: 'OBC/EBC/DNT students in top institutions; income below ₹2.5 lakh.',
    benefit_amount: 'Full tuition up to ₹2 lakh/yr + ₹3,000/mo living + ₹5,000/yr books',
    numeric_benefit: 241000,
    income_limit: 250000,
    target_categories: ['OBC', 'EBC_DNT'],
    education_levels: ['UG_GENERAL', 'UG_PRO', 'PG_GENERAL', 'PG_TECH'],
    min_percentage: 60,
    special_condition: 'top_institution',
    requires_no_other_scholarship: false,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-11-30',
    key_documents: ['Notified Institute Admission Proof', 'OBC/EBC/DNT Certificate', 'Income Certificate'],
  },
  {
    id: 'central-topclass-sc',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'Ministry of Social Justice & Empowerment',
    name: 'Top Class Education for SC Students',
    description: 'Recognizes and funds quality education for SC students securing admission in notified premier institutions across India.',
    eligibility_summary: 'SC students in notified top institutions; family income up to ₹8 lakh.',
    benefit_amount: 'Full tuition, living expenses, books & computer allowance',
    numeric_benefit: 250000,
    income_limit: 800000,
    target_categories: ['SC'],
    education_levels: ['UG_GENERAL', 'UG_PRO', 'PG_GENERAL', 'PG_TECH'],
    min_percentage: null,
    special_condition: 'top_institution',
    requires_no_other_scholarship: false,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-11-30',
    key_documents: ['SC Caste Certificate', 'Income Certificate', 'Premier Institute ID/Fee Receipt'],
  },
  {
    id: 'central-nfst',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'Ministry of Tribal Affairs (MoTA)',
    name: 'National Fellowship for ST Students',
    description: 'Provides financial assistance to ST scholars pursuing M.Phil and Ph.D. degrees in Sciences, Humanities, and Social Sciences.',
    eligibility_summary: 'ST students pursuing higher education (MPhil/PhD); income up to ₹6 lakh.',
    benefit_amount: 'Fellowship (₹31,000–₹35,000/mo) + contingency grant',
    numeric_benefit: 372000,
    income_limit: 600000,
    target_categories: ['ST'],
    education_levels: ['MPHIL_PHD'],
    min_percentage: 55,
    requires_no_other_scholarship: true,
    official_portal: 'https://fellowship.tribal.gov.in',
    deadline: '2026-12-31',
    key_documents: ['ST Certificate', 'PG Marksheet', 'PhD/MPhil Registration Letter', 'Aadhaar'],
  },
  {
    id: 'central-pwd-postmatric',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'Dept. of Empowerment of Persons with Disabilities',
    name: 'Post-Matric Scholarship for Students with Disabilities',
    description: 'Supports students with 40%+ benchmark disability pursuing Class XI to Postgraduate degrees.',
    eligibility_summary: '40%+ benchmark disability; Class XI to PG; income up to ₹2.5 lakh; UDID card.',
    benefit_amount: 'Tuition up to ₹1.4 lakh + other fees ₹10k + disability/book allowances',
    numeric_benefit: 155500,
    income_limit: 250000,
    target_categories: ['ALL'],
    education_levels: ['CLASS_11_12', 'UG_GENERAL', 'UG_PRO', 'PG_GENERAL', 'PG_TECH'],
    min_percentage: null,
    special_condition: 'pwd_40',
    requires_no_other_scholarship: false,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-11-30',
    key_documents: ['UDID / Disability Certificate (40%+)', 'Income Certificate', 'Fee Receipt', 'Previous Marksheet'],
  },
  {
    id: 'central-prematric-minority',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'Ministry of Minority Affairs (NSP)',
    name: 'Pre-Matric Scholarship for Minorities',
    description: 'Encourages parents from notified minority communities to send school-going children (Classes I–X) to school.',
    eligibility_summary: 'Six notified minority communities; Classes I–X; family income up to ₹1 lakh.',
    benefit_amount: 'Academic allowance and admission/tuition fee support',
    numeric_benefit: 5000,
    income_limit: 100000,
    target_categories: ['MINORITY'],
    education_levels: ['CLASS_1_4', 'CLASS_5_7', 'CLASS_8', 'CLASS_9_10'],
    min_percentage: 50,
    requires_no_other_scholarship: false,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-10-31',
    key_documents: ['Minority Community Declaration', 'Income Certificate', 'Previous Marksheet'],
  },
  {
    id: 'central-postmatric-minority',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'Ministry of Minority Affairs (NSP)',
    name: 'Post-Matric Scholarship for Minorities',
    description: 'Financial support to meritorious minority students from Class XI through PhD to pursue higher studies.',
    eligibility_summary: 'Minority students from Class XI onwards; minimum 50% marks; income up to ₹2 lakh.',
    benefit_amount: 'Maintenance allowance + admission/tuition fee reimbursement',
    numeric_benefit: 10000,
    income_limit: 200000,
    target_categories: ['MINORITY'],
    education_levels: ['CLASS_11_12', 'UG_GENERAL', 'UG_PRO', 'PG_GENERAL', 'PG_TECH', 'MPHIL_PHD'],
    min_percentage: 50,
    requires_no_other_scholarship: false,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-11-15',
    key_documents: ['Minority Declaration', 'Income Certificate', 'Previous Marksheet (50%+)', 'Fee Receipt'],
  },
  {
    id: 'central-mcm-minority',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'Ministry of Minority Affairs (NSP)',
    name: 'Merit-cum-Means Scholarship for Minorities',
    description: 'Supports minority students pursuing professional and technical undergraduate or postgraduate courses.',
    eligibility_summary: 'Minority students in professional/technical courses; 50%+ marks; income up to ₹2.5 lakh.',
    benefit_amount: 'Course fee up to ₹20,000/yr + maintenance allowance',
    numeric_benefit: 30000,
    income_limit: 250000,
    target_categories: ['MINORITY'],
    education_levels: ['UG_PRO', 'PG_TECH'],
    min_percentage: 50,
    requires_no_other_scholarship: false,
    official_portal: 'https://scholarships.gov.in',
    deadline: '2026-11-15',
    key_documents: ['Minority Declaration', 'Income Certificate', 'Technical Admission Proof', 'Marksheet'],
  },
  {
    id: 'central-nos-sc',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'Ministry of Social Justice & Empowerment',
    name: 'National Overseas Scholarship for SC',
    description: 'Facilitates low-income SC, DNT, landless agricultural labourers, and traditional artisan students to pursue Master’s/PhD abroad.',
    eligibility_summary: 'SC/DNT/landless labour/traditional artisan; 60% in qualifying exam; income up to ₹8 lakh; overseas study.',
    benefit_amount: 'Overseas tuition, maintenance, contingency & travel allowance',
    numeric_benefit: 1500000,
    income_limit: 800000,
    target_categories: ['SC', 'OBC', 'EBC_DNT'],
    education_levels: ['OVERSEAS'],
    min_percentage: 60,
    requires_no_other_scholarship: true,
    official_portal: 'https://nosmsje.gov.in',
    deadline: '2026-12-31',
    key_documents: ['SC/DNT Certificate', 'Foreign University Offer Letter', '60%+ Degree Marksheet', 'Income Certificate'],
  },
  {
    id: 'central-nos-st',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'Ministry of Tribal Affairs (MoTA)',
    name: 'National Overseas Scholarship for ST',
    description: 'Supports selected Scheduled Tribe candidates pursuing Master’s, PhD, and Post-Doctoral programs at accredited foreign universities.',
    eligibility_summary: 'ST students pursuing overseas study; income up to ₹6 lakh; one child per family.',
    benefit_amount: 'Overseas tuition, living allowance, visa & airfare support',
    numeric_benefit: 1500000,
    income_limit: 600000,
    target_categories: ['ST'],
    education_levels: ['OVERSEAS'],
    min_percentage: 55,
    requires_no_other_scholarship: true,
    official_portal: 'https://overseas.tribal.gov.in',
    deadline: '2026-12-31',
    key_documents: ['ST Certificate', 'Foreign University Offer', 'Income Certificate', 'Passport'],
  },
  {
    id: 'central-aicte-swanath',
    scope: 'central',
    state_name: 'All India',
    category_type: 'Welfare-Based',
    provider: 'AICTE (All India Council for Technical Education)',
    name: 'AICTE Swanath Scholarship',
    description: 'Provides financial support to orphans, students who lost parents to COVID-19, or wards of armed forces/CAPF martyrs in technical degrees.',
    eligibility_summary: 'Orphans, wards of COVID-affected parents, or armed forces/CAPF martyrs; technical degree/diploma students.',
    benefit_amount: '₹50,000/year tuition & study support',
    numeric_benefit: 50000,
    income_limit: 800000,
    target_categories: ['ALL'],
    education_levels: ['UG_PRO', 'PG_TECH'],
    min_percentage: null,
    special_condition: 'swanath_orphan_covid_martyr',
    requires_no_other_scholarship: true,
    official_portal: 'https://www.aicte-india.org',
    deadline: '2026-11-30',
    key_documents: ['Death/Martyrdom Certificate or Orphan Proof', 'AICTE Institute Bonafide', 'Income Certificate'],
  },

  // ==========================================
  // WEST BENGAL STATE SCHOLARSHIPS
  // ==========================================
  {
    id: 'wb-svmcm',
    scope: 'state',
    state_name: 'West Bengal',
    category_type: 'Merit-Based',
    provider: 'Higher Education Dept., Govt. of West Bengal',
    name: 'SVMCM (Swami Vivekananda Merit-cum-Means)',
    description: 'West Bengal’s flagship scholarship assisting meritorious students from economically backward families across HS, UG, PG, and technical courses.',
    eligibility_summary: 'West Bengal domicile; 60% in qualifying exam (53% general PG, 55% technical PG); family income up to ₹2.5 lakh.',
    benefit_amount: '₹1,000–₹5,000/mo (₹12k–₹60k/yr; up to ₹96k/yr for professional courses)',
    numeric_benefit: 60000,
    income_limit: 250000,
    target_categories: ['ALL'],
    education_levels: ['CLASS_11_12', 'UG_GENERAL', 'UG_PRO', 'PG_GENERAL', 'PG_TECH'],
    min_percentage: 60,
    required_domicile: ['West Bengal'],
    requires_no_other_scholarship: true,
    official_portal: 'https://svmcm.wbhed.gov.in',
    deadline: '2026-12-31',
    key_documents: ['WB Domicile / Aadhaar', 'Income Certificate (BDO/SDO)', 'Marksheet (60%+)', 'Admission Receipt'],
    application_route: 'svmcm.wbhed.gov.in, fully online',
  },
  {
    id: 'wb-oasis',
    scope: 'state',
    state_name: 'West Bengal',
    category_type: 'Welfare-Based',
    provider: 'Backward Classes Welfare Dept., Govt. of WB',
    name: 'OASIS (SC/ST/OBC Post-Matric)',
    description: 'West Bengal State portal for SC, ST, and OBC Post-Matric (and Pre-Matric) scholarships disbursed directly via DBT.',
    eligibility_summary: 'West Bengal SC/ST/OBC students; Class XI to PhD; caste certificate & institution verification; income up to ₹2.5 lakh.',
    benefit_amount: '₹2,300–₹12,000/year (40% Phase 1 + 60% Phase 2 via DBT)',
    numeric_benefit: 12000,
    income_limit: 250000,
    target_categories: ['ST', 'SC', 'OBC'],
    education_levels: ['CLASS_11_12', 'UG_GENERAL', 'UG_PRO', 'PG_GENERAL', 'PG_TECH', 'MPHIL_PHD'],
    min_percentage: null,
    required_domicile: ['West Bengal'],
    requires_no_other_scholarship: false,
    official_portal: 'https://oasis.gov.in',
    deadline: '2026-12-31',
    key_documents: ['WB Caste Certificate (SC/ST/OBC)', 'Income Certificate', 'Aadhaar', 'Bank Passbook', 'Fee Receipt'],
    application_route: 'oasis.gov.in',
  },
  {
    id: 'wb-nabanna',
    scope: 'state',
    state_name: 'West Bengal',
    category_type: 'Welfare-Based',
    provider: "Chief Minister's Relief Fund (CMRF), Govt. of WB",
    name: 'Nabanna / CMRF Scholarship',
    description: 'One-time financial relief from the Chief Minister’s Relief Fund for WB domiciled students who scored 50–60% and do not qualify for SVMCM.',
    eligibility_summary: 'West Bengal domicile; 50–60% in Madhyamik or equivalent; family income up to ₹1.2 lakh; not receiving another scholarship.',
    benefit_amount: 'One-time education assistance (typically ₹10,000)',
    numeric_benefit: 10000,
    income_limit: 120000,
    target_categories: ['ALL'],
    education_levels: ['CLASS_11_12', 'UG_GENERAL', 'UG_PRO', 'PG_GENERAL', 'PG_TECH'],
    min_percentage: 50,
    max_percentage: 60,
    required_domicile: ['West Bengal'],
    requires_no_other_scholarship: true,
    official_portal: 'https://cmrf.wb.gov.in',
    deadline: '90-day window from registration',
    key_documents: ['MLA/MP Recommendation', 'Self-Declaration of No Other Scholarship', 'Income Certificate (< ₹1.2L)', 'Marksheet'],
    application_route: 'cmrf.wb.gov.in; 90-day submission window',
  },
  {
    id: 'wb-aikyashree',
    scope: 'state',
    state_name: 'West Bengal',
    category_type: 'Welfare-Based',
    provider: 'WBMDFC (West Bengal Minorities Dev. & Finance Corp.)',
    name: 'Aikyashree (WBMDFC)',
    description: 'West Bengal State scholarship for notified minority students covering Pre-Matric, Post-Matric, and Merit-cum-Means courses.',
    eligibility_summary: 'Minority students; WB domicile; 50% in previous exam; income up to ₹2L (Pre/Post-Matric) or ₹2.5L (MCM).',
    benefit_amount: 'Up to ₹33,000/year depending on course level',
    numeric_benefit: 33000,
    income_limit: 250000,
    target_categories: ['MINORITY'],
    education_levels: ['CLASS_1_4', 'CLASS_5_7', 'CLASS_8', 'CLASS_9_10', 'CLASS_11_12', 'UG_GENERAL', 'UG_PRO', 'PG_GENERAL', 'PG_TECH'],
    min_percentage: 50,
    required_domicile: ['West Bengal'],
    requires_no_other_scholarship: true,
    official_portal: 'https://nspwb.wbmdfc.org',
    deadline: '2026-12-31',
    key_documents: ['Minority Community Certificate', 'Previous Marksheet (50%+)', 'Income Certificate', 'Bank Account'],
    application_route: 'nspwb.wbmdfc.org',
  },
  {
    id: 'wb-kanyashree',
    scope: 'state',
    state_name: 'West Bengal',
    category_type: 'Welfare-Based',
    provider: 'Dept. of Women & Child Dev., Govt. of WB',
    name: 'Kanyashree Prakalpa',
    description: 'Flagship WB conditional cash transfer scheme empowering unmarried adolescent girls aged 13–18 to stay in school/college.',
    eligibility_summary: 'Unmarried girls aged 13–18 studying in Class VIII or above (WB); income limit waived for most categories.',
    benefit_amount: 'K1: ₹1,000/year incentive; K2: ₹25,000 one-time grant at age 18',
    numeric_benefit: 25000,
    income_limit: null,
    target_categories: ['ALL'],
    education_levels: ['CLASS_8', 'CLASS_9_10', 'CLASS_11_12', 'UG_GENERAL', 'UG_PRO'],
    min_percentage: null,
    required_domicile: ['West Bengal'],
    required_gender: 'Female',
    requires_no_other_scholarship: false,
    official_portal: 'https://kanyashree.wb.gov.in',
    deadline: 'Institutional Rolling Cycle',
    key_documents: ['Age Proof / Birth Certificate', 'Unmarried Declaration', 'School/College Enrolment Proof', 'Bank Passbook'],
    application_route: 'kanyashree.wb.gov.in through institution',
  },
  {
    id: 'wb-sikshashree',
    scope: 'state',
    state_name: 'West Bengal',
    category_type: 'Welfare-Based',
    provider: 'Backward Classes Welfare Dept., Govt. of WB',
    name: 'Sikshashree',
    description: 'Annual financial grant for SC and ST day-scholar students in Classes V–VIII across West Bengal schools to minimize middle-school drop-outs.',
    eligibility_summary: 'SC/ST day scholars in Classes V–VIII in WB govt/aided/recognised schools; income up to ₹2.5 lakh.',
    benefit_amount: '₹750/year (Classes V–VII); ₹800/year (Class VIII)',
    numeric_benefit: 800,
    income_limit: 250000,
    target_categories: ['ST', 'SC'],
    education_levels: ['CLASS_5_7', 'CLASS_8'],
    min_percentage: null,
    required_domicile: ['West Bengal'],
    requires_no_other_scholarship: false,
    official_portal: 'https://wb.gov.in',
    deadline: 'School Verification Cycle',
    key_documents: ['SC/ST Caste Certificate', 'Income Certificate', 'Day-Scholar School Enrolment', 'Bank Passbook'],
    application_route: 'Through school; DBT to student account',
  },
  {
    id: 'wb-tapasili-bandhu',
    scope: 'state',
    state_name: 'West Bengal',
    category_type: 'Welfare-Based',
    provider: 'Social Welfare / BCW Dept., Govt. of WB',
    name: 'Tapasili Bandhu',
    description: 'West Bengal social welfare pension-cum-assistance scheme supporting eligible Scheduled Caste beneficiaries and students.',
    eligibility_summary: 'SC category; West Bengal domicile; social welfare pension-cum-scholarship.',
    benefit_amount: 'Monthly financial assistance (₹1,000/month) via DBT',
    numeric_benefit: 12000,
    income_limit: null,
    target_categories: ['SC'],
    education_levels: ['CLASS_1_4', 'CLASS_5_7', 'CLASS_8', 'CLASS_9_10', 'CLASS_11_12', 'UG_GENERAL', 'UG_PRO', 'PG_GENERAL', 'PG_TECH', 'MPHIL_PHD'],
    min_percentage: null,
    required_domicile: ['West Bengal'],
    requires_no_other_scholarship: false,
    official_portal: 'https://wb.gov.in',
    deadline: 'Open via Block/District Office',
    key_documents: ['WB SC Caste Certificate', 'Domicile/Ration Card', 'Aadhaar', 'Bank Account'],
    application_route: 'Block/district social welfare office',
  }
];

export const EDUCATION_LEVEL_OPTIONS = [
  { value: 'CLASS_1_4', label: 'Classes I – IV (Primary)' },
  { value: 'CLASS_5_7', label: 'Classes V – VII (Upper Primary)' },
  { value: 'CLASS_8', label: 'Class VIII' },
  { value: 'CLASS_9_10', label: 'Classes IX – X (Secondary / Matric)' },
  { value: 'CLASS_11_12', label: 'Classes XI – XII (Higher Secondary)' },
  { value: 'UG_GENERAL', label: 'Undergraduate Degree (B.A / B.Sc / B.Com)' },
  { value: 'UG_PRO', label: 'Undergraduate Professional / Tech (B.Tech / MBBS / Diploma)' },
  { value: 'PG_GENERAL', label: 'Postgraduate General (M.A / M.Sc / M.Com)' },
  { value: 'PG_TECH', label: 'Postgraduate Technical / Prof. (M.Tech / MBA / MCA)' },
  { value: 'MPHIL_PHD', label: 'Research (M.Phil / Ph.D.)' },
  { value: 'OVERSEAS', label: 'Overseas Higher Studies (Master’s / Ph.D. Abroad)' },
];

export const CATEGORY_OPTIONS = [
  { value: 'ST', label: 'ST (Scheduled Tribe)' },
  { value: 'SC', label: 'SC (Scheduled Caste)' },
  { value: 'OBC', label: 'OBC (Other Backward Class)' },
  { value: 'EBC_DNT', label: 'EBC / DNT (Economically Backward / Denotified Tribe)' },
  { value: 'MINORITY', label: 'Minority (Muslim / Christian / Sikh / Buddhist / Jain / Parsi)' },
  { value: 'GENERAL', label: 'General / Unreserved' },
];

export function normalizeCategory(raw) {
  if (!raw) return 'GENERAL';
  const s = raw.toUpperCase().trim();
  if (s.includes('ST') && !s.includes('CHRIST')) return 'ST';
  if (s === 'SC' || s.includes('SCHEDULED CASTE')) return 'SC';
  if (s.includes('OBC')) return 'OBC';
  if (s.includes('EBC') || s.includes('DNT')) return 'EBC_DNT';
  if (s.includes('MINORITY') || s.includes('MUSLIM') || s.includes('CHRISTIAN') || s.includes('SIKH') || s.includes('BUDDH') || s.includes('JAIN') || s.includes('PARSI')) return 'MINORITY';
  return 'GENERAL';
}

/**
 * Deterministic pre-screening rule engine matching all Central and West Bengal scholarships.
 * Checks category, domicile, income ceiling, education level, minimum marks, gender,
 * special criteria, and 2026-27 NSP + State overlap rules.
 */
export function evaluateEligibility(profile) {
  const income = Number(profile.family_income) || 0;
  const percentage = Number(profile.percentage) || 0;
  const age = Number(profile.age) || 18;
  const category = normalizeCategory(profile.category);
  const state = (profile.state || '').trim();
  const eduLevel = profile.education_level || '';
  const gender = (profile.gender || '').trim();
  const otherSch = profile.other_scholarship || 'none'; // 'none' | 'merit' | 'welfare'

  const results = SCHOLARSHIPS_DATA.map((scheme) => {
    const passReasons = [];
    const failReasons = [];
    const warnings = [];

    // 1. Domicile Check
    if (scheme.required_domicile && !scheme.required_domicile.includes(state)) {
      failReasons.push(`Requires domicile in ${scheme.required_domicile.join(' / ')} (you selected ${state || 'unspecified'})`);
    } else if (scheme.required_domicile) {
      passReasons.push(`Domicile matched (${state})`);
    }

    // 2. Category Check
    if (!scheme.target_categories.includes('ALL')) {
      if (!scheme.target_categories.includes(category)) {
        failReasons.push(`Reserved for ${scheme.target_categories.join('/')} category (your category: ${category})`);
      } else {
        passReasons.push(`Category matched (${category})`);
      }
    } else {
      passReasons.push('Open to all eligible categories');
    }

    // 3. Education Level Check
    if (eduLevel && !scheme.education_levels.includes(eduLevel)) {
      failReasons.push('Current education level does not match scheme stage');
    } else if (eduLevel) {
      passReasons.push('Academic course level matches');
    }

    // 4. Income Ceiling Check (with Aikyashree pre/post vs MCM distinction)
    let effectiveIncomeLimit = scheme.income_limit;
    if (scheme.id === 'wb-aikyashree') {
      effectiveIncomeLimit = ['UG_PRO', 'PG_TECH'].includes(eduLevel) ? 250000 : 200000;
    }
    if (effectiveIncomeLimit !== null) {
      if (income > effectiveIncomeLimit) {
        failReasons.push(`Family income ₹${income.toLocaleString('en-IN')} exceeds ₹${(effectiveIncomeLimit / 100000).toFixed(2)}L ceiling`);
      } else {
        passReasons.push(`Family income ₹${income.toLocaleString('en-IN')} within ₹${(effectiveIncomeLimit / 100000).toFixed(2)}L limit`);
      }
    }

    // 5. Minimum / Maximum Percentage Check
    let minPct = scheme.min_percentage;
    if (scheme.sc_st_relaxation && (category === 'SC' || category === 'ST')) {
      minPct = Math.max(0, minPct - scheme.sc_st_relaxation);
    }
    if (scheme.id === 'wb-svmcm') {
      if (eduLevel === 'PG_GENERAL') minPct = 53;
      else if (eduLevel === 'PG_TECH') minPct = 55;
      else minPct = 60;
    }
    if (scheme.id === 'central-csss') {
      if (profile.above_80_percentile) {
        passReasons.push('Above 80th percentile in Class XII verified');
      } else if (percentage < 80) {
        failReasons.push('Requires above 80th percentile in Class XII board exams');
      } else {
        warnings.push('Verify that your Class XII score falls in the top 80th percentile of your board');
      }
    } else if (minPct !== null && minPct !== undefined) {
      if (percentage < minPct) {
        failReasons.push(`Requires minimum ${minPct}% marks (entered: ${percentage}%)`);
      } else {
        passReasons.push(`Marks (${percentage}%) meet ${minPct}% threshold`);
      }
    }
    if (scheme.max_percentage && percentage > scheme.max_percentage) {
      warnings.push(`Nabanna typically targets 50–60% scorers; with ${percentage}% you may qualify for higher-paying SVMCM instead`);
    }

    // 6. Gender & Marital Check (Kanyashree)
    if (scheme.required_gender) {
      if (gender !== scheme.required_gender) {
        failReasons.push(`Only for ${scheme.required_gender} students`);
      } else if (scheme.id === 'wb-kanyashree') {
        if (profile.is_unmarried === false) {
          failReasons.push('Applicant must be unmarried for Kanyashree Prakalpa');
        } else if (age < 13 || age > 19) {
          failReasons.push(`Age must be 13–18 years (entered: ${age})`);
        } else {
          passReasons.push('Unmarried female aged 13–18 criteria met');
        }
      }
    }

    // 7. Special Conditions
    if (scheme.special_condition === 'pwd_40' && !profile.has_pwd_40) {
      failReasons.push('Requires 40%+ benchmark disability & UDID card');
    }
    if (scheme.special_condition === 'capf_ward' && !profile.is_capf_ward) {
      failReasons.push('Requires being a ward of CAPF / Assam Rifles personnel');
    }
    if (scheme.special_condition === 'martyr_ward' && !profile.is_martyr_ward) {
      failReasons.push('Requires being a ward of martyred police personnel');
    }
    if (scheme.special_condition === 'top_institution' && !profile.in_top_institution) {
      failReasons.push('Requires admission in a government-notified top institution / school');
    }
    if (scheme.special_condition === 'swanath_orphan_covid_martyr' && !profile.is_swanath_eligible) {
      failReasons.push('Restricted to orphans, COVID-affected parent wards, or armed forces martyr wards');
    }

    // 8. Overlap Rule Check (2026-27 NSP Rule vs State Single-Scholarship Rule)
    if (otherSch !== 'none') {
      if (scheme.requires_no_other_scholarship) {
        if (scheme.scope === 'state') {
          failReasons.push('State rule bars students already receiving another scholarship for the same course');
        } else if (scheme.category_type === 'Merit-Based' && otherSch === 'merit') {
          failReasons.push('NSP 2026–27 allows only ONE merit-based scholarship at a time');
        } else if (scheme.id === 'central-csss') {
          failReasons.push('PM-USP CSSS requires not receiving any other scholarship');
        } else {
          warnings.push('Check portal conflict rules before holding concurrent scholarships');
        }
      } else if (scheme.scope === 'central' && scheme.category_type === 'Welfare-Based' && otherSch === 'merit') {
        passReasons.push('Allowed under NSP 2026–27 (1 Merit + Welfare stacking)');
      } else if (scheme.scope === 'state') {
        warnings.push('Most West Bengal state schemes bar receiving another scholarship for the same course');
      }
    }

    let status = 'Eligible';
    if (failReasons.length > 0) {
      status = 'Not Eligible';
    } else if (warnings.length > 0) {
      status = 'Conditional';
    }

    return {
      ...scheme,
      eligibility_status: status,
      passReasons,
      failReasons,
      warnings,
    };
  });

  return {
    central: results.filter((r) => r.scope === 'central'),
    state: results.filter((r) => r.scope === 'state'),
  };
}

export function getScholarshipNumericAmount(nameOrId) {
  const found = SCHOLARSHIPS_DATA.find(
    (s) => s.id === nameOrId || s.name.toLowerCase() === (nameOrId || '').toLowerCase()
  );
  if (found) return found.numeric_benefit;
  if ((nameOrId || '').includes('Pre-Matric')) return 3500;
  if ((nameOrId || '').includes('Post-Matric')) return 15000;
  if ((nameOrId || '').includes('Fellowship')) return 372000;
  return 25000;
}
