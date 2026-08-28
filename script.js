/* =========================================================================
   मेरे 10 भाई — मेरी 10 कहानियाँ (प्रीमियम इंटरैक्टिव वर्ज़न)
   -------------------------------------------------------------------------
   👉 यहीं से बाद में बदलाव कर सकते हैं:
      - sisterName बदलें
      - किसी भाई की photo/video बदलें (photos array में path डालें)
      - tags / memories / personality / message की लाइनें बदलें/जोड़ें
      - नया भाई जोड़ना हो तो brothers array में एक नया object जोड़ दें
   ========================================================================= */

const sisterName = "Priya";

const brothers = [
  {
    id: "anmol",
    name: "Anmol",
    special: true,
    nickname: "छोटा शरारती ❤️",
    teaser: "हमेशा Mummy से शिकायत करने वाला... 😂",
    tags: ["😂 शरारती", "📱 फोन जासूस", "🧒 अंदर से बच्चा", "❤️ दिल का अच्छा"],
    photos: [
      "assets/images/anmol/anmol2.png",
      "assets/images/anmol/anmol1.jpg",
      "assets/images/anmol/anmol3.png",
      "assets/images/anmol/anmol5.jpeg",
      "assets/images/anmol/anmol6.jpeg"
    ],
    specialPhoto: {
      src: "assets/images/anmol/anmol4.jpeg",
      caption: "ये तस्वीर मुझे सबसे ज्यादा पसंद है, Anmol। ❤️"
    },
    video: null,
    personality: [
      "Anmol दिल का बहुत अच्छा है।",
      "थोड़ी शरारत करता है, लेकिन अंदर से आज भी बच्चा है।",
      "Graduation कर रहे हो... लेकिन हरकतें अभी भी 6th class वाली हैं। 😂❤️"
    ],
    memories: [
      { q: "📱 फोन में झाँकना", a: "हम फोन चला रहे होते हैं और तुम्हारी नज़र फोन से ज्यादा हमारे फोन पर होती है। 👀" },
      { q: "📢 Mummy से शिकायत", a: "हमारी complaint Mummy से... और तुम्हारी complaint Papa ji से। 😂" },
      { q: "👕 कपड़ों का मामला", a: "थोड़े ज्यादा कपड़े खरीद लें तो Mummy से लड़ने लगते हो, और डाँट हम दोनों बहनों को पड़ जाती है। 😂" },
      { q: "🧒 6th class वाली हरकतें", a: "जब मारते हो तो लगता है — 'अरे बाप रे... लोहे से मार दिया क्या?' 😂 और वो तोतली आवाज़ आज भी सबसे प्यारी लगती है।" }
    ],
    message: [
      "तुम्हारे कितने भी कांड हों...",
      "दिल के तुम बहुत अच्छे हो। ❤️",
      "Anmol, अपना वो बच्चापन कभी मत खोना।"
    ],
    letter: "मेरे शैतान भाई, तुम्हारी हर शिकायत, हर मस्ती, हर तोतली बात... सब मुझे बहुत प्यारी लगती है। बड़े हो जाओ चाहे जितना भी, मेरे लिए तुम हमेशा वही छोटा शरारती Anmol रहोगे। खूब पढ़ो, खूब बढ़ो — और हाँ, अपना फोन में झाँकना मत छोड़ना, वरना मिस करूँगी। ❤️"
  },
  {
    id: "ankit",
    name: "Ankit",
    nickname: "शांत स्वभाव ❤️",
    teaser: "सबसे शांत और सीधे-सादे भाई। ❤️",
    tags: ["🤫 शांत स्वभाव", "🎯 फॉर्मल नेचर", "🫡 बिना नखरे", "❤️ भरोसेमंद"],
    photos: ["assets/images/ankit/ankit3.jpeg"],
    video: null,
    personality: [
      "Ankit बहुत शांत और formal nature का है।",
      "जो काम कहो, बिना नखरे किए कर देता है।"
    ],
    memories: [
      { q: "💧 पानी वाली बात", a: "एक बार मैंने तुमसे शायद पानी लाने जैसा कोई छोटा सा काम कहा था। तुमने सीधे मना कर दिया, और मुझे बहुत बुरा लगा।" },
      { q: "😶 वो चुप्पी", a: "गुस्से में मैंने जाने क्या-क्या बोल दिया... लेकिन तुमने पलटकर एक शब्द भी नहीं कहा।" },
      { q: "🥺 बाद का पछतावा", a: "बाद में गुस्सा शांत हुआ तो बहुत regret हुआ — यार, मैंने इसे इतना कुछ बोल दिया, और इस बेचारे ने एक बार भी जवाब नहीं दिया।" }
    ],
    message: [
      "Ankit, उस दिन की बात आज भी याद है।",
      "शायद उस दिन मुझे समझ आया कि कुछ लोग जवाब न देकर भी बहुत कुछ कह जाते हैं।",
      "हमेशा ऐसे ही शांत रहना... और हाँ, कभी-कभी मेरी बात भी मान लिया करो। ❤️"
    ],
    letter: "Ankit, तुम्हारा शांत रहना कभी-कभी मुझे डरा भी देता है, पर मैं जानती हूँ उस चुप्पी में कितना प्यार छुपा है। उस दिन जो हुआ, उसके लिए सच में sorry। तुम जैसे शांत और अच्छे भाई हर किसी को नहीं मिलते। ❤️"
  },
  {
    id: "bada-babu",
    name: "Bada Babu",
    nickname: "मेरा Taklu / Babua ❤️",
    teaser: "सबसे छोटा... और सबका प्यारा। 🥹",
    tags: ["🥹 सबका दुलारा", "🚗 वादों वाला", "😂 शरारती", "🧒 सबसे छोटा"],
    photos: [
      "assets/images/bada-babu/bada_babu1.jpg",
      "assets/images/bada-babu/bada_babu2.jpg",
      "assets/images/bada-babu/bada_babu3.jpg"
    ],
    video: "assets/images/bada-babu/bada_babu_video.mp4",
    personality: [
      "Bada Babu सबसे छोटा और सबका प्यारा है।",
      "थोड़ा शरारती, थोड़ा सबका दुलारा।"
    ],
    memories: [
      { q: "🚗 गाड़ी वाला वादा", a: "हमेशा कहते हो — 'Priya didi, हम तुमको गाड़ी से बुलाने आएँगे।' पहले बहाना था — 'Papa गाड़ी ही नहीं खरीद रहे, कैसे आएँ?'" },
      { q: "🧒 उम्र वाला बहाना", a: "फिर गाड़ी आ गई तो नया बहाना — 'अभी हम छोटे हैं, थोड़ा बड़े हो जाएँगे, तब पक्का आएँगे तुमको लेने।' 😂 पहले गाड़ी नहीं थी... फिर गाड़ी आ गई तो उम्र छोटी हो गई। 😂" }
    ],
    message: [
      "सबसे छोटा... सबका प्यारा... और वादे करने में सबसे आगे। 😂",
      "अब देखना Babua, बड़ा होकर भी अगर बहाना बनाया ना, तो तुम्हारी complaint यहीं कर दूँगी। ❤️😂",
      "मेरे Taklu, ऐसे ही प्यारे रहना। ❤️"
    ],
    letter: "मेरे Taklu, तुम्हारे झूठे वादे भी मुझे हँसा देते हैं। जब भी गाड़ी लेकर आओगे, मैं इंतज़ार करूँगी — चाहे वो दिन कभी भी आए। तब तक के लिए, बस ऐसे ही शरारती और प्यारे बने रहो। ❤️"
  },
  {
    id: "rahul",
    name: "Rahul Bhaiya",
    nickname: "थोड़े मस्त, थोड़े serious ❤️",
    teaser: "मदद के लिए 'नहीं' कभी नहीं कहते। ❤️",
    tags: ["🙋 हमेशा मदद के लिए तैयार", "😎 मस्त-सीरियस मिक्स", "🗣️ complaint भी लगाते हैं", "❤️ अपना जैसा"],
    photos: ["assets/images/rahul/rahul1.jpg", "assets/images/rahul/rahul2.jpeg"],
    video: null,
    personality: [
      "Rahul Bhaiya का nature मिला-जुला है — थोड़ा मस्ती, थोड़ा serious।",
      "किसी काम के लिए आसानी से मना नहीं करते, बहुत helpful हैं।"
    ],
    memories: [
      { q: "🙋 मदद वाली आदत", a: "आपसे किसी चीज के लिए मदद माँगो तो 'नहीं' सुनना बहुत मुश्किल है। ❤️" },
      { q: "🗣️ Bua ji वाली टैलेंट", a: "लेकिन Bua ji के सामने मेरी शिकायत लगाना — ये आपकी अलग ही talent है। 😂" }
    ],
    message: [
      "थोड़े serious... थोड़े मस्त...",
      "और हमारे लिए हमेशा अपने। ❤️"
    ],
    letter: "Rahul Bhaiya, आपकी मदद हमेशा साथ रही है, चाहे मौका कोई भी हो। हाँ, complaint वाली आदत जरा कम कर दीजिए, बाकी सब perfect है। ❤️"
  },
  {
    id: "rishu",
    name: "Rishu Bhaiya",
    nickname: "मुझे 'भुतकी' कहने वाले ❤️",
    teaser: "मुझे 'भुतकी' कहकर चिढ़ाने वाले। 😂",
    tags: ["😂 छेड़ने वाले", "🗣️ Bua ji तक complaint", "👴 बड़े भाई", "❤️ प्यार से चिढ़ाना"],
    photos: ["assets/images/rishu/rishu1.jpg", "assets/images/rishu/rishu2.png"],
    video: null,
    personality: [
      "Rishu Bhaiya बड़े हैं, और मुझे हमेशा 'भुतकी' कहकर बुलाते हैं।",
      "छेड़ना इनका सबसे पसंदीदा काम है।"
    ],
    memories: [
      { q: "🙃 सबसे बड़ा काम", a: "आपका सबसे बड़ा काम क्या है? मुझे चिढ़ाना। 😂" },
      { q: "📣 Bua ji तक complaint", a: "और जब मैं जवाब दे दूँ, तो सीधे Bua ji के पास complaint — 'Priyawa badi chalak banne lagi hai.' 😭😂" }
    ],
    message: [
      "चिढ़ाते रहिए Bhaiya...",
      "क्योंकि आपकी ये छेड़छाड़ भी हमारी यादों का हिस्सा है। ❤️"
    ],
    letter: "Rishu Bhaiya, आपकी 'भुतकी' वाली छेड़छाड़ के बिना अब मज़ा नहीं आता। जितना चिढ़ाइए, उतना प्यार लगता है — बस Bua ji से complaint थोड़ा कम कीजिए। 😂❤️"
  },
  {
    id: "akash",
    name: "Akash Bhaiya",
    nickname: "दोस्त जैसे भाई ❤️",
    teaser: "जिनसे दिल की बातें share करती हूँ। ❤️",
    tags: ["🫂 दोस्त जैसे भाई", "🗝️ भरोसे वाले", "🙋 हमेशा मदद", "❤️ दिल की बातें"],
    photos: [
      "assets/images/akash/akash2.jpeg",
      "assets/images/akash/akash1.png",
      "assets/images/akash/akash3.jpeg",
      "assets/images/akash/akash4.jpeg"
    ],
    video: null,
    personality: [
      "Akash Bhaiya मेरे बहुत close हैं।",
      "उनका nature बहुत helpful है — मेरी बात सुनते हैं और मदद करते हैं।"
    ],
    memories: [
      { q: "🫂 दोस्ती वाला रिश्ता", a: "कुछ रिश्ते सिर्फ भाई-बहन के नहीं होते... कुछ रिश्तों में दोस्ती भी मिल जाती है। ❤️" },
      { q: "🗝️ दिल की बातें", a: "आपसे दिल की बातें share करना, आपसे सलाह लेना, और जरूरत पड़ने पर आपका साथ मिलना — ये सब मेरे लिए बहुत मायने रखता है।" }
    ],
    message: [
      "Akash Bhaiya, आप मेरे लिए वैसे ही हो।",
      "हमेशा ऐसे ही मेरे साथ रहिएगा। ❤️"
    ],
    letter: "Akash Bhaiya, आप वो भाई हो जिनसे मैं बिना डरे अपनी हर बात कह सकती हूँ। ये भरोसा मेरे लिए किसी तोहफ़े से कम नहीं है। हमेशा साथ रहिएगा। ❤️"
  },
  {
    id: "vaibhav",
    name: "Vaibhav Bhaiya",
    nickname: "दूर पर दिल के पास ❤️",
    teaser: "दो साल पहले जिन्हें राखी बाँधी थी। ❤️",
    tags: ["🧭 दूर पर अपने", "🙏 इज़्ज़त वाले", "🙋 मदद करने वाले", "❤️ हमेशा साथ"],
    photos: ["assets/images/vaibhav/vaibhav1.png"],
    video: "assets/images/vaibhav/vaibhav_video.mp4",
    personality: [
      "Vaibhav Bhaiya बड़े हैं, और मेरे मन में उनके लिए हमेशा बहुत respect रहा है।",
      "दूरी की वजह से हर साल राखी बाँधना मुमकिन नहीं हो पाता, लेकिन वे हमेशा मेरी मदद करते हैं।"
    ],
    memories: [
      { q: "🪢 दो साल पहले", a: "दो साल पहले जब मैंने आपको Rakhi बाँधी थी, तब शायद नहीं सोचा था कि distance की वजह से ऐसे दिन भी आएँगे।" },
      { q: "🍗 chicken वाली याद", a: "और हाँ... पिछली बार साथ में chicken खाने वाली memory भी अभी तक याद है। 😂❤️" }
    ],
    message: [
      "दूरी से रिश्ता थोड़ी खत्म होता है। आपने हमेशा मेरी मदद की है, और यही चीज मेरे लिए सबसे ज्यादा मायने रखती है।",
      "इस बार Rakhi हाथ से नहीं बाँध पा रही... लेकिन प्यार और सम्मान बिल्कुल पहले जैसा है। ❤️"
    ],
    letter: "Vaibhav Bhaiya, दूरी चाहे जितनी भी हो, आपके लिए मेरा सम्मान और प्यार वैसा ही रहेगा जैसा उस दिन था जब मैंने आपको राखी बाँधी थी। जल्दी मिलते हैं, chicken वाली plan के साथ। 😂❤️"
  },
  {
    id: "kanha",
    name: "Kanha",
    nickname: "शरारती ❤️",
    teaser: "शरारत में सबसे आगे। 😂❤️",
    tags: ["😂 शरारती", "❤️ अपना जैसा"],
    photos: ["assets/images/kanha/kanha1.jpg"],
    video: null,
    personality: [
      "Kanha शरारती है — बस इतना ही काफी है उसे पूरा बयान करने के लिए। 😂❤️"
    ],
    memories: [],
    message: [
      "ऐसे ही शरारती बने रहना, Kanha। ❤️"
    ],
    letter: "Kanha, तुम्हारी शरारतें ऐसे ही चलती रहें। ढेर सारा प्यार। ❤️"
  },
  {
    id: "satyam",
    name: "Satyam",
    nickname: "एक और अपना ❤️",
    teaser: "इनकी कहानी जल्दी जुड़ेगी... ❤️",
    tags: ["❤️ अपना जैसा"],
    photos: ["assets/images/satyam/satyam1.jpeg"],
    video: null,
    personality: [
      "Satyam भी हमारे परिवार का हिस्सा हैं।",
      "इनकी पूरी कहानी और यादें जल्द ही यहाँ जुड़ेंगी। ❤️"
    ],
    memories: [],
    message: [
      "Satyam, तुम्हारी कहानी अभी लिखी जा रही है...",
      "बहुत जल्द ये जगह तुम्हारी यादों से भर जाएगी। ❤️"
    ],
    letter: "Satyam, अभी तुम्हारे लिए लिखने को बहुत कुछ बाकी है, पर इतना पक्का है — तुम भी इस परिवार का उतना ही अपना हिस्सा हो। ढेर सारा प्यार। ❤️"
  },
  {
    id: "shubham",
    name: "Shubham",
    nickname: "व्यस्त पर प्यारा ❤️",
    teaser: "दुकान में व्यस्त, पर दिल में जगह पक्की। ❤️",
    tags: ["🏪 दुकान में बिज़ी", "🤫 शांत स्वभाव", "😂 थोड़ा शरारती", "🥹 तोतली आवाज़"],
    photos: ["assets/images/shubham/shubham1.jpeg"],
    video: null,
    personality: [
      "Shubham छोटा है, बहुत शांत है, थोड़ा शरारती भी।",
      "अपनी दुकान को लेकर बहुत serious रहता है, और उसके पास समय हमेशा कम रहता है।"
    ],
    memories: [
      { q: "🙏 प्रणाम और फिर काम", a: "हम पहुँचे नहीं कि — 'प्रणाम Priya didi...' और फिर सीधे काम। 😭😂" },
      { q: "🥹 तोतली आवाज़", a: "अभी भी थोड़ी तोतली आवाज़ में बोलता है, जो बहुत प्यारी लगती है।" }
    ],
    message: [
      "इतना व्यस्त होने के बाद भी दिल बहुत अच्छा है। ❤️",
      "अपनी मेहनत और अपनी अच्छाई हमेशा बनाए रखना।"
    ],
    letter: "Shubham, तुम्हारा 'प्रणाम Priya didi' कहकर भाग जाना भी अपने आप में एक पूरी कहानी है। इतनी मेहनत करते हो, बस अपना ख्याल भी रखना मत भूलना। ❤️"
  },
  {
    id: "prakash",
    name: "Prakash Bhaiya",
    nickname: "शर्मीले पर मजाकिया ❤️",
    teaser: "शांत लोगों की मस्ती सबसे खतरनाक। 😂",
    tags: ["🙈 शर्मीले", "😂 छुपे हुए मजाकिया", "🤫 अलग रहने वाले", "❤️ अपने ही जैसे"],
    photos: ["assets/images/prakash/prakash2.jpeg", "assets/images/prakash/prakash1.jpeg"],
    video: null,
    personality: [
      "Prakash Bhaiya बहुत शर्मीले हैं, उन्हें थोड़ा अलग रहना पसंद है।",
      "लेकिन जब सब साथ खेलते हैं, तो असली मजाकिया Prakash Bhaiya सामने आते हैं। 😂"
    ],
    memories: [
      { q: "🤫 अपनी दुनिया में", a: "थोड़े शांत... थोड़े शर्मीले... और अपनी ही दुनिया में रहने वाले। ❤️" },
      { q: "😂 शांत लोगों की मस्ती", a: "शांत लोगों की मस्ती सबसे खतरनाक होती है। 😂❤️" }
    ],
    message: [
      "आप जैसे भी हो, हमेशा अपने ही लगते हो।",
      "बस थोड़ा और खुलकर मिला कीजिए, Bhaiya। ❤️"
    ],
    letter: "Prakash Bhaiya, आप कम बोलते हो पर जब बोलते हो तो दिल जीत लेते हो। थोड़ा और खुलकर मिला कीजिए, हम सबको आपकी मस्ती पसंद है। ❤️"
  },
  {
    id: "chota-anmol",
    name: "Chota Anmol",
    nickname: "शरारती + समझदार ❤️",
    teaser: "थोड़ा शरारती, थोड़ा समझदार। ❤️",
    tags: ["😄 शरारती", "🧠 समझदार", "🙏 इज़्ज़त वाला"],
    photos: ["assets/images/chota-anmol/chota_anmol1.jpg"],
    video: null,
    personality: [
      "Chota Anmol शरारती भी है और समझदार भी — और इज़्ज़त भी उतनी ही देता है जितनी पाता है। ❤️"
    ],
    memories: [],
    message: [
      "ऐसे ही शरारती और समझदार बने रहना, Chota Anmol। ❤️"
    ],
    letter: "Chota Anmol, तुम्हारी शरारत और समझदारी दोनों प्यारी हैं। ढेर सारा प्यार। ❤️"
  },
  {
    id: "aditya",
    name: "Aditya",
    nickname: "Timna ❤️",
    teaser: "सिर पर मार के भागने वाला 'Timna'। 😂",
    tags: ["😂 सबसे मजाकिया", "🏃 मार के भागने वाला", "🥹 तोतला बोलना", "❤️ प्यारी शैतानी"],
    photos: ["assets/images/aditya/aditya1.png"],
    video: null,
    personality: [
      "Aditya छोटा है, उसे प्यार से सब 'Timna' बुलाते हैं।",
      "थोड़ा तोतला बोलता है, और मजाकिया बहुत है।"
    ],
    memories: [
      { q: "🤛 सिर पर वाली मार", a: "तुम्हारे पास जाना मतलब — पहले सिर पर एक प्यार वाली मार, फिर भाग जाना। 😭😂" },
      { q: "😂 पीछे से हँसी", a: "और फिर पीछे से हँसना।" }
    ],
    message: [
      "Timnaaaaa... 😂 तुम्हारी ये मस्ती हमेशा याद रहेगी। ❤️",
      "मेरे Timna, ऐसे ही हँसते रहना।"
    ],
    letter: "मेरे Timna, तुम्हारी मार खाकर भी हँसी आ जाती है, क्योंकि जानती हूँ कितना प्यार है उसमें। ऐसे ही शैतानियाँ करते रहना, मुझे हँसाते रहना। ❤️"
  },
  {
    id: "chootu",
    name: "Aryan",
    nickname: "शर्मीला ❤️",
    teaser: "थोड़ा शर्मीला, पूरा respected। ❤️",
    tags: ["🙈 शर्मीला", "🙏 respected"],
    photos: ["assets/images/chootu/Aryan.jpeg"],
    video: null,
    personality: [
      "Chootu थोड़ा शर्मीला है, पर उतना ही respected भी। ❤️"
    ],
    memories: [],
    message: [
      "हमेशा ऐसे ही सौम्य और अपने बने रहना, Chootu। ❤️"
    ],
    letter: "Chootu, तुम्हारी शर्मीली सी अदा भी अपनी ही लगती है। ढेर सारा प्यार। ❤️"
  
  },
  {
    id: "lakshya",
    name: "Lakshya",
    nickname: "समझदार + जिम्मेदार ❤️",
    teaser: "उम्र से बड़ी समझदारी। ❤️",
    tags: ["🧠 समझदार", "🛡️ जिम्मेदार"],
    photos: ["assets/images/lakshya/lakshya1.jpeg"],
    video: null,
    personality: [
      "Lakshya समझदार और जिम्मेदार है — उसकी ये बात सबसे अलग बनाती है। ❤️"
    ],
    memories: [],
    message: [
      "अपनी यही समझदारी और जिम्मेदारी हमेशा बनाए रखना, Lakshya। ❤️"
    ],
    letter: "Lakshya, तुम्हारी समझदारी और जिम्मेदारी पर हमेशा भरोसा रहेगा। ऐसे ही बने रहना। ❤️"
  },
  {
    id: "munna",
    name: "Munna",
    nickname: "बदमाश + ज़िद्दी 😂❤️",
    teaser: "थोड़ा बदमाश, थोड़ा ज़िद्दी। 😂",
    tags: ["😜 बदमाश", "😤 ज़िद्दी", "❤️ अपना जैसा"],
    photos: ["assets/images/munna/munna1.jpeg"],
    video: null,
    personality: [
      "Munna थोड़ा बदमाश है और थोड़ा ज़िद्दी भी — पर दिल से अपना है। 😂❤️"
    ],
    memories: [],
    message: [
      "अपनी बदमाशी और ज़िद यूँ ही बनाए रखना, Munna। ❤️"
    ],
    letter: "Munna, तुम्हारी बदमाशी और ज़िद दोनों ही प्यारी लगती हैं। ऐसे ही रहना। ❤️"
  },
  {
    id: "yash",
    name: "Yash",
    nickname: "शरारती 😄❤️",
    teaser: "शरारत में कभी पीछे नहीं। 😄",
    tags: ["😄 शरारती", "❤️ प्यारा"],
    photos: ["assets/images/yash/yash1.jpg"],
    video: null,
    personality: [
      "Yash भी शरारती है, और उसकी मस्ती देखकर हँसी आ ही जाती है। 😄❤️"
    ],
    memories: [],
    message: [
      "ऐसे ही मुस्कुराते और शरारत करते रहना, Yash। ❤️"
    ],
    letter: "Yash, तुम्हारी शरारतें और मुस्कान दोनों ही यादगार हैं। ढेर सारा प्यार। ❤️"
  },
  {
    id: "kunj",
    name: "Kunj",
    nickname: "प्यारा और cute ❤️",
    teaser: "सबसे प्यारा और cute। ❤️",
    tags: ["🥹 प्यारा", "😊 cute"],
    photos: ["assets/images/kunj/kunj1.jpg"],
    video: null,
    personality: [
      "Kunj बहुत प्यारा और cute है — देखकर ही दिल खुश हो जाता है। ❤️"
    ],
    memories: [],
    message: [
      "हमेशा ऐसे ही प्यारे बने रहना, Kunj। ❤️"
    ],
    letter: "Kunj, तुम्हारी cuteness का कोई जवाब नहीं। ऐसे ही बने रहना। ❤️"
  }
];

