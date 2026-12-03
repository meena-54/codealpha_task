
// Language Learning App

const lessons = {
    Spanish: {
        vocabulary: [
            { word: "Hola", translation: "Hello", pronunciation: "OH-lah" },
            { word: "Gracias", translation: "Thank you", pronunciation: "GRAH-see-ahs" },
            { word: "Amigo", translation: "Friend", pronunciation: "ah-MEE-goh" },
            { word: "Agua", translation: "Water", pronunciation: "AH-gwah" },
            { word: "Libro", translation: "Book", pronunciation: "LEE-broh" }
        ],
        phrases: [
            { word: "Buenos días", translation: "Good morning", pronunciation: "BWEH-nohs DEE-ahs" },
            { word: "¿Cómo estás?", translation: "How are you?", pronunciation: "KOH-moh ehs-TAHS" },
            { word: "Por favor", translation: "Please", pronunciation: "por fah-VOR" },
            { word: "Buenas noches", translation: "Good night", pronunciation: "BWEH-nahs NOH-chehs" }
        ],
        grammar: [
            { word: "Yo soy estudiante", translation: "I am a student", pronunciation: "YOH soy ehs-too-dee-AHN-teh" },
            { word: "Tú eres amable", translation: "You are kind", pronunciation: "TOO EH-rehs ah-MAH-bleh" },
            { word: "Ella es feliz", translation: "She is happy", pronunciation: "EH-yah ehs feh-LEES" },
            { word: "Nosotros somos amigos", translation: "We are friends", pronunciation: "noh-SOH-trohs SOH-mohs ah-MEE-gohs" }
        ]
    },

    French: {
        vocabulary: [
            { word: "Bonjour", translation: "Hello", pronunciation: "bohn-ZHOOR" },
            { word: "Merci", translation: "Thank you", pronunciation: "mehr-SEE" },
            { word: "Ami", translation: "Friend", pronunciation: "ah-MEE" },
            { word: "Eau", translation: "Water", pronunciation: "OH" },
            { word: "Livre", translation: "Book", pronunciation: "LEEVR" }
        ],
        phrases: [
            { word: "Bonsoir", translation: "Good evening", pronunciation: "bohn-SWAHR" },
            { word: "Comment ça va?", translation: "How are you?", pronunciation: "koh-mahn sah VAH" },
            { word: "S'il vous plaît", translation: "Please", pronunciation: "seel voo PLEH" },
            { word: "Bonne nuit", translation: "Good night", pronunciation: "bun NWEE" }
        ],
        grammar: [
            { word: "Je suis étudiant", translation: "I am a student", pronunciation: "zhuh swee ay-too-dee-AHN" },
            { word: "Tu es gentil", translation: "You are kind", pronunciation: "too eh zhahn-TEE" },
            { word: "Elle est heureuse", translation: "She is happy", pronunciation: "el eh uh-RUHZ" },
            { word: "Nous sommes amis", translation: "We are friends", pronunciation: "noo som ah-MEE" }
        ]
    },

    German: {
        vocabulary: [
            { word: "Hallo", translation: "Hello", pronunciation: "HAH-loh" },
            { word: "Danke", translation: "Thank you", pronunciation: "DAHN-kuh" },
            { word: "Freund", translation: "Friend", pronunciation: "FROYNT" },
            { word: "Wasser", translation: "Water", pronunciation: "VAH-ser" },
            { word: "Buch", translation: "Book", pronunciation: "BOOKH" }
        ],
        phrases: [
            { word: "Guten Morgen", translation: "Good morning", pronunciation: "GOO-ten MOR-gen" },
            { word: "Wie geht es dir?", translation: "How are you?", pronunciation: "vee GAYT es deer" },
            { word: "Bitte", translation: "Please", pronunciation: "BIT-tuh" },
            { word: "Gute Nacht", translation: "Good night", pronunciation: "GOO-tuh NAKHT" }
        ],
        grammar: [
            { word: "Ich bin Student", translation: "I am a student", pronunciation: "ikh bin shtoo-DENT" },
            { word: "Du bist nett", translation: "You are kind", pronunciation: "doo bist net" },
            { word: "Sie ist glücklich", translation: "She is happy", pronunciation: "zee ist GLUUK-likh" },
            { word: "Wir sind Freunde", translation: "We are friends", pronunciation: "veer zint FROYN-duh" }
        ]
    },
    Japanese : {
        vocabulary: [
            { word: "こんにちは", translation: "Hello", pronunciation: "Konnichiwa" },
            { word: "ありがとう", translation: "Thank you", pronunciation: "Arigatou" },
            { word: "水", translation: "Water", pronunciation: "Mizu" },
            { word: "本", translation: "Book", pronunciation: "Hon" },
            { word: "猫", translation: "Cat", pronunciation: "Neko" },
            { word: "犬", translation: "Dog", pronunciation: "Inu" }
        ],
        phrases: [
            { word: "お元気ですか", translation: "How are you?", pronunciation: "Ogenki desu ka" },
            { word: "おはようございます", translation: "Good morning", pronunciation: "Ohayou gozaimasu" },
            { word: "お願いします", translation: "Please", pronunciation: "Onegaishimasu" },
            { word: "おやすみなさい", translation: "Good night", pronunciation: "Oyasuminasai" },
            { word: "すみません", translation: "Excuse me", pronunciation: "Sumimasen" }
        ],
        grammar: [
            { word: "私は学生です", translation: "I am a student", pronunciation: "Watashi wa gakusei desu" },
            { word: "私は幸せです", translation: "I am happy", pronunciation: "Watashi wa shiawase desu" },
            { word: "これは本です", translation: "This is a book", pronunciation: "Kore wa hon desu" },
            { word: "私は水を飲みます", translation: "I drink water", pronunciation: "Watashi wa mizu o nomimasu" }
        ]
    },

    Italian: {
        vocabulary: [
            { word: "Ciao", translation: "Hello", pronunciation: "CHOW" },
            { word: "Grazie", translation: "Thank you", pronunciation: "GRAHT-see-eh" },
            { word: "Acqua", translation: "Water", pronunciation: "AHK-kwah" },
            { word: "Libro", translation: "Book", pronunciation: "LEE-broh" },
            { word: "Amico", translation: "Friend", pronunciation: "ah-MEE-koh" }
        ],
        phrases: [
            { word: "Buongiorno", translation: "Good morning", pronunciation: "bwon-JOR-noh" },
            { word: "Come stai?", translation: "How are you?", pronunciation: "KOH-meh stye" },
            { word: "Per favore", translation: "Please", pronunciation: "pehr fah-VOH-reh" },
            { word: "Buona notte", translation: "Good night", pronunciation: "BWOH-nah NOT-teh" },
            { word: "Mi dispiace", translation: "I am sorry", pronunciation: "mee dee-SPYAH-cheh" }
        ],
        grammar: [
            { word: "Io sono uno studente", translation: "I am a student", pronunciation: "EE-oh SOH-noh OO-noh stoo-DEN-teh" },
            { word: "Tu sei gentile", translation: "You are kind", pronunciation: "too say jen-TEE-leh" },
            { word: "Lei è felice", translation: "She is happy", pronunciation: "lay eh feh-LEE-cheh" },
            { word: "Noi siamo amici", translation: "We are friends", pronunciation: "noy SYAH-moh ah-MEE-chee" }
        ]
    },
    Hindi: {
    vocabulary: [
        { word: "नमस्ते", translation: "Hello", pronunciation: "Namaste" },
        { word: "धन्यवाद", translation: "Thank you", pronunciation: "Dhanyavaad" },
        { word: "पानी", translation: "Water", pronunciation: "Paani" },
        { word: "किताब", translation: "Book", pronunciation: "Kitaab" },
        { word: "दोस्त", translation: "Friend", pronunciation: "Dost" },
        { word: "घर", translation: "House", pronunciation: "Ghar" },
        { word: "खाना", translation: "Food", pronunciation: "Khaana" },
        { word: "सुंदर", translation: "Beautiful", pronunciation: "Sundar" }
    ],

    phrases: [
        { word: "आप कैसे हैं?", translation: "How are you?", pronunciation: "Aap kaise hain?" },
        { word: "सुप्रभात", translation: "Good morning", pronunciation: "Suprabhaat" },
        { word: "कृपया", translation: "Please", pronunciation: "Kripaya" },
        { word: "शुभ रात्रि", translation: "Good night", pronunciation: "Shubh raatri" },
        { word: "मुझे माफ़ कीजिए", translation: "I am sorry", pronunciation: "Mujhe maaf kijiye" },
        { word: "आपका नाम क्या है?", translation: "What is your name?", pronunciation: "Aapka naam kya hai?" },
        { word: "मुझे समझ नहीं आया", translation: "I did not understand", pronunciation: "Mujhe samajh nahi aaya" }
    ],

    grammar: [
        { word: "मैं एक विद्यार्थी हूँ", translation: "I am a student", pronunciation: "Main ek vidyarthi hoon" },
        { word: "वह खुश है", translation: "She is happy", pronunciation: "Vah khush hai" },
        { word: "यह एक किताब है", translation: "This is a book", pronunciation: "Yah ek kitaab hai" },
        { word: "मैं पानी पीता हूँ", translation: "I drink water", pronunciation: "Main paani peeta hoon" },
        { word: "हम दोस्त हैं", translation: "We are friends", pronunciation: "Hum dost hain" },
        { word: "वह स्कूल जाता है", translation: "He goes to school", pronunciation: "Vah school jaata hai" }
    ]
},
Telugu: {
    vocabulary: [
        { word: "నమస్కారం", translation: "Hello", pronunciation: "Namaskaaram" },
        { word: "ధన్యవాదాలు", translation: "Thank you", pronunciation: "Dhanyavaadaalu" },
        { word: "నీళ్లు", translation: "Water", pronunciation: "Neellu" },
        { word: "పుస్తకం", translation: "Book", pronunciation: "Pustakam" },
        { word: "స్నేహితుడు", translation: "Friend", pronunciation: "Sneehithudu" },
        { word: "ఇల్లు", translation: "House", pronunciation: "Illu" },
        { word: "ఆహారం", translation: "Food", pronunciation: "Aahaaram" },
        { word: "అందమైన", translation: "Beautiful", pronunciation: "Andamaina" }
    ],

    phrases: [
        { word: "మీరు ఎలా ఉన్నారు?", translation: "How are you?", pronunciation: "Meeru ela unnaru?" },
        { word: "శుభోదయం", translation: "Good morning", pronunciation: "Shubhodayam" },
        { word: "దయచేసి", translation: "Please", pronunciation: "Dayachesi" },
        { word: "శుభ రాత్రి", translation: "Good night", pronunciation: "Shubha raatri" },
        { word: "నన్ను క్షమించండి", translation: "I am sorry", pronunciation: "Nannu kshaminchandi" },
        { word: "మీ పేరు ఏమిటి?", translation: "What is your name?", pronunciation: "Mee peru emiti?" },
        { word: "నాకు అర్థం కాలేదు", translation: "I did not understand", pronunciation: "Naaku artham kaaledu" }
    ],

    grammar: [
        { word: "నేను విద్యార్థిని", translation: "I am a student", pronunciation: "Nenu vidyaarthini" },
        { word: "ఆమె సంతోషంగా ఉంది", translation: "She is happy", pronunciation: "Aame santoshanga undi" },
        { word: "ఇది ఒక పుస్తకం", translation: "This is a book", pronunciation: "Idi oka pustakam" },
        { word: "నేను నీళ్లు తాగుతాను", translation: "I drink water", pronunciation: "Nenu neellu thaaguthaanu" },
        { word: "మేము స్నేహితులం", translation: "We are friends", pronunciation: "Memu snehithulam" },
        { word: "అతను పాఠశాలకు వెళ్తాడు", translation: "He goes to school", pronunciation: "Athanu paatashaalaku velthaadu" }
    ]
},
Korean: {
    vocabulary: [
        { word: "안녕하세요", translation: "Hello", pronunciation: "Annyeonghaseyo" },
        { word: "감사합니다", translation: "Thank you", pronunciation: "Gamsahamnida" },
        { word: "물", translation: "Water", pronunciation: "Mul" },
        { word: "책", translation: "Book", pronunciation: "Chaek" },
        { word: "친구", translation: "Friend", pronunciation: "Chingu" },
        { word: "집", translation: "House", pronunciation: "Jip" },
        { word: "음식", translation: "Food", pronunciation: "Eumsik" },
        { word: "아름다운", translation: "Beautiful", pronunciation: "Areumdaun" }
    ],

    phrases: [
        { word: "잘 지내세요?", translation: "How are you?", pronunciation: "Jal jinaeseyo?" },
        { word: "좋은 아침이에요", translation: "Good morning", pronunciation: "Joeun achimieyo" },
        { word: "제발", translation: "Please", pronunciation: "Jebal" },
        { word: "안녕히 주무세요", translation: "Good night", pronunciation: "Annyeonghi jumuseyo" },
        { word: "죄송합니다", translation: "I am sorry", pronunciation: "Joesonghamnida" },
        { word: "이름이 뭐예요?", translation: "What is your name?", pronunciation: "Ireumi mwoyeyo?" },
        { word: "이해하지 못했어요", translation: "I did not understand", pronunciation: "Ihaehaji mothaesseoyo" }
    ],

    grammar: [
        { word: "저는 학생입니다", translation: "I am a student", pronunciation: "Jeoneun haksaengimnida" },
        { word: "그녀는 행복해요", translation: "She is happy", pronunciation: "Geunyeoneun haengbokhaeyo" },
        { word: "이것은 책입니다", translation: "This is a book", pronunciation: "Igeoseun chaegimnida" },
        { word: "저는 물을 마셔요", translation: "I drink water", pronunciation: "Jeoneun mureul masyeoyo" },
        { word: "우리는 친구예요", translation: "We are friends", pronunciation: "Urineun chinguyeyo" },
        { word: "그는 학교에 가요", translation: "He goes to school", pronunciation: "Geuneun hakgyoe gayo" }
    ]
}
};

