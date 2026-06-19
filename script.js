let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;


const displayMessage = function (message) {
    document.getElementById('message').textContent = message;
};


document.getElementById('checkBtn').addEventListener('click', function () {
    const guess = Number(document.getElementById('guessInput').value);
    console.log(guess, typeof guess);


    if (!guess) {
        displayMessage('⛔ No number!');

    } else if (guess === secretNumber) {
        displayMessage('🎉 Correct Number!');
        
        document.querySelector('body').style.backgroundColor = '#60b347';

        document.querySelector('.container').style.width = '30rem';
        if (score > highscore) {
            highscore = score;
            document.getElementById('highscore').textContent = highscore;
        }


    } else if (guess !== secretNumber) {
        if (score > 1) {
            displayMessage(guess > secretNumber ? '📈 Too high!' : '📉 Too low!');
            score--;
            document.getElementById('score').textContent = score;
        } else {
            displayMessage('💥 You lost the game!');
            document.getElementById('score').textContent = 0;
        }

    }


});

document.getElementById('againBtn').addEventListener('click', function () {
    score = 20;
    secretNumber = Math.trunc(Math.random() * 20) + 1;

    displayMessage('Start guessing...');
    document.getElementById('score').textContent = score;

    document.getElementById('guessInput').value = '';
    document.querySelector('body').style.backgroundColor = '#222';
    document.querySelector('.container').style.width = '15rem';


}
);
