/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

let madeline = {
    x: 200,
    y: 900,
    sheets: {
        down: undefined,
     },
    direction: "down",
    idle: {
        down: undefined,
    },
    moving: false,
    

};

let animation = {

    frameh: 1080,
    framew: 1080,
    frameCount: 4,
    speed: 10,
    current:0,
    timer:0,
}


let thelady;
let tvroom;
const speed = 5;

/**
 * sets up canvas
*/
async function setup() {
    createCanvas(1080, 1080)
    imageMode(CENTER)
    tvroom = await loadImage ("assets/images/tvroom.png");
    madeline = await loadImage ("assets/images/madeline.png");
    thelady = await loadImage ("assets/images/thelady.png");

}


function draw(){

    background(40);

    const d = dist(madelineX, madelineY, 150, 200);
    if (d < vanishDistance) {
        ladyVisible = false
    }

    image(tvroom);
    image(madeline, madelineX, madelineY, 350, 350);
    
    if (ladyVisible) {
        image(thelady, 150, 200, 450, 450);
    }
    
    const dtp = dist(madelineX, madelineY, tp.x, tp.y);
    if (dtp < tpDistance) {
        changeRoom = true
    }
}

function updateMadeline () {

    if (keyIsDown("w")) madelineY -= speed;
    if (keyIsDown("s")) madelineY += speed;
    if (keyIsDown("a")) madelineX -= speed;
    if (keyIsDown("d")) madelineX += speed;

}