// Elements
const languageSelect = document.getElementById("language");
const wordElement = document.getElementById("word");
const translationElement = document.getElementById("translation");
const pronunciationElement = document.getElementById("pronunciation");
const cardNumberElement = document.getElementById("card-number");
const completedElement = document.getElementById("completed");
const progressBar = document.getElementById("progress-bar");

const speakButton = document.getElementById("speak-btn");
const completeButton = document.getElementById("complete-btn");
const previousButton = document.getElementById("previous-btn");
const nextButton = document.getElementById("next-btn");

const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizResult = document.getElementById("quiz-result");
const nextQuizButton = document.getElementById("next-quiz-btn");

// App state
let currentLanguage = languageSelect.value;
let currentCategory = "vocabulary";
let currentIndex = 0;
let currentQuiz = null;
let quizAnswered = false;

const speechLanguages = {
    Spanish: "es-ES",
    French: "fr-FR",
    German: "de-DE",
    Spanish: "es-ES",
    French: "fr-FR",
    German: "de-DE",
    Japanese: "ja-JP",
    Korean: "ko-KR",
    Italian: "it-IT",
    Hindi: "hi-IN",
    Telugu: "te-IN"
};

// Get current lessons
function getCurrentLessons() {
    return lessons[currentLanguage][currentCategory];
}

