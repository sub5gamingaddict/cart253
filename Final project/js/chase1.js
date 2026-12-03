/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

//this is madeline and her attributes :D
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

let thelady;
let tvroom;

const speed = 5;
const vanishDistance = 100;
//let ladyVisible = true;

//variable that holds all the information about the sprite animation
let animation = {

    frameh: 1080,
    framew: 1080,
    frameCount: 4,
    speed: 10,
    current:0,
    timer:0,
}


async function setup() {
    //sets up canvas
    createCanvas(1080, 1080)
    //centers the image
    imageMode(CENTER)
    //loads the tv room
    tvroom = await loadImage ("assets/images/tvroom.png");
    //loads the down movement sprite sheet of madeline
    madeline.sheets.down = await loadImage ("assets/images/sprite.png");
    //loads the idle image for madeline
    madeline.idle.down = await loadImage ("assets/images/mad.png")
    //thelady = await loadImage ("assets/images/thelady.png");

}


function draw(){

    background(40);
    //const d = dist(madeline.x, madeline.y, 150, 200);
    //if (d < vanishDistance) {
       // ladyVisible = false
   // }

    image(tvroom, 540, 540, 1080, 1080);
    updateMadeline();
    updateAnimation();
    drawMadeline();

    
    //if (ladyVisible) {
        //image(thelady, 150, 200, 450, 450);
    //}

}
   //checks if an image has finished loading.
function isLoaded(img) {
    return img !== null && img !== undefined && img.width > 1;
}

function updateMadeline () {
    //for left and right movement.
    let directionX = 0;
    //for up and down movement.
    let directionY = 0;

    //wasd movement
    if (keyIsDown("KeyW")) {directionY -= 1;}
    if (keyIsDown("KeyS")) {directionY += 1;}
    if (keyIsDown("KeyA")) {directionX -= 1;}
    if (keyIsDown("KeyD")) {directionX += 1;}
    
    
    //madeline moves depending on her direction and speed
    madeline.x += directionX * speed;
    madeline.y += directionY * speed;

    //madeline is moving if directionY does not equal 0 or if directionX does not equal 0
     madeline.moving = directionY !== 0 || directionX !== 0;

     //if madeline's y position is bigger than 0 then madeline goes down.
     if (madeline.y > 0) {
         madeline.direction = "down";
     }
     //image(idle, madeline.x, madeline.y, 350, 350);

}
function updateAnimation () {
    //if madeline is not moving, the animation timer and current frame are zero, meaning the timer doesnt start and the sprite loaded is the first one.
    if (!madeline.moving) {
        animation.current = 0;
        animation.timer = 0;
        return;
    }

    //starts timer
    animation.timer++;
    //if the timer is bigger than 10, a new sprite is loaded.
    if (animation.timer >= animation.speed) {
        animation.timer = 0;
        animation.current = (animation.current + 1) % animation.frameCount;
    }
}

function drawMadeline () {
    let sheets = madeline.sheets[madeline.direction];
    let idle = madeline.idle[madeline.direction];
    if (!madeline.moving && isLoaded(idle)) {
        image(idle, madeline.x, madeline.y, 350, 350);
    }

    else if (madeline.moving && isLoaded(sheets)) {
        image(sheets, madeline.x, madeline.y, 350, 350,
        animation.current * animation.framew, 0, animation.framew, animation.frameh);
    }
}