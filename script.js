const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const levelText = document.getElementById("level");
const bestText = document.getElementById("best");

const startScreen = document.getElementById("startScreen");
const gameOverScreen = document.getElementById("gameOver");

const finalScore = document.getElementById("finalScore");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const eatSound = new Audio(
  "https://actions.google.com/sounds/v1/cartoon/pop.ogg"
);

const deadSound = new Audio(
  "https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg"
);

let box = 20;

let snake = [];
let food = {};

let dx = box;
let dy = 0;

let score = 0;
let level = 1;

let speed = 140;

let game;

let best = localStorage.getItem("snakeBest") || 0;

bestText.innerText = best;

// CANVAS SIZE

function resizeCanvas(){

  canvas.width = Math.min(window.innerWidth - 20, 500);

  canvas.height = canvas.width;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

// START GAME

function startGame(){

  snake = [
    {
      x:200,
      y:200
    }
  ];

  dx = box;
  dy = 0;

  score = 0;
  level = 1;
  speed = 140;

  scoreText.innerText = score;
  levelText.innerText = level;

  startScreen.classList.add("hidden");

  gameOverScreen.classList.add("hidden");

  createFood();

  clearInterval(game);

  game = setInterval(drawGame, speed);

}

// CREATE FOOD

function createFood(){

  food = {

    x:Math.floor(Math.random() * (canvas.width / box)) * box,

    y:Math.floor(Math.random() * (canvas.height / box)) * box

  };

}

// DRAW BG

function drawBackground(){

  ctx.fillStyle = "#0b1220";

  ctx.fillRect(0,0,canvas.width,canvas.height);

}

// DRAW FOOD

function drawFood(){

  ctx.beginPath();

  ctx.fillStyle = "red";

  ctx.shadowBlur = 20;

  ctx.shadowColor = "red";

  ctx.arc(
    food.x + box / 2,
    food.y + box / 2,
    box / 2.5,
    0,
    Math.PI * 2
  );

  ctx.fill();

}

// DRAW SNAKE

function drawSnake(){

  snake.forEach((part,index)=>{

    if(index === 0){

      ctx.fillStyle = "#00ffb3";

    }else{

      ctx.fillStyle = "#5effcf";

    }

    ctx.shadowBlur = 15;

    ctx.shadowColor = "#00ffb3";

    ctx.fillRect(
      part.x,
      part.y,
      box - 2,
      box - 2
    );

  });

}

// MOVE SNAKE

function moveSnake(){

  const head = {

    x:snake[0].x + dx,

    y:snake[0].y + dy

  };

  // WALL COLLISION

  if(
    head.x < 0 ||
    head.y < 0 ||
    head.x >= canvas.width ||
    head.y >= canvas.height
  ){

    endGame();

    return;

  }

  // SELF COLLISION

  for(let i = 1; i < snake.length; i++){

    if(
      head.x === snake[i].x &&
      head.y === snake[i].y
    ){

      endGame();

      return;

    }

  }

  snake.unshift(head);

  // FOOD EAT

  if(
    head.x === food.x &&
    head.y === food.y
  ){

    eatSound.play();

    score++;

    scoreText.innerText = score;

    createFood();

    // LEVEL SYSTEM

    if(score % 5 === 0){

      level++;

      levelText.innerText = level;

      speed -= 10;

      if(speed < 60){

        speed = 60;

      }

      clearInterval(game);

      game = setInterval(drawGame, speed);

    }

  }else{

    snake.pop();

  }

  // BEST SCORE

  if(score > best){

    best = score;

    localStorage.setItem("snakeBest", best);

    bestText.innerText = best;

  }

}

// DRAW GAME

function drawGame(){

  drawBackground();

  drawFood();

  moveSnake();

  drawSnake();

}

// GAME OVER

function endGame(){

  clearInterval(game);

  deadSound.play();

  finalScore.innerText = `Score : ${score}`;

  gameOverScreen.classList.remove("hidden");

}

// START BUTTON

startBtn.addEventListener("click", startGame);

restartBtn.addEventListener("click", startGame);

// TOUCH CONTROLS

document.getElementById("up").onclick = ()=>{

  if(dy === 0){

    dx = 0;
    dy = -box;

  }

};

document.getElementById("down").onclick = ()=>{

  if(dy === 0){

    dx = 0;
    dy = box;

  }

};

document.getElementById("left").onclick = ()=>{

  if(dx === 0){

    dx = -box;
    dy = 0;

  }

};

document.getElementById("right").onclick = ()=>{

  if(dx === 0){

    dx = box;
    dy = 0;

  }

};

// KEYBOARD SUPPORT

document.addEventListener("keydown",(e)=>{

  if(e.key === "ArrowUp" && dy === 0){

    dx = 0;
    dy = -box;

  }

  if(e.key === "ArrowDown" && dy === 0){

    dx = 0;
    dy = box;

  }

  if(e.key === "ArrowLeft" && dx === 0){

    dx = -box;
    dy = 0;

  }

  if(e.key === "ArrowRight" && dx === 0){

    dx = box;
    dy = 0;

  }

});