// LocalStorage helpers
function getCompletedLessons() {
    try {
        return JSON.parse(localStorage.getItem("languageCompleted")) || [];
    } catch {
        return [];
    }
}

function saveCompletedLessons(data) {
    localStorage.setItem("languageCompleted", JSON.stringify(data));
}

// Display lesson
function displayLesson() {
    const currentLessons = getCurrentLessons();
    const lesson = currentLessons[currentIndex];

    wordElement.textContent = lesson.word;
    translationElement.textContent = lesson.translation;
    pronunciationElement.textContent = "Pronunciation: " + lesson.pronunciation;

    cardNumberElement.textContent =
        `Lesson ${currentIndex + 1} of ${currentLessons.length}`;

    const lessonId = `${currentLanguage}-${currentCategory}-${lesson.word}`;
    const completed = getCompletedLessons();

    completeButton.textContent = completed.includes(lessonId)
        ? "Completed ✓"
        : "Mark as Completed";

    updateProgress();
}

// Update learning progress
function updateProgress() {
    const completed = getCompletedLessons();
    const totalLessons = Object.values(lessons[currentLanguage])
        .reduce((sum, category) => sum + category.length, 0);

    const completedCount = completed.filter(id =>
        id.startsWith(currentLanguage + "-")
    ).length;

    const percentage = Math.round((completedCount / totalLessons) * 100);

    completedElement.textContent = `${completedCount} / ${totalLessons}`;
    progressBar.style.width = percentage + "%";
}

