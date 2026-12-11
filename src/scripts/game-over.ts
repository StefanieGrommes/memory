import '../SCSS/pages/_game-over.scss'
import {loadTheme} from "./game";

window.addEventListener("load", init);

function init() {
  loadTheme();
  redirectToWin();
}

function redirectToWin() {
     setTimeout(() => {
    window.location.href = "./winner.html";
   }, 2500);
}