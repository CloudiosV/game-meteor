let board = document.getElementById("board");
let ctx = board.getContext("2d");
board.width = 1000;
board.height = 600;
let nameInput = document.getElementById("name");
let submit = document.getElementById("submit");
let showContent = true;
let startCount = false;
let time = "3";
let playerX = 180;
let playerY = 0;
let velocityX = 0;
let velocityY = 0;
let gravity = 3;
let ground = true;
let meteor = [];
let meteorX = 0;
let meteorY = 0;
let game = true;
let spawn = true;
let countDownInterval;
let meteorInterval;
let coin = [];
let coinInterval;
let score = 0;
let lifetime = 20;
let lifetimeInterval;
let heart = [
    {x: 760, y: 25, w: 30, h: 30, c: "red"},
    {x: 800, y: 25, w: 30, h: 30, c: "red"},
    {x: 840, y: 25, w: 30, h: 30, c: "red"},
    {x: 880, y: 25, w: 30, h: 30, c: "white"},
    {x: 920, y: 25, w: 30, h: 30, c: "white"},
];
let speed = [];
let increaseHeart = [];
let decreaseHeart = [];
let increaseLifeTime = [];
let drawBoxInterval;
let boostSpeedRight = 0;
let boostSpeedLeft = 0;
let pause = false;
let jump = 0;
let maxJump = 2;
// let spritePath = [
//     'assets/background.jpeg',
//     'assets/coin.jpeg',
//     'assets/dinosaur.png',
//     'assets/meteor.jpeg',
//     'assets/platform.png',
// ]

//stage
let imgBackground1 = new Image();
imgBackground1.src = 'assets/background 1.jpeg';

let imgBackground2 = new Image();
imgBackground2.src = 'assets/background 2.png';

let imgBackground3 = new Image();
imgBackground3.src = 'assets/background 3.jpg';

let imgBackground4 = new Image();
imgBackground4.src = 'assets/background 4.jpg';

//character
//move animation
let imgPlayer1 = new Image();
imgPlayer1.src = 'assets/Walking Dinosaur Sprite 1.png';

let imgPlayer2 = new Image();
imgPlayer2.src = 'assets/Walking Dinosaur Sprite 2.png';

let imgPlayer3 = new Image();
imgPlayer3.src = 'assets/Walking Dinosaur Sprite 3.png';

let imgPlayer4 = new Image();
imgPlayer4.src = 'assets/Walking Dinosaur Sprite 4.png';

//jump animation
let imgJump1 = new Image();
imgJump1.src = 'assets/Jumping Dinosaur Sprite 1.png';

let imgJump2 = new Image();
imgJump2.src = 'assets/Jumping Dinosaur Sprite 2.png';

let imgJump3 = new Image();
imgJump3.src = 'assets/Jumping Dinosaur Sprite 3.png';

let imgJump4 = new Image();
imgJump4.src = 'assets/Jumping Dinosaur Sprite 4.png';

//dead animation
let imgDead1 = new Image();
imgDead1.src = 'assets/Dead Dinosaur Sprite 1.png';

let imgDead2 = new Image();
imgDead2.src = 'assets/Dead Dinosaur Sprite 2.png';

let imgDead3 = new Image();
imgDead3.src = 'assets/Dead Dinosaur Sprite 3.png';

let imgDead4 = new Image();
imgDead4.src = 'assets/Dead Dinosaur Sprite 4.png';

//item
let imgMeteor = new Image();
imgMeteor.src = 'assets/meteor.png';

let imgPlatform = new Image();
imgPlatform.src = 'assets/platform.png';

let imgCoin = new Image();
imgCoin.src = 'assets/coin.png';

let imgSpeed = new Image();
imgSpeed.src = 'assets/speed.png';

let imgHeart = new Image();
imgHeart.src = 'assets/heart.png';

let imgToxic = new Image();
imgToxic.src = 'assets/toxic.png';