// Change category
document.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".category-btn.active")
            ?.classList.remove("active");

        button.classList.add("active");
        currentCategory = button.dataset.category;
        currentIndex = 0;

        displayLesson();
        generateQuiz();
    });
});

// Change language
languageSelect.addEventListener("change", () => {
    currentLanguage = languageSelect.value;
    currentIndex = 0;

    displayLesson();
    generateQuiz();
});

// Next lesson
nextButton.addEventListener("click", () => {
    const currentLessons = getCurrentLessons();

    if (currentIndex < currentLessons.length - 1) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }

    displayLesson();
});

// Previous lesson
previousButton.addEventListener("click", () => {
    const currentLessons = getCurrentLessons();

    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = currentLessons.length - 1;
    }

    displayLesson();
});

// Mark lesson completed
completeButton.addEventListener("click", () => {
    const lesson = getCurrentLessons()[currentIndex];
    const lessonId = `${currentLanguage}-${currentCategory}-${lesson.word}`;

    const completed = getCompletedLessons();

    if (!completed.includes(lessonId)) {
        completed.push(lessonId);
        saveCompletedLessons(completed);
    }

    displayLesson();
});

// Pronunciation
speakButton.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) {
        alert("Your browser does not support speech pronunciation.");
        return;
    }

    const lesson = getCurrentLessons()[currentIndex];

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(lesson.word);
    speech.lang = speechLanguages[currentLanguage];
    speech.rate = 0.85;

    window.speechSynthesis.speak(speech);
});

