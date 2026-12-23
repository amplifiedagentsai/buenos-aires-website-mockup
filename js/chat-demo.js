(function () {
  var LANGS = [
    { id: "en", name: "English", dir: "ltr", visitor: "My air conditioner stopped cooling.", bot: "I can help with that. Buenos Aires Cooling & Heating serves Las Vegas. You can call (702) 930-3907.", ask: "Can we continue in this language?", reply: "Yes. This example stays in the language you choose. No message is sent.", phone: "Thank you for calling Buenos Aires Cooling & Heating. How can I help you today?" },
    { id: "es", name: "Spanish", dir: "ltr", visitor: "Mi aire acondicionado dejó de enfriar.", bot: "Puedo ayudarle. Buenos Aires Cooling & Heating atiende Las Vegas. Puede llamar al (702) 930-3907.", ask: "¿Podemos seguir en este idioma?", reply: "Sí. Este ejemplo se queda en el idioma que elija. No se envía ningún mensaje.", phone: "Gracias por llamar a Buenos Aires Cooling & Heating. ¿Cómo puedo ayudarle hoy?" },
    { id: "fr", name: "French", dir: "ltr", visitor: "Mon climatiseur ne refroidit plus.", bot: "Je peux vous aider. Buenos Aires Cooling & Heating dessert Las Vegas. Vous pouvez appeler le (702) 930-3907.", ask: "Pouvons-nous continuer dans cette langue ?", reply: "Oui. Cet exemple reste dans la langue choisie. Aucun message n'est envoyé.", phone: "Merci d'appeler Buenos Aires Cooling & Heating. Comment puis-je vous aider aujourd'hui ?" },
    { id: "de", name: "German", dir: "ltr", visitor: "Meine Klimaanlage kühlt nicht mehr.", bot: "Ich kann helfen. Buenos Aires Cooling & Heating ist in Las Vegas tätig. Sie können (702) 930-3907 anrufen.", ask: "Können wir in dieser Sprache weitermachen?", reply: "Ja. Dieses Beispiel bleibt in der gewählten Sprache. Es wird keine Nachricht gesendet.", phone: "Danke für Ihren Anruf bei Buenos Aires Cooling & Heating. Wie kann ich Ihnen heute helfen?" },
    { id: "it", name: "Italian", dir: "ltr", visitor: "Il mio condizionatore non raffredda più.", bot: "Posso aiutarla. Buenos Aires Cooling & Heating serve Las Vegas. Può chiamare il (702) 930-3907.", ask: "Possiamo continuare in questa lingua?", reply: "Sì. Questo esempio resta nella lingua scelta. Non viene inviato alcun messaggio.", phone: "Grazie per aver chiamato Buenos Aires Cooling & Heating. Come posso aiutarla oggi?" },
    { id: "pt", name: "Portuguese", dir: "ltr", visitor: "Meu ar-condicionado parou de gelar.", bot: "Posso ajudar. A Buenos Aires Cooling & Heating atende Las Vegas. Você pode ligar para (702) 930-3907.", ask: "Podemos continuar neste idioma?", reply: "Sim. Este exemplo permanece no idioma escolhido. Nenhuma mensagem é enviada.", phone: "Obrigado por ligar para a Buenos Aires Cooling & Heating. Como posso ajudar hoje?" },
    { id: "zh-Hans", name: "Chinese (Simplified)", dir: "ltr", visitor: "我的空调不制冷了。", bot: "我可以帮忙。Buenos Aires Cooling & Heating 服务拉斯维加斯。您可以拨打 (702) 930-3907。", ask: "我们可以用这种语言继续吗？", reply: "可以。此示例会保持您选择的语言。不会发送任何消息。", phone: "感谢致电 Buenos Aires Cooling & Heating。今天我能帮您什么？" },
    { id: "zh-Hant", name: "Chinese (Traditional)", dir: "ltr", visitor: "我的空調不冷了。", bot: "我可以幫忙。Buenos Aires Cooling & Heating 服務拉斯維加斯。您可以撥打 (702) 930-3907。", ask: "我們可以用這種語言繼續嗎？", reply: "可以。此示例會保持您選擇的語言。不會傳送任何訊息。", phone: "感謝致電 Buenos Aires Cooling & Heating。今天我能幫您什麼？" },
    { id: "ja", name: "Japanese", dir: "ltr", visitor: "エアコンが冷えなくなりました。", bot: "お手伝いできます。Buenos Aires Cooling & Heating はラスベガスでサービスしています。(702) 930-3907 にお電話ください。", ask: "この言語で続けられますか？", reply: "はい。この例は選んだ言語のままです。メッセージは送信されません。", phone: "Buenos Aires Cooling & Heating にお電話いただきありがとうございます。本日はどのようなご用件でしょうか？" },
    { id: "ko", name: "Korean", dir: "ltr", visitor: "에어컨이 시원하지 않습니다.", bot: "도와드릴 수 있습니다. Buenos Aires Cooling & Heating은 라스베이거스를 서비스합니다. (702) 930-3907로 전화하세요.", ask: "이 언어로 계속할 수 있나요?", reply: "네. 이 예시는 선택한 언어로 유지됩니다. 메시지는 전송되지 않습니다.", phone: "Buenos Aires Cooling & Heating에 전화해 주셔서 감사합니다. 오늘 무엇을 도와드릴까요?" },
    { id: "hi", name: "Hindi", dir: "ltr", visitor: "मेरा एयर कंडीशनर ठंडा नहीं कर रहा है।", bot: "मैं मदद कर सकता हूँ। Buenos Aires Cooling & Heating लास वेगास में सेवा देता है। आप (702) 930-3907 पर कॉल कर सकते हैं।", ask: "क्या हम इसी भाषा में जारी रख सकते हैं?", reply: "हाँ। यह उदाहरण आपकी चुनी भाषा में रहता है। कोई संदेश नहीं भेजा जाता।", phone: "Buenos Aires Cooling & Heating को कॉल करने के लिए धन्यवाद। आज मैं आपकी कैसे मदद कर सकता हूँ?" },
    { id: "vi", name: "Vietnamese", dir: "ltr", visitor: "Máy lạnh của tôi không còn mát nữa.", bot: "Tôi có thể giúp. Buenos Aires Cooling & Heating phục vụ Las Vegas. Bạn có thể gọi (702) 930-3907.", ask: "Chúng ta có thể tiếp tục bằng ngôn ngữ này không?", reply: "Có. Ví dụ này giữ ngôn ngữ bạn chọn. Không có tin nhắn nào được gửi.", phone: "Cảm ơn bạn đã gọi Buenos Aires Cooling & Heating. Hôm nay tôi có thể giúp gì?" },
    { id: "tl", name: "Tagalog", dir: "ltr", visitor: "Hindi na lumalamig ang aircon ko.", bot: "Matutulungan kita. Ang Buenos Aires Cooling & Heating ay nagseserbisyo sa Las Vegas. Maaari kang tumawag sa (702) 930-3907.", ask: "Maaari ba tayong magpatuloy sa wikang ito?", reply: "Oo. Ang halimbawang ito ay nananatili sa wikang pipiliin mo. Walang mensaheng ipinapadala.", phone: "Salamat sa pagtawag sa Buenos Aires Cooling & Heating. Paano kita matutulungan ngayon?" },
    { id: "ru", name: "Russian", dir: "ltr", visitor: "Мой кондиционер перестал охлаждать.", bot: "Я могу помочь. Buenos Aires Cooling & Heating обслуживает Лас-Вегас. Вы можете позвонить по номеру (702) 930-3907.", ask: "Можем продолжить на этом языке?", reply: "Да. Этот пример остаётся на выбранном языке. Сообщение не отправляется.", phone: "Спасибо за звонок в Buenos Aires Cooling & Heating. Чем я могу помочь сегодня?" },
    { id: "pl", name: "Polish", dir: "ltr", visitor: "Moja klimatyzacja przestała chłodzić.", bot: "Mogę pomóc. Buenos Aires Cooling & Heating obsługuje Las Vegas. Można zadzwonić pod (702) 930-3907.", ask: "Czy możemy kontynuować w tym języku?", reply: "Tak. Ten przykład zostaje w wybranym języku. Żadna wiadomość nie jest wysyłana.", phone: "Dziękujemy za telefon do Buenos Aires Cooling & Heating. W czym mogę pomóc?" },
    { id: "nl", name: "Dutch", dir: "ltr", visitor: "Mijn airco koelt niet meer.", bot: "Ik kan helpen. Buenos Aires Cooling & Heating bedient Las Vegas. U kunt bellen naar (702) 930-3907.", ask: "Kunnen we in deze taal verdergaan?", reply: "Ja. Dit voorbeeld blijft in de gekozen taal. Er wordt geen bericht verzonden.", phone: "Bedankt voor uw telefoontje naar Buenos Aires Cooling & Heating. Hoe kan ik u vandaag helpen?" },
    { id: "tr", name: "Turkish", dir: "ltr", visitor: "Klimam artık soğutmuyor.", bot: "Yardımcı olabilirim. Buenos Aires Cooling & Heating Las Vegas'a hizmet verir. (702) 930-3907 numarasını arayabilirsiniz.", ask: "Bu dilde devam edebilir miyiz?", reply: "Evet. Bu örnek seçtiğiniz dilde kalır. Hiçbir mesaj gönderilmez.", phone: "Buenos Aires Cooling & Heating'i aradığınız için teşekkürler. Bugün size nasıl yardımcı olabilirim?" },
    { id: "el", name: "Greek", dir: "ltr", visitor: "Το κλιματιστικό μου σταμάτησε να ψύχει.", bot: "Μπορώ να βοηθήσω. Η Buenos Aires Cooling & Heating εξυπηρετεί το Λας Βέγκας. Μπορείτε να καλέσετε το (702) 930-3907.", ask: "Μπορούμε να συνεχίσουμε σε αυτή τη γλώσσα;", reply: "Ναι. Αυτό το παράδειγμα μένει στη γλώσσα που επιλέγετε. Δεν αποστέλλεται μήνυμα.", phone: "Ευχαριστούμε που καλέσατε την Buenos Aires Cooling & Heating. Πώς μπορώ να βοηθήσω σήμερα;" },
    { id: "he", name: "Hebrew", dir: "rtl", visitor: "המזגן שלי הפסיק לקרר.", bot: "אפשר לעזור. Buenos Aires Cooling & Heating משרתת את לאס וגאס. אפשר להתקשר אל (702) 930-3907.", ask: "אפשר להמשיך בשפה הזו?", reply: "כן. הדוגמה נשארת בשפה שבחרתם. לא נשלחת הודעה.", phone: "תודה שהתקשרתם ל-Buenos Aires Cooling & Heating. איך אפשר לעזור היום?" },
    { id: "th", name: "Thai", dir: "ltr", visitor: "แอร์ของฉันไม่เย็นแล้ว", bot: "ช่วยได้  Buenos Aires Cooling & Heating ให้บริการในลาสเวกัส โทร (702) 930-3907 ได้", ask: "คุยต่อเป็นภาษานี้ได้ไหม", reply: "ได้ ตัวอย่างนี้จะใช้ภาษาที่คุณเลือก และไม่มีการส่งข้อความ", phone: "ขอบคุณที่โทรหา Buenos Aires Cooling & Heating วันนี้ให้ช่วยอะไรดี" },
    { id: "id", name: "Indonesian", dir: "ltr", visitor: "AC saya tidak dingin lagi.", bot: "Saya bisa membantu. Buenos Aires Cooling & Heating melayani Las Vegas. Anda dapat menelepon (702) 930-3907.", ask: "Bisakah kita lanjut dalam bahasa ini?", reply: "Ya. Contoh ini tetap dalam bahasa yang Anda pilih. Tidak ada pesan yang dikirim.", phone: "Terima kasih telah menelepon Buenos Aires Cooling & Heating. Ada yang bisa saya bantu hari ini?" },
    { id: "ms", name: "Malay", dir: "ltr", visitor: "Penghawa dingin saya tidak lagi sejuk.", bot: "Saya boleh membantu. Buenos Aires Cooling & Heating berkhidmat di Las Vegas. Anda boleh hubungi (702) 930-3907.", ask: "Boleh kita teruskan dalam bahasa ini?", reply: "Ya. Contoh ini kekal dalam bahasa yang anda pilih. Tiada mesej dihantar.", phone: "Terima kasih kerana menghubungi Buenos Aires Cooling & Heating. Bagaimana saya boleh membantu hari ini?" },
    { id: "sv", name: "Swedish", dir: "ltr", visitor: "Min luftkonditionering kyler inte längre.", bot: "Jag kan hjälpa till. Buenos Aires Cooling & Heating betjänar Las Vegas. Du kan ringa (702) 930-3907.", ask: "Kan vi fortsätta på det här språket?", reply: "Ja. Det här exemplet stannar på språket du väljer. Inget meddelande skickas.", phone: "Tack för att du ringer Buenos Aires Cooling & Heating. Hur kan jag hjälpa dig i dag?" },
    { id: "nb", name: "Norwegian", dir: "ltr", visitor: "Klimaanlegget mitt kjøler ikke lenger.", bot: "Jeg kan hjelpe. Buenos Aires Cooling & Heating betjener Las Vegas. Du kan ringe (702) 930-3907.", ask: "Kan vi fortsette på dette språket?", reply: "Ja. Dette eksemplet blir på språket du velger. Ingen melding blir sendt.", phone: "Takk for at du ringer Buenos Aires Cooling & Heating. Hvordan kan jeg hjelpe deg i dag?" },
    { id: "da", name: "Danish", dir: "ltr", visitor: "Mit klimaanlæg køler ikke længere.", bot: "Jeg kan hjælpe. Buenos Aires Cooling & Heating betjener Las Vegas. Du kan ringe til (702) 930-3907.", ask: "Kan vi fortsætte på dette sprog?", reply: "Ja. Dette eksempel bliver på det sprog, du vælger. Der sendes ingen besked.", phone: "Tak fordi du ringer til Buenos Aires Cooling & Heating. Hvordan kan jeg hjælpe i dag?" },
    { id: "fi", name: "Finnish", dir: "ltr", visitor: "Ilmastointilaitteeni ei enää jäähdytä.", bot: "Voin auttaa. Buenos Aires Cooling & Heating palvelee Las Vegasia. Voit soittaa numeroon (702) 930-3907.", ask: "Voimmeko jatkaa tällä kielellä?", reply: "Kyllä. Tämä esimerkki pysyy valitsemallasi kielellä. Viestiä ei lähetetä.", phone: "Kiitos soitostasi Buenos Aires Cooling & Heatingiin. Miten voin auttaa tänään?" },
    { id: "cs", name: "Czech", dir: "ltr", visitor: "Moje klimatizace už nechladí.", bot: "Mohu pomoci. Buenos Aires Cooling & Heating působí v Las Vegas. Můžete volat (702) 930-3907.", ask: "Můžeme pokračovat v tomto jazyce?", reply: "Ano. Tento příklad zůstává ve zvoleném jazyce. Žádná zpráva se neodesílá.", phone: "Děkujeme, že voláte Buenos Aires Cooling & Heating. Jak vám mohu dnes pomoci?" },
    { id: "ro", name: "Romanian", dir: "ltr", visitor: "Aerul meu condiționat nu mai răcește.", bot: "Pot ajuta. Buenos Aires Cooling & Heating deservește Las Vegas. Puteți suna la (702) 930-3907.", ask: "Putem continua în această limbă?", reply: "Da. Acest exemplu rămâne în limba aleasă. Nu se trimite niciun mesaj.", phone: "Vă mulțumim că ați sunat la Buenos Aires Cooling & Heating. Cu ce vă pot ajuta astăzi?" },
    { id: "hu", name: "Hungarian", dir: "ltr", visitor: "A légkondicionálóm már nem hűt.", bot: "Tudok segíteni. A Buenos Aires Cooling & Heating Las Vegast szolgálja ki. Hívja a (702) 930-3907 számot.", ask: "Folytathatjuk ezen a nyelven?", reply: "Igen. Ez a példa a választott nyelven marad. Nem küldünk üzenetet.", phone: "Köszönjük, hogy a Buenos Aires Cooling & Heatinget hívta. Miben segíthetek ma?" },
    { id: "uk", name: "Ukrainian", dir: "ltr", visitor: "Мій кондиціонер перестав охолоджувати.", bot: "Я можу допомогти. Buenos Aires Cooling & Heating обслуговує Лас-Вегас. Можна зателефонувати (702) 930-3907.", ask: "Чи можемо продовжити цією мовою?", reply: "Так. Цей приклад залишається вибраною мовою. Повідомлення не надсилається.", phone: "Дякуємо за дзвінок до Buenos Aires Cooling & Heating. Чим я можу допомогти сьогодні?" },
    { id: "fa", name: "Persian", dir: "rtl", visitor: "کولر من دیگر خنک نمی‌کند.", bot: "می‌توانم کمک کنم. Buenos Aires Cooling & Heating به لاس‌وگاس خدمات می‌دهد. می‌توانید با (702) 930-3907 تماس بگیرید.", ask: "می‌توانیم به همین زبان ادامه دهیم؟", reply: "بله. این نمونه به زبان انتخابی شما می‌ماند. هیچ پیامی ارسال نمی‌شود.", phone: "از تماس شما با Buenos Aires Cooling & Heating سپاسگزاریم. امروز چگونه می‌توانم کمک کنم؟" },
    { id: "ur", name: "Urdu", dir: "rtl", visitor: "میرا ایئر کنڈیشنر ٹھنڈا نہیں کر رہا۔", bot: "میں مدد کر سکتا ہوں۔ Buenos Aires Cooling & Heating لاس ویگاس میں خدمات دیتا ہے۔ آپ (702) 930-3907 پر کال کر سکتے ہیں۔", ask: "کیا ہم اسی زبان میں جاری رکھ سکتے ہیں؟", reply: "جی ہاں۔ یہ مثال آپ کی منتخب زبان میں رہتی ہے۔ کوئی پیغام نہیں بھیجا جاتا۔", phone: "Buenos Aires Cooling & Heating کو کال کرنے کا شکریہ۔ آج میں آپ کی کیسے مدد کر سکتا ہوں؟" },
    { id: "bn", name: "Bengali", dir: "ltr", visitor: "আমার এয়ার কন্ডিশনার আর ঠান্ডা করছে না।", bot: "আমি সাহায্য করতে পারি। Buenos Aires Cooling & Heating লাস ভেগাসে সেবা দেয়। আপনি (702) 930-3907 নম্বরে কল করতে পারেন।", ask: "আমরা কি এই ভাষায় চালিয়ে যেতে পারি?", reply: "হ্যাঁ। এই উদাহরণ আপনার বেছে নেওয়া ভাষায় থাকে। কোনো বার্তা পাঠানো হয় না।", phone: "Buenos Aires Cooling & Heating-এ কল করার জন্য ধন্যবাদ। আজ আমি কীভাবে সাহায্য করতে পারি?" },
    { id: "ta", name: "Tamil", dir: "ltr", visitor: "என் ஏசி இப்போது குளிர்விக்கவில்லை.", bot: "நான் உதவ முடியும். Buenos Aires Cooling & Heating லாஸ் வேகாஸில் சேவை செய்கிறது. (702) 930-3907 ஐ அழைக்கலாம்.", ask: "இந்த மொழியில் தொடரலாமா?", reply: "ஆம். இந்த எடுத்துக்காட்டு நீங்கள் தேர்ந்தெடுத்த மொழியில் இருக்கும். எந்த செய்தியும் அனுப்பப்படாது.", phone: "Buenos Aires Cooling & Heating ஐ அழைத்ததற்கு நன்றி. இன்று நான் எப்படி உதவ முடியும்?" },
    { id: "sw", name: "Swahili", dir: "ltr", visitor: "Kiyoyozi changu hakipoozi tena.", bot: "Ninaweza kusaidia. Buenos Aires Cooling & Heating inahudumia Las Vegas. Unaweza kupiga (702) 930-3907.", ask: "Je, tunaweza kuendelea kwa lugha hii?", reply: "Ndiyo. Mfano huu unabaki katika lugha unayochagua. Hakuna ujumbe unaotumwa.", phone: "Asante kwa kupiga simu Buenos Aires Cooling & Heating. Ninawezaje kusaidia leo?" },
    { id: "ht", name: "Haitian Creole", dir: "ltr", visitor: "Èkondisyonnè mwen an sispann refwadi.", bot: "Mwen ka ede. Buenos Aires Cooling & Heating sèvi Las Vegas. Ou ka rele (702) 930-3907.", ask: "Èske nou ka kontinye nan lang sa a?", reply: "Wi. Egzanp sa a rete nan lang ou chwazi a. Yo pa voye okenn mesaj.", phone: "Mèsi paske ou rele Buenos Aires Cooling & Heating. Kijan mwen ka ede ou jodi a?" },
    { id: "pa", name: "Punjabi", dir: "ltr", visitor: "ਮੇਰਾ ਏਅਰ ਕੰਡੀਸ਼ਨਰ ਹੁਣ ਠੰਡਾ ਨਹੀਂ ਕਰ ਰਿਹਾ।", bot: "ਮੈਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ। Buenos Aires Cooling & Heating ਲਾਸ ਵੇਗਸ ਵਿੱਚ ਸੇਵਾ ਦਿੰਦਾ ਹੈ। ਤੁਸੀਂ (702) 930-3907 ਤੇ ਕਾਲ ਕਰ ਸਕਦੇ ਹੋ।", ask: "ਕੀ ਅਸੀਂ ਇਸੇ ਭਾਸ਼ਾ ਵਿੱਚ ਜਾਰੀ ਰੱਖ ਸਕਦੇ ਹਾਂ?", reply: "ਹਾਂ। ਇਹ ਉਦਾਹਰਨ ਤੁਹਾਡੀ ਚੁਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਰਹਿੰਦੀ ਹੈ। ਕੋਈ ਸੁਨੇਹਾ ਨਹੀਂ ਭੇਜਿਆ ਜਾਂਦਾ।", phone: "Buenos Aires Cooling & Heating ਨੂੰ ਕਾਲ ਕਰਨ ਲਈ ਧੰਨਵਾਦ। ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?" },
    { id: "gu", name: "Gujarati", dir: "ltr", visitor: "મારું એર કન્ડિશનર હવે ઠંડુ કરતું નથી.", bot: "હું મદદ કરી શકું છું. Buenos Aires Cooling & Heating લાસ વેગાસમાં સેવા આપે છે. તમે (702) 930-3907 પર કૉલ કરી શકો છો.", ask: "શું આપણે આ ભાષામાં ચાલુ રાખી શકીએ?", reply: "હા. આ ઉદાહરણ તમે પસંદ કરેલી ભાષામાં રહે છે. કોઈ સંદેશ મોકલાતો નથી.", phone: "Buenos Aires Cooling & Heating ને કૉલ કરવા બદલ આભાર. આજે હું કેવી રીતે મદદ કરી શકું?" },
    { id: "hy", name: "Armenian", dir: "ltr", visitor: "Իմ օդորակիչն այլևս չի սառեցնում։", bot: "Կարող եմ օգնել։ Buenos Aires Cooling & Heating-ը սպասարկում է Լաս Վեգասը։ Կարող եք զանգահարել (702) 930-3907։", ask: "Կարո՞ղ ենք շարունակել այս լեզվով։", reply: "Այո։ Այս օրինակը մնում է ձեր ընտրած լեզվով։ Հաղորդագրություն չի ուղարկվում։", phone: "Շնորհակալություն Buenos Aires Cooling & Heating զանգահարելու համար։ Ինչպե՞ս կարող եմ օգնել այսօր։" },
    { id: "ca", name: "Catalan", dir: "ltr", visitor: "El meu aire condicionat ha deixat de refrigerar.", bot: "Puc ajudar. Buenos Aires Cooling & Heating serveix Las Vegas. Podeu trucar al (702) 930-3907.", ask: "Podem continuar en aquesta llengua?", reply: "Sí. Aquest exemple es queda en la llengua que trieu. No s'envia cap missatge.", phone: "Gràcies per trucar a Buenos Aires Cooling & Heating. Com us puc ajudar avui?" }
  ];

  var root = document.querySelector("[data-chat-demo]");
  if (!root || LANGS.length !== 40) return;

  var panel = root.querySelector("[data-chat-panel]");
  var select = root.querySelector("[data-chat-lang]");
  var log = root.querySelector("[data-chat-log]");
  var phone = root.querySelector("[data-chat-phone]");
  var form = root.querySelector("[data-chat-form]");
  var input = root.querySelector("[data-chat-input]");
  var launch = root.querySelector(".chat-launch");
  var cloud = document.querySelector("[data-lang-cloud]");
  var pageLang = document.documentElement.lang === "es" ? "es" : "en";
  var avatar = root.getAttribute("data-chat-avatar") || "";
  var botName = pageLang === "es" ? "Recepcionista" : "Receptionist";

  LANGS.forEach(function (lang) {
    var option = document.createElement("option");
    option.value = lang.id;
    option.textContent = lang.name;
    select.appendChild(option);
    if (cloud) {
      var chip = document.createElement("span");
      chip.textContent = lang.name;
      cloud.appendChild(chip);
    }
  });
  select.value = pageLang;

  function current() {
    return LANGS.filter(function (lang) { return lang.id === select.value; })[0] || LANGS[0];
  }

  function bubble(text, who, lang) {
    var row = document.createElement("div");
    row.className = "chat-row " + who;
    if (who === "bot") {
      var img = document.createElement("img");
      img.src = avatar;
      img.alt = "";
      row.appendChild(img);
    }
    var stack = document.createElement("div");
    if (who === "bot") {
      var name = document.createElement("span");
      name.className = "chat-who";
      name.textContent = botName;
      stack.appendChild(name);
    }
    var item = document.createElement("p");
    item.className = "chat-bubble " + who;
    item.lang = lang.id;
    item.dir = lang.dir;
    item.textContent = text;
    stack.appendChild(item);
    row.appendChild(stack);
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
  }

  function paintLangButtons() {
    var id = current().id;
    root.querySelectorAll("[data-chat-lang-btn]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-chat-lang-btn") === id ? "true" : "false");
    });
  }

  function render() {
    var lang = current();
    log.innerHTML = "";
    log.dir = lang.dir;
    var stamp = document.createElement("p");
    stamp.className = "chat-date";
    stamp.textContent = new Date().toLocaleDateString(pageLang === "es" ? "es-US" : "en-US", { month: "short", day: "numeric", year: "numeric" });
    log.appendChild(stamp);
    bubble(lang.phone, "bot", lang);
    bubble(lang.visitor, "visitor", lang);
    bubble(lang.bot, "bot", lang);
    if (phone && !phone.getAttribute("data-locked")) {
      phone.lang = lang.id;
      phone.dir = lang.dir;
    }
    paintLangButtons();
  }

  function setOpen(open) {
    panel.hidden = !open;
    root.classList.toggle("is-open", open);
    document.querySelectorAll("[data-chat-open]").forEach(function (btn) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    if (open && input) input.focus();
  }

  function choose(id) {
    select.value = id;
    render();
    paintPreview();
  }

  document.querySelectorAll("[data-chat-open]").forEach(function (btn) {
    btn.addEventListener("click", function () { setOpen(panel.hidden); });
  });
  root.querySelector("[data-chat-close]").addEventListener("click", function () {
    setOpen(false);
    if (launch) launch.focus();
  });
  select.addEventListener("change", function () {
    render();
    paintPreview();
  });
  root.querySelectorAll("[data-chat-lang-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      choose(btn.getAttribute("data-chat-lang-btn"));
    });
  });
  root.querySelectorAll("[data-chat-quick]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = current();
      bubble(btn.getAttribute("data-chat-quick"), "visitor", lang);
      bubble(lang.bot, "bot", lang);
    });
  });
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var lang = current();
    var text = String(input.value || "").trim();
    if (!text) return;
    bubble(text, "visitor", lang);
    bubble(lang.reply, "bot", lang);
    input.value = "";
  });

  var preview = document.querySelector("[data-hero-chat]");
  function paintPreview() {
    if (!preview) return;
    var lang = current();
    var line = preview.querySelector("[data-hero-chat-line]");
    if (line) {
      line.textContent = lang.bot;
      line.lang = lang.id;
      line.dir = lang.dir;
    }
    preview.querySelectorAll("[data-hero-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-hero-lang") === lang.id ? "true" : "false");
    });
  }
  if (preview) {
    preview.querySelectorAll("[data-hero-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        choose(btn.getAttribute("data-hero-lang"));
      });
    });
  }

  render();
  paintPreview();
})();
