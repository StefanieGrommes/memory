import "../SCSS/pages/_game.scss";
const cardsImg = {
  "code-vibes":[
    '/assets/card-back-1-code-vibes.svg',
    '/assets/card-back-2-code-vibes.svg',
    '/assets/card-back-3-code-vibes.svg',
    '/assets/card-back-4-code-vibes.svg',
    '/assets/card-back-5-code-vibes.svg',
    '/assets/card-back-6-code-vibes.svg',
    '/assets/card-back-7-code-vibes.svg',
    '/assets/card-back-8-code-vibes.svg',
    '/assets/card-back-9-code-vibes.svg',
    '/assets/card-back-10-code-vibes.svg',
    '/assets/card-back-11-code-vibes.svg',
    '/assets/card-back-12-code-vibes.svg',
    '/assets/card-back-13-code-vibes.svg',
    '/assets/card-back-14-code-vibes.svg',
    '/assets/card-back-15-code-vibes.svg',
    '/assets/card-back-16-code-vibes.svg',
    '/assets/card-back-17-code-vibes.svg',
    '/assets/card-back-18-code-vibes.svg'
  ],
  "food": [
    '/assets/card-back-1-food.svg',
    '/assets/card-back-2-food.svg',
    '/assets/card-back-3-food.svg',
    '/assets/card-back-4-food.svg',
    '/assets/card-back-5-food.svg',
    '/assets/card-back-6-food.svg',
    '/assets/card-back-7-food.svg',
    '/assets/card-back-8-food.svg',
    '/assets/card-back-9-food.svg',
    '/assets/card-back-10-food.svg',
    '/assets/card-back-11-food.svg',
    '/assets/card-back-12-food.svg',
    '/assets/card-back-13-food.svg',
    '/assets/card-back-14-food.svg',
    '/assets/card-back-15-food.svg',
    '/assets/card-back-16-food.svg',
    '/assets/card-back-17-food.svg',
    '/assets/card-back-18-food.svg'
  ]
}
const fieldRef = document.getElementById("field");
let pairCount = 8; // nur als Bsp

window.addEventListener("load", init);

function init() {
  generateCards(pairCount);
  shuffleCards();
  flipCard();
}

function generateCards(pairCount:number) {
  if (!fieldRef) return;
  const images = cardsImg["code-vibes"].slice(0, pairCount); //mache ein neues Array, das von index 0 bis inkl. index paircount-1  geht
  const deck = [...images, ...images]; // alle karten 2 mal nehmen
  fieldRef.innerHTML = "";
  for(const img of deck){
  fieldRef.innerHTML +=`<button type="button" class="card">
        <div class="card__inner">
            <div class="card__face"><img src="/assets/card-front-code-vibes.svg" alt="crad-front-face"></div>
            <div class="card__face card__face--back"><img src="${img}" alt="crad-front-face"></div>
        </div>
        </button>`
}
}

function shuffleCards() {
  if (!fieldRef) return;
  const cards = Array.from(fieldRef.children); //array aus den Kindelementen von #field
  while(cards.length) {
    const newIndex = Math.floor(Math.random() * cards.length); // für die länge des cards arrays: neuer index generieren
    fieldRef.appendChild(cards.splice(newIndex,1)[0]); // neues Child machen, an der stelle new index eine karte entfernen und beim [0] zurückgeben
  }
}

function flipCard() {
  if (fieldRef) {
    fieldRef.addEventListener("click", (e) => {
      const card = (e.target as HTMLElement).closest(
        ".card",
      ) as HTMLButtonElement;
      if (card) {
        card.classList.toggle("is-flipped");
      }
    });
  }
}