let imgTimer = new Image();
imgTimer.src = 'assets/timer.png';

let containerPlayer = document.getElementById("container-player");
let containerBackground = document.getElementById("container-background");
let levelOption = document.getElementById("level");
let playGame = document.getElementById("play-game");

window.onload = function(){
    drawMainPage();
    mainPageContent();
    // drawGame();
}

function drawMainPage(){
    ctx.fillStyle = "#f7f7f7";
    ctx.fillRect(0, 0, board.width, board.height);
    // ctx.drawImage(imgBackground, 0, 0, board.width, board.height);
}

function mainPageContent(){
    let instruction = [
        "1. Achieve the highest score possible.",
        "2. Avoid meteors that come randomly",
        "3. Make sure the game time doesn't run out",
        "4. Take the power ups available",
        "5. Double space/w for double jump"
    ];

    if(showContent){
        ctx.fillStyle = "black";

        ctx.font = "bold 50px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("Selekdash", board.width / 2, 80);

        ctx.font = "20px sans-serif";
        ctx.textAlign = "start";
        instruction.forEach((e, i) => {
            ctx.fillText(e, 320, 170 + i * 40);
        });
    }
}

nameInput.addEventListener("input", () => {
    if(nameInput.value.trim()){
        submit.disabled = false;
    }else{
        submit.disabled = true;
    }
});

function submitButton(){
    submit.style.display = "none";
    nameInput.style.display = "none";
    showContent = false;
    drawMainPage();
    selectMode();
}

function selectMode(){
    ctx.fillStyle = "black";
    ctx.textAlign = "center";
    
    ctx.font = "30px sans-serif";
    ctx.fillText("Character Select", board.width / 2, 50);
    
    ctx.font = "16px sans-serif";
    ctx.fillText("Character :", board.width / 2, 85);
    containerPlayer.style.display = "flex";

    ctx.fillText("Stage :", board.width / 2, 280);
    containerBackground.style.display = "flex";

    levelOption.style.display = "block";

    playGame.style.display = "block";
}

function playEnabled(){
    if(selectedCharacter && selectedBackground && meteorSpawnMode > 0){
        playGame.disabled = false;
    }else{
        playGame.disabled = true;
    }
}

let selectedCharacter = false;
let selectedCharacterJump;
let selectedCharacterDead;

// Player Choose
function chooseCharacter(index){
    switch(index){
        case 1:
            selectedCharacter = imgPlayer1;
            selectedCharacterJump = imgJump1;
            selectedCharacterDead = imgDead1;
            break;
        case 2:
            selectedCharacter = imgPlayer2;
            selectedCharacterJump = imgJump2;
            selectedCharacterDead = imgDead2;
            break;
        case 3:
            selectedCharacter = imgPlayer3;
            selectedCharacterJump = imgJump3;
            selectedCharacterDead = imgDead3;
            break;
        case 4:
            selectedCharacter = imgPlayer4;
            selectedCharacterJump = imgJump4;
            selectedCharacterDead = imgDead4;
            break;
    }
    playEnabled();
    console.log('debug', index, selectedCharacter);
}

function randomCharacter(){
    let chance = Math.floor(Math.random() * 10);

    if(chance < 3){
        chooseCharacter(1);
    }else if(chance < 5){
        chooseCharacter(2);
    }else if(chance < 7){
        chooseCharacter(3);
    }else if(chance < 10){
        chooseCharacter(4);
    }
}

let selectedBackground = false;

// Background Choose
function chooseBackground(index){
    switch(index){
        case 1:
            selectedBackground = imgBackground1;
            break;
        case 2:
            selectedBackground = imgBackground2;
            break;
        case 3:
            selectedBackground = imgBackground3;
            break;
        case 4:
            selectedBackground = imgBackground4;
            break;
    }
    playEnabled();
    console.log('debug', index, selectedBackground);
}

