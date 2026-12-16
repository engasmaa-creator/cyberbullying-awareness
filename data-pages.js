/* ============================================================
   Bilingual content: interface, home, guide, report, rights, dashboard
   ============================================================ */

const SITE = {
  en: {
    lang: "en",
    dir: "ltr",
    siteName: "CyberAware",
    siteTag: "Awareness & Protection Platform",
    nav: { home: "Home", types: "Types", guide: "Protection Guide", report: "Report", rights: "Digital Rights", dashboard: "Dashboard" },
    langButton: "العربية",
    footer: {
      line1: "A student project on cyberbullying awareness and digital rights.",
      line2: "This website is an awareness platform, not an official reporting channel. If you are in immediate danger, call the police (122).",
      hotlines: "Egyptian helplines: Ministry of Interior cybercrime 108 · Child helpline 16000"
    },
    home: {
      badge: "Awareness · Protection · Data",
      title: "Know the bullying. Know what to do about it.",
      lead: "A guide to the six most common forms of cyberbullying, how to deal with each one, the digital rights that protect you, and the numbers behind the problem.",
      cta1: "Explore the types",
      cta2: "Report an incident",
      stats: [
        { value: "46%", label: "of surveyed U.S. teens aged 13 to 17 experienced at least one form of online harassment (Pew Research Center, 2022)." },
        { value: "13%", label: "of surveyed children aged 8 to 12 were excluded from online chats and groups (CyberSafeKids, 2024-2025)." },
        { value: "6", label: "types of cyberbullying explained, each with its own step-by-step guidance." }
      ],
      sectionsTitle: "What you will find here",
      sections: [
        { page: "types", title: "Cyberbullying types", text: "Six types, each with a definition, examples, effects and the right way to respond." },
        { page: "guide", title: "Protection guide", text: "What to do before, during and after an incident, plus a safety checklist you can score." },
        { page: "report", title: "Report an incident", text: "A demo form that shows how a report is collected. Nothing is stored or sent." },
        { page: "rights", title: "Digital rights", text: "Privacy, data protection, freedom of expression, online safety and the right to report." },
        { page: "dashboard", title: "Analytics dashboard", text: "Reports by type, platform, severity and age group, on sample data." }
      ],
      helpTitle: "If you need help now",
      helpText: "Cybercrime and harassment can be reported to the Egyptian Ministry of Interior on 108, and children and families can call the National Council for Childhood and Motherhood helpline on 16000. Save your evidence first, and tell someone you trust.",
      typesTitle: "The six types",
      typesLead: "Each card opens the full page for that type: definition, examples, effects, how to deal with it, the common pattern behind it, the official response in Egypt and an awareness message."
    },
    typesPage: {
      title: "Types of cyberbullying",
      lead: "Cyberbullying takes different shapes. Choosing the right one helps you understand what is happening, and what to do next.",
      open: "Open the guide",
      back: "All types",
      labels: { definition: "Definition", examples: "Examples", effects: "Effects", how: "How to deal with it", phenomenon: "Widespread phenomenon", authorities: "Official response in Egypt", awareness: "Awareness message", sources: "Sources", extra: "Also important" }
    },
    guide: {
      title: "Protection guide",
      lead: "A practical plan for anyone facing online abuse, in order, from the first minute to the follow-up.",
      stepsTitle: "Six steps when it happens",
      steps: [
        { t: "Identify the abuse", d: "Name what is happening. Recognising it as abuse, not a joke and not your fault, is the first step." },
        { t: "Collect evidence", d: "Save screenshots, messages, usernames and links before deleting anything, when it is safe to do so." },
        { t: "Use the report feature", d: "Open the platform's reporting option and pick the category that describes the abuse best." },
        { t: "Block the account", d: "Stop the person from reaching you again. Blocking is not weakness, it is protection." },
        { t: "Follow up", d: "Check for updates from the platform, and contact its support team if nothing changes." },
        { t: "Seek help", d: "If there are serious threats, exploitation or immediate danger, tell a trusted adult and contact the authorities." }
      ],
      quickTitle: "Quick actions by type",
      quickLead: "The first three things to do for each type.",
      safetyTitle: "Online safety",
      safetyLead: "Most incidents start with a stolen account, a suspicious link or too much shared information. These habits close the door.",
      risksTitle: "Common online risks",
      risks: [
        { t: "Phishing", d: "Fake messages or emails pretending to come from a trusted source, to trick you into sharing private information." },
        { t: "Fake websites", d: "Sites designed to look real, that try to steal your information or mislead you." },
        { t: "Suspicious links", d: "Unknown links can lead to unsafe pages or harmful downloads. Do not click links you do not trust." },
        { t: "Account hacking", d: "Someone gains access to an account without permission, putting your privacy and information at risk." }
      ],
      effectsTitle: "What can follow",
      safetyEffects: ["Identity theft.", "Loss of personal information.", "Financial scams.", "Privacy violations.", "Unauthorised access to accounts."],
      habitsTitle: "How to stay safe",
      habits: [
        "Use strong and unique passwords.",
        "Enable two-factor authentication.",
        "Avoid opening suspicious links.",
        "Check website addresses before entering information.",
        "Keep apps and devices updated."
      ],
      checklistTitle: "Security checklist",
      checklistLead: "Tick the habits you already follow to see your score out of 4.",
      checklist: [
        "I use strong, unique passwords.",
        "I enable two-factor authentication.",
        "I avoid suspicious links.",
        "I update my apps regularly."
      ],
      scoreLabel: "Your safety score",
      scoreText: [
        "A good start. Pick one habit to add this week.",
        "You are on the way. Two more habits make a real difference.",
        "Strong. Keep it up and review your accounts monthly.",
        "Excellent. You follow all four habits."
      ],
      safetyMsg: `Your online safety starts with your choices. Protect your information, think before you click, and stay aware of online risks.`,
      hotlineTitle: "Official channels in Egypt",
      hotlines: [
        { n: "108", t: "Ministry of Interior", d: "Hotline for combating information crimes (cybercrime reports)." },
        { n: "16000", t: "National Council for Childhood and Motherhood", d: "Child helpline for children and families." },
        { n: "122", t: "Police emergency", d: "Immediate danger or a threat to your safety." }
      ],
      hotlineNote: "Save the evidence before you call: screenshots, the account name, dates and times."
    },
    report: {
      title: "Report an incident",
      lead: "Try the reporting flow. This form shows how a report is collected and confirmed.",
      notice: "Demo form only. This is not an official reporting channel.",
      ageGroup: "Age group",
      platform: "Social media platform",
      type: "Bullying type",
      severity: "Severity level",
      description: "Description of the incident",
      descriptionPlaceholder: "Describe what happened...",
      submit: "Submit report",
      successTitle: "Report submitted successfully",
      successText: "Your demo report was submitted successfully.",
      successNote: "No data was stored or sent to any authority.",
      again: "Submit another report",
      error: "Please complete all fields, and write at least 10 characters in the description.",
      privacy: "Your information is not stored or sent anywhere. This is a demonstration form.",
      realHelpTitle: "For a real report",
      realHelp: "Use the platform's own reporting tool, then contact the Egyptian cybercrime hotline on 108, or the child helpline on 16000.",
      ageOptions: ["Select age group", "Under 13", "13-17", "18-24", "25-34", "35-44", "45-54", "55+", "Prefer not to say"],
      platformOptions: ["Select platform", "Facebook", "Instagram", "TikTok", "Snapchat", "WhatsApp", "Discord", "Online game", "Other"],
      typeOptions: ["Select type", "Verbal abuse", "Harassment", "Threats", "Impersonation", "Exclusion", "Doxxing", "Other"],
      severityOptions: ["Select severity", "Low", "Medium", "High", "Not sure"],
      stepsTitle: "What happens after a real report",
      steps: [
        "The platform reviews the reported content or account.",
        "It may remove content that violates its policies.",
        "The account may receive a warning or a temporary suspension.",
        "Serious or repeated violations may lead to a permanent suspension.",
        "The platform may notify you about the outcome."
      ]
    },
    rights: {
      title: "Digital rights",
      lead: "Five rights that protect you online, what each one means, and how to use it.",
      cardsTitle: "The five rights",
      rights: [
        {
          id: "privacy",
          icon: "shield",
          name: "Right to Privacy",
          short: "Control over your personal information, photos, messages and location.",
          definition: `Privacy is your right to decide what others know about you, who can see your photos and messages, and who can reach you. It covers your personal data, your conversations, your photos, your location and even your online identity.`,
          why: "When privacy is broken, the harm spreads fast: a private photo can be copied in seconds, and a phone number shared in a group can bring strangers to your door.",
          points: [
            "Review the privacy settings of every account, and set who can see your posts, comment and message you.",
            "Do not share your password, your location or your documents with anyone online.",
            "Ask permission before you post a photo or a detail about someone else.",
            "Check what a new app asks for before you install it, and refuse permissions it does not need.",
            "Remember that screenshots exist: anything you send can be kept and shared."
          ],
          link: "doxxing"
        },
        {
          id: "data",
          icon: "database",
          name: "Data Protection",
          short: "The rules that keep your personal data safe, and your right to control it.",
          definition: `Data protection is about how your personal data is collected, stored, used and shared, and your right to know about it and control it. It is not only a technical matter: it is a legal right. In Egypt, personal data protection is regulated by the Personal Data Protection Law (Law No. 151 of 2020).`,
          why: "Your data is what makes scams, impersonation and blackmail possible. Protecting it limits how much harm someone can do with what they find.",
          points: [
            "Use a strong, unique password for each account, and turn on two-factor authentication.",
            "Know that you can ask a service what data it holds about you, and ask it to correct or delete it.",
            "Give only the information a service actually needs.",
            "Back up important files, so a hacked account does not cost you your work.",
            "Read the privacy notice of the apps you use, at least the parts about sharing with third parties."
          ]
        },
        {
          id: "expression",
          icon: "speech",
          name: "Freedom of Expression",
          short: "The right to share your opinion, and the limits that protect others.",
          definition: `Freedom of expression is a fundamental human right that allows individuals to express their thoughts, opinions, beliefs and ideas freely through speaking, writing, art and other forms of communication. It also includes the freedom to seek, receive and share information.`,
          why: "It builds an open and respectful society: people share opinions, exchange knowledge, discuss different views, raise awareness and take part in public discussions.",
          points: [
            "The internet and social media created new opportunities to express yourself: posts, videos, discussions and contact with people around the world.",
            "Online expression also requires awareness and responsibility.",
            "Freedom of expression does not give anyone the right to bully, threaten, harass or humiliate others.",
            "Expressing disagreement respectfully is freedom of expression. Insulting someone because of their opinion is harmful behaviour.",
            "Criticising an idea is different from humiliating the person who shared it."
          ],
          msg: "Your voice matters, and so does everyone else's. You have the right to express your thoughts, and others have the right to be treated with dignity and respect."
        },
        {
          id: "safety",
          icon: "shield-check",
          name: "Online Safety",
          short: "Protecting yourself, your information and your devices online.",
          definition: `Online safety means protecting yourself, your personal information and your devices while using the internet. It helps you avoid digital threats, make smart decisions and enjoy a safer online experience.`,
          why: "Most cyberbullying starts with something small: a weak password, a shared link, an account left open on a shared device.",
          points: [
            "Use strong and unique passwords, and enable two-factor authentication.",
            "Avoid opening suspicious links, and check a website address before you enter information.",
            "Keep apps and devices updated.",
            "Learn the common risks: phishing, fake websites, suspicious links and account hacking.",
            "Take the safety checklist on the protection guide page."
          ],
          linkPage: "guide"
        },
        {
          id: "reporting",
          icon: "flag",
          name: "Right to Report Abuse",
          short: "The right to report harm safely, have it reviewed fairly and be supported.",
          definition: `Reporting abuse is the process of notifying online platforms or the relevant authorities about harmful, abusive or inappropriate behaviour on the internet. It lets users take action against cyberbullying, harassment, threats, fake accounts, scams and harmful content.`,
          why: "Reporting protects your rights, your privacy and your security, and it makes the internet safer for the next person too.",
          points: [
            "Safe reporting: you should be able to report harmful behaviour through accessible reporting tools.",
            "Privacy: your personal information and your report should be handled appropriately.",
            "Protection: you have the right to protection from harassment and threats.",
            "Fair review: your report should be reviewed fairly.",
            "Support: you should be able to get help and guidance when you face online abuse.",
            "Never reply to abusive messages, never share passwords, and never delete evidence before you document it."
          ],
          msg: "Do not ignore abuse. Report it, and help make the internet safer."
        }
      ],
      reportCta: "Open the demo report form"
    },
    dashboard: {
      title: "Analytics dashboard",
      lead: "How reports are distributed by type, platform, severity and age group.",
      sampleNote: "Illustrative sample data",
      sampleText: "The numbers on this page are sample data generated for this demo. They are not real reports. The team's Power BI dashboard uses the project's own dataset.",
      kpis: [
        { label: "Sample reports", value: "1,000" },
        { label: "Most reported type", value: "Verbal abuse" },
        { label: "Top platform", value: "WhatsApp" },
        { label: "High severity", value: "31%" }
      ],
      charts: {
        type: "Reports by bullying type",
        platform: "Reports by platform",
        severity: "Reports by severity",
        age: "Reports by age group",
        trend: "Reports per month"
      },
      byType: [
        { label: "Verbal abuse", value: 28 },
        { label: "Harassment", value: 24 },
        { label: "Exclusion", value: 13 },
        { label: "Threats", value: 14 },
        { label: "Impersonation", value: 11 },
        { label: "Doxxing", value: 10 }
      ],
      byPlatform: [
        { label: "WhatsApp", value: 32 },
        { label: "Instagram", value: 24 },
        { label: "TikTok", value: 18 },
        { label: "Facebook", value: 13 },
        { label: "Snapchat", value: 7 },
        { label: "Discord", value: 4 },
        { label: "Other", value: 2 }
      ],
      bySeverity: [
        { label: "High", value: 31 },
        { label: "Medium", value: 46 },
        { label: "Low", value: 23 }
      ],
      byAge: [
        { label: "Under 13", value: 8 },
        { label: "13-17", value: 34 },
        { label: "18-24", value: 31 },
        { label: "25-34", value: 15 },
        { label: "35-44", value: 7 },
        { label: "45+", value: 5 }
      ],
      trend: [62, 70, 65, 84, 91, 88, 102, 96, 110, 121, 115, 134],
      trendMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      insightsTitle: "What the sample suggests",
      insights: [
        "Verbal abuse and harassment together account for more than half of the sample, which matches the way most incidents start: words first.",
        "WhatsApp and Instagram carry the largest share, because they are where classmates and friends actually talk.",
        "The 13-17 and 18-24 groups are the most affected, which is why school and university awareness matters most.",
        "Almost a third of reports are high severity: the cases that need a fast response and a trusted adult.",
        "Reports rise towards the end of the year in the sample, a pattern worth checking against the real dataset."
      ],
      units: { percent: "%" }
    }
  },

  ar: {
    lang: "ar",
    dir: "rtl",
    siteName: "واعي",
    siteTag: "منصة التوعية والحماية",
    nav: { home: "الرئيسية", types: "الأنواع", guide: "دليل الحماية", report: "الإبلاغ", rights: "الحقوق الرقمية", dashboard: "لوحة التحليلات" },
    langButton: "English",
    footer: {
      line1: "مشروع طلابي للتوعية بالتنمر الإلكتروني والحقوق الرقمية.",
      line2: "هذا الموقع منصة توعوية وليس قناة بلاغات رسمية. إذا كنت في خطر مباشر اتصل بالشرطة (122).",
      hotlines: "خطوط المساعدة في مصر: مكافحة جرائم المعلومات 108 · خط نجدة الطفل 16000"
    },
    home: {
      badge: "توعية · حماية · تحليل",
      title: "اعرف التنمر، واعرف تتصرف إزاي.",
      lead: "دليل لأشهر ستة أشكال من التنمر الإلكتروني، وكيفية التعامل مع كل شكل، والحقوق الرقمية التي تحميك، والأرقام التي توضح حجم المشكلة.",
      cta1: "استكشف الأنواع",
      cta2: "سجّل بلاغًا تجريبيًا",
      stats: [
        { value: "46%", label: "من المراهقين في الولايات المتحدة (13-17 عامًا) الذين شملهم الاستطلاع تعرضوا لشكل واحد على الأقل من المضايقة الإلكترونية (Pew Research Center، 2022)." },
        { value: "13%", label: "من الأطفال الذين شملتهم الدراسة (8-12 عامًا) تعرضوا للاستبعاد من المحادثات والمجموعات الإلكترونية (CyberSafeKids، 2024-2025)." },
        { value: "6", label: "أنواع من التنمر الإلكتروني مشروحة، ولكل نوع إرشادات خطوة بخطوة." }
      ],
      sectionsTitle: "ماذا ستجد هنا",
      sections: [
        { page: "types", title: "أنواع التنمر الإلكتروني", text: "ستة أنواع، لكل نوع تعريف وأمثلة وآثار وطريقة التعامل الصحيحة." },
        { page: "guide", title: "دليل الحماية", text: "ما تفعله قبل الواقعة وأثناءها وبعدها، مع قائمة تحقق للأمان تحسب نتيجتك." },
        { page: "report", title: "الإبلاغ عن واقعة", text: "نموذج تجريبي يوضح كيف يُسجَّل البلاغ. لا يُحفظ شيء ولا يُرسل." },
        { page: "rights", title: "الحقوق الرقمية", text: "الخصوصية، وحماية البيانات، وحرية التعبير، والأمان، والحق في الإبلاغ." },
        { page: "dashboard", title: "لوحة التحليلات", text: "البلاغات حسب النوع والمنصة والخطورة والفئة العمرية، على بيانات تجريبية." }
      ],
      helpTitle: "لو محتاج مساعدة الآن",
      helpText: "يمكن الإبلاغ عن جرائم المعلومات والتحرش لوزارة الداخلية على 108، وللأطفال والأسر خط نجدة الطفل بالمجلس القومي للطفولة والأمومة على 16000. احفظ الأدلة أولًا، وأخبر شخصًا تثق به.",
      typesTitle: "الأنواع الستة",
      typesLead: "كل بطاقة تفتح صفحة النوع كاملة: التعريف، الأمثلة، الآثار، طريقة التعامل، الظاهرة المنتشرة، رد الجهات الرسمية في مصر، ورسالة توعوية."
    },
    typesPage: {
      title: "أنواع التنمر الإلكتروني",
      lead: "التنمر الإلكتروني يأخذ أشكالًا مختلفة. معرفة الشكل الذي تتعرض له تساعدك على فهم ما يحدث، وما تفعله بعد ذلك.",
      open: "افتح الدليل",
      back: "كل الأنواع",
      labels: { definition: "التعريف", examples: "الأمثلة", effects: "الآثار", how: "كيفية التعامل معه", phenomenon: "الظاهرة المنتشرة", authorities: "رد الجهات الرسمية في مصر", awareness: "رسالة توعوية", sources: "المصادر", extra: "مهم أيضًا" }
    },
    guide: {
      title: "دليل الحماية",
      lead: "خطة عملية لكل من يتعرض للإساءة عبر الإنترنت، بالترتيب، من الدقيقة الأولى حتى متابعة البلاغ.",
      stepsTitle: "ست خطوات عند حدوث الواقعة",
      steps: [
        { t: "تحديد الإساءة", d: "سمِّ ما يحدث باسمه. إدراك أنه إساءة وليس مزاحًا وليس خطأك هو الخطوة الأولى." },
        { t: "جمع الأدلة", d: "احفظ لقطات الشاشة والرسائل وأسماء المستخدمين والروابط قبل حذف أي شيء، عندما يكون ذلك آمنًا." },
        { t: "استخدام خاصية الإبلاغ", d: "افتح خيار الإبلاغ في المنصة واختر الفئة التي تصف الإساءة بشكل أفضل." },
        { t: "حظر الحساب", d: "امنع الشخص من الوصول إليك مرة أخرى. الحظر ليس ضعفًا بل حماية." },
        { t: "متابعة البلاغ", d: "تابع تحديثات المنصة، وتواصل مع فريق الدعم إذا لم يتغير شيء." },
        { t: "طلب المساعدة", d: "إذا وُجدت تهديدات خطيرة أو استغلال أو خطر مباشر، أخبر شخصًا بالغًا تثق به وتواصل مع الجهات المختصة." }
      ],
      quickTitle: "أول ما تفعله حسب النوع",
      quickLead: "أول ثلاث خطوات لكل نوع.",
      safetyTitle: "الأمان عبر الإنترنت",
      safetyLead: "أغلب الوقائع تبدأ بحساب مخترق أو رابط مشبوه أو معلومات زائدة عن الحد. هذه العادات تغلق الباب.",
      risksTitle: "مخاطر الإنترنت الشائعة",
      risks: [
        { t: "التصيد الإلكتروني", d: "رسائل أو بريد إلكتروني مزيف يتظاهر بأنه من مصدر موثوق لخداعك ومشاركة معلوماتك الخاصة." },
        { t: "المواقع المزيفة", d: "مواقع مصممة لتبدو حقيقية، لكنها قد تحاول سرقة معلوماتك أو تضليلك." },
        { t: "الروابط المشبوهة", d: "الروابط غير المعروفة قد تقود إلى صفحات غير آمنة أو تنزيلات ضارة. لا تضغط روابط لا تثق بها." },
        { t: "اختراق الحسابات", d: "وصول شخص إلى حساب دون إذن صاحبه، مما يعرض خصوصيته ومعلوماته للخطر." }
      ],
      effectsTitle: "ما قد ينتج عن ذلك",
      safetyEffects: ["سرقة الهوية.", "فقدان المعلومات الشخصية.", "عمليات الاحتيال المالي.", "انتهاك الخصوصية.", "الوصول غير المصرح به إلى الحسابات."],
      habitsTitle: "كيف تحافظ على أمانك",
      habits: [
        "استخدم كلمات مرور قوية ومختلفة.",
        "فعّل المصادقة الثنائية.",
        "تجنب فتح الروابط المشبوهة.",
        "تحقق من عناوين المواقع قبل إدخال المعلومات.",
        "حافظ على تحديث التطبيقات والأجهزة."
      ],
      checklistTitle: "قائمة التحقق للأمان",
      checklistLead: "حدد العادات التي تتبعها بالفعل وشاهد نتيجتك من 4.",
      checklist: [
        "أستخدم كلمات مرور قوية ومختلفة.",
        "أقوم بتفعيل المصادقة الثنائية.",
        "أتجنب الروابط المشبوهة.",
        "أقوم بتحديث تطبيقاتي بانتظام."
      ],
      scoreLabel: "نتيجة الأمان",
      scoreText: [
        "بداية جيدة. اختر عادة واحدة تضيفها هذا الأسبوع.",
        "أنت في الطريق. عادتان إضافيتان تصنعان فرقًا حقيقيًا.",
        "قوي. حافظ على ذلك وراجع حساباتك شهريًا.",
        "ممتاز. تتبع العادات الأربع كلها."
      ],
      safetyMsg: `يبدأ أمانك على الإنترنت من اختياراتك. احمِ معلوماتك، وفكر قبل الضغط على أي رابط، وكن دائمًا على دراية بالمخاطر الموجودة على الإنترنت.`,
      hotlineTitle: "القنوات الرسمية في مصر",
      hotlines: [
        { n: "108", t: "وزارة الداخلية", d: "الخط الساخن لمكافحة جرائم المعلومات (بلاغات الجرائم الإلكترونية)." },
        { n: "16000", t: "المجلس القومي للطفولة والأمومة", d: "خط نجدة الطفل للأطفال والأسر." },
        { n: "122", t: "نجدة الشرطة", d: "في حالة الخطر المباشر أو تهديد سلامتك." }
      ],
      hotlineNote: "احفظ الأدلة قبل الاتصال: لقطات الشاشة، واسم الحساب، والتواريخ والأوقات."
    },
    report: {
      title: "الإبلاغ عن واقعة",
      lead: "جرّب خطوات الإبلاغ. هذا النموذج يوضح كيف يُسجَّل البلاغ ويُؤكَّد.",
      notice: "نموذج تجريبي فقط. هذا ليس قناة بلاغات رسمية.",
      ageGroup: "الفئة العمرية",
      platform: "منصة التواصل الاجتماعي",
      type: "نوع التنمر",
      severity: "درجة الخطورة",
      description: "وصف الواقعة",
      descriptionPlaceholder: "اكتب ما حدث...",
      submit: "إرسال البلاغ",
      successTitle: "تم إرسال البلاغ بنجاح",
      successText: "تم تسجيل بلاغك التجريبي بنجاح.",
      successNote: "لم تُحفظ أي بيانات ولم تُرسل إلى أي جهة.",
      again: "إرسال بلاغ آخر",
      error: "اكمل كل الحقول، واكتب 10 أحرف على الأقل في وصف الواقعة.",
      privacy: "معلوماتك لا تُحفظ ولا تُرسل إلى أي مكان. هذا نموذج تجريبي.",
      realHelpTitle: "للبلاغ الحقيقي",
      realHelp: "استخدم أداة الإبلاغ داخل المنصة نفسها، ثم تواصل مع الخط الساخن لمكافحة جرائم المعلومات 108، أو خط نجدة الطفل 16000.",
      ageOptions: ["اختر الفئة العمرية", "أقل من 13", "13-17", "18-24", "25-34", "35-44", "45-54", "55+", "أفضل عدم الإفصاح"],
      platformOptions: ["اختر المنصة", "فيسبوك", "إنستجرام", "تيك توك", "سناب شات", "واتساب", "ديسكورد", "لعبة إلكترونية", "أخرى"],
      typeOptions: ["اختر النوع", "الإساءة اللفظية", "المضايقات المتكررة", "التهديدات", "انتحال الشخصية", "الاستبعاد الإلكتروني", "نشر المعلومات الشخصية", "أخرى"],
      severityOptions: ["اختر درجة الخطورة", "منخفضة", "متوسطة", "مرتفعة", "غير متأكد"],
      stepsTitle: "ماذا يحدث بعد البلاغ الحقيقي",
      steps: [
        "تراجع المنصة المحتوى أو الحساب الذي تم الإبلاغ عنه.",
        "قد تحذف المحتوى الذي يخالف سياساتها.",
        "قد يتلقى الحساب تحذيرًا أو إيقافًا مؤقتًا.",
        "قد تؤدي المخالفات الخطيرة أو المتكررة إلى إيقاف الحساب نهائيًا.",
        "قد تُخطر المنصة من قدم البلاغ بنتيجة المراجعة."
      ]
    },
    rights: {
      title: "الحقوق الرقمية",
      lead: "خمسة حقوق تحميك على الإنترنت، ومعنى كل حق، وكيف تستخدمه.",
      cardsTitle: "الحقوق الخمسة",
      rights: [
        {
          id: "privacy",
          icon: "shield",
          name: "الحق في الخصوصية",
          short: "التحكم في معلوماتك الشخصية وصورك ورسائلك وموقعك.",
          definition: `الخصوصية هي حقك في أن تحدد ما يعرفه الآخرون عنك، ومن يستطيع رؤية صورك ورسائلك، ومن يستطيع الوصول إليك. وتشمل بياناتك الشخصية ومحادثاتك وصورك وموقعك وهويّتك الرقمية.`,
          why: "عندما تُنتهك الخصوصية ينتشر الضرر بسرعة: صورة خاصة يمكن نسخها في ثوانٍ، ورقم هاتف يُنشر في جروب قد يجلب غرباء إليك.",
          points: [
            "راجع إعدادات الخصوصية في كل حساب، وحدد من يرى منشوراتك ويعلّق ويراسلك.",
            "لا تشارك كلمة المرور أو موقعك أو مستنداتك مع أي شخص عبر الإنترنت.",
            "اطلب الإذن قبل نشر صورة أو معلومة عن شخص آخر.",
            "تحقق مما يطلبه أي تطبيق جديد قبل تثبيته، وارفض الأذونات غير الضرورية.",
            "تذكّر أن لقطات الشاشة موجودة: أي شيء ترسله يمكن حفظه ومشاركته."
          ],
          link: "doxxing"
        },
        {
          id: "data",
          icon: "database",
          name: "حماية البيانات الشخصية",
          short: "القواعد التي تحفظ بياناتك، وحقك في التحكم فيها.",
          definition: `حماية البيانات تتعلق بكيفية جمع بياناتك الشخصية وتخزينها واستخدامها ومشاركتها، وبحقك في معرفة ذلك والتحكم فيه. وهي ليست مسألة تقنية فقط بل حق قانوني. في مصر ينظّم حماية البيانات الشخصية قانون حماية البيانات الشخصية رقم 151 لسنة 2020.`,
          why: "بياناتك هي ما يجعل الاحتيال وانتحال الشخصية والابتزاز ممكنًا. حمايتها تحدّ مما يمكن أن يفعله أحد بما يجده عنك.",
          points: [
            "استخدم كلمة مرور قوية ومختلفة لكل حساب، وفعّل المصادقة الثنائية.",
            "اعلم أن لك الحق في أن تسأل أي خدمة عن البيانات التي تحتفظ بها عنك، وأن تطلب تصحيحها أو حذفها.",
            "قدّم فقط المعلومات التي تحتاجها الخدمة فعلًا.",
            "خذ نسخة احتياطية من ملفاتك المهمة حتى لا يضيع عملك باختراق حساب.",
            "اقرأ إشعار الخصوصية للتطبيقات التي تستخدمها، على الأقل الجزء الخاص بالمشاركة مع أطراف ثالثة."
          ]
        },
        {
          id: "expression",
          icon: "speech",
          name: "حرية التعبير",
          short: "حقك في مشاركة رأيك، والحدود التي تحمي الآخرين.",
          definition: `حرية التعبير هي أحد حقوق الإنسان الأساسية، التي تسمح للأفراد بالتعبير عن أفكارهم وآرائهم ومعتقداتهم بحرية، من خلال التحدث والكتابة والفن وغيرها من وسائل التواصل. كما تشمل حرية البحث عن المعلومات وتلقيها ومشاركتها.`,
          why: "تساعد حرية التعبير في بناء مجتمع منفتح يسوده الاحترام: يشارك الناس آراءهم، ويتبادلون المعرفة، ويناقشون وجهات النظر، وينشرون الوعي، ويشاركون في المناقشات العامة.",
          points: [
            "أوجد الإنترنت ووسائل التواصل فرصًا جديدة للتعبير: المنشورات والفيديوهات والمناقشات والتواصل مع الناس حول العالم.",
            "التعبير عبر الإنترنت يتطلب أيضًا الوعي وتحمل المسؤولية.",
            "حرية التعبير لا تمنح أي شخص الحق في التنمر أو التهديد أو المضايقة أو الإهانة.",
            "الاختلاف مع الآخرين بطريقة محترمة يُعد من حرية التعبير، أما إهانة شخص بسبب رأيه فهي سلوك مؤذٍ.",
            "انتقاد الفكرة يختلف عن إهانة الشخص الذي عبّر عنها."
          ],
          msg: "صوتك له قيمة، وكذلك صوت كل شخص آخر. لديك الحق في التعبير عن أفكارك، وللآخرين الحق في أن يُعاملوا بكرامة واحترام."
        },
        {
          id: "safety",
          icon: "shield-check",
          name: "الأمان عبر الإنترنت",
          short: "حماية نفسك ومعلوماتك وأجهزتك أثناء استخدام الإنترنت.",
          definition: `الأمان عبر الإنترنت يعني حماية نفسك ومعلوماتك الشخصية وأجهزتك أثناء استخدام الإنترنت. ويساعدك على تجنب التهديدات الرقمية، واتخاذ قرارات ذكية، والاستمتاع بتجربة أكثر أمانًا.`,
          why: "أغلب حالات التنمر تبدأ بشيء صغير: كلمة مرور ضعيفة، أو رابط تم الضغط عليه، أو حساب تُرك مفتوحًا على جهاز مشترك.",
          points: [
            "استخدم كلمات مرور قوية ومختلفة، وفعّل المصادقة الثنائية.",
            "تجنب فتح الروابط المشبوهة، وتحقق من عنوان الموقع قبل إدخال أي معلومات.",
            "حافظ على تحديث التطبيقات والأجهزة.",
            "تعرّف على المخاطر الشائعة: التصيد، والمواقع المزيفة، والروابط المشبوهة، واختراق الحسابات.",
            "جرّب قائمة التحقق للأمان في صفحة دليل الحماية."
          ],
          linkPage: "guide"
        },
        {
          id: "reporting",
          icon: "flag",
          name: "الحق في الإبلاغ عن الإساءة",
          short: "حقك في الإبلاغ بأمان، ومراجعة عادلة، ودعم.",
          definition: `الإبلاغ عن الإساءة هو عملية إخطار منصات الإنترنت أو الجهات المختصة بوجود سلوك ضار أو مسيء أو غير مناسب على الإنترنت. ويسمح للمستخدمين باتخاذ إجراءات ضد التنمر الإلكتروني والتحرش والتهديدات والحسابات المزيفة والاحتيال والمحتوى الضار.`,
          why: "الإبلاغ يحمي حقوقك وخصوصيتك وأمنك، ويجعل الإنترنت أكثر أمانًا للشخص التالي أيضًا.",
          points: [
            "الإبلاغ الآمن: يجب أن تستطيع الإبلاغ عن السلوك الضار من خلال أدوات إبلاغ متاحة وسهلة.",
            "الخصوصية: يجب التعامل مع معلوماتك الشخصية وبلاغك بطريقة تحافظ على خصوصيتك.",
            "الحماية: لك الحق في الحماية من التحرش والتهديدات.",
            "المراجعة العادلة: يجب مراجعة بلاغك بطريقة عادلة.",
            "الدعم: يجب أن تحصل على المساعدة والإرشاد عند التعرض للإساءة.",
            "لا ترد أبدًا على الرسائل المسيئة، ولا تشارك كلمات المرور، ولا تحذف الأدلة قبل توثيقها."
          ],
          msg: "لا تتجاهل الإساءة، بل أبلغ عنها وساهم في جعل الإنترنت مكانًا أكثر أمانًا."
        }
      ],
      reportCta: "افتح نموذج البلاغ التجريبي"
    },
    dashboard: {
      title: "لوحة التحليلات",
      lead: "توزيع البلاغات حسب النوع والمنصة ودرجة الخطورة والفئة العمرية.",
      sampleNote: "بيانات تجريبية للتوضيح",
      sampleText: "الأرقام في هذه الصفحة بيانات تجريبية أُنشئت لهذا العرض، وليست بلاغات حقيقية. لوحة Power BI الخاصة بالفريق تعتمد على مجموعة بيانات المشروع.",
      kpis: [
        { label: "بلاغات تجريبية", value: "1,000" },
        { label: "أكثر نوع مُبلَّغ عنه", value: "الإساءة اللفظية" },
        { label: "المنصة الأولى", value: "واتساب" },
        { label: "خطورة مرتفعة", value: "31%" }
      ],
      charts: {
        type: "البلاغات حسب نوع التنمر",
        platform: "البلاغات حسب المنصة",
        severity: "البلاغات حسب درجة الخطورة",
        age: "البلاغات حسب الفئة العمرية",
        trend: "البلاغات شهريًا"
      },
      byType: [
        { label: "الإساءة اللفظية", value: 28 },
        { label: "المضايقات المتكررة", value: 24 },
        { label: "الاستبعاد الإلكتروني", value: 13 },
        { label: "التهديدات", value: 14 },
        { label: "انتحال الشخصية", value: 11 },
        { label: "نشر المعلومات", value: 10 }
      ],
      byPlatform: [
        { label: "واتساب", value: 32 },
        { label: "إنستجرام", value: 24 },
        { label: "تيك توك", value: 18 },
        { label: "فيسبوك", value: 13 },
        { label: "سناب شات", value: 7 },
        { label: "ديسكورد", value: 4 },
        { label: "أخرى", value: 2 }
      ],
      bySeverity: [
        { label: "مرتفعة", value: 31 },
        { label: "متوسطة", value: 46 },
        { label: "منخفضة", value: 23 }
      ],
      byAge: [
        { label: "أقل من 13", value: 8 },
        { label: "13-17", value: 34 },
        { label: "18-24", value: 31 },
        { label: "25-34", value: 15 },
        { label: "35-44", value: 7 },
        { label: "45+", value: 5 }
      ],
      trend: [62, 70, 65, 84, 91, 88, 102, 96, 110, 121, 115, 134],
      trendMonths: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
      insightsTitle: "ماذا توضح البيانات التجريبية",
      insights: [
        "الإساءة اللفظية والمضايقات المتكررة معًا تمثل أكثر من نصف العينة، وهو ما يطابق بداية أغلب الوقائع: الكلمات أولًا.",
        "واتساب وإنستجرام لهما النصيب الأكبر، لأنهما المكان الذي يتحدث فيه الزملاء والأصدقاء فعلًا.",
        "الفئتان 13-17 و18-24 هما الأكثر تأثرًا، ولهذا يكون التوعية في المدارس والجامعات هي الأهم.",
        "حوالي ثلث البلاغات مرتفعة الخطورة: الحالات التي تحتاج استجابة سريعة وشخصًا بالغًا موثوقًا.",
        "البلاغات ترتفع قرب نهاية العام في العينة، وهو نمط يستحق التحقق منه على البيانات الحقيقية."
      ],
      units: { percent: "%" }
    }
  }
};
