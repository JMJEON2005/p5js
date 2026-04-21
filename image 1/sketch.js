let img;

function preload() {
    img = loadImage('assets/JK.jpg');
}

function setup() {
    createCanvas(600,400);
}

function draw() { 
    background(220);
    image(img, 30, 30);
}