/* क्विज़ के सवाल — भाइयों के nickname/यादों पर आधारित */
const quizQuestions = [
  { clue: "कोन पापा जी से शिकायत करने पर अपनी बहन से बात करना बंद कर देता है कॉल इग्नोर करता है?", correctId: "anmol" },
  { clue: "किसे प्यार से 'Timna' बुलाया जाता है और जो सिर पर मारकर भाग जाता है?", correctId: "aditya" },
  { clue: "कौन मुझे 'भुतकी' कहकर चिढ़ाते हैं और Bua ji से complaint करते हैं?", correctId: "rishu" },
  { clue: "सबसे छोटा भाई, जो गाड़ी से लेने आने का वादा करके भूल जाता है?", correctId: "bada-babu" },
  { clue: "किससे मैं अपने दिल की बातें share करती हूँ?", correctId: "akash" },
  { clue: "किसने एक बार काम करने से मना किया और फिर पलटकर जवाब नहीं दिया?", correctId: "ankit" },
  { clue: "दो साल पहले जिन्हें दूर रहकर भी राखी बाँधी थी?", correctId: "vaibhav" }
];

/* ========================================================================= */

const STORAGE_KEY = "rakhi_priya_visited_brothers";

function loadVisited(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){ return []; }
}
function saveVisited(list){
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); }catch(e){ /* ignore */ }
}
let visited = new Set(loadVisited());

