function nextPage(page){
    document.querySelector(".page.active").classList.remove("active");
    document.getElementById("page" + page).classList.add("active");
}

//declaring audios
const whooshSfx = document.getElementById("whooshSfx");
whooshSfx.playbackRate = 6;

const audioMusic = document.getElementById("audioMusic");
audioMusic.volume = 0.4;

const greenClickSfx = document.getElementById("greenClickSfx");
greenClickSfx.playbackRate = 3;
greenClickSfx.volume = 0.5;

const hussSfx = document.getElementById("hussSfx");
hussSfx.playbackRate = 1.5;
hussSfx.volume = 0.6;

const hitSfx = document.getElementById("hitSfx");
hitSfx.volume = 0.8;

const yaySfx = document.getElementById("yaySfx");
yaySfx.volume = 0.6;

const drawSfx = document.getElementById("drawSfx");

const awwSfx = document.getElementById("awwSfx");

const gunSfx = document.getElementById("gunSfx");
gunSfx.playbackRate = 1.5;

let isMusicRunning = true;
audioMusic.play();

function toggle(){
    const volumeIcon = document.getElementById("volumeIcon");
    const mutedIcon = document.getElementById("mutedIcon");

    if (isMusicRunning){
        audioMusic.pause();
        volumeIcon.classList.remove("active")
        mutedIcon.classList.add("active")
        isMusicRunning = false;
    }
    else{
        audioMusic.play();
        mutedIcon.classList.remove("active")
        volumeIcon.classList.add("active")
        isMusicRunning = true;
    }
}

const pageBtns = document.querySelectorAll(".pageBtns");
const hoverButtonSfx = document.getElementById("hoverButtonSfx");

pageBtns.forEach((button) => {
    button.addEventListener("mouseenter", () => {
        hoverButtonSfx.play();
    });
});

const page2 = document.getElementById("page2");

let pCounter = 0;
let cCounter = 0;

const leftHandChoices = {
    KeyA: {name: "rock", image: "images/leftRockPic.png" },
    KeyS: {name: "paper", image: "images/leftPaperPic.png" },
    KeyD: {name: "scissors", image: "images/leftScissorPic.png" }
};

const rightHandChoices = {
    KeyL: {name: "rock", image: "images/rightRockPic.png" },
    KeyK: {name: "paper", image: "images/rightPaperPic.png" },
    KeyJ: {name: "scissors", image: "images/rightScissorPic.png" }
};

const computerChoices = [
    {name: "rock", image: "images/rightRockPic.png" },
    {name: "paper", image: "images/rightPaperPic.png" },
    {name: "scissors", image: "images/rightScissorPic.png" }
];

const beats = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper"
};

let checkWhatSfx = null;
let overlayDisplay = null;

const overlay1 = document.getElementById("overlay1");
const overlay2 = document.getElementById("overlay2");

const overlay = document.querySelectorAll(".overlay");

const explosionVid = document.getElementById("explosionVid");
explosionVid.playbackRate = 4;