// Generate quiz
function generateQuiz() {
    const currentLessons = getCurrentLessons();

    const correctLesson =
        currentLessons[Math.floor(Math.random() * currentLessons.length)];

    const wrongAnswers = currentLessons
        .filter(item => item.translation !== correctLesson.translation)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

    const options = [correctLesson, ...wrongAnswers]
        .sort(() => Math.random() - 0.5);

    currentQuiz = {
        question: correctLesson,
        options: options
    };

    quizAnswered = false;
    quizResult.textContent = "";
    quizQuestion.textContent =
        `What is the meaning of "${correctLesson.word}"?`;

    quizOptions.innerHTML = "";

    options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option.translation;

        button.addEventListener("click", () => {
            checkAnswer(button, option);
        });

        quizOptions.appendChild(button);
    });
}

// Check quiz answer
function checkAnswer(button, selectedOption) {
    if (quizAnswered) return;

    quizAnswered = true;

    const correct = selectedOption.translation ===
        currentQuiz.question.translation;

    if (correct) {
        quizResult.textContent = "Correct! Well done!";
        quizResult.style.color = "green";
    } else {
        quizResult.textContent =
            `Incorrect. Correct answer: ${currentQuiz.question.translation}`;
        quizResult.style.color = "red";
    }

    Array.from(quizOptions.children).forEach(optionButton => {
        optionButton.disabled = true;

        if (optionButton.textContent === currentQuiz.question.translation) {
            optionButton.style.background = "#bdebd4";
        }
    });
}

// Next quiz question
nextQuizButton.addEventListener("click", generateQuiz);

// Start app
displayLesson();
generateQuiz();