/* ---------------------------- लगातार गिरती हल्की पंखुड़ियाँ ---------------------------- */
function initFallingPetals(){
  const wrap = document.getElementById("falling-petals");
  if(!wrap) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce) return;

  const glyphs = ["🌸", "🌺", "🌷", "✨", "❤️"];
  const weights  = [0.34, 0.22, 0.18, 0.16, 0.10]; // ज्यादातर फूल की पंखुड़ियाँ, कभी-कभार दिल/चमक
  const isMobile = window.innerWidth < 640;
  const maxOnScreen = isMobile ? 14 : 22;
  let active = 0;
  let boostUntil = 0; // सेलिब्रेशन के दौरान थोड़ी देर के लिए ज्यादा पंखुड़ियाँ

  function pickGlyph(){
    const r = Math.random();
    let acc = 0;
    for(let i = 0; i < glyphs.length; i++){
      acc += weights[i];
      if(r <= acc) return glyphs[i];
    }
    return glyphs[0];
  }

  function spawnPetal(){
    const boosted = Date.now() < boostUntil;
    if(active >= (boosted ? maxOnScreen * 1.6 : maxOnScreen)){
      scheduleNext();
      return;
    }
    const el = document.createElement("span");
    el.className = "falling-petal";
    el.textContent = pickGlyph();

    const size = 12 + Math.random() * 16;
    const startX = Math.random() * 100;
    const duration = 6 + Math.random() * 8; // 6–14s
    const drift0 = (Math.random() - 0.5) * 40 + "px";
    const drift1 = (Math.random() - 0.5) * 140 + "px";
    const drift2 = (Math.random() - 0.5) * 160 + "px";
    const rot0 = (Math.random() * 40 - 20) + "deg";
    const rot1 = (Math.random() * 260 + 80) * (Math.random() < 0.5 ? 1 : -1) + "deg";
    const rot2 = (Math.random() * 420 + 200) * (Math.random() < 0.5 ? 1 : -1) + "deg";
    const peakOpacity = 0.35 + Math.random() * 0.35;

    el.style.left = startX + "vw";
    el.style.fontSize = size + "px";
    el.style.animationDuration = duration + "s";
    el.style.setProperty("--drift-0", drift0);
    el.style.setProperty("--drift-1", drift1);
    el.style.setProperty("--drift-2", drift2);
    el.style.setProperty("--rot-0", rot0);
    el.style.setProperty("--rot-1", rot1);
    el.style.setProperty("--rot-2", rot2);
    el.style.setProperty("--peak-opacity", peakOpacity);

    wrap.appendChild(el);
    active++;
    el.addEventListener("animationend", () => {
      el.remove();
      active--;
    }, { once: true });

    scheduleNext();
  }

  function scheduleNext(){
    const boosted = Date.now() < boostUntil;
    const gap = boosted ? 180 + Math.random() * 250 : 500 + Math.random() * 900;
    setTimeout(spawnPetal, gap);
  }

  // शुरुआत में कुछ पंखुड़ियाँ तुरंत छोड़ देते हैं ताकि स्क्रीन खाली न लगे
  for(let i = 0; i < 6; i++){
    setTimeout(spawnPetal, i * 260);
  }
  scheduleNext();

  // बाहर से बुलाने के लिए (सेलिब्रेशन के दौरान थोड़ी देर ज्यादा पंखुड़ियाँ)
  window.boostFallingPetals = function(ms = 6000){
    boostUntil = Date.now() + ms;
  };
}

