/* =========================================================
   診療メニューの内容
   文は [日本語, English, 简体中文, 한국어] の順に並べています。
   料金は fee: [[名前, 金額(円)], ...] の形です。金額を変えるときは数字だけ直してください。
   ========================================================= */
window.MENU = [
  {
    id: "naika", icon: "steth", img: "images/hero02.jpg",
    t: ["内科", "Internal Medicine", "内科", "내과"],
    lead: [
      "宇美町近隣にお住まいの方に安心して通院していただける、内科全般のクリニックです。生活習慣病を中心としたかかりつけ医を目指し、採血・心電図・レントゲン・超音波・胃カメラ等による早期発見と治療はもちろん、発病予防も大切にしています。食事・運動も、お一人おひとりの状況に合わせて一緒に考えていきます。",
      "A general internal medicine clinic for residents of Umi and nearby areas. As your family doctor we focus on lifestyle-related diseases — early detection and treatment using blood tests, ECG, X-ray, ultrasound and gastroscopy, as well as prevention. We also think about diet and exercise together with you, according to your situation.",
      "面向宇美町及周边居民的综合内科诊所。我们以生活习惯病为中心，力求成为您的家庭医生：通过抽血、心电图、X光、超声、胃镜等进行早期发现与治疗，同时重视疾病预防，并根据每位患者的情况一起考虑饮食与运动。",
      "우미마치 인근에 거주하시는 분들이 안심하고 다니실 수 있는 내과 전반 클리닉입니다. 생활습관병을 중심으로 한 주치의를 목표로, 채혈・심전도・X선・초음파・위내시경 등을 통한 조기 발견과 치료는 물론 발병 예방도 중요하게 생각합니다. 식사와 운동도 개개인의 상황에 맞추어 함께 생각해 갑니다."
    ],
    blocks: [
      { h: ["当院で受けていただける検査・治療", "Tests & treatments available", "本院可进行的检查与治疗", "본원에서 받으실 수 있는 검사・치료"],
        pts: [
          ["聴力検査・肺機能検査", "Hearing test / lung function test", "听力检查・肺功能检查", "청력검사・폐기능검사"],
          ["尿・便・血液検査（腫瘍マーカー等の特殊検査を含む）", "Urine, stool and blood tests (incl. tumor markers)", "尿・便・血液检查（含肿瘤标志物等特殊检查）", "소변・대변・혈액검사(종양표지자 등 특수검사 포함)"],
          ["胸部X線検査・心電図", "Chest X-ray / ECG", "胸部X光・心电图", "흉부 X선 검사・심전도"],
          ["腹部超音波検査・胃カメラ", "Abdominal ultrasound / gastroscopy", "腹部超声・胃镜", "복부 초음파・위내시경"],
          ["肝炎ウイルス検査・糖尿病検査", "Hepatitis virus test / diabetes test", "肝炎病毒检查・糖尿病检查", "간염 바이러스 검사・당뇨병 검사"],
          ["健康診断・特定健診・じん肺検診", "Health checkups / specific health checkups / pneumoconiosis screening", "健康检查・特定体检・尘肺检查", "건강검진・특정검진・진폐검진"],
          ["禁煙外来・舌下免疫療法・運動指導", "Smoking cessation / sublingual immunotherapy / exercise guidance", "戒烟门诊・舌下免疫疗法・运动指导", "금연 외래・설하면역요법・운동 지도"]
        ] }
    ]
  },
  {
    id: "ichou", icon: "stomach", img: "images/medical02_img.png",
    t: ["胃腸内科", "Gastroenterology", "肠胃内科", "위장내과"],
    lead: [
      "食道・胃・十二指腸・小腸・大腸といった消化管や、肝臓・胆嚢・膵臓・脾臓など、消化器全般の診断・治療を行っています。症状がなく偶然見つかる病気も多いものです。「今症状が無いから健康だ」と過信せず、気になることはご相談ください。当院では、経口よりも細い経鼻内視鏡を行っています。",
      "We diagnose and treat the whole digestive system: esophagus, stomach, duodenum, small and large intestine, liver, gallbladder, pancreas and spleen. Many diseases are found by chance without any symptoms, so please do not assume you are healthy just because you feel fine. We use a thin transnasal endoscope, which is slimmer than an oral one.",
      "对食道、胃、十二指肠、小肠、大肠等消化道，以及肝、胆、胰、脾等消化器官进行全面的诊断与治疗。很多疾病是在没有症状时偶然发现的，请不要因为“现在没有症状”就过于放心。本院采用比经口更细的经鼻内镜。",
      "식도・위・십이지장・소장・대장 등의 소화관과 간・담낭・췌장・비장 등 소화기 전반의 진단과 치료를 합니다. 증상 없이 우연히 발견되는 병도 많습니다. ‘지금 증상이 없으니 건강하다’고 과신하지 마시고 상담해 주세요. 본원에서는 경구보다 가는 경비 내시경을 시행합니다."
    ],
    blocks: []
  },
  {
    id: "kensa", icon: "scope",
    t: ["胃カメラ・エコー検査", "Gastroscopy & Ultrasound", "胃镜・超声检查", "위내시경・초음파 검사"],
    lead: [
      "胃カメラ（上部消化管内視鏡）は、直径約6mmの細い管を鼻または口から挿入し、食道・胃・十二指腸を観察する検査です。検査時間は約5〜10分です。腹部超音波検査では、肝臓・胆嚢・膵臓・脾臓・腎臓などを調べます。",
      "In a gastroscopy, a thin tube about 6 mm in diameter is inserted through the nose or mouth to examine the esophagus, stomach and duodenum. It takes about 5–10 minutes. Abdominal ultrasound examines the liver, gallbladder, pancreas, spleen, kidneys and more.",
      "胃镜（上消化道内镜）是将直径约6mm的细管经鼻或口插入，观察食道、胃和十二指肠的检查，时间约5～10分钟。腹部超声可检查肝、胆、胰、脾、肾等脏器。",
      "위내시경(상부소화관 내시경)은 지름 약 6mm의 가는 관을 코 또는 입으로 넣어 식도・위・십이지장을 관찰하는 검사입니다. 검사 시간은 약 5~10분입니다. 복부 초음파 검사에서는 간・담낭・췌장・비장・신장 등을 살펴봅니다."
    ],
    blocks: [
      { h: ["胃カメラ検査の流れ", "How a gastroscopy works", "胃镜检查流程", "위내시경 검사 순서"],
        steps: [
          ["前日：夕食は20時までに済ませてください。水・お茶は飲めます（アルコール・ジュースは不可）。", "Day before: finish dinner by 20:00. Water and tea are fine (no alcohol or juice).", "前一天：请在20点前吃完晚饭。可以喝水和茶（不可饮酒和果汁）。", "전날: 저녁 식사는 20시까지 마쳐 주세요. 물・차는 드셔도 됩니다(술・주스는 불가)."],
          ["当日：朝は絶食です。水・お茶は7時まで。お薬の指示がある方は朝6時に内服してください。", "On the day: no breakfast. Water and tea until 7:00. If instructed, take your medicine at 6:00.", "当天：早上禁食。水和茶可喝到7点。有服药指示者请在早上6点服用。", "당일: 아침은 금식입니다. 물・차는 7시까지. 약 지시가 있는 분은 아침 6시에 복용해 주세요."],
          ["検査：胃の中をきれいにする薬を飲み、鼻または口に麻酔をして検査します。", "Exam: you drink a medicine to clear the stomach, then the nose or throat is numbed before the exam.", "检查：服用清洁胃部的药物，在鼻或口部麻醉后进行检查。", "검사: 위 속을 깨끗하게 하는 약을 드신 후, 코 또는 입에 마취를 하고 검사합니다."],
          ["終了後：医師から説明があります。検査後1時間は飲食できません。", "Afterwards: the doctor explains the results. No food or drink for 1 hour.", "检查后：医师会进行说明。检查后1小时内不能饮食。", "종료 후: 의사가 설명해 드립니다. 검사 후 1시간은 음식을 드실 수 없습니다."]
        ] },
      { fine: ["緊張や不安の強い方は、心を落ち着かせる注射ができます（その場合、当日の車・自転車・バイクの運転はできません）。他院で治療中の方は、お薬手帳とお薬を必ずお持ちください。", "If you are very anxious, a sedative injection is available (you cannot drive or ride a bicycle or motorbike that day). If you are being treated elsewhere, please bring your medication record and medicines.", "紧张或不安感较强的患者可注射镇静剂（当天不能开车、骑自行车或摩托车）。正在其他医院治疗的患者，请务必携带用药手册和药物。", "긴장이나 불안이 심한 분은 진정 주사를 맞으실 수 있습니다(그 경우 당일 자동차・자전거・오토바이 운전은 할 수 없습니다). 다른 병원에서 치료 중인 분은 약 수첩과 약을 꼭 가져와 주세요."] }
    ]
  },
  {
    id: "vaccine", icon: "syringe", img: "images/medical03_img.png",
    t: ["予防接種", "Vaccinations", "预防接种", "예방접종"],
    lead: [
      "インフルエンザ・高齢者肺炎球菌・B型肝炎・水痘・日本脳炎・コロナワクチンの予防接種を行っています。接種後は急な体調変化に対応するため、15分程度待合で様子を見させていただきます。お時間に余裕を持ってお越しください。",
      "We offer vaccinations for influenza, pneumococcus (for seniors), hepatitis B, chickenpox, Japanese encephalitis and COVID-19. After vaccination you will be asked to wait about 15 minutes in the waiting room in case of any sudden reaction, so please allow enough time.",
      "本院可接种流感、老年人肺炎球菌、乙肝、水痘、日本脑炎、新冠疫苗。为应对接种后的突发身体变化，接种后需在候诊室观察约15分钟，请预留充足时间。",
      "인플루엔자・고령자 폐렴구균・B형 간염・수두・일본뇌염・코로나 백신 예방접종을 합니다. 접종 후 갑작스러운 몸 상태 변화에 대응하기 위해 15분 정도 대기실에서 상태를 지켜봅니다. 시간 여유를 두고 방문해 주세요."
    ],
    blocks: [
      { fee: [
          [["インフルエンザ（一般）", "Influenza (general)", "流感疫苗（普通）", "인플루엔자(일반)"], 3600],
          [["コロナワクチン（一般）", "COVID-19 (general)", "新冠疫苗（普通）", "코로나 백신(일반)"], 15700],
          [["コロナワクチン（高齢者助成・糟屋郡在住）", "COVID-19 (senior subsidy, Kasuya-gun residents)", "新冠疫苗（老年人补助・糟屋郡居民）", "코로나 백신(고령자 지원・가스야군 거주)"], 7800],
          [["コロナワクチン（高齢者助成・福岡市在住）", "COVID-19 (senior subsidy, Fukuoka City residents)", "新冠疫苗（老年人补助・福冈市居民）", "코로나 백신(고령자 지원・후쿠오카시 거주)"], 12000]
        ],
        fine: [
          "宇美町在住の65歳以上の方は、シーズン中1回目のインフルエンザワクチンが無料です。助成期間：令和8年10月1日〜令和9年3月31日。無断でキャンセルされた方は、次年度より予約をお断りすることがあります。",
          "For Umi Town residents aged 65 or over, the first influenza vaccination of the season is free. Subsidy period: Oct 1, 2026 – Mar 31, 2027. No-shows may be declined reservations from the following year.",
          "居住在宇美町的65岁以上人士，本季第一次流感疫苗免费。补助期间：2026年10月1日～2027年3月31日。无故取消者，下一年度起可能无法预约。",
          "우미마치에 거주하는 65세 이상은 시즌 중 첫 번째 인플루엔자 백신이 무료입니다. 지원 기간: 2026년 10월 1일~2027년 3월 31일. 무단 취소하신 분은 다음 연도부터 예약을 거절할 수 있습니다."
        ] }
    ]
  },
  {
    id: "kenshin", icon: "clipboard", img: "images/medical06_img.png",
    t: ["健康診断", "Health Checkups", "健康检查", "건강검진"],
    lead: [
      "雇い入れ時・定期健康診断（労働安全衛生規則 第43・44条）、じん肺検診（呼吸機能検査を含む）を行っています。健康診断（自費）は予約なしでお受けいただけます。企業様のまとまった健診もお気軽にご相談ください。",
      "We provide pre-employment and periodic health checkups (under Japan's Industrial Safety and Health regulations) and pneumoconiosis screening including lung function tests. Self-pay checkups are available without a reservation. Group checkups for companies are welcome.",
      "本院提供入职体检・定期体检（依据劳动安全卫生规则第43・44条）以及尘肺检查（含呼吸功能检查）。自费健康检查无需预约，也欢迎企业团体体检咨询。",
      "채용 시・정기 건강검진(노동안전위생규칙 제43・44조), 진폐검진(호흡기능검사 포함)을 시행합니다. 건강검진(비급여)은 예약 없이 받으실 수 있습니다. 기업 단체 검진도 편하게 문의해 주세요."
    ],
    blocks: [
      { fee: [
          [["定期健康診断", "Periodic health checkup", "定期健康检查", "정기 건강검진"], 8500],
          [["血液検査", "Blood test", "血液检查", "혈액검사"], 3500],
          [["じん肺検査", "Pneumoconiosis screening", "尘肺检查", "진폐검사"], 4000]
        ] }
    ]
  },
  {
    id: "diet", icon: "bowl", img: "images/medical04_img.png",
    t: ["低炭水化物ダイエット", "Low-Carb Diet Guidance", "低碳水化合物饮食", "저탄수화물 다이어트"],
    lead: [
      "当院でおすすめしているのは、カロリー制限食ではなく「緩やかな糖質制限食」です。糖質制限食は体重・血糖・脂質・血圧のいずれにも有効であることが報告されており、極端な制限と緩やかな制限とで肥満やインスリン抵抗性の改善に差がないとの報告もあります。当院では、医師が具体的にご指導いたします。",
      "What we recommend is not a calorie-restricted diet but a moderate low-carbohydrate diet. Low-carb diets have been reported to be effective for weight, blood sugar, lipids and blood pressure, and studies have found no difference between strict and moderate restriction in improving obesity or insulin resistance. Our doctor gives you specific, practical guidance.",
      "本院推荐的不是限制热量的饮食，而是“温和的限糖饮食”。研究报告显示，限糖饮食对体重、血糖、血脂、血压均有效，且极端限糖与温和限糖在改善肥胖和胰岛素抵抗方面没有差异。本院由医师进行具体指导。",
      "본원에서 권해 드리는 것은 칼로리 제한식이 아니라 ‘완만한 당질 제한식’입니다. 당질 제한식은 체중・혈당・지질・혈압 모두에 효과가 있다고 보고되어 있으며, 극단적인 제한과 완만한 제한 사이에 비만이나 인슐린 저항성 개선의 차이가 없다는 보고도 있습니다. 본원에서는 의사가 구체적으로 지도해 드립니다."
    ],
    blocks: [
      { h: ["ポイント", "Key points", "要点", "포인트"],
        pts: [
          ["カロリー制限食ではありません（骨密度や筋肉量の低下が報告されているため）", "Not a calorie-restricted diet (which has been reported to reduce bone density and muscle mass)", "不是限制热量的饮食（因有报告称其会导致骨密度和肌肉量下降）", "칼로리 제한식이 아닙니다(골밀도와 근육량 저하가 보고되어 있기 때문)"],
          ["無理のない、緩やかな炭水化物制限です", "A gentle, sustainable reduction of carbohydrates", "不勉强的、温和的碳水化合物限制", "무리 없는 완만한 탄수화물 제한입니다"]
        ] }
    ]
  },
  {
    id: "exercise", icon: "run", img: "images/hero04.jpg",
    t: ["運動指導", "Exercise Guidance", "运动指导", "운동 지도"],
    lead: [
      "持病や年齢を考慮したうえで、お一人おひとりに合った低強度の有酸素運動やストレッチを判断し、併設のスタジオで行います（人と話しながらできる「ニコニコペース」が基本です）。当院に定期通院いただいている患者様専用です。タオルと動きやすい服装をご準備ください。",
      "Taking your age and health conditions into account, we choose low-intensity aerobic exercise and stretching that suit you, carried out in our in-house studio — at an easy pace where you can still chat. This service is for patients who visit our clinic regularly. Please bring a towel and comfortable clothes.",
      "综合考虑慢性病和年龄后，为每位患者选择合适的低强度有氧运动和拉伸，在院内运动室进行（以能边聊天边运动的“微笑节奏”为基本）。仅限在本院定期就诊的患者。请准备毛巾和便于活动的服装。",
      "지병과 연령을 고려하여 개개인에게 맞는 저강도 유산소 운동과 스트레칭을 판단하고, 병설 스튜디오에서 진행합니다(대화하면서 할 수 있는 ‘니코니코 페이스’가 기본입니다). 본원에 정기적으로 통원하시는 환자분 전용입니다. 수건과 움직이기 편한 복장을 준비해 주세요."
    ],
    blocks: [
      { h: ["よくあるご質問", "FAQ", "常见问题", "자주 묻는 질문"],
        pts: [
          ["運動指導は強制ではありません。診療のみでも構いません。", "Exercise guidance is optional — you are welcome to come for consultation only.", "运动指导并非强制，只接受诊疗也可以。", "운동 지도는 강제가 아닙니다. 진료만 받으셔도 됩니다."],
          ["当院に通院中の患者様は無料で受けられます（クラスにより人数制限があります）。", "It is free for our regular patients (class sizes are limited).", "在本院就诊的患者可免费参加（部分课程有人数限制）。", "본원에 통원 중인 환자분은 무료로 받으실 수 있습니다(클래스에 따라 인원 제한이 있습니다)."],
          ["持病によっては、運動ができないと判断する場合があります。", "Depending on your condition, the doctor may judge that exercise is not suitable.", "根据病情，医师可能判断不适合运动。", "지병에 따라 운동이 불가하다고 판단할 수 있습니다."],
          ["院長はNESTA・PFT（パーソナルフィットネストレーナー）有資格者です。", "Our director is a NESTA-certified Personal Fitness Trainer (PFT).", "院长持有NESTA・PFT（私人健身教练）资格。", "원장은 NESTA・PFT(퍼스널 피트니스 트레이너) 자격 보유자입니다."]
        ] }
    ]
  },
  {
    id: "mounjaro", icon: "pen", img: "images/medical13_img.png",
    t: ["マンジャロ・ゼップバウンド", "Mounjaro / Zepbound", "Mounjaro・Zepbound（替尔泊肽）", "마운자로・젭바운드"],
    lead: [
      "2型糖尿病治療および肥満症治療に用いられる「マンジャロ・ゼップバウンド（一般名：チルゼパチド）」による治療を行っています。週1回の皮下注射で、2.5mg〜15mgのすべての用量を取り扱っています。適応は医師が診察のうえ判断し、用量は安全性を重視して段階的に調整します。オンライン診療にも対応しています。",
      "We offer treatment with Mounjaro / Zepbound (tirzepatide), used for type 2 diabetes and obesity. It is a once-weekly subcutaneous injection and we carry all doses from 2.5 mg to 15 mg. The doctor decides whether it is suitable after an examination, and the dose is adjusted step by step with safety first. Online consultation is also available.",
      "本院提供用于2型糖尿病及肥胖症治疗的“Mounjaro・Zepbound（通用名：替尔泊肽）”治疗。每周一次皮下注射，备有2.5mg～15mg全部剂量。是否适用由医师诊察后判断，剂量以安全为重逐步调整。也可进行线上诊疗。",
      "2형 당뇨병 및 비만 치료에 사용되는 ‘마운자로・젭바운드(일반명: 티르제파타이드)’ 치료를 시행합니다. 주 1회 피하주사이며 2.5mg~15mg 전 용량을 취급합니다. 적응 여부는 의사가 진찰 후 판단하며, 용량은 안전을 중시하여 단계적으로 조정합니다. 온라인 진료도 가능합니다."
    ],
    blocks: [
      { fee: [
          [["マンジャロ皮下注 2.5mg（1本）", "Mounjaro 2.5 mg (1 pen)"], 3120],
          [["マンジャロ皮下注 5mg（1本）", "Mounjaro 5 mg (1 pen)"], 4300],
          [["マンジャロ皮下注 7.5mg（1本）", "Mounjaro 7.5 mg (1 pen)"], 5800],
          [["マンジャロ皮下注 10mg（1本）", "Mounjaro 10 mg (1 pen)"], 7400],
          [["マンジャロ皮下注 12.5mg（1本）", "Mounjaro 12.5 mg (1 pen)"], 8900],
          [["マンジャロ皮下注 15mg（1本）", "Mounjaro 15 mg (1 pen)"], 9900],
          [["ゼップバウンド 2.5mg（1本）", "Zepbound 2.5 mg (1 pen)"], 4720],
          [["ゼップバウンド 5mg（1本）", "Zepbound 5 mg (1 pen)"], 7460],
          [["ゼップバウンド 7.5mg（1本）", "Zepbound 7.5 mg (1 pen)"], 9350],
          [["ゼップバウンド 10mg（1本）", "Zepbound 10 mg (1 pen)"], 10600],
          [["ゼップバウンド 12.5mg（1本）", "Zepbound 12.5 mg (1 pen)"], 11900],
          [["ゼップバウンド 15mg（1本）", "Zepbound 15 mg (1 pen)"], 12900],
          [["英文書類作成料（英文処方箋・診断書など）", "English documents (prescription, medical certificate, etc.)"], 3000]
        ],
        fine: [
          "別途診察代として、初診料3,000円／再診料1,000円がかかります。ダイエット目的の場合は保険適用外の自由診療となります。必ず対面またはオンラインでの診察後のご注文となります。冷蔵保存品のため、ご購入後の返品はできません。効果には個人差があります。",
          "A consultation fee is charged separately: ¥3,000 for the first visit / ¥1,000 for follow-up visits. When used for weight loss, treatment is not covered by insurance. Orders are accepted only after an in-person or online consultation. As this is a refrigerated product, it cannot be returned after purchase. Results vary between individuals.",
          "另需诊察费：初诊3,000日元／复诊1,000日元。以减重为目的时不适用医保，属于自费诊疗。必须在当面或线上诊察后方可订购。本品需冷藏保存，购买后不可退货。效果因人而异。",
          "별도로 진찰료(초진 3,000엔／재진 1,000엔)가 부과됩니다. 다이어트 목적인 경우 보험이 적용되지 않는 자유진료입니다. 반드시 대면 또는 온라인 진찰 후 주문하실 수 있습니다. 냉장 보관 제품이므로 구입 후 반품은 불가합니다. 효과에는 개인차가 있습니다."
        ] },
      { h: ["主な副作用", "Main side effects", "主要副作用", "주요 부작용"],
        pts: [
          ["吐き気・便秘・下痢などの消化器症状（1〜5%程度）。多くは数日で徐々に改善します。", "Digestive symptoms such as nausea, constipation or diarrhea (about 1–5%), which usually improve within a few days.", "恶心、便秘、腹泻等消化道症状（约1～5%），多数在数日内逐渐改善。", "메스꺼움・변비・설사 등의 소화기 증상(1~5% 정도). 대부분 며칠 내에 서서히 개선됩니다."],
          ["ごく稀に低血糖・胆嚢炎・肝障害・膵炎などが起こることがあります。", "Very rarely, hypoglycemia, cholecystitis, liver problems or pancreatitis may occur.", "极少数情况下可能出现低血糖、胆囊炎、肝功能损害、胰腺炎等。", "아주 드물게 저혈당・담낭염・간 장애・췌장염 등이 일어날 수 있습니다."],
          ["妊娠中の方、20歳未満の方などは治療を受けられません。", "Not available for those who are pregnant, under 20, and in certain other cases.", "孕妇、未满20岁者等不能接受治疗。", "임신 중인 분, 20세 미만인 분 등은 치료를 받으실 수 없습니다."]
        ] }
    ]
  },
  {
    id: "men", icon: "male", img: "images/character09_img.png",
    t: ["男性外来", "Men's Health", "男性门诊", "남성 외래"],
    lead: [
      "男性特有の更年期に見られる勃起障害（ED）や、男性型脱毛症（AGA）に対する薬物治療を行います。心疾患をお持ちの場合は使用できない可能性があります。完全自費診療となりますので、詳しくはお電話にてお問い合わせください。",
      "We provide medication for erectile dysfunction (ED) and male-pattern hair loss (AGA). These medicines may not be usable if you have heart disease. Treatment is entirely self-pay; please call us for details.",
      "针对男性更年期常见的勃起功能障碍（ED）和男性型脱发（AGA）进行药物治疗。患有心脏疾病者可能无法使用。全部为自费诊疗，详情请电话咨询。",
      "남성 갱년기에 나타나는 발기부전(ED)과 남성형 탈모(AGA)에 대한 약물 치료를 합니다. 심장질환이 있는 경우 사용하지 못할 수 있습니다. 전액 비급여 진료이므로 자세한 내용은 전화로 문의해 주세요."
    ],
    blocks: [
      { fee: [
          [["バイアグラODフィルム50mg（1枚）", "Viagra OD Film 50 mg (1 film)"], 900],
          [["バイアグラODフィルム50mg（1箱20枚）", "Viagra OD Film 50 mg (box of 20)"], 18040],
          [["タダラフィル錠20mg（1錠）", "Tadalafil 20 mg (1 tablet)"], 1100],
          [["タダラフィル錠20mg（1箱20錠）", "Tadalafil 20 mg (box of 20)"], 22000],
          [["バルデナフィル錠20mg（1錠）", "Vardenafil 20 mg (1 tablet)"], 1650],
          [["バルデナフィル錠20mg（1箱20錠）", "Vardenafil 20 mg (box of 20)"], 33000],
          [["グローミン軟膏（1本）", "Glowmin ointment (1 tube)"], 3850],
          [["フィナステリド錠0.2mg（1箱28錠）", "Finasteride 0.2 mg (box of 28)"], 7040],
          [["フィナステリド錠1mg（1箱28錠）", "Finasteride 1 mg (box of 28)"], 7390]
        ] }
    ]
  },
  {
    id: "hair", icon: "hair", img: "images/medical14_img.png", isNew: true,
    t: ["薄毛治療", "Hair Loss Treatment", "脱发治疗", "탈모 치료"],
    lead: [
      "髪が細くなってきた、抜け毛が増えてきた——そんなお悩みは、早めのケアで進行を抑えることができます。当院では20代からの男女を対象にAGA（男性型・女性型脱毛症）治療を行っています。男性には内服薬（フィナステリド）、女性には外用薬（ミノキシジル等）を中心に、医師が体調を確認のうえご提案します。",
      "Thinning hair or increased hair loss can be slowed with early care. We treat androgenetic alopecia in men and women from their 20s. For men we mainly propose oral medication (finasteride); for women, topical medication (such as minoxidil), after the doctor checks your condition.",
      "头发变细、掉发增多——这些烦恼可通过尽早护理来抑制进展。本院面向20岁以上的男女提供AGA（男性型・女性型脱发）治疗。男性以口服药（非那雄胺）为主，女性以外用药（米诺地尔等）为主，由医师确认身体状况后提出方案。",
      "머리카락이 가늘어졌다, 탈모가 늘었다——이런 고민은 빠른 케어로 진행을 억제할 수 있습니다. 본원에서는 20대 이상의 남녀를 대상으로 AGA(남성형・여성형 탈모) 치료를 합니다. 남성은 내복약(피나스테리드), 여성은 외용약(미녹시딜 등)을 중심으로 의사가 몸 상태를 확인한 후 제안해 드립니다."
    ],
    blocks: [
      { fee: [
          [["初診料", "First visit", "初诊费", "초진료"], 3000],
          [["再診料", "Follow-up visit", "复诊费", "재진료"], 1000],
          [["フィナステリド錠0.2mg（1箱28錠）", "Finasteride 0.2 mg (box of 28)"], 7040],
          [["フィナステリド錠1mg（1箱28錠）", "Finasteride 1 mg (box of 28)"], 7390]
        ],
        fine: [
          "AGA・薄毛治療は自由診療（保険適用外）です。個人差がありますが、多くの場合3〜6ヵ月で変化が感じられます。薬剤によっては性欲減退、肝機能の変化、頭皮のかゆみ・発疹などの報告があります。",
          "Hair loss treatment is not covered by insurance. Results vary, but changes are often noticed in 3–6 months. Depending on the medicine, reduced libido, changes in liver function, or scalp itching/rash have been reported.",
          "AGA・脱发治疗为自费诊疗（不适用医保）。效果因人而异，多数情况下3～6个月可感受到变化。部分药物有性欲减退、肝功能变化、头皮瘙痒・皮疹等报告。",
          "AGA・탈모 치료는 자유진료(보험 미적용)입니다. 개인차가 있지만 대부분 3~6개월 정도에 변화를 느끼실 수 있습니다. 약제에 따라 성욕 감퇴, 간 기능 변화, 두피 가려움・발진 등이 보고되어 있습니다."
        ] }
    ]
  },
  {
    id: "sublingual", icon: "leaf", img: "images/character11_img.png",
    t: ["舌下免疫療法", "Sublingual Immunotherapy", "舌下免疫疗法", "설하면역요법"],
    lead: [
      "スギ花粉症・ダニアレルギー性鼻炎に対する治療法です。治療薬を舌の下に少量から服用し、徐々に増やしながら繰り返すことで体を慣らし、アレルギー反応を起こしにくくしていきます。治療をご希望の方はご相談ください。",
      "A treatment for cedar pollen allergy and dust-mite allergic rhinitis. The medicine is taken under the tongue, starting with a small amount and gradually increasing, so that the body gets used to the allergen and reacts less. Please consult us if you are interested.",
      "针对杉树花粉症和尘螨过敏性鼻炎的治疗方法。将药物置于舌下服用，从少量开始逐渐增加并持续服用，使身体逐渐适应，从而减少过敏反应。有意接受治疗者请咨询。",
      "삼나무 꽃가루 알레르기・진드기 알레르기성 비염에 대한 치료법입니다. 치료약을 혀 밑에 소량부터 복용하고 서서히 늘려 가며 반복함으로써 몸을 익숙하게 하여 알레르기 반응이 잘 일어나지 않도록 합니다. 치료를 희망하시는 분은 상담해 주세요."
    ],
    blocks: []
  },
  {
    id: "smoking", icon: "nosmoke", img: "images/medical12_img.png",
    t: ["禁煙外来", "Smoking Cessation", "戒烟门诊", "금연 외래"],
    lead: [
      "禁煙できないのは意志が弱いからではなく、ニコチン依存症という病気だからです。禁煙外来では、医師によるアドバイスに加えて、ニコチン切れのつらさを和らげる禁煙補助薬（飲み薬）の処方を受けられます。",
      "Not being able to quit is not about weak willpower — nicotine dependence is a medical condition. In our program you receive advice from the doctor and a prescription for oral medication that eases withdrawal symptoms.",
      "戒不了烟并不是因为意志薄弱，而是因为尼古丁依赖症这种疾病。在戒烟门诊，除医师的建议外，还可开具缓解尼古丁戒断症状的戒烟辅助药（口服药）。",
      "금연을 못 하는 것은 의지가 약해서가 아니라 니코틴 의존증이라는 병이기 때문입니다. 금연 외래에서는 의사의 조언과 함께 니코틴 금단 증상을 완화해 주는 금연 보조제(먹는 약)를 처방받으실 수 있습니다."
    ],
    blocks: [
      { h: ["治療の概要", "Overview", "治疗概要", "치료 개요"],
        pts: [
          ["通院期間：12週間・5回通院（2回目以降はおおむね2週間ごと）", "Duration: 12 weeks, 5 visits (about every 2 weeks after the first)", "就诊期间：12周・共5次（第2次起大约每2周一次）", "통원 기간: 12주・5회 통원(2회째부터는 대략 2주마다)"],
          ["費用（3割負担の場合）：13,000〜20,000円", "Cost (with 30% insurance co-payment): ¥13,000–20,000", "费用（自付3成时）：13,000～20,000日元", "비용(본인부담 30%의 경우): 13,000~20,000엔"]
        ] },
      { h: ["健康保険適用の条件", "Conditions for insurance coverage", "适用健康保险的条件", "건강보험 적용 조건"],
        steps: [
          ["前回の禁煙治療（保険適用）から1年以上経っている", "At least 1 year since any previous insured cessation treatment", "距上次戒烟治疗（医保适用）已超过1年", "이전 금연 치료(보험 적용)로부터 1년 이상 경과"],
          ["ニコチン依存症診断テストで5点以上", "Score of 5 or more on the nicotine dependence test", "尼古丁依赖症诊断测试5分以上", "니코틴 의존증 진단 테스트 5점 이상"],
          ["1日の平均喫煙本数 × 喫煙年数 = 200以上（35歳以上の方のみ）", "Cigarettes per day × years smoked = 200 or more (age 35+ only)", "每日平均吸烟支数 × 吸烟年数 = 200以上（仅限35岁以上）", "하루 평균 흡연 개비 수 × 흡연 연수 = 200 이상(35세 이상만)"],
          ["1ヵ月以内に禁煙を始めたい", "You wish to start quitting within 1 month", "希望在1个月内开始戒烟", "1개월 이내에 금연을 시작하고 싶다"],
          ["禁煙治療を受けることに文書で同意する", "You give written consent to the treatment", "以书面形式同意接受戒烟治疗", "금연 치료를 받는 것에 서면으로 동의"]
        ] }
    ]
  },
  {
    id: "jihi", icon: "drop", img: "images/medical07_img01.png",
    t: ["自費診療", "Self-Pay Treatments", "自费诊疗", "비급여 진료"],
    lead: [
      "患者様の体調に合わせた自費診療を行っています。公的保険（1割・3割負担など）はご利用いただけません。クレジットカード決済が可能です。効果には個人差があります。",
      "We offer self-pay treatments tailored to your condition. Public health insurance cannot be used. Credit cards are accepted. Results vary between individuals.",
      "根据患者的身体状况提供自费诊疗。不能使用公共医疗保险。可使用信用卡支付。效果因人而异。",
      "환자분의 몸 상태에 맞춘 비급여 진료를 합니다. 공적 보험은 이용하실 수 없습니다. 신용카드 결제가 가능합니다. 효과에는 개인차가 있습니다."
    ],
    blocks: [
      { fee: [
          [["初診（問診・診療）", "First visit (interview & consultation)", "初诊（问诊・诊疗）", "초진(문진・진료)"], 3000],
          [["再診（問診・診療）", "Follow-up visit", "复诊（问诊・诊疗）", "재진(문진・진료)"], 1000],
          [["プラセンタ注射 1A", "Placenta injection, 1 ampoule", "胎盘素注射 1支", "플라센타 주사 1A"], 1730],
          [["プラセンタ注射 2A", "Placenta injection, 2 ampoules", "胎盘素注射 2支", "플라센타 주사 2A"], 2310],
          [["メタロ・バランス検査（がんリスク検査）", "Metallo-Balance test (cancer risk screening)", "Metallo-Balance检查（癌症风险筛查）", "메탈로 밸런스 검사(암 위험도 검사)"], 19800],
          [["スーグラ50mg × 30日分（メディカルダイエット）", "Suglat 50 mg × 30 days (medical weight loss)", "Suglat 50mg × 30天（医疗减重）", "슈글라트 50mg × 30일분(메디컬 다이어트)"], 8580]
        ],
        fine: [
          "このほか、PFOA・PFAS血中濃度測定、エクエル プチ、点滴メニュー、アップニーク ミニ点眼液などもございます。詳しくはお問い合わせください。プラセンタ注射を受けた方は献血ができなくなります。",
          "We also offer PFOA/PFAS blood level testing, Equelle Puchi, IV drip menus, Upneeq Mini eye drops and more — please ask for details. Please note that you can no longer donate blood after receiving placenta injections.",
          "此外还提供PFOA・PFAS血中浓度检测、Equelle Puchi、点滴项目、Upneeq Mini滴眼液等，详情请咨询。接受胎盘素注射后将不能献血。",
          "이 밖에 PFOA・PFAS 혈중 농도 측정, 에쿠엘 푸치, 수액 메뉴, 업니크 미니 점안액 등도 있습니다. 자세한 내용은 문의해 주세요. 플라센타 주사를 맞으신 분은 헌혈을 하실 수 없게 됩니다."
        ] },
      { h: ["自費診療の流れ", "How it works", "自费诊疗流程", "비급여 진료 순서"],
        steps: [
          ["お電話またはWEB予約でご予約ください。", "Make a reservation by phone or online.", "请通过电话或网上预约。", "전화 또는 온라인으로 예약해 주세요."],
          ["ご来院当日、受付でお名前をお伝えください。", "On the day, give your name at reception.", "来院当天，请在接待处告知姓名。", "내원 당일 접수처에서 성함을 말씀해 주세요."],
          ["持病や内服中のお薬は問診票にご記入ください。", "Write any conditions and current medicines on the questionnaire.", "如有慢性病或正在服用的药物，请填写在问诊表上。", "지병이나 복용 중인 약은 문진표에 기입해 주세요."],
          ["医師が診察します。症状や不安なことをお伝えください。", "The doctor examines you — tell us your symptoms and concerns.", "由医师诊察，请告知症状和担心的事项。", "의사가 진찰합니다. 증상이나 불안한 점을 말씀해 주세요."],
          ["説明にご納得いただけましたら、同意書にサインをいただきます。", "If you agree with the explanation, you sign a consent form.", "对说明内容认可后，请在同意书上签字。", "설명에 납득하시면 동의서에 서명해 주십니다."]
        ] }
    ]
  }
];

