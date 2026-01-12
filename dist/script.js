const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const startBtn = document.getElementById('startBtn');
const menu = document.getElementById('menu');
const scoreEl = document.getElementById('score');

// 遊戲變數
let bird, pipes, score, gameRunning, frameCount;

const GRAVITY = 0.25;
const JUMP = -4.5;
const PIPE_SPEED = 2;
const PIPE_SPACING = 120; // 障礙物出現頻率

function init() {
    bird = { x: 50, y: 150, w: 30, h: 30, velocity: 0 };
    pipes = [];
    score = 0;
    frameCount = 0;
    gameRunning = false;
    scoreEl.innerText = "分數: 0";
    draw(); // 畫出初始畫面
}

// 點擊或按鍵跳躍
function flap() {
    if (gameRunning) {
        bird.velocity = JUMP;
    }
}

window.addEventListener('keydown', (e) => { if (e.code === 'Space') flap(); });
canvas.addEventListener('mousedown', flap);
startBtn.addEventListener('click', () => {
    menu.style.display = 'none';
    gameRunning = true;
    gameLoop();
});

function createPipe() {
    const gap = 120;
    const minHeight = 50;
    const maxHeight = canvas.height - gap - minHeight;
    const height = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;
    pipes.push({ x: canvas.width, y: height, gap: gap, w: 50 });
}

function gameLoop() {
    if (!gameRunning) return;

    update();
    draw();
    requestAnimationFrame(gameLoop);
}

function update() {
    frameCount++;
    
    // 小鳥物理
    bird.velocity += GRAVITY;
    bird.y += bird.velocity;

    // 碰撞邊界
    if (bird.y + bird.h > canvas.height || bird.y < 0) {
        gameOver();
    }

    // 管子邏輯
    if (frameCount % PIPE_SPACING === 0) createPipe();

    pipes.forEach((pipe, index) => {
        pipe.x -= PIPE_SPEED;

        // 碰撞管子偵測
        if (bird.x + bird.w > pipe.x && bird.x < pipe.x + pipe.w) {
            if (bird.y < pipe.y || bird.y + bird.h > pipe.y + pipe.gap) {
                gameOver();
            }
        }

        // 加分
        if (pipe.x + pipe.w === bird.x) {
            score++;
            scoreEl.innerText = "分數: " + score;
        }

        // 移除螢幕外的管子
        if (pipe.x + pipe.w < 0) pipes.splice(index, 1);
    });
}

function draw() {
    // 清除畫布
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 畫管子
    ctx.fillStyle = "#2ecc71";
    pipes.forEach(pipe => {
        ctx.fillRect(pipe.x, 0, pipe.w, pipe.y); // 上管
        ctx.fillRect(pipe.x, pipe.y + pipe.gap, pipe.w, canvas.height); // 下管
    });

    // 畫小鳥
    ctx.fillStyle = "#f1c40f";
    ctx.fillRect(bird.x, bird.y, bird.w, bird.h);
}

function gameOver() {
    gameRunning = false;
    menu.style.display = 'block';
    document.querySelector('h1').innerText = "遊戲結束";
    startBtn.innerText = "重新開始";
    init();
}

// 啟動初始化
init();