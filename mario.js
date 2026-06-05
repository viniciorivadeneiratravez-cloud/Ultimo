const mario = document.getElementById("mario");

let marioX = 100;
let marioY = 50;

let velocityY = 0;
let jumping = false;

let coins = 0;
let gameOver = false;

const gravity = 0.7;
const WORLD_WIDTH = 5000;

const enemies = document.querySelectorAll(".goomba");
const pipes = document.querySelectorAll(".pipe");

let rightPressed = false;
let leftPressed = false;

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight") {
        rightPressed = true;
    }

    if (e.key === "ArrowLeft") {
        leftPressed = true;
    }

    if (e.code === "Space" && !jumping) {
        velocityY = 22;
        jumping = true;
    }

});

document.addEventListener("keyup", (e) => {

    if (e.key === "ArrowRight") {
        rightPressed = false;
    }

    if (e.key === "ArrowLeft") {
        leftPressed = false;
    }

});

function moveMario() {

    if (rightPressed) {
        marioX += 8;
    }

    if (leftPressed) {
        marioX -= 8;
    }

}

function moveEnemies() {

    enemies.forEach(enemy => {

        if (enemy.classList.contains("dead")) {

            let fall =
            parseInt(enemy.dataset.fall || 0);

            fall += 10;

            enemy.dataset.fall = fall;

            enemy.style.transform =
            `translateY(${fall}px)`;

            return;
        }

        let current =
        parseInt(enemy.style.left);

        enemy.style.left =
        (current - 2) + "px";

        if (current < -100) {
            enemy.style.left = "5000px";
        }

    });

}

function checkPipes() {

    pipes.forEach(pipe => {

        const pipeLeft =
        parseInt(pipe.style.left);

        const pipeRight =
        pipeLeft + 90;

        const pipeTop = 170;

        const marioLeft = marioX;
        const marioRight = marioX + 70;

        if (
            marioRight > pipeLeft &&
            marioLeft < pipeRight &&
            marioY >= 140 &&
            marioY <= 190 &&
            velocityY <= 0
        ) {

            marioY = pipeTop;
            velocityY = 0;
            jumping = false;

        }

    });

}

function updateCamera() {

    window.scrollTo(
        marioX - window.innerWidth / 2,
        0
    );

}

function checkCoins() {

    document.querySelectorAll(".coin").forEach(coin => {

        if (coin.style.display === "none") return;

        const marioRect =
        mario.getBoundingClientRect();

        const coinRect =
        coin.getBoundingClientRect();

        if (
            marioRect.left < coinRect.right &&
            marioRect.right > coinRect.left &&
            marioRect.top < coinRect.bottom &&
            marioRect.bottom > coinRect.top
        ) {

            coin.style.display = "none";

            coins++;

            document.getElementById("coins").innerText =
            coins;

        }

    });

}

function checkEnemies() {

    enemies.forEach(enemy => {

        if (enemy.classList.contains("dead")) return;

        const marioRect =
        mario.getBoundingClientRect();

        const enemyRect =
        enemy.getBoundingClientRect();

        if (
            marioRect.left < enemyRect.right &&
            marioRect.right > enemyRect.left &&
            marioRect.top < enemyRect.bottom &&
            marioRect.bottom > enemyRect.top
        ) {

            if (
                velocityY < 0 &&
                marioRect.bottom <
                enemyRect.top + 35
            ) {

                enemy.classList.add("dead");

                velocityY = 12;

                return;
            }

            gameOver = true;

            document.getElementById("gameover").style.display =
            "block";

        }

    });

}

function update() {

    if (gameOver) {
        return;
    }

    moveMario();

    velocityY -= gravity;

    marioY += velocityY;

    checkPipes();

    if (marioY <= 50) {

        marioY = 50;
        velocityY = 0;
        jumping = false;

    }

    if (marioX < 0) {
        marioX = 0;
    }

    if (marioX > WORLD_WIDTH - 100) {
        marioX = WORLD_WIDTH - 100;
    }

    mario.style.left =
    marioX + "px";

    mario.style.bottom =
    marioY + "px";

    moveEnemies();

    checkCoins();

    checkEnemies();

    updateCamera();

    if (marioX > 4700) {

        alert("🏆 ¡GANASTE EL NIVEL!");

        location.reload();

    }

    requestAnimationFrame(update);

}

update();