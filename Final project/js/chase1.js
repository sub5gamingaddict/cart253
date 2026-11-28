/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

let madeline;
let thelady;
let rooms = [
    {bg: "assets/images/tvrooms.png"},
    {bg: "assets/images/kitchen.png"},
    {bg: "assets/images/upstairs.png"},
    {bg: "assets/images/hallway.png"},
    {bg: "assets/images/hallwaydoor.png"},

]
let tvroom;

let madelineX = 200;
let madelineY = 900;
const speed = 5;
const vanishDistance = 100;
const tpDistance = 50
let ladyVisible = true;
let currentRoom = 0;

let tp = {
   x: 950,
   y: 500,
}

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

    if (keyIsDown("w")) madelineY -= speed;
    if (keyIsDown("s")) madelineY += speed;
    if (keyIsDown("a")) madelineX -= speed;
    if (keyIsDown("d")) madelineX += speed;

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
