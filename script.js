const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game settings
const PADDLE_WIDTH = 10;
const PADDLE_HEIGHT = 100;
const BALL_SIZE = 10;
const GAME_SPEED = 1000 / 60; // 60 frames per second

let player1Y = canvas.height / 2 - PADDLE_HEIGHT / 2;
let player2Y = canvas.height / 2 - PADDLE_HEIGHT / 2;

let ballX = canvas.width / 2;
let ballY = canvas.height / 2;
let ballSpeedX = 5;
let ballSpeedY = 5;

let player1Score = 0;
let player2Score = 0;

// Draw functions
function drawRect(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
}

function drawCircle(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2, true);
    ctx.fill();
}

function drawText(text, x, y, color) {
    ctx.fillStyle = color;
    ctx.font = '30px Arial';
    ctx.fillText(text, x, y);
}

function drawAll() {
    // Clear canvas
    drawRect(0, 0, canvas.width, canvas.height, 'black');

    // Draw paddles
    drawRect(0, player1Y, PADDLE_WIDTH, PADDLE_HEIGHT, 'white');
    drawRect(canvas.width - PADDLE_WIDTH, player2Y, PADDLE_WIDTH, PADDLE_HEIGHT, 'white');

    // Draw ball
    drawCircle(ballX, ballY, BALL_SIZE / 2, 'white');

    // Draw scores
    drawText(player1Score, 100, 50, 'white');
    drawText(player2Score, canvas.width - 100, 50, 'white');
}

function moveBall() {
    ballX += ballSpeedX;
    ballY += ballSpeedY;

    // Bounce off top/bottom walls
    if (ballY < BALL_SIZE / 2 || ballY > canvas.height - BALL_SIZE / 2) {
        ballSpeedY = -ballSpeedY;
    }

    // Ball goes out of bounds (scoring)
    if (ballX < 0) {
        player2Score++;
        resetBall();
    } else if (ballX > canvas.width) {
        player1Score++;
        resetBall();
    }

    // Paddle collision - Player 1
    if (ballX - BALL_SIZE / 2 < PADDLE_WIDTH &&
        ballY > player1Y && ballY < player1Y + PADDLE_HEIGHT) {
        ballSpeedX = -ballSpeedX;
    }

    // Paddle collision - Player 2
    if (ballX + BALL_SIZE / 2 > canvas.width - PADDLE_WIDTH &&
        ballY > player2Y && ballY < player2Y + PADDLE_HEIGHT) {
        ballSpeedX = -ballSpeedX;
    }
}

function resetBall() {
    ballX = canvas.width / 2;
    ballY = canvas.height / 2;
    ballSpeedX = -ballSpeedX; // Serve to the other player
}

function gameLoop() {
    moveBall();
    drawAll();
}

// Player 1 (left paddle) movement via mouse
canvas.addEventListener('mousemove', function(event) {
    let mousePos = event.clientY - canvas.getBoundingClientRect().top;
    player1Y = mousePos - PADDLE_HEIGHT / 2;
});

// Player 2 (right paddle) AI
function movePlayer2Paddle() {
    if (player2Y + PADDLE_HEIGHT / 2 < ballY - 35) {
        player2Y += 6;
    } else if (player2Y + PADDLE_HEIGHT / 2 > ballY + 35) {
        player2Y -= 6;
    }
}

setInterval(gameLoop, GAME_SPEED);
setInterval(movePlayer2Paddle, GAME_SPEED);