/* ---------------------------- फ्लोटिंग कण (तारे/दिल/स्पार्कल) ---------------------------- */
function initParticles(){
  const canvas = document.getElementById("particleCanvas");
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, particles = [];
  const glyphs = ["✦", "❤", "✨", "•"];

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = document.documentElement.scrollHeight;
  }
  function makeParticles(){
    const count = Math.min(46, Math.round((w * h) / 60000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      s: 0.6 + Math.random() * 1.6,
      speed: 0.12 + Math.random() * 0.28,
      drift: (Math.random() - 0.5) * 0.3,
      glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
      opacity: 0.25 + Math.random() * 0.5,
      twinkle: Math.random() * Math.PI * 2
    }));
  }
  resize();
  makeParticles();
  window.addEventListener("resize", () => { resize(); makeParticles(); });

  if(reduce){
    // स्थिर हल्का सा तारों भरा आसमान, कोई एनिमेशन नहीं
    ctx.clearRect(0,0,w,h);
    particles.forEach(p => {
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = "#f0bd4f";
      ctx.font = `${p.s * 8}px serif`;
      ctx.fillText(p.glyph, p.x, p.y);
    });
    return;
  }

  function tick(){
    ctx.clearRect(0, 0, w, h);
    const scrollY = window.scrollY;
    particles.forEach(p => {
      p.y -= p.speed;
      p.x += p.drift;
      p.twinkle += 0.02;
      if(p.y < -20) p.y = h + 20;
      if(p.x < -20) p.x = w + 20;
      if(p.x > w + 20) p.x = -20;
      const screenY = p.y - scrollY;
      if(screenY < -30 || screenY > window.innerHeight + 30) return;
      ctx.globalAlpha = p.opacity * (0.6 + 0.4 * Math.sin(p.twinkle));
      ctx.fillStyle = p.glyph === "❤" ? "#e0568c" : "#f0e6c8";
      ctx.font = `${p.s * 9}px serif`;
      ctx.fillText(p.glyph, p.x, screenY);
    });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ---------------------------- हीरो प्रवेश एनिमेशन ---------------------------- */
function runHeroSequence(){
  const lines = document.querySelectorAll(".reveal-hero");
  lines.forEach((el, i) => {
    setTimeout(() => el.classList.add("show"), 300 + i * 260);
  });
  const totalDelay = 300 + lines.length * 260 + 500;
  setTimeout(runHeroAnmolHighlight, totalDelay);
}

function runHeroAnmolHighlight(){
  const box = document.getElementById("heroAnmolHighlight");
  if(!box) return;
  box.classList.add("show");
  const items = [...box.querySelectorAll("[data-hline]")];
  items.forEach((el, i) => setTimeout(() => el.classList.add("show"), i * 420));

  const cta = document.getElementById("heroAnmolCta");
  cta.addEventListener("click", () => {
    const brothersSection = document.getElementById("brothers");
    if(brothersSection) brothersSection.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => openBrotherModal("anmol"), 650);
  });
}

/* ---------------------------- फ्लोटिंग नेव + स्क्रॉल-स्पाई ---------------------------- */
function initNav(){
  const nav = document.getElementById("floatingNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileToggle = document.getElementById("mobileNavToggle");
  const mobileSheet = document.getElementById("mobileNavSheet");
  const sections = ["#hero", "#brothers", "#gallery", "#letter", "#rakhi", "#final"]
    .map(sel => document.querySelector(sel)).filter(Boolean);

  window.addEventListener("scroll", () => {
    nav.classList.toggle("visible", window.scrollY > window.innerHeight * 0.6);
  }, { passive: true });

  document.querySelectorAll("[data-scroll]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = document.querySelector(btn.dataset.scroll);
      if(target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      mobileSheet.classList.remove("open");
      mobileSheet.setAttribute("aria-hidden", "true");
      mobileToggle.classList.remove("open");
    });
  });

  mobileToggle.addEventListener("click", () => {
    const open = mobileSheet.classList.toggle("open");
    mobileToggle.classList.toggle("open", open);
    mobileSheet.setAttribute("aria-hidden", String(!open));
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const id = "#" + entry.target.id;
        navLinks.forEach(l => l.classList.toggle("active", l.dataset.scroll === id));
      }
    });
  }, { threshold: 0.5 });
  sections.forEach(s => io.observe(s));
}

