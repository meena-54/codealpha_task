
// Get HTML elements
const questionElement = document.getElementById("question");
const answerElement = document.getElementById("answer");
const cardCount = document.getElementById("card-count");

const showAnswerBtn = document.getElementById("show-answer");
const previousBtn = document.getElementById("previous-btn");
const nextBtn = document.getElementById("next-btn");

const questionInput = document.getElementById("question-input");
const answerInput = document.getElementById("answer-input");

const addBtn = document.getElementById("add-btn");
const editBtn = document.getElementById("edit-btn");
const deleteBtn = document.getElementById("delete-btn");

// Sample flashcards
const defaultCards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language. It is used to structure web pages."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets. It is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make websites interactive."
    }
];

// Load saved cards or use default cards
let flashcards = JSON.parse(localStorage.getItem("flashcards")) || defaultCards;

let currentIndex = 0;

// Save flashcards to LocalStorage
function saveCards() {
    localStorage.setItem("flashcards", JSON.stringify(flashcards));
}

// Display current flashcard
function displayCard() {
    if (flashcards.length === 0) {
        questionElement.textContent = "No flashcards available";
        answerElement.textContent = "";
        cardCount.textContent = "No cards";
        answerElement.classList.add("hidden");
        showAnswerBtn.disabled = true;
        previousBtn.disabled = true;
        nextBtn.disabled = true;
        return;
    }

    showAnswerBtn.disabled = false;

    questionElement.textContent = flashcards[currentIndex].question;
    answerElement.textContent = flashcards[currentIndex].answer;

    cardCount.textContent = `Card ${currentIndex + 1} of ${flashcards.length}`;

    answerElement.classList.add("hidden");
    showAnswerBtn.textContent = "Show Answer";

    previousBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === flashcards.length - 1;
}

// Show or hide answer
showAnswerBtn.addEventListener("click", function () {
    answerElement.classList.toggle("hidden");

    if (answerElement.classList.contains("hidden")) {
        showAnswerBtn.textContent = "Show Answer";
    } else {
        showAnswerBtn.textContent = "Hide Answer";
    }
});

// Previous card
previousBtn.addEventListener("click", function () {
    if (currentIndex > 0) {
        currentIndex--;
        displayCard();
    }
});

// Next card
nextBtn.addEventListener("click", function () {
    if (currentIndex < flashcards.length - 1) {
        currentIndex++;
        displayCard();
    }
});

// Add new flashcard
addBtn.addEventListener("click", function () {
    const question = questionInput.value.trim();
    const answer = answerInput.value.trim();

    if (question === "" || answer === "") {
        alert("Please enter both a question and an answer.");
        return;
    }

    flashcards.push({ question, answer });

    currentIndex = flashcards.length - 1;

    saveCards();
    displayCard();

    questionInput.value = "";
    answerInput.value = "";

    alert("Flashcard added successfully!");
});

// Edit current flashcard
editBtn.addEventListener("click", function () {
    if (flashcards.length === 0) {
        alert("No flashcard available to edit.");
        return;
    }

    const question = questionInput.value.trim();
    const answer = answerInput.value.trim();

    if (question === "" || answer === "") {
        alert("Enter the updated question and answer.");
        return;
    }

    flashcards[currentIndex] = { question, answer };

    saveCards();
    displayCard();

    questionInput.value = "";
    answerInput.value = "";

    alert("Flashcard updated successfully!");
});

// Delete current flashcard
deleteBtn.addEventListener("click", function () {
    if (flashcards.length === 0) {
        alert("No flashcard available to delete.");
        return;
    }

    const confirmDelete = confirm("Are you sure you want to delete this flashcard?");

    if (confirmDelete) {
        flashcards.splice(currentIndex, 1);

        if (currentIndex >= flashcards.length) {
            currentIndex = flashcards.length - 1;
        }

        saveCards();
        displayCard();

        alert("Flashcard deleted successfully!");
    }
});

// Display first card when app loads
displayCard();
