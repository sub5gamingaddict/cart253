/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

//let tvroom;
const cat = {
    img: undefined,
    x:540,
    y:540,
    size:200
}

async function preload(){
    cat.img = await loadImage("assets/images/cat.png");
}
/**
 * sets up canvas
*/
async function setup() {
    createCanvas(1080, 1080);
    imageMode(CENTER);
    cat = await loadImage("assets/images/cat.png")
    cursor("assets/images/knifecursor.png", 20, 20);
    resetCat();
}

function resetCat(){
    cat.x = random(cat.size/2, width - cat.size/2);
    cat.y = random(cat.size/2, width - cat.size/2);
}

function draw(){
    background(255);
    image(cat.img, 540, 540, 200, 200)

}

function mousePressed(){
    const d = dist(mouseX, mouseY, cat.x, cat.y);
    const clicked = ()
    if (clicked)
        resetcat()
}