// إعدادات اللعبة
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const box = 20; // حجم الخلية
const canvasSize = 400;

let snake;
let food;
let direction;
let score;
let gameInterval;
let isGameOver = false;

function initializeGame() {
    snake = [
        { x: 8 * box, y: 10 * box },
        { x: 7 * box, y: 10 * box }
    ];
    direction = "RIGHT";
    score = 0;
    isGameOver = false;
    placeFood();
    document.getElementById("score-value").textContent = score;
    clearInterval(gameInterval);
    gameInterval = setInterval(draw, 120);
}

function placeFood() {
    food = {
        x: Math.floor(Math.random() * (canvasSize / box)) * box,
        y: Math.floor(Math.random() * (canvasSize / box)) * box
    };
    // تأكد أن الطعام لا يظهر فوق الثعبان
    while (snake.some(part => part.x === food.x && part.y === food.y)) {
        food.x = Math.floor(Math.random() * (canvasSize / box)) * box;
        food.y = Math.floor(Math.random() * (canvasSize / box)) * box;
    }
}

document.addEventListener("keydown", changeDirection);

function changeDirection(e) {
    if (isGameOver) return;
    if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    else if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    else if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
    else if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
}

function draw() {
    ctx.clearRect(0, 0, canvasSize, canvasSize);

    // رسم الثعبان
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = i === 0 ? "#48bb78" : "#68d391";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);

        ctx.strokeStyle = "#fff";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    // رسم الطعام
    ctx.fillStyle = "#f56565";
    ctx.fillRect(food.x, food.y, box, box);

    // موقع الرأس الحالي
    let headX = snake[0].x;
    let headY = snake[0].y;

    // تحديث الاتجاه
    if (direction === "LEFT") headX -= box;
    if (direction === "RIGHT") headX += box;
    if (direction === "UP") headY -= box;
    if (direction === "DOWN") headY += box;

    // تحقق من الاصطدام بالجدران
    if (
        headX < 0 ||
        headY < 0 ||
        headX >= canvasSize ||
        headY >= canvasSize ||
        snake.some(part => part.x === headX && part.y === headY)
    ) {
        gameOver();
        return;
    }

    // أكل الطعام
    if (headX === food.x && headY === food.y) {
        score++;
        document.getElementById("score-value").textContent = score;
        placeFood();
    } else {
        snake.pop(); // إزالة الذيل
    }

    // إضافة رأس جديد
    const newHead = { x: headX, y: headY };
    snake.unshift(newHead);
}

function gameOver() {
    clearInterval(gameInterval);
    isGameOver = true;
    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.fillRect(0, canvasSize/2 - 40, canvasSize, 80);
    ctx.fillStyle = "#fff";
    ctx.font = "36px Tajawal, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("انتهت اللعبة!", canvasSize/2, canvasSize/2);
}

document.getElementById("restart-btn").onclick = initializeGame;

// بدء اللعبة عند التحميل
window.onload = initializeGame;