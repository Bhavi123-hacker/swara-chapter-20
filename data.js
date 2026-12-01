/* ============================================================
   SWARA — CHAPTER 20 | STREAMLINED DATA & PHOTO MANIFEST
   ============================================================ */

window.SWARA_DATA = (() => {
  "use strict";

  // 1. CENTRALIZED PHOTO MANIFEST (STRICT SINGLE-USE RULE)
  // Every personal photograph appears ONLY ONCE across the entire site (Chapter 8).
  const photoManifest = {
    photo01: { id: "photo01", src: "assets/photos/photo-01.jpeg", caption: "Chotuuuu babyyyyy 🥰", assignedTo: "chapter-8", tilt: "-2.5deg" },
    photo02: { id: "photo02", src: "assets/photos/photo-02.jpeg", caption: "Hamlaaa 😂🌿", assignedTo: "chapter-8", tilt: "2deg" },
    photo03: { id: "photo03", src: "assets/photos/photo-03.jpeg", caption: "Grass attack victim 💀", assignedTo: "chapter-8", tilt: "-1.8deg" },
    photo04: { id: "photo04", src: "assets/photos/photo-04.jpeg", caption: "Ice cream under the umbrella 🍦☂️", assignedTo: "chapter-8", tilt: "2.4deg" },
    photo05: { id: "photo05", src: "assets/photos/photo-05.jpeg", caption: "Comfy cozy vibes 💙🐘", assignedTo: "chapter-8", tilt: "-2.2deg" },
    photo06: { id: "photo06", src: "assets/photos/photo-06.jpeg", caption: "Main character energy 💛", assignedTo: "chapter-8", tilt: "1.8deg" },
    photo07: { id: "photo07", src: "assets/photos/photo-07.jpeg", caption: "Golden hour glow ✨🌿", assignedTo: "chapter-8", tilt: "-1.5deg" },
    photo08: { id: "photo08", src: "assets/photos/photo-08.jpeg", caption: "Nap time on the stairs 😴", assignedTo: "chapter-8", tilt: "2.5deg" },
    photo09: { id: "photo09", src: "assets/photos/photo-09.jpeg", caption: "Mid-bite caught in 4K 🍨", assignedTo: "chapter-8", tilt: "-2deg" },
    photo10: { id: "photo10", src: "assets/photos/photo-10.jpeg", caption: "Two cones > one cone 🍦🍦", assignedTo: "chapter-8", tilt: "1.6deg" },
    photo11: { id: "photo11", src: "assets/photos/photo-11.jpeg", caption: "Sunshine in yellow 🌻", assignedTo: "chapter-8", tilt: "-2.4deg" },
    photo12: { id: "photo12", src: "assets/photos/photo-12.jpeg", caption: "Prettiest in pink 🌷", assignedTo: "chapter-8", tilt: "2.1deg" },
    photo13: { id: "photo13", src: "assets/photos/photo-13.jpeg", caption: "Class break cuteness 📚", assignedTo: "chapter-8", tilt: "-1.7deg" },
    photo14: { id: "photo14", src: "assets/photos/photo-14.jpeg", caption: "Focused on the screen 👀", assignedTo: "chapter-8", tilt: "2.2deg" },
    photo15: { id: "photo15", src: "assets/photos/photo-15.jpeg", caption: "Sunset at the summit 🌅", assignedTo: "chapter-8", tilt: "-2deg" },
    photo16: { id: "photo16", src: "assets/photos/photo-16.jpeg", caption: "Top of the world ✨🏔️", assignedTo: "chapter-8", tilt: "1.9deg" },
  };

  // 2. WATERMELON'S FULL LETTER (EXACT USER MESSAGE)
  const WATERMELON_LETTER_PARAGRAPHS = [
    "Happyyy birthdayyy, my pineapple, mota hathi, and all the many more names I have given you! Ohhh shitt, you turned 20! My friend is slowly becoming an aunty with age, but the cuteness and innocence are still the same as a 2-year-old Swara Reddy.",
    "Your aura and prettiness are something no one can ever beat. I wish you achieve all the success in life that you dream of, and I hope I get to be a part of all those achievements. And yess, I hope you never forget me because I definitely can’t. I can still remember all the faces you make in a minute, which is honestly insane, and no one can beat that. Just kiddinggg!",
    "You have no idea how excited I was for this day. I had been planning for months because I wanted everything to be perfect, with absolutely no excuses on this prestigious day of my lifeline! The first time celebrating your birthday with you was so exciting for me, and this time is no different. Idkk, I think I’m more excited than you are for your own birthday!",
    "I promise I’ll always be there to support you through all the crazy stuff we do together, all the laughs, and all the times we roast each other. I love you tons, from the bottom of my heart, Swara Reddyyy! It’s your day today, but honestly, every day feels special when I’m with you. It’s just that your birthday makes it ULTRA SPECIAL for me.",
    "I really wanted to hug and kiss you at 12 midnight on your birthday, but this jaillll I can’t, so I’m sending all my huggies and kisses to you, babyyy! Mera mota hathi tumhe de dega meri taraf se, maine usse bol diya hai. Just enjoy your day to the fullest, my girl! Here’s to more crazy memories, endless laughs, silly fights and roasting each other. Love youuu tons, from your partner in crime in this hell of a life! and especially maine likhaa haiii puraa lettterrrr"
  ];

  // 3. SQUAD WISHES GUESTBOOK (CENTRALIZED DATA STRUCTURE)
  const WISHES_WALL = [
    {
      id: "wish-mom",
      name: "Mom ❤️",
      message: "Happy Birthday, Swara! ❤️\n\nआज तेरे बर्थडे पर मुझे तेरे बचपन की बहुत सारी पुरानी यादें फिर से ताज़ा हो रही हैं।\n\nजब तू छोटी थी, तो तुझे आम कितने पसंद थे! पूरे कपड़े खराब करके तू आम खाया करती थी। तेरे पास एक काले रंग का हाथी था। जब उसकी चाबी घुमाते थे, तो वह अपनी सूंड हिलाता था और एक प्यारी-सी आवाज निकालता था। लेकिन उस आवाज से तू इतनी डर जाती थी कि उस खिलौने के साथ खेलना ही नहीं चाहती थी!\n\nतेरे पास कितनी सारी डॉल्स थीं और हर डॉल का एक अलग नाम था। हर डॉल का मेकअप करना, उसके साथ खेलना और उसके साथ खाना खाना, यही तेरा रोज़ का रूटीन था। वो डॉल्स ही तेरी छोटी-सी दुनिया थीं। आज उन डॉल्स की जगह तेरे पास सच्चे दोस्त हैं, तेरा अपना एक खूबसूरत संसार है, और यह देखकर मुझे बहुत खुशी होती है।\n\nएक और याद है जो कभी नहीं भूल सकती । तुझे घोड़े दिखाने के लिए डैडी लेकर जाया करते थे। एक बार वहाँ एक घोड़े को चोट लग गई थी। उसके बाद तू रोज़ डैडी से एक ही सवाल पूछती थी, “वो घोड़ा अब ठीक हो गया क्या? क्या वो फिर से चल पाएगा?”\n\nतेरे मन में उस घोड़े के लिए जो चिंता और अपनापन था, वो आज भी याद है।\n\nAnd Swara, today I wish you carry that same curiosity, kindness and innocence throughout your life.\n\nज़िंदगी में तुझे कई सवाल मिलेंगे और कई नए रास्ते भी। मेरी बस यही कामना है कि तू अपने हर सवाल का जवाब खुद ढूँढ सके, अपने फैसले खुद ले सके और ज़िंदगी के हर पल को खुलकर जी सके।\n\nYou are growing up, creating your own world and making your own memories. And no matter how old you grow, for us, you will always be that little girl who loved mangoes, dolls and horses.\n\nHave a wonderful birthday, Swara!\n\nWishing you endless happiness, good health, success and all the very best for your future.\n\nStay happy, stay curious, stay blessed. Love you always! ❤️",
      isPinned: false,
      date: "2026-11-30",
    },
    {
      id: "wish-dad",
      name: "Dad ❤️",
      message: "स्वरा बेटा, Happy Birthday! ❤️\n\nWhenever I look at the trophies displayed on our hall wall, I feel immense pride. What makes me even prouder is that you achieved them through your own determination, hard work, and perseverance, without having me or mumma by your side to support you.\n\nYou never gave up until you achieved what you set out for. I am sure you will carry the same determination and spirit into every stage of your life. Always believe in yourself, keep chasing your dreams, and never stop shining.\n\nI am extremely proud of you, बेटा!\n\nKeep shining bright. Love you! ❤️\n\nHappy Birthday once again! 🎂",
      isPinned: false,
      date: "2026-11-30",
    },
    {
      id: "wish-tanish",
      name: "Tanish ❤️",
      message: "Yet another year you couldn't do anything without me!\nJk! HAPPY BIRTHDAY SIS!\n( may you get anything other than Kaju Katli T^T)",
      isPinned: false,
      date: "2026-11-30",
    },
    {
      id: "wish-ajji",
      name: "Ajji ❤️",
      message: "Majha kadna tula aashirwad!\nJanma Dina chya Hardik Shubhechha!\nTujha sathi changli bhet ghetli aahe, tujhi vaat pahate!!",
      isPinned: false,
      date: "2026-11-30",
    },
    {
      id: "wish-watermelon-pinned",
      name: "Watermelon 🍉",
      message: "happy birthday baby !!!!!!! i love u the most and its your day enjoy your fullest and i am always there for you as a support system who is always there behind your back and yaar collecting the wishes was fun i love the aunty message it was fuckinggg awwwwwwwwwwwwwwwwwwwwwwwww legittt u like hathi in childhodd it self how thinks turned now u have a name as mota hathii i hope u dont scared from his voice now as you turned 2 years a lil big but the brain is still same and bacha loves to notice evrything and always try to maintain the aura but her aura is so infinte that no one match but she dont know as you are my ishaan awasthi and i wanted to be like that alwayss that curious of all the things always support each other and understanding the feeling of person is hurt i love ur nature form always that why i got crush on you and today as well whenevr i see you i remberber the first chem class u got faint from that day i understood you are carelesss just like me and nothing more i want to say it just your day and i will try to make laugh each sec so that you dont miss this day untill your next bday when you will turn 2.1 years\n\nवाढदिवसाच्या हार्दिक शुभेच्छा, पाइनॅपल, मोठा हत्ती, चीकू! मी तुझ्यावर खूप खूप प्रेम करतो! ❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️",
      isPinned: true,
      date: "2026-11-29",
    },
    {
      id: "wish-somiya",
      name: "Somiya",
      message: "Happy birthday swaraaaaaa❤️🎉🥰😘\nBhaiiiiii yrrrrr toh na hoti toh mene in do namune (bhavy and garvik) ko kese smbhalti 😂😂\nBut anyways I am blessed to have a friend like you and I genuinely mean it ❤️ \nyou listening to my bakwaas and still supporting me bhai alg level energy chaiye uske liye😂😂 \nAnd bhai kya nostalgia hota h u being my first friend and cllg abhi tak chl rha h and it's genuinely overwhelming bhai acha h mene uss din terko bola ki group mei add hona h nhi toh hum dost hi nhi hotee😭😭(which I doubt) kyunki koi apse dosti kyu nhi karega meri jaan😘😘😘 u are one of the best person who came in my life and meri life genuinely achi kar di because having a friend like you is a blessing bhen and bhagwan kare sabki life mei ek swara toh bhagwan parcel kar de taki life thodi easy ho jaye sabke liye🥰🥰\nAur baki toh ab toh 20s mei aaa gyi ladkiii yayyyyyyyy\nAb toh badi ho gyiii yayyyyyyy\nAb ayenge maze (although vit mei nhi aa rhe) but koi ni hum still maze karenge yayyyyyyy😂😂\nAnd ofc enjoy your birthday and be banger this yearrr❤️❤️❤️❤️❤️❤️",
      isPinned: false,
      date: "2026-11-29",
    },
    {
      id: "wish-samiksha",
      name: "Samiksha",
      message: "Happiest birthday meriii pyaariii rasmalaiiii😘\nOmg baby is 20 now like that seems such a big of a number but ofc I ll always keep annoying you cz thats my hobby twinnn. I am srsly sooo soo gladdd to have found you as my roommate cz i cant imagine a better one and omg how destined it was my first friend in vit and standing in that queue together😂😘. I love you sooo sooo muchhh bhaiii beyond words and cant wait to make so many more memories with you now and even 30 years later. Enjoyyy your jawaniii janemannn😘😘",
      isPinned: false,
      date: "2026-11-29",
    },
    {
      id: "wish-anushka",
      name: "Anushka",
      message: "Dear Swara,\nA very, very happy birthday!!!❤️ (20yrs old finallyyy yayyyyyyy) I’m so grateful for all the wonderful memories we’ve made together, and I can’t wait to make many moreeee with youuuu.\nNever forget how special, strong, and amazing you are. I love you sooooo much❤️, and I hope your birthday and the whole year ahead are every bit as incredible as you are!\n\nHAPPY BIRTHDAYYY ONCE AGAINNN ❤️",
      isPinned: false,
      date: "2026-11-29",
    },
    {
      id: "wish-vishrutha",
      name: "Vishrutha",
      message: "Happyyyy birthdayyy swaraa babyyyyy💗🥹\ntum jitni bhi badi ho jao u will forever always be my one and only swara babyyy😉\npata hi nahi chala ki tum cutesy pretty bachi se hot sexy always sarcastic adult kab bani😂\nbut i loveeee all ur versions from being a sasuma, your reactions to my flirt and for always saying i love you tooo and dealing with my annoying self for yrs😘\nand baby tum kabhi bhi kuch bhi decision lo i will always support you kitna bhi chutiya idea ho😌\nwelcome to 20 cutiee love youu loadssss❤️",
      isPinned: false,
      date: "2026-11-29",
    },
    {
      id: "wish-prithvi",
      name: "Prithvi",
      message: "Happy birthday didiii🎊🎊🎂🎂meko December ma party chahye ha galdi ghar pa ya we will met last but not the least stay blessed ❤️ and enjoy with your friends(fav sister) SWARA REDDY HAPPY BIRTHDAY ONES AGAIN",
      isPinned: false,
      date: "2026-11-30",
    },
    {
      id: "wish-shravika",
      name: "Shravika",
      message: "Happy birthday to the sweetest and the most intelligent girl I have ever met. I am really grateful to have you as my older sister and I am soo proud of you 💗💖✨",
      isPinned: false,
      date: "2026-11-30",
    },
    {
      id: "wish-juee",
      name: "Juee Mahajan",
      message: "Wish you a very happy and sweet birthday Swara!\nI wish that all you achieve all that you want and become the person you dream to be :) its always fun to be around you you're a sweetheart 🎀♥️\n I hope you have a wonderful day and you feel loved and special🥰 \nHappy 20!",
      isPinned: false,
      date: "2026-12-01",
    },
    {
      id: "wish-suhan",
      name: "Suhan Makhare",
      message: "Happiest 20th birthday, Swara!! 🥳🎀 Wishing you a year full of happiness, new experiences and everything you've been hoping for. Keep smiling, keep shining and stay the fun, cheerful person you are. It's always great having you around! Hope you have an amazing day and make lots of wonderful memories. Have the best one! ❤️✨",
      isPinned: false,
      date: "2026-12-01",
    },
    {
      id: "wish-raksheet",
      name: "Raksheet",
      message: "happiest birthdayyy swara 🥳🥳🥳 yaar honestly bohot accha lagta hai ki 1st year se ab tak itna accha bond bana hai apna and ab toh tu rakhi bhi baandh chuki hai so officially behen ban gayi hai meri haha and genuinely im glad ki college mein tu mili hai itni saari memories hai saath mein ek dusre ke rants sunna random bakchodi and everything i hope tu hamesha khush rahe and life mein jo bhi chahti hai sab mile bas aise hi rehna and abhi toh bohot saari memories banani baaki hai enjoy your day happy birthday again 🎉🎉🎉",
      isPinned: false,
      date: "2026-11-29",
    },
    {
      id: "wish-vaibhav",
      name: "Vaibhav",
      message: "Hey Swara, HAPPY BIRTHDAY GAL! I'm really lucky to have you as a friend; you're, smart, polite and your smile can light up a room. The friends from 412 will always have a special place in my heart because you guys were my first group in college, and you're one of them. Take care of yourself and have lots of fun(and cake), alright? Happy birthday once again diva 💅🏼💅🏼 ✨✨ - Vaibhav",
      isPinned: false,
      date: "2026-11-29",
    },
    {
      id: "wish-garvik",
      name: "Garvik",
      message: "Happy Birthday, Swara!! ❤️\nEk bhot achhi dost, aur bhabhi (possibly 🧐😂)\nYou've been such a great friend, whether it's taking initiatives, gaali dena, or joining in on all the bakchodi about Bhavy ki baatein.\nHonestly, pata nahi tu humein kaise jhel leti hai, but we're glad you do!\nHappy Birthday once again! Here's to your 20s, more memories, endless laughter, and lots of bakchodi.",
      isPinned: false,
      date: "2026-11-29",
    },
    {
      id: "wish-pranshu",
      name: "Pranshu",
      message: "Happy Birthday, Swara! ❤️\nKuch log genuinely dil ke bahut acche hote hain, and you're definitely one of them. I really admire how determined you are in life. You have this childlike heart and innocence jo aajkal milna thoda mushkil hai.I hope life tujhe woh saari happiness, love aur success de jo tu deserve karti hai. Apne saare goals achieve karo, but never lose that kindness, softness aur woh thoda sa bachpana that makes you who you are. Keep being the person who makes things a little brighter for everyone around her. Have an amazing year ahead!\nHappy Birthday once again!",
      isPinned: false,
      date: "2026-11-29",
    },
    {
      id: "wish-srijan",
      name: "Srijan",
      message: "Happyyyy 20thhh birthdayyy swaraaaaaa\nI hope tera aana wala saaallll bhout achaaa gaye\nHamesha jab tujhe acha khana chaiye tujhe vo mill jae\nKhane kae alava bhi jo bhi tujhe chaiye vo bhi also😂😂\nBut haaa esie hie haste khelta backchodi karte karte rahe\nAlso tune bola thaa ki college sae nikalne kaee badd tujhe trips jane haee sooo vo sabh bhulna matt.....besides abhh toh liscene bhi haeeeee naaaa soooo ghumi ghumi on carrrrr🥺🥺\nTujhe painting sketches ig bhi pasand haee toh vo bhi karteee rehna jab bhi tera mann kare\nWishing u all the besttt and a very happy birthday swara🥺❤️",
      isPinned: false,
      date: "2026-11-29",
    },
    {
      id: "wish-shreeram",
      name: "Shreeram",
      message: "Happy Birthday Swara! 🎂\n(Sorry, he didn't send his message — I am sorry! 😅🧡)",
      isPinned: false,
      date: "2026-12-01",
    },
    {
      id: "wish-sachi",
      name: "Sachi",
      message: "On this special day I wanna wish you a lot of happiness and success..ur the kind  bestie anyone could ask for themselves..love youuuuu💗🤗",
      isPinned: false,
      date: "2026-12-01",
    }
  ];

  // 4. 12 CORE STORY CHAPTERS
  const CHAPTER_META = [
    { id: 0, act: "THE ARRIVAL", title: "The Portal of Swara", theme: "dark", enterAnim: "anim-portal" },
    { id: 1, act: "THE ARRIVAL", title: "Cupid's Bow & Heart", theme: "light", enterAnim: "anim-zoom-in" },
    { id: 2, act: "THE ARRIVAL", title: "It's Your Birthday! Yay!!!", theme: "magenta", enterAnim: "anim-burst" },
    { id: 3, act: "THE ARRIVAL", title: "A Bouquet for You", theme: "light", enterAnim: "anim-bloom" },

    { id: 4, act: "TWENTY YEARS", title: "The Story of 20 Years", theme: "plum", enterAnim: "anim-slide-left" },
    { id: 5, act: "TWENTY YEARS", title: "Cake First. Obviously. 🎂", theme: "plum", enterAnim: "anim-zoom-in" },
    { id: 6, act: "TWENTY YEARS", title: "Pop the Balloons 🎈", theme: "plum", enterAnim: "anim-slide-up" },
    { id: 7, act: "MEMORIES", title: "The Memory Gallery 📸", theme: "plum", enterAnim: "anim-fade-up" },

    { id: 8, act: "HEART & SOUL", title: "20 Reasons You're Iconic ✨", theme: "plum", enterAnim: "anim-flip-in" },
    { id: 9, act: "HEART & SOUL", title: "Letter from Watermelon 💌", theme: "dark", enterAnim: "anim-fade-up" },
    { id: 10, act: "HEART & SOUL", title: "Wishes for Swara 💬", theme: "plum", enterAnim: "anim-slide-up" },
    { id: 11, act: "FINALE", title: "The Grand Finale 🧸🎉", theme: "plum", enterAnim: "anim-burst" },
  ];

  const BALLOON_REASONS = [
    "You make ordinary plans feel like something worth looking forward to",
    "Every year with you gives me a new favorite memory",
    "You call me out when I need it, and I actually appreciate it",
    "You make me want to be a better version of myself",
  ];

  const TWENTY_REASONS = [
    "You make ordinary plans feel like something worth looking forward to.",
    "Every year with you gives me a new favorite memory.",
    "You call me out when I need it, and I actually appreciate it.",
    "You make me want to be a better version of myself.",
    "Your 2-year-old Swara Reddy innocence never left.",
    "Your aura and prettiness are genuinely unbeatable.",
    "You're the best part of every ordinary day.",
    "You bring warmth and laughter wherever you go.",
    "Your smile lights up every single memory.",
    "You know how to turn random moments into core memories.",
    "Your honesty is rare and always comes from a good place.",
    "You rock main-character energy without even trying.",
    "You're brave, smart, and stepping into 20 with grace.",
    "You deserve two ice cream cones instead of one.",
    "You're always worth celebrating.",
    "You make life brighter just by being in it.",
    "You handle life's chaos with iconic composure.",
    "You're unforgettable to everyone lucky enough to know you.",
    "20 looks incredible on you already.",
    "Because there is only one Swara Reddy. 👑",
  ];

  return {
    photoManifest,
    WATERMELON_LETTER_PARAGRAPHS,
    WISHES_WALL,
    CHAPTER_META,
    BALLOON_REASONS,
    TWENTY_REASONS,
  };
})();