function randomBackground(){
    let chance = Math.floor(Math.random() * 10);

    if(chance < 3){
        chooseBackground(1);
    }else if(chance < 5){
        chooseBackground(2);
    }else if(chance < 7){
        chooseBackground(3);
    }else if(chance < 10){
        chooseBackground(4);
    }
}

let meteorSpawnMode = 0;

// Mode Choose
function mode(index){
    index = parseInt(index, 10);

    switch(index){
        case 1:
            console.log("test")
            meteorSpawnMode = 2;
            break;
        case 2:
            meteorSpawnMode = 3;
            break;
        case 3:
            meteorSpawnMode = 4;
            break;
    }
    playEnabled();
    console.log('debug', index, meteorSpawnMode);
}

function submitMode(){
    containerPlayer.style.display = "none";
    containerBackground.style.display = "none";
    levelOption.style.display = "none";
    playGame.style.display = "none";
    startCount = true;
    drawMainPage();
    if(startCount){
        countDownInterval = setInterval(countDown, 1000);
    }
}

function countDown(){
    if(time > 0){
        drawMainPage();
        ctx.fillStyle = "black";
        ctx.font = "bold 100px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(time, board.width / 2, board.height / 2);
        time--;
    }else{
        clearInterval(countDownInterval);
        facingRight = true;
        platformLocation();
        drawGame();
        gameStart();
        meteorInterval = setInterval(meteorLocation, 500);
        coinInterval = setInterval(coinLocation, 1000);
        lifetimeInterval = setInterval(lifetimeCountDown, 1000);
        drawBoxInterval = setInterval(drawBoxRandom, 2000);
    }
}

function lifetimeCountDown(){
    lifetime -= 1;
}

let platform = [
    {x: 100, y: 480, w: 200, h: 20},
    {x: 300, y: 320, w: 200, h: 20},
    {x: 490, y: 500, w: 200, h: 20},
    {x: 700, y: 440, w: 200, h: 20}
];

function platformLocation(){
    let i = 0;
    while(i < platform.length){
        let position = Math.floor(Math.random() * (500 - 300)) + 300;
        platform[i].y = position;
        i++;
    }

    playerY = platform[0].y - 50;

    console.log(platform);
}

function drawGame(){
    // ctx.clearRect(0, 0, board.width, board.height);
    ctx.drawImage(selectedBackground, 0, 0, board.width, board.height);

    // drawMainPage();
    platform.forEach(e => {
        ctx.drawImage(imgPlatform, e.x, e.y, e.w, e.h);
    });

    ctx.fillStyle = "white";
    ctx.textAlign = "start";

    ctx.font = "bold 30px sans-serif";
    ctx.fillText("SELEKDASH", 50, 50);

    ctx.font = "20px sans-serif";
    ctx.fillText(`Name : ${nameInput.value}`, 50, 90);

    ctx.font = "20px sans-serif";
    ctx.fillText(`Lifetime : ${lifetime}`, 50, 120)

    ctx.font = "20px sans-serif";
    ctx.fillText(`Score : ${score}`, 50, 150);
}

function imgHearts(){
    for(let i = 0; i < heart.length; i++){
        let e = heart[i];
        ctx.fillStyle = e.c;
        ctx.fillRect(e.x, e.y, e.w, e.h);
    }
}

function reduceLife(){
    for(let i = heart.length - 1; i >= 0; i--){
        let e = heart[i];
        // console.log(e);
        if(e.c == "red"){
            e.c = "white";
            if(i == 0){
                deadAnimation();
                return;
            }
            break;
        }
    }
}

function gameStart(){
    if(!pause){
        if(!game) return;
        // ctx.clearRect(0,0,board.width, board.height);
        drawGame();
        drawPlayer();
        updatePlayer();
        checkCollisions();
        imgHearts();
        if(spawn){
            drawMeteor();
            drawCoin();
            drawSpeedBox();
            drawIncreaseHeartBox();
            drawLifeTimeBox();
            drawDecreaseHeartBox();
        }
        checkLifeTime();
        obtainAnimation();
        requestAnimationFrame(gameStart);
    }
}