function playerPick(eventGlobal){
    console.log(eventGlobal)
    const playerChoice = leftHandChoices[eventGlobal];

    if (!playerChoice) return;

    const playerHand = document.getElementById("playerHand");
    const playerCheckmark = document.getElementById("playerCheckmark");

    const computerHand = document.getElementById("computerHand");
    const computerCheckmark = document.getElementById("computerCheckmark");

    let playerScore = document.getElementById("playerScore");
    let computerScore = document.getElementById("computerScore");

    const page2BottomRow = document.getElementById("page2BottomRow");

    const randomNum = Math.floor(Math.random() * 3);
    const computerChoice = computerChoices[randomNum];

    greenClickSfx.play();
    hussSfx.play();
    playerHand.style.animationName = "leftHandShake";
    playerCheckmark.style.color = "rgb(0, 255, 68)";

    computerHand.style.animationName = "rightHandShake";
    computerCheckmark.style.color = "rgb(0, 255, 68)";

    //checking the winner and adding points

    if (playerChoice.name !== computerChoice.name){
        if (beats[playerChoice.name] === computerChoice.name){
            pCounter += 1;
            checkWhatSfx = hitSfx;
            overlay.forEach(element => element.style.marginRight = "500px");
        }
        else{
            cCounter += 1;
            checkWhatSfx = gunSfx;
            overlay.forEach(element => element.style.marginRight = "-500px");
        }
        overlayDisplay = "flex";
    }
    else{
        overlayDisplay = null;
        checkWhatSfx = drawSfx;
    }
    
   setTimeout(() => {
    playerHand.src = playerChoice.image;
    computerHand.src = computerChoice.image;

    playerHand.style.animationName = "";
    computerHand.style.animationName = "";

    playerScore.textContent = pCounter;
    computerScore.textContent = cCounter
    checkWhatSfx.play();

    overlay.forEach(element => element.style.display = overlayDisplay);
    overlay1.style.animationName = "slideUp";
    overlay1.style.animationDuration = "1.3s";
    explosionVid.play();
   }, 1300);

   setTimeout(() => {
    playerHand.src = 'images/leftRockPic.png';
    computerHand.src = 'images/rightRockPic.png';
    
    playerCheckmark.style.color = "rgb(145, 145, 145)";
    computerCheckmark.style.color = "rgb(145, 145, 145)";

    whooshSfx.play()
    page2BottomRow.style.animationName = "goUpFast";
    page2BottomRow.style.animationDuration = "0.3s";

    overlay.forEach(element => element.style.display = "");
    overlay1.style.animationName = "";
    overlay1.style.animationDuration = "";
   }, 2600)

    page2BottomRow.style.animationName = "";
    
}

let winner = document.getElementById("winnerText")
const retryBtn = document.getElementById("retryBtn");

const pRock = document.getElementById("pRock");
const pPaper = document.getElementById("pPaper");
const pScissor = document.getElementById("pScissor");

//variable for choice
let globalEvent = "";

//declaring that when the vid is clicked, the variable will be something(code of key/same as keyboard)
pRock.onclick = () => {globalEvent = "KeyA"; checkChoice()};
pPaper.onclick = () => {globalEvent = "KeyS"; checkChoice()};
pScissor.onclick = () => {globalEvent = "KeyD"; checkChoice()};

//only when page2 is active when keypress is listened to. also declares the variable to be keyboard code
document.addEventListener("keydown", (event) => {
    if (!page2.classList.contains("active"))
        return;
    else globalEvent = event.code;
    checkChoice();
})

//if globalevent variable is filled, it will playerpick, then back to 0 globalevent
//also checks for win condition
function checkChoice(){
    if (globalEvent !== ""){
        playerPick(globalEvent);
        globalEvent = "";

        if (pCounter == 3 || cCounter == 3){

            setTimeout(() => {
                if (pCounter == 3){
                    winner.textContent = "Player Wins!"
                    yaySfx.play();
                }
                else if (cCounter == 3){
                    winner.textContent = "Computer Wins!"
                    winner.style.color = "rgb(0, 140, 255)"
                    awwSfx.play();
                }

                pCounter = 0;
                cCounter = 0;
                playerScore.textContent = 0;
                computerScore.textContent = 0;
                nextPage(4);
            }, 2600)
            
            retryBtn.onclick = () => nextPage(2);
        }
    }
}


/* 2 player functions */


const page3 = document.getElementById("page3");

let p1Counter = 0;
let p2Counter = 0;

let p1Choice = null;
let p2Choice = null;

const p1Rock = document.getElementById("p1Rock");
const p1Paper = document.getElementById("p1Paper");
const p1Scissor = document.getElementById("p1Scissor");

const p2Rock = document.getElementById("p2Rock");
const p2Paper = document.getElementById("p2Paper");
const p2Scissor = document.getElementById("p2Scissor");

let codeChoice = "";

