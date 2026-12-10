// Editorial overrides shared by homepage and expert directory.
import type { Lang } from "./ExpertCollection";
type DirectoryInfo = { specialties: string[]; bio: string; career?: string[] };
export const directoryOverrides: Record<string, Record<Lang, DirectoryInfo>> = {
  "nemoto": {
    "ja": {
      "specialties": [
        "会計監査（国内・外資系企業）",
        "J-SOX・内部統制構築",
        "IFRS・国際会計",
        "企業価値評価・バリュエーション"
      ],
      "bio": "東京大学工学部卒業。BDO International東京事務所および監査法人トーマツにて、会計監査、外資系企業の監査、IPO支援、デューデリジェンス、内部統制構築などに従事する。\n\n2006年の独立開業後は、上場・非上場企業に対し、J-SOX対応、財務コンサルティング、企業価値算定、税務申告などのサービスを提供。\n\n2014年、シンガポール証券取引所（SGX）上場のAccordia Golf Trustの運営会社であるAccordia Golf Trust Management Pte. Ltd.のCFOに就任。4年間のシンガポール滞在中に決算開示、IR（投資家向け広報）、内部統制構築に従事。\n\n現在は、日本橋国際会計事務所の代表、税理士法人 日本橋国際会計事務所およびJ-Bridge国際監査法人の代表社員を務める。",
      "career": [
        "東京大学工学部卒業",
        "2000年 三優監査法人（BDO International）に入所",
        "2004年 監査法人トーマツに入所",
        "2006年 根本公認会計士事務所を開業",
        "2014年　Accordia Golf Trust Management Pte Ltd/ CFO (シンガポール証券取引所上場)",
        "2019年 日本橋国際会計事務所を開設",
        "2023年 税理士法人 日本橋国際会計事務所を設立、代表社員に就任",
        "2024年 J-Bridge国際監査法人の代表社員に就任",
        "2026年～ Luare Consultingと協業"
      ]
    },
    "en": {
      "specialties": [
        "Financial audit (Japanese and foreign-affiliated companies)",
        "J-SOX & internal control design",
        "IFRS & international accounting",
        "Corporate valuation"
      ],
      "bio": "A graduate of the Faculty of Engineering at the University of Tokyo, he worked on financial audits, audits of foreign-affiliated companies, IPO support, due diligence, internal control design and related activities at the BDO International Tokyo office and Deloitte Touche Tohmatsu.\n\nAfter establishing his own practice in 2006, he provided J-SOX support, financial consulting, corporate valuation and tax filing services to listed and unlisted companies.\n\nIn 2014, he became CFO of Accordia Golf Trust Management Pte. Ltd., the trustee-manager of Accordia Golf Trust, which was listed on the Singapore Exchange (SGX). During four years in Singapore, he worked on financial disclosure, investor relations (IR) and internal control design.\n\nHe currently leads Nihonbashi International Accounting Office and serves as a representative partner of both its associated tax accountant corporation and J-Bridge International Audit Firm.",
      "career": [
        "Graduated from the Faculty of Engineering, University of Tokyo",
        "2000 — Joined Sanyu Audit Corporation (BDO International)",
        "2004 — Joined Deloitte Touche Tohmatsu",
        "2006 — Established Nemoto CPA Office",
        "2014 — Accordia Golf Trust Management Pte Ltd / CFO (Singapore Exchange listing)",
        "2019 — Established Nihonbashi International Accounting Office",
        "2023 — Established the Nihonbashi International Accounting Office tax accountant corporation and became a representative partner",
        "2024 — Became representative partner at J-Bridge International Audit Firm",
        "2026–present — Collaborating with Luare Consulting"
      ]
    },
    "zh": {
      "specialties": [
        "财务审计（日本本土及外资企业）",
        "J-SOX与内部控制建设",
        "IFRS与国际会计",
        "企业估值"
      ],
      "bio": "毕业于东京大学工学部。曾在BDO International东京事务所及德勤日本审计法人从事财务审计、外资企业审计、IPO支持、尽职调查和内部控制建设等工作。\n\n2006年独立执业后，为上市及非上市企业提供J-SOX支持、财务咨询、企业估值和税务申报等服务。\n\n2014年，就任新加坡交易所（SGX）上市的Accordia Golf Trust的受托管理公司Accordia Golf Trust Management Pte. Ltd.的首席财务官（CFO）。在新加坡工作四年期间，负责财务披露、投资者关系（IR）及内部控制建设。\n\n现任日本桥国际会计事务所代表、税理士法人日本桥国际会计事务所及J-Bridge国际审计法人的代表合伙人。",
      "career": [
        "毕业于东京大学工学部",
        "2000年 加入三优审计法人（BDO International）",
        "2004年 加入德勤日本审计法人",
        "2006年 创立根本公认会计士事务所",
        "2014年 Accordia Golf Trust Management Pte Ltd / 首席财务官（CFO，新加坡交易所上市）",
        "2019年 创立日本桥国际会计事务所",
        "2023年 设立税理士法人日本桥国际会计事务所并就任代表合伙人",
        "2024年 就任J-Bridge国际审计法人代表合伙人",
        "2026年至今 与Luare Consulting开展协作"
      ]
    }
  },
  "shoji": {
    "ja": {
      "specialties": [
        "クロスボーダーM&A",
        "事業戦略・PMI",
        "海外子会社設立・管理",
        "新規事業開発"
      ],
      "bio": "早稲田大学卒業。ブリヂストンで20年以上、海外営業、海外子会社設立、事業管理に従事。上海に4年間駐在し、販売会社の総経理を務める。\n\n英国・豪州企業のM&Aを活用し、デジタル技術を取り込んだ新規事業開発とそのグローバル展開を推進。事業戦略・M&A戦略の策定から買収候補の選定、交渉、クロージング、PMI（買収後の統合）まで責任者として担当し、買収先企業の取締役として経営にも関与。\n\nその後、MUFGの経営企画部にて、フィンテック分野のクロスボーダーM&A、新規事業を担当。\n\n現在は、複数の事業会社の事業戦略構築と実行を支援。",
      "career": [
        "2002年 ブリヂストンに入社",
        "2010年 普利司通（中国）投資有限公司に派遣、販売会社の総経理を務める",
        "2019年 鉱山ソリューション事業戦略推進部の部長に就任",
        "2022年 MUFG経営企画部にて、フィンテックのクロスボーダーM&A、新規事業を担当",
        "2024年 日本橋国際会計事務所に参画",
        "2026年～ Luare Consultingと協業"
      ]
    },
    "en": {
      "specialties": [
        "Cross-border M&A",
        "Business strategy & PMI",
        "Overseas subsidiary establishment & management",
        "New business development"
      ],
      "bio": "A graduate of Waseda University, he spent more than 20 years at Bridgestone, where he worked in international sales, overseas subsidiary establishment and business management, including four years in Shanghai as general manager of a sales company.\n\nThrough M&A involving UK and Australian companies, he led the development and global expansion of new businesses incorporating digital technology, overseeing business and M&A strategy, target selection, negotiations, closing and post-merger integration (PMI). He also participated in the management of acquired companies as a director.\n\nHe subsequently worked in MUFG’s Corporate Planning Department, focusing on cross-border M&A in fintech and new business initiatives.\n\nHe now supports multiple operating companies in developing and executing business strategies.",
      "career": [
        "2002 — Joined Bridgestone",
        "2010 — Assigned to Bridgestone (China) Investment Co., Ltd.; served as general manager of a sales company",
        "2019 — Became department head for mining solutions business strategy",
        "2022 — Worked in MUFG’s Corporate Planning Department on cross-border M&A in fintech and new business initiatives",
        "2024 — Joined Nihonbashi International Accounting Office",
        "2026–present — Collaborating with Luare Consulting"
      ]
    },
    "zh": {
      "specialties": [
        "跨境并购",
        "业务战略与并购后整合",
        "海外子公司设立与管理",
        "新业务开发"
      ],
      "bio": "毕业于早稻田大学。在普利司通工作逾20年，从事海外销售、海外子公司设立和业务管理，曾驻上海四年并担任销售公司总经理。\n\n通过对英国和澳大利亚企业的并购，引入数字技术，推动新业务开发及其全球拓展，负责业务及并购战略、标的筛选、谈判、交割和并购后整合（PMI），并以被收购企业董事的身份参与经营管理。\n\n随后，在MUFG经营企划部负责金融科技领域的跨境并购及新业务。\n\n目前为多家实体经营企业提供业务战略制定与执行支持。",
      "career": [
        "2002年 加入普利司通",
        "2010年 派驻普利司通（中国）投资有限公司，担任销售公司总经理",
        "2019年 就任矿山解决方案事业战略部门负责人",
        "2022年 在MUFG经营企划部负责金融科技领域的跨境并购及新业务",
        "2024年 加入日本桥国际会计事务所",
        "2026年至今 与Luare Consulting开展协作"
      ]
    }
  },
  "matayoshi": {
    "ja": {
      "specialties": [
        "会計監査・J-SOX評価",
        "上場企業の財務管理",
        "決算・開示業務",
        "財務ガバナンス"
      ],
      "bio": "大学卒業後、経済産業省に勤務。2008年に公認会計士試験に合格し、新日本有限責任監査法人（現 EY新日本有限責任監査法人）に入所。精密機器メーカーやJASDAQ上場製造業の監査主査を務め、J-SOX制度導入当初から内部統制評価（整備・運用評価）に従事。\n\nその後、会計事務所で税務申告、株価算定（バリュエーション）を経験し、株式会社ビューティ花壇（現 株式会社ビューティカダンホールディングス、東証スタンダード市場上場）の財務経理部長として、決算・開示業務、新収益認識会計基準への対応、内部統制評価、監査法人対応を統括。\n\n2020年には同社にて取締役兼CFOとして財務戦略・ガバナンス強化を推進し、また複数の関連会社の監査役・取締役も歴任。上場企業の経営管理や財務ガバナンスに関して豊富な実績を有する。\n\n2024年に独立開業し、日本橋国際会計事務所に参画。2026年にJ-Bridge国際監査法人のパートナーに就任。",
      "career": [
        "経済産業省に勤務",
        "2008年 公認会計士試験合格、新日本有限責任監査法人に入所",
        "2011年 公認会計士登録",
        "2015年 よつば綜合事務所に入所",
        "2016年 株式会社ビューティ花壇の財務経理部長に就任",
        "2020年 同社の取締役兼CFOに就任",
        "2024年 又吉公認会計士事務所を開業、日本橋国際会計事務所に参画",
        "2025年 税理士登録",
        "2026年 J-Bridge国際監査法人のパートナーに就任",
        "2026年～ Luare Consultingと協業"
      ]
    },
    "en": {
      "specialties": [
        "Financial audit & J-SOX assessments",
        "Listed-company finance management",
        "Financial closing & disclosure",
        "Financial governance"
      ],
      "bio": "After graduating from university, he worked at Japan’s Ministry of Economy, Trade and Industry (METI). In 2008, he passed the Japanese CPA examination and joined ShinNihon Audit Corporation (now EY ShinNihon). He led audit engagements for precision equipment manufacturers and JASDAQ-listed manufacturers and worked on internal control design and operating effectiveness assessments from the early implementation of J-SOX.\n\nHe subsequently gained experience in tax filing and share valuation at an accounting firm and became head of finance and accounting at Beauty Kadan Co., Ltd. (now Beauty Kadan Holdings, listed on the TSE Standard Market), overseeing financial closing, disclosure, implementation of new revenue recognition standards, internal control assessments and auditor coordination.\n\nIn 2020, as director and CFO of the same company, he advanced financial strategy and strengthened governance. He also held statutory auditor and director positions at several affiliated companies. He has extensive experience in the management and financial governance of listed companies.\n\nIn 2024, he established his own practice and joined Nihonbashi International Accounting Office. In 2026, he became a partner at J-Bridge International Audit Firm.",
      "career": [
        "Worked at Japan’s Ministry of Economy, Trade and Industry (METI)",
        "2008 — Passed the Japanese CPA examination and joined ShinNihon Audit Corporation (now EY ShinNihon)",
        "2011 — Registered as a Japanese CPA",
        "2015 — Joined Yotsuba General Office",
        "2016 — Became head of finance and accounting at Beauty Kadan Co., Ltd.",
        "2020 — Became director and CFO of that company",
        "2024 — Established Matayoshi CPA Office and joined Nihonbashi International Accounting Office",
        "2025 — Registered as a licensed tax accountant",
        "2026 — Became partner at J-Bridge International Audit Firm",
        "2026–present — Collaborating with Luare Consulting"
      ]
    },
    "zh": {
      "specialties": [
        "财务审计与J-SOX评价",
        "上市公司财务管理",
        "决算与信息披露",
        "财务治理"
      ],
      "bio": "大学毕业后曾在日本经济产业省（METI）任职。2008年通过日本注册会计师考试，加入新日本有限责任审计法人（现EY新日本有限责任审计法人）。曾担任精密设备制造商及JASDAQ上市制造企业的审计项目负责人，自J-SOX制度实施初期即参与内部控制评价（设计与运行评价）。\n\n随后在会计事务所积累税务申报及股权估值经验，并担任株式会社ビューティ花壇（现株式会社ビューティカダンホールディングス，东京证券交易所标准市场上市公司）财务会计部部长，统筹决算、信息披露、新收入确认会计准则应对、内部控制评价及与审计法人沟通。\n\n2020年，在该公司担任董事兼CFO，推动财务战略与治理强化，并历任多家关联公司监事及董事。在上市公司经营管理及财务治理方面拥有丰富的实务经验。\n\n2024年独立执业并加入日本桥国际会计事务所。2026年就任J-Bridge国际审计法人合伙人。",
      "career": [
        "曾在日本经济产业省任职",
        "2008年 通过日本注册会计师考试，加入新日本有限责任审计法人",
        "2011年 注册为日本注册会计师",
        "2015年 加入よつば綜合事務所",
        "2016年 就任株式会社ビューティ花壇财务会计部部长",
        "2020年 就任该公司董事兼CFO",
        "2024年 创立又吉公认会计士事务所并加入日本桥国际会计事务所",
        "2025年 注册为日本税理士",
        "2026年 就任J-Bridge国际审计法人合伙人",
        "2026年至今 与Luare Consulting开展协作"
      ]
    }
  },
  "oh": {
    "ja": {
      "specialties": [
        "企業法務・M&A",
        "中国・シンガポール法務",
        "個人情報保護・海外データ保護法",
        "契約・コンプライアンス"
      ],
      "bio": "大阪大学法学部卒業、京都大学法科大学院修了。2017年に弁護士登録し、堂島法律事務所に入所。\n\n中国人民大学法学院で中国法の修士号（LL.M.）を取得し、北京・上海・深圳の法律事務所5か所で研修。シンガポールではBird & Bird ATMDおよびOne Asia Lawyersに出向し、日系企業を中心とした東南アジアの企業法務を経験。\n\n契約、M&A、コンプライアンス、労働法、個人情報保護・海外データ保護法、中国・シンガポール法務、商事紛争を主な取扱分野とする。\n\n中華圏・ASEANの法律事務所や会計事務所とのネットワークを活用し、海外進出・撤退支援、現地法令調査、コンプライアンス確認等に対応。\n\n日本語・中国語（普通話）・英語で対応し、大阪大学大学院人文学研究科の招へい教員（司法通訳論）も務める。",
      "career": [
        "大阪大学法学部法学科卒業、京都大学法科大学院修了",
        "2017年 弁護士登録（修習70期）、堂島法律事務所に入所",
        "2022年9月～2024年6月 北京（立動法律事務所、環球法律事務所、Bird & Bird）、上海（博京法律事務所）、深圳（盛唐法律事務所）で研修",
        "2024年6月 中国人民大学法学院 中国法修士（LL.M.）修了",
        "2024年8月～2025年7月 Bird & Bird ATMD、One Asia Lawyers（シンガポール）に出向",
        "2025年8月 堂島法律事務所に復帰",
        "大阪大学大学院人文学研究科 招へい教員（司法通訳論）",
        "第二東京弁護士会国際委員会委員、中国M&A協会（全联并购公会）会員",
        "2026年～ Luare Consultingと協業"
      ]
    },
    "en": {
      "specialties": [
        "Corporate law & M&A",
        "China & Singapore law",
        "Personal information protection & overseas data protection law",
        "Contracts & compliance"
      ],
      "bio": "A graduate of Osaka University Faculty of Law and Kyoto University Law School, he was admitted to the Japanese bar in 2017 and joined Dojima Law Office.\n\nHe earned an LL.M. in Chinese law at Renmin University of China Law School and trained at five law firms in Beijing, Shanghai and Shenzhen. During secondments to Bird & Bird ATMD and One Asia Lawyers in Singapore, he gained Southeast Asian corporate law experience, particularly serving Japanese businesses.\n\nHis practice includes contracts, M&A, compliance, employment law, personal data protection and overseas data protection laws, China- and Singapore-related legal matters, and commercial disputes.\n\nDrawing on a network of law and accounting firms across Greater China and ASEAN, he assists with overseas market entry and exit, local regulatory research and compliance reviews.\n\nHe works in Japanese, Mandarin Chinese and English, and serves as an invited faculty member teaching judicial interpreting at Osaka University’s Graduate School of Humanities.",
      "career": [
        "Graduated from Osaka University Faculty of Law and Kyoto University Law School",
        "2017 — Admitted to the Japanese bar; joined Dojima Law Office",
        "Sep 2022–Jun 2024 — Trained at Ridra Law Firm, Global Law Firm and Bird & Bird (Beijing), Bourgeon Law Firm (Shanghai) and Shengtang Law Firm (Shenzhen)",
        "Jun 2024 — Completed an LL.M. in Chinese law at Renmin University of China Law School",
        "Aug 2024–Jul 2025 — Seconded to Bird & Bird ATMD and One Asia Lawyers in Singapore",
        "Aug 2025 — Returned to Dojima Law Office",
        "Invited faculty member (judicial interpreting), Graduate School of Humanities, Osaka University",
        "Member of the International Committee of the Daini Tokyo Bar Association and the China Mergers & Acquisitions Association",
        "2026–present — Collaborating with Luare Consulting"
      ]
    },
    "zh": {
      "specialties": [
        "企业法务与并购",
        "中国及新加坡法律",
        "个人信息保护与境外数据保护法",
        "合同与合规"
      ],
      "bio": "毕业于大阪大学法学部，修毕京都大学法科大学院课程。2017年取得日本律师执业资格并加入堂岛法律事务所。\n\n在中国人民大学法学院取得中国法硕士学位（LL.M.），并在北京、上海、深圳五家律师事务所研修。曾派驻新加坡Bird & Bird ATMD及One Asia Lawyers，以日资企业为主要服务对象，积累东南亚企业法务经验。\n\n主要业务包括合同、并购、合规、劳动法、个人信息保护及境外数据保护法、中国及新加坡相关法律事务、商事争议。\n\n依托大中华区及东盟各国律师事务所与会计师事务所的合作网络，提供海外市场进入与退出、当地法规调查及合规审查等法律支持。\n\n可使用日语、中文（普通话）及英语开展业务，并担任大阪大学大学院人文学研究科特邀教员（司法口译）。",
      "career": [
        "毕业于大阪大学法学部法学科，修毕京都大学法科大学院课程",
        "2017年 取得日本律师执业资格，加入堂岛法律事务所",
        "2022年9月至2024年6月 在北京（立动律师事务所、环球律师事务所、Bird & Bird）、上海（博京律师事务所）、深圳（盛唐律师事务所）研修",
        "2024年6月 获中国人民大学法学院中国法硕士学位（LL.M.）",
        "2024年8月至2025年7月 派驻新加坡Bird & Bird ATMD及One Asia Lawyers",
        "2025年8月 返回堂岛法律事务所",
        "大阪大学大学院人文学研究科特邀教员（司法口译）",
        "第二东京律师协会国际委员会委员、全联并购公会会员",
        "2026年至今 与Luare Consulting开展协作"
      ]
    }
  }
};
export const xuMember = {
  "id": "xu",
  "roman": "Jiajun Xu",
  "image": "/images/members/xu.jpg",
  "photoBg": "#EDF5FC",
  "info": {
    "ja": {
      "name": "徐 家駿",
      "qualification": "米国公認会計士（ワシントン州）・公認内部監査人（CIA）",
      "specialties": [
        "J-SOX・内部統制支援",
        "IT統制・ITガバナンス",
        "内部監査・海外子会社の内部統制",
        "ROIC経営導入支援"
      ],
      "bio": "立命館アジア太平洋大学国際経営学部卒業。青山学院大学会計プロフェッション研究科修了（会計監査修士）。\n\n日本電気株式会社（NEC）にて、スーパーコンピュータの事業戦略・グローバル市場開拓支援に従事。その後、コンプライアンス推進部にて、J-SOX評価（全社統制、業務統制、IT全般統制（ITGC）、ITアプリケーション統制（ITAC）、子会社統制）、RPA導入に伴う内部統制影響評価および改善提案を担当。\n\n有限責任監査法人トーマツの監査アドバイザリー事業部では、会社法・金融商品取引法に基づく会計監査、内部統制監査、グループ監査・海外監査対応、日本企業の海外子会社およびIPO準備企業のJ-SOX導入支援、米国企業の子会社に対する内部監査支援、内部統制の文書化支援に従事。また、ROIC経営導入支援、欧州サステナビリティ開示（CSRD）対応なども経験。\n\n現在はエディコンサルティング合同会社の代表社員として、内部統制支援、内部監査、ITガバナンス、ROIC経営導入支援、ITコンサルティング等を手がける。\n\n立命館アジア太平洋大学で英語による会計学の非常勤講師を務めるほか、学校法人立命館の評議員にも就任。",
      "career": [
        "2016年 立命館アジア太平洋大学 国際経営学部卒業、日本電気株式会社（NEC）に入社",
        "2020年 同社コンプライアンス推進部に異動、J-SOX評価に従事",
        "2022年 有限責任監査法人トーマツ 監査アドバイザリー事業部に入所、青山学院大学 会計プロフェッション研究科修了（会計監査修士）",
        "2023年～ 立命館アジア太平洋大学 非常勤講師（英語による会計学）",
        "2025年～ 学校法人立命館 評議員",
        "2026年～ エディコンサルティング合同会社 代表社員",
        "2026年～ Luare Consultingと協業"
      ]
    },
    "en": {
      "name": "Jiajun Xu",
      "qualification": "U.S. CPA (Washington), Certified Internal Auditor (CIA)",
      "specialties": [
        "J-SOX & internal control support",
        "IT controls & IT governance",
        "Internal audit & overseas subsidiary internal controls",
        "ROIC management implementation"
      ],
      "bio": "He graduated from the College of International Management at Ritsumeikan Asia Pacific University and completed the Graduate School of Professional Accountancy at Aoyama Gakuin University (Master of Accountancy and Auditing).\n\nAt NEC, he worked on supercomputer business strategy and global market development support. He subsequently joined the compliance promotion department, where he was responsible for J-SOX assessments (entity-level controls, business process controls, IT general controls (ITGC), IT application controls (ITAC), and subsidiary controls), assessment of the internal control impact of robotic process automation (RPA) implementation, and improvement recommendations.\n\nIn the audit advisory division at Deloitte Touche Tohmatsu, he worked on financial audits under Japan’s Companies Act and Financial Instruments and Exchange Act, internal control audits, group audits and overseas audit coordination, J-SOX implementation support for overseas subsidiaries of Japanese companies and pre-IPO companies, internal audit support for subsidiaries of U.S. companies, and internal control documentation. He also gained experience in ROIC management implementation and European sustainability reporting (CSRD) support.\n\nHe is currently a representative member of Edi Consulting LLC, working on internal control support, internal audit, IT governance, ROIC management implementation and IT consulting.\n\nHe teaches accounting in English as a part-time lecturer at Ritsumeikan Asia Pacific University and also serves as a councilor of the Ritsumeikan Trust.",
      "career": [
        "2016 — Graduated from Ritsumeikan Asia Pacific University, College of International Management; joined NEC",
        "2020 — Transferred to the compliance promotion department; worked on J-SOX assessments",
        "2022 — Joined the audit advisory division at Deloitte Touche Tohmatsu; completed the Graduate School of Professional Accountancy at Aoyama Gakuin University (Master of Accountancy and Auditing)",
        "2023–present — Part-time lecturer at Ritsumeikan Asia Pacific University (accounting in English)",
        "2025–present — Councilor of the Ritsumeikan Trust",
        "2026–present — Representative member of Edi Consulting LLC",
        "2026–present — Collaborating with Luare Consulting"
      ]
    },
    "zh": {
      "name": "徐 家駿",
      "qualification": "美国注册会计师（华盛顿州）、国际注册内部审计师（CIA）",
      "specialties": [
        "J-SOX与内部控制支持",
        "IT控制与IT治理",
        "内部审计与海外子公司内部控制",
        "ROIC经营管理导入支持"
      ],
      "bio": "毕业于立命馆亚洲太平洋大学国际经营学部，修毕青山学院大学会计专业研究科课程（会计审计硕士）。\n\n曾在日本电气株式会社（NEC）从事超级计算机业务战略及全球市场开拓支持。随后转入合规推进部门，负责J-SOX评价（公司层面控制、业务流程控制、IT一般控制（ITGC）、IT应用控制（ITAC）、子公司控制）、RPA导入对内部控制的影响评价及改进建议。\n\n在德勤日本审计法人的审计咨询事业部，从事依据日本《公司法》及《金融商品交易法》开展的财务审计、内部控制审计、集团审计及海外审计协调、日本企业海外子公司及拟上市企业的J-SOX导入支持、美国企业子公司的内部审计支持及内部控制文档化支持。此外，还拥有ROIC经营管理导入支持及欧洲可持续发展信息披露（CSRD）应对等经验。\n\n现任Edi Consulting合同会社代表成员，从事内部控制支持、内部审计、IT治理、ROIC经营管理导入支持及IT咨询等业务。\n\n在立命馆亚洲太平洋大学担任兼职讲师，以英语教授会计学，并担任学校法人立命馆评议员。",
      "career": [
        "2016年 毕业于立命馆亚洲太平洋大学国际经营学部，加入日本电气株式会社（NEC）",
        "2020年 转入合规推进部门，从事J-SOX评价",
        "2022年 加入德勤日本审计法人审计咨询事业部，修毕青山学院大学会计专业研究科课程（会计审计硕士）",
        "2023年至今 立命馆亚洲太平洋大学兼职讲师（英语会计学）",
        "2025年至今 学校法人立命馆评议员",
        "2026年至今 Edi Consulting合同会社代表成员",
        "2026年至今 与Luare Consulting开展协作"
      ]
    }
  }
};