/* ---------------------------- राखी धागा प्रगति रेल ---------------------------- */
function buildThreadKnots(){
  const wrap = document.getElementById("threadKnots");
  wrap.innerHTML = "";
  brothers.forEach((b, i) => {
    const dot = document.createElement("div");
    dot.className = "thread-knot" + (visited.has(b.id) ? " done" : "");
    dot.style.top = (6 + (i * (88 / (brothers.length - 1)))) + "%";
    dot.title = b.name;
    dot.dataset.id = b.id;
    wrap.appendChild(dot);
  });
}

function updateProgress(){
  document.getElementById("storyProgressText").textContent =
    `तुमने ${brothers.length} में से ${visited.size} भाइयों की कहानी देखी ❤️`;
  document.getElementById("storyProgressFill").style.width =
    Math.round((visited.size / brothers.length) * 100) + "%";

  const unlockCard = document.getElementById("unlockCard");
  const lockedText = document.getElementById("unlockLockedText");
  const doneWrap = document.getElementById("unlockDoneWrap");
  const allDone = visited.size === brothers.length;
  unlockCard.classList.toggle("done", allDone);
  lockedText.hidden = allDone;
  doneWrap.hidden = !allDone;
}

function markVisited(id){
  const wasComplete = visited.size === brothers.length;
  if(!visited.has(id)){
    visited.add(id);
    saveVisited([...visited]);
    buildThreadKnots();
    updateProgress();
    document.querySelector(`.brother-card[data-id="${id}"]`)?.classList.add("visited");
    milestoneCelebration(visited.size);
    if(visited.size === brothers.length && !wasComplete){
      celebrateAllDone();
    }
  }
}

/* ---------------------------- माइलस्टोन मिनी सेलिब्रेशन ---------------------------- */
const milestoneMessages = {
  3: "अरे वाह! 3 भाइयों की कहानी देख ली। ❤️",
  5: "आधी से ज्यादा शरारतें तो अभी बाकी हैं। 😂",
  10: "इतनी सारी यादें... ❤️"
};
function milestoneCelebration(count){
  const msg = milestoneMessages[count];
  if(count === 5){
    burstConfetti(0.7);
    sparkleMilestone();
  }else if(count === 10){
    burstConfetti(1.3);
    heartsMilestone();
  }else if(msg){
    burstConfetti(0.7);
  }
  if(msg) showToast(msg);
}

function sparkleMilestone(){
  if(typeof confetti !== "function") return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce) return;
  confetti({
    particleCount: 30,
    spread: 90,
    scalar: 0.7,
    startVelocity: 18,
    colors: ["#f0bd4f", "#ffe08a", "#b9a6ec"],
    origin: { y: 0.55 }
  });
}

function heartsMilestone(){
  if(typeof confetti !== "function") return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce) return;
  confetti({
    particleCount: 36,
    spread: 100,
    scalar: 0.9,
    startVelocity: 22,
    gravity: 0.45,
    colors: ["#e0568c", "#ff89b0"],
    origin: { y: 0.5 }
  });
  if(typeof window.boostFallingPetals === "function") window.boostFallingPetals(3200);
}

let toastTimer = null;
function showToast(text){
  let toast = document.getElementById("miniToast");
  if(!toast){
    toast = document.createElement("div");
    toast.className = "mini-toast";
    toast.id = "miniToast";
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

/* ---------------------------- भाई-अनुसार खुलने वाला celebration ---------------------------- */
const brotherCelebrations = {
  "anmol": "heart",
  "ankit": "sparkle-gold",
  "bada-babu": "confetti-play",
  "rishu": "emoji-float:😜",
  "rahul": "sparkle-gold",
  "shubham": "petals",
  "aditya": "pop",
  "akash": "heart",
  "prakash": "sparkle",
  "vaibhav": "glow-gold",
  "kanha": "confetti-play",
  "satyam": "sparkle",
  "munna": "confetti-play",
  "yash": "sparkle-color",
  "kunj": "petals",
  "lakshya": "sparkle-gold",
  "chota-anmol": "confetti-play",
  "chootu": "petals"
};

function celebrateForBrother(id, originEl){
  const type = brotherCelebrations[id];
  if(!type) return;
  const rect = originEl ? originEl.getBoundingClientRect() : null;
  const origin = rect ? { x:(rect.left+rect.width/2)/window.innerWidth, y:(rect.top+rect.height/2)/window.innerHeight } : { y:0.3 };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce || typeof confetti !== "function") return;

  if(type === "heart"){
    confetti({ particleCount: 18, spread: 60, scalar: 0.8, startVelocity: 16, gravity: 0.5, colors: ["#e0568c","#ff89b0"], origin });
  }else if(type.startsWith("sparkle")){
    const colors = type === "sparkle-color" ? ["#f0bd4f","#e0568c","#b9a6ec"] : ["#f0bd4f","#ffe08a"];
    confetti({ particleCount: 22, spread: 55, scalar: 0.6, startVelocity: 14, colors, origin });
  }else if(type === "confetti-play"){
    confetti({ particleCount: 40, spread: 75, scalar: 0.85, startVelocity: 24, colors: ["#f0bd4f","#e0568c","#b9a6ec","#ffe08a"], origin });
  }else if(type === "petals"){
    confetti({ particleCount: 24, spread: 80, scalar: 0.9, startVelocity: 14, gravity: 0.35, colors: ["#ff89b0","#e0568c"], origin });
  }else if(type === "pop"){
    confetti({ particleCount: 14, spread: 40, scalar: 0.7, startVelocity: 20, colors: ["#ffe08a","#e0568c"], origin });
  }else if(type === "glow-gold"){
    confetti({ particleCount: 20, spread: 50, scalar: 0.7, startVelocity: 12, colors: ["#f0bd4f"], origin });
  }
}

/* ---------------------------- भाइयों की ग्रिड ---------------------------- */
function initialsOf(name){ return name.trim().charAt(0); }

function renderBrotherCards(){
  const grid = document.getElementById("brothersGrid");
  grid.innerHTML = "";
  brothers.forEach((b, i) => {
    const card = document.createElement("div");
    card.className = "brother-card" + (visited.has(b.id) ? " visited" : "") + (b.special ? " special-card" : "");
    card.dataset.id = b.id;
    const photoInner = b.photos.length
      ? `<img src="${b.photos[0]}" alt="${b.name} की फोटो" loading="lazy">`
      : `<div class="initial" aria-hidden="true">${initialsOf(b.name)}</div>`;
    const specialTeaser = "थोड़ा शरारती... बहुत सारा बच्चापन... और दिल से बहुत अच्छा। ❤️";
    card.innerHTML = `
      <span class="visited-badge" aria-hidden="true">✓</span>
      ${b.special ? `<span class="special-badge">❤️ मेरा प्यारा छोटा भाई</span>` : ""}
      ${b.special ? `<span class="floating-heart fh1" aria-hidden="true">❤️</span><span class="floating-heart fh2" aria-hidden="true">❤️</span><span class="floating-heart fh3" aria-hidden="true">❤️</span>` : ""}
      <button class="card-btn" data-id="${b.id}" aria-label="${b.name} की कहानी खोलें">
        <div class="brother-photo-frame">
          <span class="card-number">${String(i + 1).padStart(2, "0")}</span>
          ${photoInner}
        </div>
        <p class="brother-name">❤️ ${b.name}</p>
        <p class="brother-teaser">${b.special ? specialTeaser : b.teaser}</p>
      </button>
    `;
    grid.appendChild(card);
  });
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".card-btn");
    if(btn) openBrotherModal(btn.dataset.id);
  });
}

/* ---------------------------- भाई विवरण मोडल ---------------------------- */
function galleryItemHTML(src, isVideo){
  if(isVideo){
    return `<div class="thumb" data-full="${src}" data-video="1"><video src="${src}" muted playsinline preload="metadata"></video><span class="play-badge">▶</span></div>`;
  }
  return `<div class="thumb" data-full="${src}"><img src="${src}" alt="" loading="lazy"></div>`;
}

let heroPhotoClicks = 0;

const anmolIntroLines = [
  "कुछ रिश्ते...",
  "बस रिश्ते नहीं होते।",
  "उनमें बचपन छुपा होता है।",
  "लड़ाइयाँ होती हैं...",
  "शिकायतें होती हैं...",
  "मस्ती होती है...",
  "और पता ही नहीं चलता...",
  "कब वही इंसान हमारी यादों का सबसे प्यारा हिस्सा बन जाता है। ❤️"
];

