var tweetInput = document.getElementById('tweet-input');
var tweetButton = document.getElementById('tweet-button');
var charCountLabel = document.getElementById('char-count');
var maxChars = 160;
    
var currentLength = 0;
var remainingChars = maxChars;

function validateTweet() {
    currentLength = tweetInput.value.length;
    remainingChars = maxChars - currentLength;

    updateCharCount();
    // Disable button if over limit or empty
    tweetButton.disabled = remainingChars < 0 || currentLength === 0;
    
    // Add warning/error styles
    charCountLabel.classList.remove('warning', 'error');
    if (remainingChars < 1) {
        charCountLabel.classList.add('error');
    } else if (remainingChars <= 20) {
        charCountLabel.classList.add('warning');
    }
}

function updateCharCount() {
    // Update character count display
    charCountLabel.textContent = remainingChars.toString() + " char remaining";
}

document.addEventListener("input", validateTweet);