/* アイコン（線画） */
window.ICONS = {
  steth: '<path d="M6 4v5a4 4 0 0 0 8 0V4"/><path d="M5 4h2M13 4h2M10 13v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11" r="2"/>',
  stomach: '<path d="M9 3v4c0 2 2 2 4 2 4 0 7 3 7 7s-3 6-7 6c-5 0-8-3-8-6 0-2 2-3 2-3"/><path d="M5 22v-3"/>',
  scope: '<circle cx="8" cy="8" r="4"/><path d="M8 12v3a5 5 0 0 0 10 0v-1"/><circle cx="18" cy="12" r="2"/><path d="M6.500 8h3"/>',
  syringe: '<path d="M17 3l4 4M19 5l-3 3M9 7l8 8-5 5-8-8zM14 6l4 4M4 20l3-3M8 12l2 2M11 9l2 2"/>',
  clipboard: '<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 3.500h6v3H9zM9 13l2 2 4-4"/>',
  bowl: '<path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M9 20h6M9 7c0-1.500 1.500-1.500 1.500-3M13.500 7c0-1.500 1.500-1.500 1.500-3"/>',
  run: '<circle cx="14.500" cy="4.500" r="2"/><path d="M8 9l4-1.500 3 3 3 1M12 7.500l-1.500 6 3.500 2.500v5M10.500 13.500L8 17l-4 1"/>',
  pen: '<rect x="9" y="3" width="6" height="14" rx="2"/><path d="M12 17v4M10 21h4M9 8h6M12 11v3"/>',
  male: '<circle cx="10" cy="14" r="6"/><path d="M14.500 9.500L20 4M15 4h5v5"/>',
  hair: '<circle cx="12" cy="13" r="7"/><path d="M12 6V3M8.500 7L7 4.500M15.500 7L17 4.500M9.500 15a3 3 0 0 0 5 0"/>',
  leaf: '<path d="M20 4C11 4 5 8 5 15c0 1.500.300 2.500.300 2.500C7 19 9 19.500 11 19 18 17.500 20 11 20 4Z"/><path d="M4 21c2-6 6-10 11-12"/>',
  nosmoke: '<circle cx="12" cy="12" r="9"/><path d="M5.500 5.500l13 13M7 13h7M16.500 13h.500v2h-3"/>',
  drop: '<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11Z"/><path d="M9.500 14.500a2.500 2.500 0 0 0 2.500 2.500"/>'
};