function drawMeteor(){
    for(let i = 0; i < meteor.length; i++){
        let e = meteor[i];
        e.y += 5;
        ctx.drawImage(imgMeteor, e.x, e.y, e.w, e.h);
    }
}

function meteorLocation(){
    let i = 0;
    while(i < meteorSpawnMode){
        meteorX = Math.floor(Math.random() * board.width);
        meteor.push({x: meteorX, y: meteorY, w: 50, h: 50});
        i++;    
    }
}

let frameWalk = 0;
let frameJump = 0;
let facingRight = true;
let walking = true;
let jumping = false;
let frameDead = 0;
let dead = false;
let frameDeadInterval;
let deads = false;
let isPlatform = true;

function drawPlayer(){
    if(walking){
        if(!facingRight){
            ctx.save();
            ctx.scale(-1, 1);
            ctx.drawImage(selectedCharacter, 3382 / 8 * frameWalk, 0, 3382 / 8, 422, -(playerX + 40), playerY, 50, 50);
            ctx.restore();
        }else{
            ctx.drawImage(selectedCharacter, 3382 / 8 * frameWalk, 0, 3382 / 8, 422, playerX, playerY, 50, 50);
        }
    }

    if(jumping){
        if(!facingRight){
            ctx.save();
            ctx.scale(-1, 1);
            ctx.drawImage(selectedCharacterJump, 5207 / 12 * frameJump, 0, 5207 / 12, 444, -(playerX + 40), playerY, 50, 50);
            ctx.restore();
        }else{
            ctx.drawImage(selectedCharacterJump, 5207 / 12 * frameJump, 0, 5207 / 12, 444, playerX, playerY, 50, 50);
        }
    }

    if(dead){
        if(!facingRight){
            ctx.save();
            ctx.scale(-1, 1);
            ctx.drawImage(selectedCharacterDead, 8643 / 8 * frameDead, 0, 8643 / 8, 363, -(playerX + 40), playerY, 100, 50);
            ctx.restore();
        }else{
            ctx.drawImage(selectedCharacterDead, 8643 / 8 * frameDead, 0, 8643 / 8, 363, playerX, playerY, 110, 50);
        }
    }
}

function updateJumpFrame(){
    frameJump++;
    if(frameJump >= 12){
        frameJump = 0;
    }
}

function updateWalkFrame(){
    frameWalk++;
    if(frameWalk >= 8){
        frameWalk = 0;
    }
}

function updateDeadFrame(){
    // console.log("hi");
    frameDead++;
}

function deadAnimation(){
    clearInterval(lifetimeInterval);
    clearInterval(meteorInterval);
    clearInterval(coinInterval);
    clearInterval(drawBoxInterval);
    walking = false;
    frameWalk = 0;
    jumping = false;
    deads = true;
    velocityX = 0;
    dead = true;
    isPlatform = false;
    spawn = false;
    frameDeadInterval = setInterval(updateDeadFrame, 500);
    
    setTimeout(() => {
        clearInterval(frameDeadInterval);
        gameOver();
    }, 5000);
}

let obtainPosition = [];

function obtainAnimation(color = ''){
    for(let i = 0; i < obtainPosition.length; i++){
        // ctx.save();
        ctx.beginPath();
        ctx.lineWidth = 5;
        let e = obtainPosition[i];

        ctx.strokeStyle = e.color ? e.color : color;

        // ctx.arc(e.x + 40 / 2, e.y + 40 / 2, e.w, 0, 2 * Math.PI);
        ctx.roundRect(e.x + 40 / 2 - e.w / 2, e.y + 40 / 2 - e.h / 2, e.w, e.h, 25);
        e.w += 5;
        e.h += 5;

        if(!e.time){
            e.time = true;
            setTimeout(() => {
                let index = obtainPosition.indexOf(e);
                obtainPosition.splice(index, 1);
            }, 500);
        }
        ctx.stroke();
        ctx.closePath();
        // ctx.restore();
    }
}