function twoPlayersPick(choiceCode){
    const p1Hand = document.getElementById("p1Hand");
    const p1Checkmark = document.getElementById("p1Checkmark");

    const p2Hand = document.getElementById("p2Hand");
    const p2Checkmark = document.getElementById("p2Checkmark");

    let p1Score = document.getElementById("p1Score");
    let p2Score = document.getElementById("p2Score");

    const page3BottomRow = document.getElementById("page3BottomRow");
    

    //declaration of p1choice and p2choice depending on the key pressed
    if (leftHandChoices[choiceCode]){
        p1Choice = leftHandChoices[choiceCode];
        greenClickSfx.play();
        p1Checkmark.style.color = "rgb(0, 255, 68)";
    }
    else if (rightHandChoices[choiceCode]){
        p2Choice = rightHandChoices[choiceCode];
        greenClickSfx.play();
        p2Checkmark.style.color = "rgb(0, 255, 68)";
    }
    else{
        return;
    }

    if (!p1Choice || !p2Choice) return;

    hussSfx.play();
    p1Hand.style.animationName = "leftHandShake";
    p2Hand.style.animationName = "rightHandShake";

    if (p1Choice.name !== p2Choice.name){
        if (beats[p1Choice.name] === p2Choice.name){
            p1Counter += 1;
            checkWhatSfx = hitSfx;
            overlay.forEach(element => element.style.marginRight = "500px");
        }
        else{
            p2Counter += 1;
            checkWhatSfx = gunSfx;
            overlay.forEach(element => element.style.marginRight = "-500px");
        }
        overlayDisplay = "flex";
    }
    else{
        overlayDisplay = null;
        checkWhatSfx = drawSfx;
    }

    setTimeout(() => {
        p1Hand.src = p1Choice.image;
        p2Hand.src = p2Choice.image;

        p1Hand.style.animationName = "";
        p2Hand.style.animationName = "";

        p1Score.textContent = p1Counter;
        p2Score.textContent = p2Counter;
        checkWhatSfx.play();

        overlay.forEach(element => element.style.display = overlayDisplay);
        overlay1.style.animationName = "slideUp";
        overlay1.style.animationDuration = "1.3s";
        explosionVid.play();
    }, 1300);

    setTimeout(() => {
        p1Hand.src = 'images/leftRockPic.png';
        p2Hand.src = 'images/rightRockPic.png';

        p1Choice = null;
        p2Choice = null;

        p1Checkmark.style.color = "rgb(145, 145, 145)";
        p2Checkmark.style.color = "rgb(145, 145, 145)";

        whooshSfx.play()
        page3BottomRow.style.animationName = "goUpFast";
        page3BottomRow.style.animationDuration = "0.3s";

        overlay.forEach(element => element.style.display = "");
        overlay1.style.animationName = "";
        overlay1.style.animationDuration = "";
    }, 2600)

    page3BottomRow.style.animationName = "";

}

p1Rock.onclick = () => {codeChoice = "KeyA"; checkChoice2()};
p1Paper.onclick = () => {codeChoice = "KeyS"; checkChoice2()};
p1Scissor.onclick = () => {codeChoice = "KeyD"; checkChoice2()};

p2Rock.onclick = () => {codeChoice = "KeyL"; checkChoice2()};
p2Paper.onclick = () => {codeChoice = "KeyK"; checkChoice2()};
p2Scissor.onclick = () => {codeChoice = "KeyJ"; checkChoice2()};

document.addEventListener("keydown", (event) => {
    if (!page3.classList.contains("active"))
        return;
    else codeChoice = event.code;
    checkChoice2();
})

function checkChoice2(){
    if (codeChoice !== ""){
        twoPlayersPick(codeChoice);
        codeChoice = "";

        if (p1Counter === 3 || p2Counter === 3){

            setTimeout(() => {
                if (p1Counter === 3){
                    winner.textContent = "Player 1 Wins!";
                    winner.style.color = "rgb(255, 151, 169)";
                    yaySfx.play();
                }
                else if (p2Counter == 3){
                    winner.textContent = "Player 2 Wins!";
                    winner.style.color = "rgb(0, 140, 255)";
                    awwSfx.play();
                }

                p1Counter = 0;
                p2Counter = 0;
                p1Score.textContent = 0;
                p2Score.textContent = 0;
                nextPage(4);
            }, 2600)
            retryBtn.onclick = () => nextPage(3);
        }
    }
}
