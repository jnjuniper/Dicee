var randomNumber1 = Math.floor(Math.random() * 6) + 1;
var randomNumber2 = Math.floor(Math.random() * 6) + 1;

var imgElement = document.querySelector(".img1");
var imgElement2 = document.querySelector(".img2");


imgElement.setAttribute("src", `images/dice${randomNumber1}.png`);
imgElement2.setAttribute("src", `images/dice${randomNumber2}.png`);


var containerH1 = document.querySelector("h1");

if (randomNumber1 > randomNumber2) {
    containerH1.innerHTML = "Player 1 Wins! 🎉";
} else if (randomNumber1 < randomNumber2) {
    containerH1.innerHTML = "Player 2 Wins! 🎉";
} else {
    containerH1.innerHTML = "It's a Draw! 🤝";
}