function playAnmolIntro(then){
  const overlay = document.createElement("div");
  overlay.className = "anmol-intro-overlay";
  overlay.innerHTML = `<div class="anmol-intro-text" id="anmolIntroText"></div>`;
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add("show"));
  const textEl = overlay.querySelector("#anmolIntroText");
  let i = 0;
  function showLine(){
    if(i >= anmolIntroLines.length){
      textEl.innerHTML = `<span class="anmol-intro-name">Anmol...</span><br><span class="anmol-intro-sub">मेरा प्यारा छोटा भाई। ❤️</span>`;
      setTimeout(() => {
        overlay.classList.remove("show");
        setTimeout(() => { overlay.remove(); then(); }, 500);
      }, 1400);
      return;
    }
    textEl.style.opacity = 0;
    setTimeout(() => {
      textEl.textContent = anmolIntroLines[i];
      textEl.style.opacity = 1;
      i++;
      setTimeout(showLine, 950);
    }, 220);
  }
  showLine();
}

function openBrotherModal(id){
  const b = brothers.find(x => x.id === id);
  if(!b) return;
  if(b.special && !visited.has(b.id)){
    playAnmolIntro(() => openBrotherModalInner(b));
  }else{
    openBrotherModalInner(b);
  }
}

function openBrotherModalInner(b){
  const id = b.id;
  const modal = document.getElementById("brotherModal");
  const inner = document.getElementById("brotherModalInner");
  heroPhotoClicks = 0;

  const heroPhoto = b.photos.length
    ? `<img src="${b.photos[0]}" alt="${b.name}">`
    : `<div class="initial" style="width:100%;height:100%;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--purple),var(--indigo));color:var(--gold-light);font-family:var(--font-round);font-size:2.4rem;">${initialsOf(b.name)}</div>`;

  let galleryHTML = "";
  const galleryItems = [...b.photos.map(p => ({src:p, video:false}))];
  if(b.video) galleryItems.push({src: b.video, video: true});
  if(galleryItems.length){
    galleryHTML = `<div class="gallery-strip" aria-label="${b.name} की फोटो/वीडियो">
      ${galleryItems.map(it => galleryItemHTML(it.src, it.video)).join("")}
    </div>`;
  }

  inner.innerHTML = `
    <button class="modal-close" id="modalCloseBtn" aria-label="बंद करें">✕</button>
    <div class="brother-hero${b.special ? " special" : ""}">
      ${b.special ? `<p class="special-label">❤️ मेरा प्यारा छोटा भाई</p>` : ""}
      <div class="brother-hero-photo${b.special ? " special-ring" : ""}" id="brotherHeroPhoto" style="cursor:pointer;">${heroPhoto}</div>
      <h2>${b.name}</h2>
      ${b.special ? `<p class="special-subtitle">जिसके साथ शिकायत भी है... शरारत भी है... और बहुत सारा प्यार भी।</p>` : ""}
      <p class="nickname">${b.nickname}</p>
      <div class="brother-tags">${b.tags.map(t => `<span class="brother-tag">${t}</span>`).join("")}</div>
      <p id="heroClickMsg" style="color:var(--gold-light);font-size:.85rem;min-height:1.2em;"></p>
    </div>
    ${galleryHTML}
    ${b.specialPhoto ? `
    <div class="special-photo-block">
      <p class="special-photo-label">✨ सबसे खास तस्वीर ❤️</p>
      <div class="special-photo-frame" id="specialPhotoFrame">
        <img src="${b.specialPhoto.src}" alt="${b.name} की सबसे खास तस्वीर" loading="lazy">
      </div>
      <p class="special-photo-caption">${b.specialPhoto.caption}</p>
    </div>` : ""}
    <div class="brother-block">
      <h3>🌸 पहचान</h3>
      ${b.personality.map(p => `<p>${p}</p>`).join("")}
    </div>
    <div class="brother-block">
      <h3>😄 तुम्हारी कुछ खास आदतें... (टैप करके देखो)</h3>
      <div class="reveal-cards">
        ${b.memories.map((m, i) => `
          <div class="reveal-card" data-idx="${i}">
            <div class="reveal-card-q">${m.q}</div>
            <div class="reveal-card-a">${m.a}</div>
          </div>
        `).join("")}
      </div>
    </div>
    <div class="brother-block">
      <h3>❤️ दिल से</h3>
      ${b.message.map(p => `<p>${p}</p>`).join("")}
    </div>
    <div class="letter-toggle-wrap">
      <p>तुम्हारे लिए Priya की तरफ़ से एक बात...</p>
      <button class="btn btn-outline" id="letterBtn">मेरी बात पढ़ोगे? ❤️</button>
      <div class="letter-box" id="letterBox">${b.letter}</div>
    </div>
    <div class="rakhi-tie">
      <span class="rakhi-icon">🪢</span>
      <p>ये Rakhi तुम्हारे नाम। ❤️</p>
      <p>रिश्ता दूर हो या पास... राखी का प्यार हमेशा साथ रहता है। ❤️</p>
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  inner.scrollTop = 0;
  celebrateForBrother(id, document.querySelector(`.brother-card[data-id="${id}"] .brother-photo-frame`));

  document.getElementById("modalCloseBtn").addEventListener("click", closeBrotherModal);

  document.getElementById("letterBtn").addEventListener("click", () => {
    const box = document.getElementById("letterBox");
    const willShow = !box.classList.contains("show");
    box.classList.toggle("show");
    if(willShow) burstConfetti(0.5);
  });

  inner.querySelectorAll(".reveal-card").forEach(card => {
    card.addEventListener("click", () => {
      const willOpen = !card.classList.contains("open");
      card.classList.toggle("open");
      if(willOpen) sparkleBurst(card);
    });
  });

  inner.querySelectorAll(".thumb").forEach(thumb => {
    thumb.addEventListener("click", () => openLightbox(thumb.dataset.full, thumb.dataset.video === "1"));
  });

  const specialFrame = document.getElementById("specialPhotoFrame");
  if(specialFrame){
    setTimeout(() => specialFrame.classList.add("revealed"), 500);
    specialFrame.addEventListener("click", () => openLightbox(b.specialPhoto.src, false));
  }

  // ईस्टर एग: भाई की फोटो पर 3 बार क्लिक
  document.getElementById("brotherHeroPhoto").addEventListener("click", () => {
    heroPhotoClicks++;
    if(heroPhotoClicks === 3){
      document.getElementById("heroClickMsg").textContent = "अरे रुको भी! तीन बार क्यों दबा रहे हो... पर ठीक है, तुम्हें प्यार करती हूँ। 😂❤️";
      burstConfetti(0.6);
    }
  });

  markVisited(id);
}

function closeBrotherModal(){
  const modal = document.getElementById("brotherModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ---------------------------- लाइटबॉक्स (photo wall + modal दोनों के लिए) ---------------------------- */
let lightboxItems = [];
let lightboxIndex = 0;

function ensureLightbox(){
  let lb = document.getElementById("lightbox");
  if(!lb){
    lb = document.createElement("div");
    lb.className = "lightbox";
    lb.id = "lightbox";
    lb.innerHTML = `
      <button class="lightbox-close" aria-label="बंद करें">✕</button>
      <button class="lightbox-nav lightbox-prev" aria-label="पिछली फोटो">‹</button>
      <div class="lightbox-content"></div>
      <button class="lightbox-nav lightbox-next" aria-label="अगली फोटो">›</button>
      <p class="lightbox-caption"></p>
    `;
    document.body.appendChild(lb);
    lb.addEventListener("click", (e) => {
      if(e.target === lb || e.target.classList.contains("lightbox-close")) closeLightbox();
      if(e.target.classList.contains("lightbox-prev")) showLightbox(lightboxIndex - 1);
      if(e.target.classList.contains("lightbox-next")) showLightbox(lightboxIndex + 1);
    });
  }
  return lb;
}

function showLightbox(idx){
  if(!lightboxItems.length) return;
  lightboxIndex = (idx + lightboxItems.length) % lightboxItems.length;
  const item = lightboxItems[lightboxIndex];
  const lb = ensureLightbox();
  const content = lb.querySelector(".lightbox-content");
  content.innerHTML = item.video
    ? `<video src="${item.src}" controls autoplay playsinline></video>`
    : `<img src="${item.src}" alt="">`;
  lb.querySelector(".lightbox-caption").textContent = item.caption || "";
  const multi = lightboxItems.length > 1;
  lb.querySelector(".lightbox-prev").style.display = multi ? "flex" : "none";
  lb.querySelector(".lightbox-next").style.display = multi ? "flex" : "none";
  lb.classList.add("open");
}

function openLightbox(src, isVideo, caption){
  lightboxItems = [{ src, video: isVideo, caption }];
  showLightbox(0);
}

function openLightboxFromList(items, startIdx){
  lightboxItems = items;
  showLightbox(startIdx);
}

function closeLightbox(){
  const lb = document.getElementById("lightbox");
  if(lb){
    lb.classList.remove("open");
    lb.querySelector(".lightbox-content").innerHTML = "";
  }
}

/* ---------------------------- फोटो वॉल (masonry scrapbook) ---------------------------- */
function renderPhotoWall(){
  const wall = document.getElementById("photoWall");
  const items = [];
  brothers.forEach(b => {
    b.photos.forEach(p => items.push({ src: p, video: false, caption: `${b.name} ❤️`, name: b.name }));
    if(b.video) items.push({ src: b.video, video: true, caption: `${b.name} ❤️`, name: b.name });
  });

  wall.innerHTML = items.map((it, i) => {
    const polaroid = i % 5 === 2;
    const inner = it.video
      ? `<video src="${it.src}" muted playsinline preload="metadata"></video><span class="play-badge">▶</span>`
      : `<img src="${it.src}" alt="${it.name} की याद" loading="lazy">`;
    if(polaroid){
      return `<div class="photo-wall-item polaroid" data-idx="${i}" style="transform:rotate(${(i % 2 ? -1 : 1) * (2 + (i % 3))}deg);">
        ${inner}
        <p class="polaroid-caption">ये वाली याद याद है? ❤️</p>
      </div>`;
    }
    return `<div class="photo-wall-item" data-idx="${i}">
      ${inner}
      <div class="photo-wall-caption"><span>${it.caption}</span><span>❤️</span></div>
    </div>`;
  }).join("");

  wall.querySelectorAll(".photo-wall-item").forEach(el => {
    el.addEventListener("click", () => {
      openLightboxFromList(items, Number(el.dataset.idx));
    });
  });
}

/* ---------------------------- क्विज़ ---------------------------- */
let quizIndex = 0;
let quizScore = 0;

function buildQuizOptions(correctId){
  const others = brothers.filter(b => b.id !== correctId && b.id !== "satyam").map(b => b.id);
  const shuffled = others.sort(() => 0.5 - Math.random()).slice(0, 3);
  const optionIds = [...shuffled, correctId].sort(() => 0.5 - Math.random());
  return optionIds.map(id => brothers.find(b => b.id === id));
}

function renderQuiz(){
  const card = document.getElementById("quizCard");
  if(quizIndex >= quizQuestions.length){
    card.innerHTML = `
      <h3 style="font-family:var(--font-round);color:var(--gold-light);">खेल खत्म! 🎉</h3>
      <p>तुमने ${quizScore} / ${quizQuestions.length} सही पहचाने। ❤️</p>
      <button class="btn btn-gold" id="quizRestart">फिर से खेलें</button>
    `;
    document.getElementById("quizRestart").addEventListener("click", () => {
      quizIndex = 0; quizScore = 0; renderQuiz();
    });
    return;
  }
  const q = quizQuestions[quizIndex];
  const correctBrother = brothers.find(b => b.id === q.correctId);
  const options = buildQuizOptions(q.correctId);

  card.innerHTML = `
    <p class="quiz-question">${q.clue}</p>
    <div class="quiz-options">
      ${options.map(o => `<button class="quiz-option" data-id="${o.id}">${o.name}</button>`).join("")}
    </div>
    <p class="quiz-feedback" id="quizFeedback"></p>
    <div class="quiz-next" id="quizNextWrap" style="display:none;">
      <button class="btn btn-outline" id="quizNextBtn">अगला सवाल →</button>
    </div>
    <p class="quiz-progress">सवाल ${quizIndex + 1} / ${quizQuestions.length}</p>
  `;

  const optionBtns = card.querySelectorAll(".quiz-option");
  optionBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      optionBtns.forEach(b => b.disabled = true);
      const feedback = document.getElementById("quizFeedback");
      if(btn.dataset.id === q.correctId){
        btn.classList.add("correct");
        feedback.textContent = "सही जवाब! तुम अपने भाई को अच्छे से जानते हो। ❤️";
        quizScore++;
      }else{
        btn.classList.add("wrong");
        card.querySelector(`[data-id="${q.correctId}"]`).classList.add("correct");
        feedback.textContent = `अरे नहीं! ये तो ${correctBrother.name} थे। 😄`;
      }
      document.getElementById("quizNextWrap").style.display = "block";
    });
  });

  document.getElementById("quizNextBtn").addEventListener("click", () => {
    quizIndex++;
    renderQuiz();
  });
}

/* ---------------------------- कोलाज (फाइनल सेक्शन) ---------------------------- */
function renderCollage(){
  const strip = document.getElementById("collageStrip");
  const photos = brothers.filter(b => b.photos.length).map(b => b.photos[0]);
  strip.innerHTML = photos.map(p => `<img src="${p}" alt="">`).join("");
}

/* ---------------------------- स्क्रॉल रिवील (सामान्य लाइनें) ---------------------------- */
function initScrollReveal(){
  const items = document.querySelectorAll(".reveal-line");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if(entry.isIntersecting){
        const siblings = [...entry.target.parentElement.querySelectorAll(".reveal-line")];
        const localIdx = siblings.indexOf(entry.target);
        setTimeout(() => entry.target.classList.add("show"), localIdx * 130);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });
  items.forEach(el => io.observe(el));
}

/* ---------------------------- मेमोरी काउंटर एनिमेशन ---------------------------- */
function initCounters(){
  const nums = document.querySelectorAll(".counter-num");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      let current = 0;
      const step = Math.max(1, Math.round(target / 30));
      const t = setInterval(() => {
        current += step;
        if(current >= target){ current = target; clearInterval(t); }
        el.textContent = current;
      }, 35);
      io.unobserve(el);
    });
  }, { threshold: 0.6 });
  nums.forEach(el => io.observe(el));
}

/* ---------------------------- टाइमलाइन स्क्रॉल एनिमेशन ---------------------------- */
function initTimeline(){
  const timeline = document.getElementById("memoryTimeline");
  const items = timeline.querySelectorAll(".timeline-item");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("show");
        timeline.classList.add("glow");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  items.forEach(el => io.observe(el));
}

/* ---------------------------- खत / लिफाफा ---------------------------- */
function initLetter(){
  const btn = document.getElementById("openEnvelopeBtn");
  const envelope = document.getElementById("mainEnvelope");
  const paper = document.getElementById("letterPaper");
  btn.addEventListener("click", () => {
    envelope.classList.add("shake");
    setTimeout(() => {
      envelope.classList.add("opened");
      paper.hidden = false;
      paperParticles(envelope);
      const lines = paper.querySelectorAll(".letter-line");
      lines.forEach((l, i) => setTimeout(() => l.classList.add("show"), 300 + i * 350));
      setTimeout(() => burstConfetti(0.5), 300 + lines.length * 350 + 200);
    }, 260);
  });
}

function paperParticles(originEl){
  if(typeof confetti !== "function") return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce) return;
  const rect = originEl.getBoundingClientRect();
  confetti({
    particleCount: 26,
    spread: 60,
    startVelocity: 20,
    gravity: 0.6,
    scalar: 0.7,
    colors: ["#fdf6ec", "#f0bd4f"],
    origin: { x: (rect.left + rect.width / 2) / window.innerWidth, y: (rect.top + rect.height / 2) / window.innerHeight }
  });
}

/* ---------------------------- गिफ्ट बॉक्स ---------------------------- */
function initGiftBox(){
  const box = document.getElementById("giftBox");
  const reveal = document.getElementById("giftReveal");
  const cta = document.getElementById("giftCta");
  box.addEventListener("click", () => {
    if(box.classList.contains("opened")) return;
    box.classList.add("opened");
    burstConfetti(1);
    cta.hidden = true;
    reveal.hidden = false;
  });
}

/* ---------------------------- राखी सेरेमनी ---------------------------- */
function initRakhiCeremony(){
  const btn = document.getElementById("tieRakhiBtn");
  const illustration = document.getElementById("rakhiIllustration");
  const done = document.getElementById("rakhiDone");
  const section = document.querySelector(".rakhi-section");
  btn.addEventListener("click", () => {
    if(illustration.classList.contains("tied")) return;
    illustration.classList.add("tied");
    section?.classList.add("celebrating");
    burstConfetti(1.3);
    petalBurst();
    setTimeout(() => burstConfettiSide(), 250);
    setTimeout(() => burstConfetti(0.9), 550);
    done.hidden = false;
    btn.style.display = "none";
  });
}

function burstConfettiSide(){
  if(typeof confetti !== "function") return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce) return;
  confetti({ particleCount: 40, angle: 60, spread: 55, startVelocity: 40, origin: { x: 0, y: 0.7 }, colors: ["#f0bd4f","#e0568c","#ffe08a"] });
  confetti({ particleCount: 40, angle: 120, spread: 55, startVelocity: 40, origin: { x: 1, y: 0.7 }, colors: ["#f0bd4f","#e0568c","#ffe08a"] });
}

function petalBurst(){
  if(typeof confetti !== "function") return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce) return;
  confetti({
    particleCount: 40,
    spread: 100,
    startVelocity: 24,
    gravity: 0.5,
    colors: ["#e0568c", "#ff89b0", "#f0bd4f"],
    shapes: ["circle"],
    scalar: 0.9,
    origin: { y: 0.4 }
  });
}

/* ---------------------------- फाइनल फोटो रिवील ---------------------------- */
function initFinalPhoto(){
  const btn = document.getElementById("finalPhotoBtn");
  const blur = document.getElementById("finalPhotoBlur");
  const wrap = btn.closest(".final-photo-wrap");
  btn.addEventListener("click", () => {
    blur.classList.add("revealed");
    wrap.classList.add("opened");
    burstConfetti(0.8);
  });
}

/* ---------------------------- संगीत ---------------------------- */
function initMusic(){
  const btn = document.getElementById("musicToggle");
  const audio = document.getElementById("bgMusic");
  let playing = false;
  btn.addEventListener("click", () => {
    if(!playing){
      audio.play().then(() => {
        playing = true;
        btn.classList.add("playing");
        btn.setAttribute("aria-pressed", "true");
        btn.setAttribute("aria-label", "संगीत रोकें");
      }).catch(() => {
        alert("संगीत फ़ाइल नहीं मिली। assets/music/rakhi.mp3 में अपनी पसंदीदा music डालें। 🎵");
      });
    }else{
      audio.pause();
      playing = false;
      btn.classList.remove("playing");
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", "संगीत चलाएँ");
    }
  });
}

/* ---------------------------- कन्फ़ेटी / स्पार्कल ---------------------------- */
function burstConfetti(power = 1){
  if(typeof confetti !== "function") return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce) return;
  confetti({
    particleCount: Math.round(70 * power),
    spread: 70,
    startVelocity: 32,
    colors: ["#f0bd4f", "#e0568c", "#b9a6ec", "#ffe08a"],
    origin: { y: 0.6 }
  });
}
function celebrateAllDone(){
  burstConfetti(1.6);
  petalBurst();
  if(typeof window.boostFallingPetals === "function") window.boostFallingPetals(6000);
  setTimeout(() => burstConfetti(1.2), 350);
  setTimeout(() => burstConfetti(1.0), 700);
}

/* ---------------------------- आखिरी सरप्राइज़ बटन ---------------------------- */
function initUnlockFinalButton(){
  const btn = document.getElementById("unlockFinalBtn");
  if(!btn) return;
  btn.addEventListener("click", () => {
    const finalSection = document.getElementById("final");
    if(finalSection) finalSection.scrollIntoView({ behavior: "smooth", block: "start" });
    burstConfetti(1.4);
    petalBurst();
  });
}
function sparkleBurst(el){
  if(typeof confetti !== "function") return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce) return;
  const rect = el.getBoundingClientRect();
  confetti({
    particleCount: 16,
    spread: 50,
    startVelocity: 14,
    scalar: 0.6,
    colors: ["#f0bd4f", "#ffe08a"],
    origin: { x: (rect.left + rect.width / 2) / window.innerWidth, y: (rect.top + rect.height / 2) / window.innerHeight }
  });
}

/* ---------------------------- Easter Eggs ---------------------------- */
function initEasterEggs(){
  const heart = document.getElementById("hiddenHeart");
  const egg = document.getElementById("easterEgg");
  heart.addEventListener("click", () => {
    egg.classList.add("open");
    egg.setAttribute("aria-hidden", "false");
    setTimeout(() => egg.querySelectorAll(".reveal-line").forEach(el => el.classList.add("show")), 60);
  });
  document.getElementById("closeEasterEgg").addEventListener("click", () => {
    egg.classList.remove("open");
    egg.setAttribute("aria-hidden", "true");
  });

  const star = document.getElementById("tinyStar");
  const egg2 = document.getElementById("easterEgg2");
  star.addEventListener("click", () => {
    egg2.classList.add("open");
    egg2.setAttribute("aria-hidden", "false");
  });
  document.getElementById("closeEasterEgg2").addEventListener("click", () => {
    egg2.classList.remove("open");
    egg2.setAttribute("aria-hidden", "true");
  });
}

/* ---------------------------- फाइनल सेलिब्रेशन ट्रिगर (स्क्रॉल पर) ---------------------------- */
function initFinalCelebration(){
  const finalSection = document.getElementById("final");
  let fired = false;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting && !fired){
        fired = true;
        burstConfetti(1);
      }
    });
  }, { threshold: 0.5 });
  io.observe(finalSection);
}

/* ---------------------------- कवर लोडिंग स्क्रीन ---------------------------- */
function initLoader(){
  const loader = document.getElementById("loaderScreen");
  const line = document.getElementById("loaderLine");
  if(!loader) return;
  const lines = ["एक छोटी सी कहानी...", "18 भाइयों के नाम..."];
  let i = 0;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce){ loader.classList.add("hide"); return; }
  function step(){
    line.classList.remove("show");
    setTimeout(() => {
      line.textContent = lines[i];
      line.classList.add("show");
      i++;
      if(i < lines.length) setTimeout(step, 900);
      else setTimeout(() => loader.classList.add("hide"), 900);
    }, 120);
  }
  step();
}

/* ---------------------------- हीरो पैरालैक्स (mouse / scroll) ---------------------------- */
function initHeroParallax(){
  const hero = document.querySelector(".hero-screen");
  const glow1 = document.querySelector(".hero-glow-1");
  const glow2 = document.querySelector(".hero-glow-2");
  const content = document.querySelector(".hero-content");
  if(!hero) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce) return;

  if(window.matchMedia("(hover:hover)").matches){
    hero.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5);
      const y = (e.clientY / window.innerHeight - 0.5);
      glow1.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
      glow2.style.transform = `translate(${x * -26}px, ${y * -26}px)`;
      content.style.transform = `translate(${x * 10}px, ${y * 8}px)`;
    });
  }else{
    window.addEventListener("scroll", () => {
      const p = Math.min(1, window.scrollY / window.innerHeight);
      content.style.transform = `translateY(${p * -30}px)`;
    }, { passive:true });
  }
}

/* ---------------------------- ब्रदर कार्ड 3D टिल्ट ---------------------------- */
function initCardTilt(){
  if(!window.matchMedia("(hover:hover)").matches) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce) return;
  document.querySelectorAll(".card-btn").forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-8px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
}

/* ---------------------------- फोटो वॉल की blur→sharp रिवील ---------------------------- */
function initPhotoWallReveal(){
  const items = document.querySelectorAll(".photo-wall-item img, .photo-wall-item video");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("sharp");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  items.forEach(el => { el.classList.add("blur-reveal"); io.observe(el); });
}

/* ---------------------------- स्वाइप सपोर्ट (मोबाइल मेमोरी कार्ड्स) ---------------------------- */
function initSwipeMemoryCards(){
  document.addEventListener("touchstart", (e) => {
    const strip = e.target.closest(".gallery-strip");
    if(!strip) return;
    strip.dataset.touchX = e.touches[0].clientX;
  }, { passive:true });
}

/* ---------------------------- शुरुआत ---------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initParticles();
  initFallingPetals();
  runHeroSequence();
  initHeroParallax();
  initNav();

  document.getElementById("enterBtn").addEventListener("click", () => {
    document.getElementById("brothers").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  buildThreadKnots();
  updateProgress();
  renderBrotherCards();
  initCardTilt();
  renderQuiz();
  renderPhotoWall();
  initPhotoWallReveal();
  initSwipeMemoryCards();
  renderCollage();
  initScrollReveal();
  initCounters();
  initTimeline();
  initLetter();
  initGiftBox();
  initRakhiCeremony();
  initFinalPhoto();
  initMusic();
  initEasterEggs();
  initFinalCelebration();
  initUnlockFinalButton();

  document.getElementById("brotherModal").addEventListener("click", (e) => {
    if(e.target.id === "brotherModal") closeBrotherModal();
  });
  document.addEventListener("keydown", (e) => {
    if(e.key === "Escape"){
      closeBrotherModal();
      closeLightbox();
    }
  });
});

