images = {
    1: "dicePictures/dice1.png",
    2: "dicePictures/dice2.png",
    3: "dicePictures/dice3.png",
    4: "dicePictures/dice4.png",
    5: "dicePictures/dice5.png",
    6: "dicePictures/dice6.png"
};
document.getElementById("roll").onclick = function () {
    number = Math.floor(Math.random() * 6) + 1;
    document.getElementById("dice").src = images[number];
}