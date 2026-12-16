/* ============================================================
   Cyberbullying Awareness & Protection Platform
   Bilingual content: the six types of cyberbullying
   ============================================================ */

const TYPE_CONTENT = {
  en: [
    {
      id: "verbal",
      icon: "chat",
      name: "Verbal Abuse",
      tag: "Insulting words",
      blurb: "Insulting, mocking or humiliating words sent through comments, private messages, group chats or online games.",
      definition: `Verbal abuse is a type of cyberbullying that happens when someone uses hurtful, insulting or offensive words to hurt another person online. It can happen through social media comments, private messages, online games or group chats.`,
      examples: [
        "Calling someone bad or insulting names.",
        "Making fun of someone's appearance or personality.",
        "Posting offensive comments about someone.",
        "Using hurtful words to embarrass or humiliate someone.",
        "Sending messages that make someone feel worthless."
      ],
      effects: [
        "Low self-esteem and loss of confidence.",
        "Stress, anxiety and sadness.",
        "Depression and social isolation.",
        "Difficulty concentrating on study or sleep."
      ],
      how: [
        "Stay calm. Do not let angry messages control your feelings. Take a deep breath and avoid replying immediately.",
        "Do not reply with insults. Fighting back may make the situation worse.",
        "Save the evidence. Take screenshots of the messages, comments or posts, with the date and time.",
        "Block the bully so they cannot send more hurtful messages or contact you again.",
        "Report the account or the content to the platform so it can be reviewed.",
        "Talk to someone you trust: a parent, a teacher, a friend. You do not have to face this alone.",
        "Protect your privacy. Review your account settings and limit who can comment on your posts or message you.",
        "Take a break. If the messages make you feel stressed, step away from the platform for a while."
      ],
      extra: {
        title: "If you see someone being verbally abused",
        items: [
          "Do not like, share or support offensive comments.",
          "Report the harmful messages and comments.",
          "Send a kind message to support the person who was hurt.",
          "Encourage them to ask for help.",
          "Never join the bullying or joke about the victim."
        ]
      },
      phenomenon: {
        title: "Comment sections used as a weapon",
        text: `A very common form of verbal abuse is a stream of insulting comments under one person's post, photos or videos, often mocking their appearance, accent or the way they speak. In group chats and online games the abuse spreads fast, because the audience laughs, reacts and shares, and the person behind the screen feels protected by distance. Nobody deserves to be insulted, and popularity never makes the words harmless.`
      },
      authorities: [
        "Ministry of Interior: hotline for combating information crimes (108).",
        "National Council for Childhood and Motherhood: child helpline (16000)."
      ],
      awareness: `Nobody deserves to be insulted or humiliated online. Your words affect other people's feelings, so think before you type. Be kind. Be respectful. Stop verbal abuse.`,
      sources: ["Egyptian Ministry of Interior.", "National Council for Childhood and Motherhood."]
    },
    {
      id: "harassment",
      icon: "repeat",
      name: "Repeated Harassment",
      tag: "Never stops",
      blurb: "Annoying, repeated messages, comments or calls that continue even after the person asks them to stop.",
      definition: `Repeated harassment is a form of cyberbullying that occurs when a person sends annoying, repeated messages, comments or calls to another person on an ongoing basis, with the aim of frightening, annoying, pressuring or controlling them, even after the victim has asked them to stop.`,
      examples: [
        "Sending repeated and annoying messages throughout the day despite receiving no reply.",
        "Repeatedly posting sarcastic or offensive comments on the victim's posts.",
        "Repeatedly calling the victim, or following them on more than one platform at the same time.",
        "Repeatedly posting stories to mock or embarrass the victim.",
        "Repeatedly threatening the victim with publishing private information or photos."
      ],
      effects: [
        "Constant fear, stress and a feeling of insecurity.",
        "Feeling annoyed, and losing privacy and comfort.",
        "Anxiety and psychological distress, and wanting to stay away from the internet.",
        "Losing self-confidence and trust in dealing with others online."
      ],
      how: [
        "Do not blame yourself. Repeated harassment is abusive behaviour, and the fault lies with the person who does it.",
        "Do not reply to the harasser's messages, and talk to someone you trust from your family or friends.",
        "Keep screenshots of the messages, comments and their times as evidence.",
        "Block the annoying account and report it through the platform.",
        "Ask for help from a parent, a teacher or the competent authorities."
      ],
      phenomenon: {
        title: "Chasing the victim across more than one platform",
        text: `One of the common forms of repeated harassment is a bully who sends successive messages on WhatsApp, Facebook and Instagram at the same time, and when blocked creates a new account to continue the harassment. The goal is psychological pressure, and making the victim feel watched all the time.`,
        stat: "46%",
        statText: `of surveyed U.S. teens aged 13 to 17 reported having experienced at least one form of online harassment or bullying, according to the Pew Research Center's Teens and Cyberbullying 2022 report.`
      },
      authorities: [
        "Ministry of Interior: hotline for combating information crimes (108).",
        "National Council for Childhood and Motherhood: child helpline (16000)."
      ],
      awareness: `You have the right to live safely without harassment. Repetition is not a joke, ask for help immediately, for your protection is your right.`,
      sources: ["Pew Research Center, Teens and Cyberbullying 2022.", "Egyptian Ministry of Interior.", "National Council for Childhood and Motherhood."]
    },
    {
      id: "threats",
      icon: "warning",
      name: "Threats",
      tag: "Intimidation",
      blurb: "Messages warning of physical, psychological or digital harm to frighten, pressure and control someone.",
      definition: `Threats are messages or comments containing warnings of physical, psychological or digital harm, intended to intimidate, pressure and control the victim.`,
      examples: [
        "Physical harm: threatening physical assault or real-life stalking.",
        "Blackmail and exposure: threatening to leak private photos, chats or personal data without consent.",
        "Digital harm: threatening to hack accounts, suspend them or ruin someone's online reputation.",
        `"If you don't do what I say, I will share your private photos and chats with everyone."`,
        `"Your account is going to get hacked and shut down in a few hours."`
      ],
      effects: [
        "Constant anxiety and fear.",
        "Social withdrawal and a feeling of being unsafe.",
        "Sleep problems and trouble concentrating.",
        "Loss of trust in people and in the internet."
      ],
      how: [
        "Do not reply and do not negotiate with the sender. Answering feeds the pressure.",
        "Document everything: screenshots of the messages, the account name and the date.",
        "Block the account and report it immediately to the platform.",
        "Do not pay or send anything under threat. If money or photos are involved, report it to the authorities (108).",
        "Tell a trusted person, and contact the police if the threat involves your safety or your family."
      ],
      phenomenon: {
        title: "Blackmail with private photos and chats",
        text: `The most common form of threats online is blackmail: someone gets a private photo or a screenshot of a conversation, then threatens to publish it unless the victim does something, sends money, or keeps quiet. A second common form is threatening to hack or close an account. Threats usually come in private messages, where the sender feels unseen. The safest response is always the same: no reply, keep the evidence, report, and tell an adult you trust.`
      },
      authorities: [
        "Ministry of Interior: hotline for combating information crimes (108).",
        "National Council for Childhood and Motherhood: child helpline (16000)."
      ],
      awareness: `A threat is a crime, not a joke. Do not answer it, do not pay, save the evidence and report it. Your safety comes before anything the sender asks for.`,
      sources: ["Egyptian Ministry of Interior.", "National Council for Childhood and Motherhood."]
    },
    {
      id: "impersonation",
      icon: "mask",
      name: "Impersonation",
      tag: "A fake you",
      blurb: "A fake account using someone's name, photo or information to deceive others and damage their reputation.",
      definition: `Impersonation is a form of cyberbullying that occurs when someone creates a fake account or uses another person's name, photo or information without permission to pretend to be them, aiming to deceive others, harm their reputation or cause damage.`,
      examples: [
        "Creating a fake account using another person's name and profile picture.",
        "Sending abusive messages or comments under the victim's name to ruin their reputation.",
        "Contacting the impersonated person's friends or acquaintances to deceive them or ask for information.",
        "Posting inappropriate or misleading content on someone else's behalf without their knowledge."
      ],
      effects: [
        "Feeling scared and unsafe.",
        "Embarrassment and damage to one's reputation among friends and peers.",
        "Ongoing stress and anxiety.",
        "Loss of trust in online interactions."
      ],
      how: [
        "Do not blame yourself. Impersonation is abusive behaviour caused by the offender.",
        "Talk to someone you trust, such as family or friends.",
        "Keep screenshots and links to the fake account as evidence.",
        "Report the impersonating account on the platform and block it.",
        "Warn your friends that the account is fake, so nobody is tricked in your name.",
        "Ask for help from a parent, a teacher or the relevant authorities."
      ],
      phenomenon: {
        title: "Fake accounts built on the victim's identity",
        text: `A common form of impersonation is creating fake accounts on social media or gaming platforms using a real person's name and photo, to send misleading or hurtful messages to others in their name. Because the account looks real, friends trust it, and the real person discovers the damage only after people are hurt.`
      },
      authorities: [
        "Ministry of Interior: hotline for combating information crimes (108).",
        "National Council for Childhood and Motherhood: child helpline (16000)."
      ],
      awareness: `No fake account can erase your real identity or character. Ask for help right away, because your protection is your right.`,
      sources: ["Egyptian Ministry of Interior.", "National Council for Childhood and Motherhood."]
    },
    {
      id: "exclusion",
      icon: "users",
      name: "Electronic Exclusion",
      tag: "Left out",
      blurb: "Being deliberately left out of groups, chats or online activities until it feels like you do not belong.",
      definition: `Electronic exclusion is a form of cyberbullying that occurs when a person is deliberately excluded, ignored or prevented from participating in online groups, chats or activities, with the aim of socially isolating them and making them feel unwanted or unaccepted among others.`,
      examples: [
        "Removing a person from the class or friends' WhatsApp or Telegram group without a clear reason.",
        "Creating a new group that includes all friends except one person, in order to isolate them.",
        "Deliberately ignoring one person's messages in a group chat while replying to everyone else.",
        "Not inviting a person to an online meeting, game or shared activity in which everyone else takes part.",
        "Removing a person from friends or followers collectively and agreeing to boycott them online."
      ],
      effects: [
        "Feeling lonely, isolated and very sad.",
        "Feeling rejected and not belonging, and losing self-confidence.",
        "Anxiety, stress and a wish to stay away from friends and the internet.",
        "A negative impact on academic achievement and on real-life relationships."
      ],
      how: [
        "Do not blame yourself. Exclusion is harmful behaviour, and the fault lies with those who do it, not with you.",
        "Talk to someone you trust from your family, friends or teachers about how you feel.",
        "Do not force yourself into the group. Look for other friends and groups that appreciate and accept you.",
        "Keep screenshots of the chats or situations that show the exclusion, if the situation gets worse.",
        "Ask for help from a parent, a school social worker or the competent authorities if the exclusion continues."
      ],
      phenomenon: {
        title: "Creating alternative groups to leave one person out",
        text: `A common form of electronic exclusion is a group of students creating a new WhatsApp group that includes every student in the class except one, where they talk about activities, homework and outings. The aim is to isolate that person and make them feel lonely and rejected, which affects their psychological state and their relationship with classmates.`,
        stat: "13%",
        statText: `of surveyed children aged 8 to 12 reported being excluded from online chats and groups, according to the CyberSafeKids 2024-2025 report.`
      },
      authorities: [
        "Ministry of Interior: hotline for combating information crimes (108).",
        "National Council for Childhood and Motherhood: child helpline (16000)."
      ],
      awareness: `You have the right to belong and be accepted. Exclusion is not a joke. Do not stay alone, ask for help, your protection is your right.`,
      sources: ["CyberSafeKids, Trends and Usage Report 2024-2025.", "Egyptian Ministry of Interior.", "National Council for Childhood and Motherhood."]
    },
    {
      id: "doxxing",
      icon: "lock",
      name: "Sharing Personal Information",
      tag: "Doxxing",
      blurb: "Publishing someone's private photos, phone number, messages or details online without their permission.",
      definition: `Sharing personal information without permission, also called doxxing, is a form of cyberbullying. It happens when someone shares another person's private photos, phone number, messages or personal details online without their consent, in order to embarrass them, frighten them or turn others against them.`,
      examples: [
        "Publishing a classmate's phone number or address in a group chat or a public post.",
        "Sharing private messages or screenshots of a conversation to expose someone.",
        "Posting someone's photos, or photos of their family, without permission.",
        "Revealing personal details such as a school, a workplace or a family situation.",
        "Forwarding someone's private information to strangers."
      ],
      effects: [
        "Embarrassment, fear and constant stress.",
        "Damage to a person's reputation among friends and family.",
        "A feeling of being unsafe, and loss of trust in others.",
        "A risk of blackmail, identity theft and contact by strangers."
      ],
      how: [
        "Ask the person to delete the post, and keep a screenshot before you do.",
        "Report the post or the account to the platform, using the privacy violation option.",
        "Tell a trusted adult, and ask your school to act if the person is a classmate.",
        "Tighten your privacy settings, and change your phone number if it keeps being shared.",
        "Report it to the authorities (108) if the information is used to threaten or blackmail you.",
        "Never share other people's information. Always ask for permission first."
      ],
      phenomenon: {
        title: "Exposing someone in a group chat",
        text: `A common form of this abuse is a student taking another student's number, photos or private conversation and posting them in a class group or on a public page, sometimes as a joke and sometimes to humiliate. Once something is published it can be copied and forwarded within minutes, which is why privacy has to be protected before sharing, not after.`
      },
      authorities: [
        "Ministry of Interior: hotline for combating information crimes (108).",
        "National Council for Childhood and Motherhood: child helpline (16000)."
      ],
      awareness: `Everyone has the right to privacy. Respect for other people's privacy is proof of awareness and good character: your freedom to use the internet does not mean violating the rights of others.`,
      sources: ["Egyptian Ministry of Interior.", "National Council for Childhood and Motherhood."]
    }
  ],

  ar: [
    {
      id: "verbal",
      icon: "chat",
      name: "الإساءة اللفظية",
      tag: "كلمات جارحة",
      blurb: "كلمات مهينة أو ساخرة تُرسل في التعليقات أو الرسائل الخاصة أو المحادثات الجماعية أو الألعاب الإلكترونية.",
      definition: `الإساءة اللفظية هي أحد أنواع التنمر الإلكتروني، وتحدث عندما يستخدم شخص كلمات جارحة أو مهينة أو مسيئة بهدف إيذاء شخص آخر عبر الإنترنت. وقد تحدث من خلال التعليقات على مواقع التواصل الاجتماعي، أو الرسائل الخاصة، أو الألعاب الإلكترونية، أو المحادثات الجماعية.`,
      examples: [
        "مناداة الآخرين بألقاب سيئة أو مهينة.",
        "السخرية من مظهر الشخص أو شخصيته أو لهجته.",
        "نشر تعليقات مسيئة عن شخص ما.",
        "استخدام كلمات جارحة لإحراج شخص أو التقليل من شأنه.",
        "إرسال رسائل تجعل الشخص يشعر بأنه بلا قيمة."
      ],
      effects: [
        "انخفاض الثقة بالنفس وفقدان الثقة في القدرات.",
        "الشعور بالحزن والقلق والتوتر النفسي.",
        "الاكتئاب والعزلة الاجتماعية.",
        "صعوبة التركيز في الدراسة أو النوم."
      ],
      how: [
        "حافظ على هدوئك: لا تسمح للرسائل الغاضبة بالتحكم في مشاعرك، وخذ نفسًا عميقًا وتجنب الرد الفوري.",
        "لا ترد بالإهانات: الدخول في جدال قد يجعل المشكلة أسوأ.",
        "احتفظ بالأدلة: التقط لقطات شاشة للرسائل أو التعليقات مع تاريخ ووقت حدوثها.",
        "احظر الشخص المتنمر لمنعه من إرسال المزيد من الرسائل المؤذية.",
        "أبلغ عن الحساب أو المحتوى المسيء لإدارة المنصة حتى تتم مراجعته.",
        "تحدث مع شخص تثق به: أحد والديك أو معلميك أو أصدقائك. لست مضطرًا لمواجهة المشكلة بمفردك.",
        "احمِ خصوصيتك: راجع إعدادات الخصوصية وحدد من يستطيع التعليق على منشوراتك أو مراسلتك.",
        "ابتعد عن الإنترنت لبعض الوقت، واشغل وقتك بشيء تحبه."
      ],
      extra: {
        title: "ماذا تفعل إذا شاهدت شخصًا يتعرض للإساءة اللفظية؟",
        items: [
          "لا تقم بالإعجاب بالتعليقات المسيئة أو مشاركتها أو تشجيعها.",
          "أبلغ عن الرسائل والتعليقات المؤذية.",
          "أرسل رسالة لطيفة لدعم الشخص المتضرر.",
          "شجّع الشخص على طلب المساعدة.",
          "لا تشارك في التنمر أو تسخر من الشخص الذي يتعرض للإساءة."
        ]
      },
      phenomenon: {
        title: "التعليقات تُستخدم كسلاح",
        text: `من أكثر صور الإساءة اللفظية شيوعًا سيل من التعليقات المهينة تحت منشورات شخص واحد أو صوره أو مقاطعه، غالبًا بالسخرية من شكله أو لهجته أو طريقة كلامه. وفي المحادثات الجماعية والألعاب الإلكترونية تنتشر الإساءة بسرعة، لأن الآخرين يضحكون ويتفاعلون ويشاركون، ويشعر المتنمر بأن الشاشة تحميه. لا أحد يستحق أن يُهان، وكثرة الضحك لا تجعل الكلمات غير مؤذية.`
      },
      authorities: [
        "وزارة الداخلية: الخط الساخن لمكافحة جرائم المعلومات (108).",
        "المجلس القومي للطفولة والأمومة: خط نجدة الطفل (16000)."
      ],
      awareness: `لا أحد يستحق أن يتعرض للإهانة أو الإذلال عبر الإنترنت. الكلمات التي نستخدمها تؤثر بشكل كبير في مشاعر الآخرين، فكر جيدًا قبل أن تكتب. كن لطيفًا، كن محترمًا، أوقف الإساءة اللفظية.`,
      sources: ["وزارة الداخلية المصرية.", "المجلس القومي للطفولة والأمومة."]
    },
    {
      id: "harassment",
      icon: "repeat",
      name: "المضايقات المتكررة",
      tag: "لا تتوقف",
      blurb: "رسائل أو تعليقات أو مكالمات مزعجة ومتكررة تستمر رغم طلب الشخص التوقف.",
      definition: `المضايقات المتكررة هي أحد أشكال التنمر الإلكتروني، وتحدث عندما يقوم شخص بإرسال رسائل أو تعليقات أو مكالمات مزعجة ومتكررة لشخص آخر بشكل مستمر، بهدف إخافته أو إزعاجه أو الضغط عليه أو السيطرة عليه، رغم طلب الضحية منه التوقف.`,
      examples: [
        "إرسال رسائل متكررة ومزعجة على مدار اليوم رغم عدم الرد عليها.",
        "تكرار التعليقات الساخرة أو المسيئة على منشورات الضحية.",
        "الاتصال المتكرر بالضحية أو ملاحقتها في أكثر من منصة في نفس الوقت.",
        "نشر منشورات أو قصص قصيرة بشكل متكرر بهدف السخرية من الضحية أو إحراجها.",
        "تهديد الضحية بشكل متكرر بنشر معلومات أو صور خاصة عنها."
      ],
      effects: [
        "الشعور بالخوف والتوتر المستمر وعدم الأمان.",
        "الإحساس بالإزعاج وفقدان الخصوصية والراحة.",
        "القلق والضيق النفسي والرغبة في الابتعاد عن الإنترنت.",
        "فقدان الثقة في النفس وفي التعامل مع الآخرين عبر الإنترنت."
      ],
      how: [
        "لا تلُم نفسك؛ فالمضايقة المتكررة سلوك مسيء يقع خطؤه على مرتكبه.",
        "لا ترد على رسائل المضايق، وتحدث مع شخص تثق به من الأسرة أو الأصدقاء.",
        "احتفظ بلقطات شاشة للرسائل والتعليقات وأوقاتها كدليل.",
        "احظر الحساب المزعج وأبلغ عنه عبر المنصة.",
        "اطلب المساعدة من ولي الأمر أو أحد المعلمين أو الجهات المختصة."
      ],
      phenomenon: {
        title: "ملاحقة الضحية برسائل متكررة على أكثر من منصة",
        text: `من الصور الشائعة للمضايقات المتكررة أن يقوم المتنمر بإرسال رسائل متتالية للضحية على الواتساب والفيسبوك والإنستجرام في نفس الوقت، وعند حظره يقوم بإنشاء حساب جديد لاستكمال المضايقة، بهدف الضغط النفسي على الضحية وإشعارها بأنها مراقبة طوال الوقت.`,
        stat: "46%",
        statText: `من المراهقين في الولايات المتحدة (13 إلى 17 عامًا) الذين شملهم الاستطلاع أفادوا بتعرضهم لشكل واحد على الأقل من المضايقة أو التنمر الإلكتروني، وفقًا لتقرير Pew Research Center لعام 2022.`
      },
      authorities: [
        "وزارة الداخلية: الخط الساخن لمكافحة جرائم المعلومات (108).",
        "المجلس القومي للطفولة والأمومة: خط نجدة الطفل (16000)."
      ],
      awareness: `حقك أن تعيش آمنًا دون مضايقة؛ التكرار ليس مزاحًا، اطلب المساعدة فورًا فحمايتك حق لك.`,
      sources: ["Pew Research Center، تقرير Teens and Cyberbullying 2022.", "وزارة الداخلية المصرية.", "المجلس القومي للطفولة والأمومة."]
    },
    {
      id: "threats",
      icon: "warning",
      name: "التهديدات",
      tag: "تخويف",
      blurb: "رسائل تحمل وعيدًا بأذى جسدي أو نفسي أو رقمي بهدف التخويف والضغط والسيطرة.",
      definition: `التهديدات هي رسائل أو تعليقات تحمل وعيدًا بإلحاق أذى نفسي أو جسدي أو رقمي بالضحية، بهدف التخويف والضغط والسيطرة عليها.`,
      examples: [
        "التهديد بالأذى الجسدي: التلويح بالاعتداء أو الملاحقة في الواقع.",
        "التهديد بالفضح والابتزاز: التهديد بنشر صور أو محادثات أو بيانات خاصة دون إذن.",
        "التهديد بالضرر الرقمي: التهديد باختراق الحسابات أو إغلاقها أو تشويه السمعة.",
        `"لو منفذتش طلبي، هانشر صورك ومحادثاتك للجميع."`,
        `"حسابك ده هيتهكر ويتقفل خلال ساعات."`
      ],
      effects: [
        "القلق المستمر والخوف.",
        "الانسحاب الاجتماعي والشعور بانعدام الأمان.",
        "اضطراب النوم وصعوبة التركيز.",
        "فقدان الثقة في الناس وفي الإنترنت."
      ],
      how: [
        "لا ترد ولا تتفاوض مع المهدِّد؛ الرد يزيد الضغط عليك.",
        "وثّق كل شيء: لقطات شاشة للرسائل واسم الحساب والتاريخ.",
        "احظر الحساب وأبلغ عنه فورًا للمنصة.",
        "لا تدفع ولا ترسل أي شيء تحت التهديد. وإذا تعلق الأمر بصور أو أموال، أبلغ الجهات المختصة (108).",
        "أخبر شخصًا تثق به، وتواصل مع الشرطة إذا كان التهديد يمس سلامتك أو سلامة أسرتك."
      ],
      phenomenon: {
        title: "الابتزاز بالصور والمحادثات الخاصة",
        text: `أكثر صور التهديد شيوعًا هي الابتزاز: يحصل شخص على صورة خاصة أو لقطة من محادثة، ثم يهدد بنشرها إن لم تفعل الضحية ما يطلب، أو ترسل مالًا، أو تصمت. وهناك صورة أخرى شائعة هي التهديد باختراق الحساب أو إغلاقه. غالبًا تأتي التهديدات في الرسائل الخاصة حيث يشعر المرسل بأنه غير مرئي. والرد الآمن واحد دائمًا: لا ترد، احفظ الدليل، أبلغ، وأخبر شخصًا بالغًا تثق به.`
      },
      authorities: [
        "وزارة الداخلية: الخط الساخن لمكافحة جرائم المعلومات (108).",
        "المجلس القومي للطفولة والأمومة: خط نجدة الطفل (16000)."
      ],
      awareness: `التهديد جريمة وليس مزاحًا. لا ترد عليه، لا تدفع، احفظ الدليل وأبلغ. سلامتك أهم من أي شيء يطلبه المرسل.`,
      sources: ["وزارة الداخلية المصرية.", "المجلس القومي للطفولة والأمومة."]
    },
    {
      id: "impersonation",
      icon: "mask",
      name: "انتحال الشخصية الإلكترونية",
      tag: "شخصية مزيفة",
      blurb: "حساب مزيف يستخدم اسم شخص وصورته ومعلوماته لخداع الآخرين والإساءة إلى سمعته.",
      definition: `انتحال الشخصية الإلكترونية هو أحد أشكال التنمر الإلكتروني، ويحدث عندما يقوم شخص بإنشاء حساب وهمي أو استخدام اسم وصورة ومعلومات شخص آخر دون إذنه للتظاهر بأنه هو، بهدف خداع الآخرين أو الإساءة إلى سمعته أو إلحاق الضرر به.`,
      examples: [
        "إنشاء حساب مزيف يستخدم اسم شخص آخر وصورته الشخصية.",
        "إرسال رسائل أو تعليقات مسيئة باسم الضحية لتشويه سمعته.",
        "التواصل مع أصدقاء أو معارف الشخص المنتحَل هويته لخداعهم أو طلب معلومات منهم.",
        "نشر محتوى غير لائق أو مضلل بالنيابة عن شخص آخر دون علمه."
      ],
      effects: [
        "الشعور بالخوف وعدم الأمان.",
        "الإحراج وتضرر السمعة بين الأصدقاء والمحيطين.",
        "القلق والتوتر المستمر.",
        "فقدان الثقة في التعاملات الرقمية."
      ],
      how: [
        "لا تلُم نفسك؛ فانتحال الهوية سلوك مسيء يقع خطؤه على مرتكبه.",
        "تحدث مع شخص تثق به من الأسرة أو الأصدقاء.",
        "احتفظ بلقطات شاشة وروابط الحساب المزيف كدليل.",
        "أبلغ عن الحساب المنتحِل للشخصية عبر المنصة واحظره.",
        "أخبر أصدقاءك أن الحساب مزيف حتى لا يخدع أحد باسمك.",
        "اطلب المساعدة من ولي الأمر أو أحد المعلمين أو الجهات المختصة."
      ],
      phenomenon: {
        title: "إنشاء حسابات وهمية باسم الضحية",
        text: `من الصور الشائعة لانتحال الشخصية الإلكترونية إنشاء حسابات مزيفة على منصات التواصل أو الألعاب باستخدام اسم شخص حقيقي وصورته، لإرسال رسائل مضللة أو مسيئة للآخرين باسمه. ولأن الحساب يبدو حقيقيًا يثق به الأصدقاء، ولا يكتشف صاحب الشخصية الحقيقية الضرر إلا بعد أن يتأذى آخرون.`
      },
      authorities: [
        "وزارة الداخلية: الخط الساخن لمكافحة جرائم المعلومات (108).",
        "المجلس القومي للطفولة والأمومة: خط نجدة الطفل (16000)."
      ],
      awareness: `هويتك الحقيقية وأخلاقك لا يمكن لأي حساب مزيف أن يمحوها؛ اطلب المساعدة فورًا فحمايتك حق لك.`,
      sources: ["وزارة الداخلية المصرية.", "المجلس القومي للطفولة والأمومة."]
    },
    {
      id: "exclusion",
      icon: "users",
      name: "الاستبعاد الإلكتروني",
      tag: "الإقصاء",
      blurb: "استبعاد شخص عمدًا من المجموعات والمحادثات والأنشطة حتى يشعر بأنه غير مرغوب فيه.",
      definition: `الاستبعاد الإلكتروني هو أحد أشكال التنمر الإلكتروني، ويحدث عندما يتم تعمد استبعاد شخص أو تجاهله أو منعه من المشاركة في مجموعات أو محادثات أو أنشطة عبر الإنترنت، بهدف عزله اجتماعيًا وإشعاره بأنه غير مرغوب فيه أو غير مقبول بين الآخرين.`,
      examples: [
        "إخراج شخص من جروب الواتساب أو التليجرام الخاص بالفصل أو الأصدقاء دون سبب واضح.",
        "إنشاء جروب جديد يضم كل الأصدقاء ما عدا شخص واحد بهدف عزله.",
        "تجاهل رسائل شخص معين بشكل متعمد في جروب جماعي والرد على جميع الرسائل ما عداه.",
        "عدم دعوة شخص لحضور اجتماع أو لعب جماعي أونلاين أو نشاط مشترك يشارك فيه الجميع.",
        "حذف شخص من قائمة الأصدقاء أو المتابعين بشكل جماعي والاتفاق على مقاطعته إلكترونيًا."
      ],
      effects: [
        "الشعور بالوحدة والعزلة والحزن الشديد.",
        "الإحساس بالرفض وعدم الانتماء وفقدان الثقة في النفس.",
        "القلق والتوتر والرغبة في الابتعاد عن الأصدقاء والإنترنت.",
        "التأثير على التحصيل الدراسي والعلاقات الاجتماعية في الحياة الواقعية."
      ],
      how: [
        "لا تلُم نفسك؛ فالاستبعاد سلوك مسيء يقع خطؤه على مرتكبيه وليس عليك.",
        "تحدث مع شخص تثق به من الأسرة أو الأصدقاء أو أحد المعلمين عما تشعر به.",
        "لا تحاول فرض نفسك على المجموعة، وابحث عن أصدقاء ومجموعات أخرى تقدرك وتقبلك.",
        "احتفظ بلقطات شاشة للمحادثات أو المواقف التي تثبت الاستبعاد إذا تطور الأمر.",
        "اطلب المساعدة من ولي الأمر أو الأخصائي الاجتماعي أو الجهات المختصة إذا استمر الاستبعاد."
      ],
      phenomenon: {
        title: "إنشاء جروبات بديلة لاستبعاد شخص واحد",
        text: `من الصور الشائعة للاستبعاد الإلكتروني أن يقوم مجموعة من الطلاب بإنشاء جروب واتساب جديد يضم كل طلاب الفصل ما عدا طالب واحد، ويتحدثون فيه عن الأنشطة والواجبات والخروجات، بهدف عزله وإشعاره بأنه وحيد ومرفوض، مما يؤثر على حالته النفسية وعلاقته بزملائه.`,
        stat: "13%",
        statText: `من الأطفال الذين شملتهم الدراسة، وتتراوح أعمارهم بين 8 و12 عامًا، أفادوا بتعرضهم للاستبعاد من المحادثات والمجموعات الإلكترونية، وفقًا لتقرير CyberSafeKids لعام 2024-2025.`
      },
      authorities: [
        "وزارة الداخلية: الخط الساخن لمكافحة جرائم المعلومات (108).",
        "المجلس القومي للطفولة والأمومة: خط نجدة الطفل (16000)."
      ],
      awareness: `حقك أن تنتمي وتُقبل؛ الاستبعاد ليس مزاحًا، لا تبقَ وحيدًا، اطلب المساعدة فحمايتك حق لك.`,
      sources: ["تقرير CyberSafeKids لعام 2024-2025.", "وزارة الداخلية المصرية.", "المجلس القومي للطفولة والأمومة."]
    },
    {
      id: "doxxing",
      icon: "lock",
      name: "نشر المعلومات الشخصية دون إذن",
      tag: "انتهاك الخصوصية",
      blurb: "نشر صور شخصية أو رقم هاتف أو محادثات أو بيانات خاصة بشخص آخر على الإنترنت دون موافقته.",
      definition: `نشر المعلومات الشخصية دون إذن من المشكلات الخطيرة في عصر التكنولوجيا. يحدث عندما ينشر شخص صورًا أو أرقام هواتف أو محادثات أو بيانات خاصة بشخص آخر دون الحصول على موافقته، بهدف إحراجه أو تخويفه أو الإيقاع بينه وبين الآخرين، وهذا انتهاك صريح للخصوصية.`,
      examples: [
        "نشر رقم هاتف زميل أو عنوانه في جروب أو منشور عام.",
        "مشاركة رسائل خاصة أو لقطات من محادثة لفضح شخص.",
        "نشر صور شخص أو صور أسرته دون إذنه.",
        "الكشف عن تفاصيل شخصية مثل المدرسة أو مكان العمل أو الظروف الأسرية.",
        "إعادة إرسال معلومات شخصية لشخص آخر إلى أشخاص غرباء."
      ],
      effects: [
        "الإحراج والخوف والتوتر المستمر.",
        "الإساءة إلى سمعة الشخص بين أصدقائه وأسرته.",
        "الشعور بانعدام الأمان وفقدان الثقة في الآخرين.",
        "خطر الابتزاز الإلكتروني وسرقة الهوية وتواصل الغرباء."
      ],
      how: [
        "اطلب من الشخص حذف المنشور، واحفظ لقطة شاشة قبل أن تطلب.",
        "أبلغ عن المنشور أو الحساب للمنصة من خلال خيار انتهاك الخصوصية.",
        "أخبر شخصًا بالغًا تثق به، واطلب من المدرسة التدخل إذا كان الشخص زميلًا.",
        "شدّد إعدادات الخصوصية، وغيّر رقم هاتفك إذا استمر نشره.",
        "أبلغ الجهات المختصة (108) إذا استُخدمت المعلومات لتهديدك أو ابتزازك.",
        "لا تنشر معلومات الآخرين أبدًا، واطلب الإذن دائمًا قبل المشاركة."
      ],
      phenomenon: {
        title: "فضح شخص داخل جروب",
        text: `من الصور الشائعة لهذه الإساءة أن يأخذ طالب رقم زميله أو صوره أو محادثة خاصة وينشرها في جروب الفصل أو على صفحة عامة، أحيانًا على سبيل المزاح وأحيانًا لإذلاله. وبمجرد النشر يمكن نسخ المحتوى وإعادة إرساله في دقائق، ولهذا تُحمى الخصوصية قبل المشاركة لا بعدها.`
      },
      authorities: [
        "وزارة الداخلية: الخط الساخن لمكافحة جرائم المعلومات (108).",
        "المجلس القومي للطفولة والأمومة: خط نجدة الطفل (16000)."
      ],
      awareness: `لكل شخص الحق في الخصوصية. احترام خصوصية الآخرين دليل على الوعي والأخلاق، فحريتنا في استخدام الإنترنت لا تعني انتهاك حقوق الآخرين.`,
      sources: ["وزارة الداخلية المصرية.", "المجلس القومي للطفولة والأمومة."]
    }
  ]
};