function updatePlayer(){
    if(!ground){
        velocityY += gravity;
        // console.log('deb', velocityY, playerY, gravity);
    }

    playerX += velocityX;
    playerY += velocityY;

    ground = false;

    platform.forEach(platform => {
        if(playerX + 50 > platform.x && playerX < platform.x + platform.w &&
            playerY + 50 > platform.y && playerY + 40 - velocityY <= platform.y){
            playerY = platform.y - 40;
            ground = true;
            velocityY = 0;
            jump = 0;
            jumping = false;
            
            if(isPlatform){
                walking = true;
            }
            // console.log("test")
        }
    });

    if(playerY >= board.height + 50 || playerX < 0 || playerX - 50 >= board.width){
        fall();
    }
}

function fall(){
    clearInterval(lifetimeInterval);
    playerX = board.width / 2;
    playerY = 200;
    deadAnimation();
}

function coinLocation(){
    while(coin.length < 3){
        let x;
        let chance = Math.floor(Math.random() * 10);
        let y;
    
        if(chance < 2){
            y = platform[0].y - 20;
        }else if(chance < 4){
            y = platform[1].y - 20;
        }else if(chance < 7){
            y = platform[2].y - 20;
        }else if(chance < 10){
            y = platform[3].y - 20;
        }
    
        if(chance < 2){
            x = Math.floor(Math.random() * (300 - 100) + 100);
        }else if(chance < 4){
            x = Math.floor(Math.random() * (500 - 300) + 300);
        }else if(chance < 7){
            x = Math.floor(Math.random() * (690 - 490) + 490);
        }else if(chance < 10){
            x = Math.floor(Math.random() * (900 - 700) + 700)
        }
    
        coin.push({x, y, w: 20, h: 20});
    }
}

function drawCoin(){
    for(let i = 0; i < coin.length; i++){
        let e = coin[i];
        ctx.drawImage(imgCoin ,e.x, e.y, e.h, e.w);
    }
}

function drawBoxRandom(){
    let chance = Math.floor(Math.random() * 10);

    if(chance < 2){
        speedBoxLocation();
    }else if(chance < 4){
        increaseHeartBoxLocation();
    }else if(chance < 7){
        lifeTimeBoxLocation();
    }else if(chance < 10){
        decreaseHeartBoxLocation();
    }
}

function speedBoxLocation(){
    let x = Math.floor(Math.random() * board.width);
    speed.push({x, y: 0, w: 50, h: 50});
}

function drawSpeedBox(){
    for(let i = 0; i < speed.length; i++){
        let e = speed[i];
        e.y += 5;
        ctx.drawImage(imgSpeed, e.x, e.y, e.w, e.h);
    }
}

function increaseHeartBoxLocation(){
    let x = Math.floor(Math.random() * board.width);
    increaseHeart.push({x, y: 0, w: 50, h: 50});
}

function drawIncreaseHeartBox(){
    for(let i = 0; i < increaseHeart.length; i++){
        let e = increaseHeart[i];
        e.y += 5;
        ctx.drawImage(imgHeart, e.x, e.y, e.w, e.h);
    }
}

function lifeTimeBoxLocation(){
    let x = Math.floor(Math.random() * board.width);
    increaseLifeTime.push({x, y: 0, w: 50, h: 50});
}

function drawLifeTimeBox(){
    for(let i = 0; i < increaseLifeTime.length; i++){
        let e = increaseLifeTime[i];
        e.y += 5;
        ctx.drawImage(imgTimer, e.x, e.y, e.w, e.h);
    }
}

function decreaseHeartBoxLocation(){
    let x = Math.floor(Math.random() * board.width);
    decreaseHeart.push({x, y: 0, w: 50, h: 50});
}

