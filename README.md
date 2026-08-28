# मेरे 10 भाई ❤️ — मेरी 10 कहानियाँ

Priya की तरफ़ से उसके 10 भाइयों के लिए एक खास, personal Raksha Bandhan 2026 वेबसाइट।

---

## 🚀 वेबसाइट कैसे चलाएँ

1. पूरा folder (`rakhi-priya-brothers`) अपने computer/phone में रखें — सारे files एक साथ रहने चाहिए (कोई file अकेले move न करें)।
2. `index.html` पर double-click करें — यह किसी भी browser (Chrome, Safari, Firefox) में खुल जाएगी।
3. Phone पर share करने के लिए पूरा folder ZIP करके भेजें, या इसे किसी free hosting (जैसे Netlify, GitHub Pages) पर upload कर दें ताकि सीधे link से खुले।

कोई installation, backend या internet connection (fonts/music के अलावा) की ज़रूरत नहीं है।

---

## 🖼️ Photos कहाँ डालनी हैं

हर भाई की फोटो उसके अपने folder में है:

```
assets/images/
  anmol/        → anmol1.jpg, anmol2.png, anmol3.png
  ankit/        → ankit1.jpg
  bada-babu/    → bada_babu1.jpg, bada_babu2.jpg, bada_babu3.jpg, bada_babu_video.mp4
  rishu/        → rishu1.jpg
  rahul/        → rahul1.jpg
  shubham/      → (अभी कोई फोटो नहीं है — यहाँ अपनी फोटो जोड़ें)
  aditya/       → aditya1.png
  akash/        → akash1.png
  prakash/      → (अभी कोई फोटो नहीं है — यहाँ अपनी फोटो जोड़ें)
  vaibhav/      → vaibhav1.png, vaibhav_video.mp4
```

⚠️ **ज़रूरी:** आपने जो photos भेजी थीं उनमें **Shubham** और **Prakash Bhaiya** की कोई फोटो नहीं थी। अभी उनके card पर उनके नाम का पहला अक्षर (initial) एक गोल circle में दिखेगा। जैसे ही आप उनकी फोटो `assets/images/shubham/` और `assets/images/prakash/` में डालेंगी, नीचे बताए तरीके से `script.js` में उसका path जोड़ दें — फोटो अपने आप दिखने लगेगी।

नई फोटो जोड़ने के बाद `script.js` खोलें, संबंधित भाई का हिस्सा ढूँढें, और उसकी `photos: []` लाइन में path जोड़ दें, जैसे:

```js
photos: ["assets/images/shubham/shubham1.jpg"],
```

---

## 🖼️ फाइनल ग्रुप फोटो (सबसे खास तस्वीर वाला सेक्शन)

वेबसाइट के लगभग आखिर में एक "सबसे खास तस्वीर" वाला सेक्शन है जो शुरू में धुंधला (blurred) दिखता है और क्लिक करने पर साफ़ होता है। इसके लिए अपनी सबसे अच्छी ग्रुप फोटो (Priya + सभी भाई) इस नाम से रखें:

```
assets/images/group/group1.jpg
```

अगर ये फोटो नहीं डाली गई, तो एक हल्का गुलाबी-बैंगनी ग्रेडिएंट दिखेगा — वेबसाइट फिर भी अच्छे से काम करेगी।

---

## 🎵 Music कहाँ डालना है

अपनी पसंदीदा soft/emotional गाना `.mp3` format में यहाँ रखें:

```
assets/music/rakhi.mp3
```

बस इसी नाम (`rakhi.mp3`) से file रखें — वेबसाइट अपने आप उसे उठा लेगी। नीचे दाईं तरफ़ 🎵 बटन दबाने पर music चलेगा (autoplay नहीं है, ये जानबूझकर रखा गया है)।

---

## ✏️ भाई का नाम / memory / message कैसे बदलें

`script.js` फ़ाइल खोलें। सबसे ऊपर `brothers` नाम का एक array मिलेगा। हर भाई एक `{ }` block है, जैसे:

```js
{
  id: "anmol",
  name: "Anmol",
  nickname: "छोटा शरारती ❤️",
  teaser: "हमेशा Mummy से शिकायत करने वाला... 😂",
  photos: ["assets/images/anmol/anmol1.jpg", ...],
  video: null,
  personality: [ "...", "..." ],
  memories: [ "...", "..." ],
  message: [ "...", "..." ],
  letter: "..."
}
```

- **name** → भाई का नाम बदलें
- **nickname** → छोटा प्यार भरा nickname
- **teaser** → grid card पर दिखने वाली एक लाइन
- **photos** → उस भाई की सभी फोटो के paths (जितनी चाहें उतनी list में जोड़ सकते हैं)
- **video** → अगर कोई video है तो उसका path, नहीं तो `null` रहने दें
- **personality / memories / message** → ये सब arrays हैं, हर line एक नया paragraph बनकर दिखेगी। नई line जोड़नी हो तो बस comma लगाकर एक और लाइन डाल दें।
- **letter** → वो personal चिट्ठी जो "मेरी बात पढ़ोगे?" बटन दबाने पर खुलती है

बदलाव करने के बाद बस file save करें और browser को refresh (reload) कर दें।

---

## ➕ नया भाई कैसे जोड़ें

`brothers` array के अंत में एक नया `{ ... }` block जोड़ दें (ऊपर वाले format की तरह), और अगर चाहें तो `quizQuestions` array में उसके लिए एक सवाल भी जोड़ सकते हैं:

```js
{ clue: "कोई खास सवाल जो इस भाई की पहचान बताए?", correctId: "उसका id" }
```

---

## 🧠 अन्य Features

- **राखी धागा प्रगति (Thread progress)** — दाईं तरफ़ (बड़ी स्क्रीन पर) एक धागा दिखता है, जिसमें हर भाई की कहानी पढ़ने पर एक सुनहरी गाँठ (knot) जुड़ जाती है। सभी 10 पढ़ने पर आख़िर में confetti celebration होता है। ये progress `localStorage` में save रहता है, यानी browser बंद करके दोबारा खोलने पर भी याद रहेगा।
- **भाई पहचानो क्विज़** — छोटा सा interactive खेल, भाइयों के nickname/यादों पर आधारित।
- **Secret Easter Egg** — फाइनल स्क्रीन पर 🪢 icon दबाने पर एक छुपा हुआ प्यारा सा message खुलता है।
- Mobile-first, 360px तक responsive, `prefers-reduced-motion` को respect करता है।

---

## 📁 पूरा Project Structure

```
rakhi-priya-brothers/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   ├── anmol/ ankit/ bada-babu/ rishu/ rahul/
    │   ├── shubham/ aditya/ akash/ prakash/ vaibhav/
    │   └── group/   (चाहें तो यहाँ सबकी group photos डाल सकती हैं)
    └── music/
        └── rakhi.mp3   (अभी खाली — अपनी पसंद का गाना यहाँ डालें)
```

---

ढेर सारा प्यार — बनाई गई ये वेबसाइट **Priya ❤️** की तरफ़ से, उसके सभी भाइयों के लिए। 🪢
