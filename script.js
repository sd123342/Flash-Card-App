let flashcards = [
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "What is 2 + 2?", answer: "4" },
];

let currentIndex = 0;
let showingAnswer = false;
let isEditing = false;

const cardContent = document.getElementById('card-content');
const formContainer = document.getElementById('form-container');
const questionInput = document.getElementById('question-input');
const answerInput = document.getElementById('answer-input');
const formTitle = document.getElementById('form-title');

function updateCard() {
  const card = flashcards[currentIndex];
  cardContent.textContent = showingAnswer ? card.answer : card.question;
}

function toggleAnswer() {
  showingAnswer = !showingAnswer;
  updateCard();
}

function nextCard() {
  if (flashcards.length === 0) return;
  currentIndex = (currentIndex + 1) % flashcards.length;
  showingAnswer = false;
  updateCard();
}

function prevCard() {
  if (flashcards.length === 0) return;
  currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
  showingAnswer = false;
  updateCard();
}

function showAddCardForm() {
  isEditing = false;
  formTitle.textContent = "Add Flashcard";
  questionInput.value = "";
  answerInput.value = "";
  formContainer.style.display = "block";
}

function hideForm() {
  formContainer.style.display = "none";
}

function saveCard() {
  const question = questionInput.value.trim();
  const answer = answerInput.value.trim();

  if (!question || !answer) {
    alert("Please enter both a question and answer.");
    return;
  }

  if (isEditing) {
    flashcards[currentIndex] = { question, answer };
  } else {
    flashcards.push({ question, answer });
    currentIndex = flashcards.length - 1;
  }

  hideForm();
  showingAnswer = false;
  updateCard();
}

function editCard() {
  if (flashcards.length === 0) return;
  isEditing = true;
  formTitle.textContent = "Edit Flashcard";
  const card = flashcards[currentIndex];
  questionInput.value = card.question;
  answerInput.value = card.answer;
  formContainer.style.display = "block";
}

function deleteCard() {
  if (flashcards.length === 0) return;

  const confirmDelete = confirm("Are you sure you want to delete this card?");
  if (!confirmDelete) return;

  flashcards.splice(currentIndex, 1);

  if (currentIndex >= flashcards.length) {
    currentIndex = flashcards.length - 1;
  }

  showingAnswer = false;
  updateCard();
}

// Initialize first card
updateCard();