function drawDecreaseHeartBox(){
    for(let i = 0; i < decreaseHeart.length; i++){
        let e = decreaseHeart[i];
        e.y += 5;
        ctx.drawImage(imgToxic, e.x, e.y, e.w, e.h);
    }
}

document.addEventListener("keydown", (e) => {
    changeDirection(e, true);
});

document.addEventListener("keyup", (e) => {
    changeDirection(e, false);
    if(e.code == "Escape"){
        pauseGame();
    }
});

let frameWalkInterval;
let frameJumpInterval;

function changeDirection(e, move){
    if(!deads){
        if(move){
            if(e.code == "KeyA"){
                facingRight = false;
                walking = true;
                velocityX = -5 + boostSpeedLeft;
                if(!frameWalkInterval){
                frameWalkInterval = setInterval(updateWalkFrame, 100);
                }
            }else if(e.code == "KeyD"){
                facingRight = true;
                walking = true;
                velocityX = 5 + boostSpeedRight;
                if(!frameWalkInterval){
                frameWalkInterval = setInterval(updateWalkFrame, 100);
                }
            }
            
            if((e.code == "KeyW" || e.code == "Space") && jump < maxJump){
                velocityY = -30;
                ground = false;
                jumping = true;
                walking = false;
                frameJump = 0;
                jump++;
                if(!frameJumpInterval){
                    frameJumpInterval = setInterval(updateJumpFrame, 500);
                }
            }
        }else{
            if(e.code == "KeyA" || e.code == "KeyD"){
                velocityX = 0;
                frameWalk = 0;
                clearInterval(frameWalkInterval);
                frameWalkInterval = false;
            }else if(e.code == "Space"){
                frameJumpInterval = false;
                jumping = false;
            }
        }
    }
}

function checkLifeTime(){
    if(lifetime == 0){
        gameOver();
    }
}

function showPause(){
    if(pause){
        ctx.fillStyle = "black";
        ctx.font = "bold 40px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("PAUSE", board.width / 2, board.height / 2);
    }
}

function pauseGame(){
    if(!pause){
        pause = true;
        showPause();
        clearInterval(meteorInterval);
        clearInterval(coinInterval);
        clearInterval(lifetimeInterval);
        clearInterval(drawBoxInterval);
    } else {
        pause = false;
        gameStart();
        meteorInterval = setInterval(meteorLocation, 500);
        coinInterval = setInterval(coinLocation, 1000);
        lifetimeInterval = setInterval(lifetimeCountDown, 1000);
        drawBoxInterval = setInterval(drawBoxRandom, 2000);
    }  
}

function isCollide(obj1, obj2){
    return obj1.x < obj2.x + obj2.w &&
    obj1.x + obj1.w > obj2.x &&
    obj1.y < obj2.y + obj2.h &&
    obj1.y + obj1.h > obj2.y;
}

