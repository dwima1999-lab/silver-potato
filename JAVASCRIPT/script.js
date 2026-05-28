// Grab the elements from the HTML
const card = document.getElementById('card');
const quoteText = document.getElementById('quote');
const backBtn = document.getElementById('back-btn');

// Array of morning quotes
const quotes = [
    '"Make today ridiculously amazing."',
    '"Today is a good day to have a good day."',
    '"Do something today that your future self will thank you for."',
    '"Your potential is endless. Go do great things."',
    '"Fresh start. New opportunities. Let\'s go!"'
];

// Function to handle the card flip logic
function flipCard(event) {
    // If the card is NOT flipped yet, grab a new random quote
    if (!card.classList.contains('is-flipped')) {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        quoteText.textContent = quotes[randomIndex];
    }
    
    // Toggle the CSS class that rotates the card 180 degrees
    card.classList.toggle('is-flipped');
}

// Listen for a click on the card to flip it
card.addEventListener('click', function(e) {
    // Prevent the flip from triggering twice if they clicked the back button specifically
    if (e.target !== backBtn) {
        flipCard();
    }
});

// Listen for a click specifically on the back button to flip it back
backBtn.addEventListener('click', flipCard);