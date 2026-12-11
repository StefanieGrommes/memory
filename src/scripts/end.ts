import "../SCSS/pages/_end.scss";
import {loadTheme} from "./game";
let myPlayer:string|null = null;
 let orangePoints:number = 0;
let bluePoints:number = 0;
const winnerImg = document.querySelector(".winner__img img") as HTMLImageElement;
const winnerAvatarText = document.getElementById("winner-avatar-text") as HTMLHeadingElement;

window.addEventListener("load", init);

function init() {
    getSessionData();
    showWinner();
    backToStart();
    loadTheme();
}

function getSessionData() {
 myPlayer = sessionStorage.getItem("myPlayer");
    orangePoints = Number(sessionStorage.getItem("orangePoints"));
    bluePoints = Number(sessionStorage.getItem("bluePoints"));
}

function showWinner(){
    if(!winnerImg)return;
   if(myPlayer === "blue" && bluePoints > orangePoints) {
    winnerImg.src = "/assets/chess-pawn-blue.svg"
    winnerAvatarText.innerText = "BLUE PLAYER";
   }
   if(myPlayer === "blue" && bluePoints == orangePoints){
     window.location.href = "./draw.html";
    }
   if(myPlayer === "orange" && bluePoints > orangePoints)
    {
    winnerImg.src = "/assets/chess-pawn-blue.svg"
    winnerAvatarText.innerText = "BLUE PLAYER";
   }
   sessionStorage.clear();
}

function backToStart() {
  const backToStartBtn = document.getElementById("back-to-start-btn") as HTMLButtonElement;
 if(backToStartBtn){
  backToStartBtn.addEventListener("click", () => {
    window.location.href="./game-settings.html";
  })
 }
}