function checkCollisions(){
    //meteor
    for(let i = 0; i < meteor.length; i++){
        if(isCollide({x: playerX, y: playerY, w: 50, h: 50}, meteor[i])){
            reduceLife();
            meteor.splice(i, 1);
            obtainPosition.push({x: playerX, y: playerY, w: 0, h: 0, color: 'red'});
            // obtainPosition.push([playerX - 10, playerY - 10]);
            // gameOver();
            // break;
        }
    }

    //coin
    for(let i = 0; i < coin.length; i++){
        if(isCollide({x: playerX, y: playerY, w: 50, h: 50}, coin[i])){
            score += 1;
            coin.splice(i, 1);
            obtainPosition.push({x: playerX, y: playerY, w: 50, h: 50, color: 'yellow'});
            // obtainPosition.push([playerX - 10, playerY - 10]);
        }
    }

    //speed
    for(let i = 0; i < speed.length; i++){
        if(isCollide({x: playerX, y: playerY, w: 50, h: 50}, speed[i])){
            boostSpeedRight = 4;
            boostSpeedLeft = -4;
            setTimeout(() => {
                boostSpeedRight = 0;
                boostSpeedLeft = 0;
            }, 3000);
            speed.splice(i, 1);
            obtainPosition.push({x: playerX, y: playerY, w: 50, h: 50, color: 'aqua'});
            // obtainPosition.push([playerX - 10, playerY - 10]);
        }
    }

    //increase heart
    for(let i = 0; i < increaseHeart.length; i++){
        if(isCollide({x: playerX, y: playerY, w: 50, h: 50}, increaseHeart[i])){
            addHeart();
            increaseHeart.splice(i, 1);
            obtainPosition.push({x: playerX, y: playerY, w: 50, h: 50, color: 'pink'});
            // obtainPosition.push([playerX - 10, playerY - 10]);
        }
    }

    //increase life time
    for(let i = 0; i < increaseLifeTime.length; i++){
        if(isCollide({x: playerX, y: playerY, w: 50, h: 50}, increaseLifeTime[i])){
            lifetime += 10;
            increaseLifeTime.splice(i, 1);
            obtainPosition.push({x: playerX, y: playerY, w: 50, h: 50, color: 'lime'});
            // obtainPosition.push([playerX - 10, playerY - 10]);
        }
    }

    //decrease heart
    for(let i = 0; i < decreaseHeart.length; i++){
        if(isCollide({x: playerX, y: playerY, w: 50, h: 50}, decreaseHeart[i])){
            reduceLife();
            decreaseHeart.splice(i, 1);
            obtainPosition.push({x: playerX, y: playerY, w: 50, h: 50, color: 'red'});
            // obtainPosition.push([playerX - 10, playerY - 10]);
        }
    }
}

function addHeart(){
    for(let i = 0; i < heart.length; i++){
        let e = heart[i];
        if(e.c == "white"){
            e.c = "red";
            break;
        }
    }
}

function gameOver(){
    game = false;

    let gameover = document.getElementById("game-over");
    gameover.style.display = "inline-block";

    ctx.fillStyle = "white";
    ctx.fillRect(board.width / 2 - 250, board.height / 2 - 450 / 2, 500, 450);

    ctx.fillStyle = "black";

    ctx.font = "bold 40px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Game Over", board.width / 2, 150);

    ctx.font = "20px sans-serif";
    ctx.textAlign = "start";
    ctx.fillText(`Name : ${nameInput.value}`, 300, 225);

    ctx.fillText(`Life Time : ${lifetime}`, 300, 275);

    ctx.fillText(`Score : ${score}`, 300, 325);
}

function restart(){
    let gameover = document.getElementById("game-over");
    gameover.style.display = "none";
    playerX = 180;
    playerY = platform[0].y - 50;
    velocityX = 0;
    velocityY = 0;
    gravity = 3;
    ground = true;
    meteor = [];
    meteorX = 0;
    meteorY = 0;
    score = 0;
    lifetime = 20;
    frameDead = 0;
    deads = false;
    heart = [
        {x: 760, y: 25, w: 30, h: 30, c: "red"},
        {x: 800, y: 25, w: 30, h: 30, c: "red"},
        {x: 840, y: 25, w: 30, h: 30, c: "red"},
        {x: 880, y: 25, w: 30, h: 30, c: "white"},
        {x: 920, y: 25, w: 30, h: 30, c: "white"},
    ];
    game = true;
    facingRight = true;
    dead = false;
    isPlatform = true;
    spawn = true;
    frameWalk = 0;
    clearInterval(frameWalkInterval);
    meteorInterval = setInterval(meteorLocation, 500);
    coinInterval = setInterval(coinLocation, 1000);
    lifetimeInterval = setInterval(lifetimeCountDown, 1000);
    drawBoxInterval = setInterval(drawBoxRandom, 2000);
    gameStart();
}