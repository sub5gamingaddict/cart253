/**
 * Madeline
 * Wassim Naim
 * 
 * Uncover the house's secret.
 */


"use strict";

//variable containing all the info about Madeline
let madeline = {
    x: 200,
    y: 900,
    sheets: {
        down: undefined,
        up: undefined,
        left: undefined,
        right: undefined,
     },
    direction: "down",
    direction: "up",
    direction: "left",
    direction: "right",
    idle: {
        down: undefined,
        up: undefined,
        left: undefined,
        right: undefined,
    },
    moving: false,
    

};

//variable containing all info about the animation.
let animation = {

    frameh: 1080,
    framew: 1080,
    frameCount: 4,
    speed: 10,
    current:0,
    timer:0,
}

//variable containing all the info about the portrait hitbox
let tvhb = {
    x: 475,
    y: 0,
    width: 190,
    height: 60,
}

let tvroom;
const speed = 5;

/**
 * sets up canvas
*/
async function setup() {
    //creates canvas
    createCanvas(1080, 1080)
    //centers the image
    imageMode(CENTER)
    //loads all sprites and assets
    tvroom = await loadImage ("assets/images/tvroom.png");
    madeline.sheets.down = await loadImage ("assets/images/spritedown.png");
    madeline.sheets.up = await loadImage ("assets/images/spriteup.png");
    madeline.sheets.left = await loadImage ("assets/images/spriteleft.png");
    madeline.sheets.right = await loadImage ("assets/images/spriteright.png")
    madeline.idle.down = await loadImage ("assets/images/mad.png");
    madeline.idle.up = await loadImage ("assets/images/mad2.png");
    madeline.idle.left = await loadImage ("assets/images/left2.png");
    madeline.idle.right = await loadImage ("assets/images/right1.png")

}


function draw(){
    //background color
    background(40);

    //calls background image
    image(tvroom, 540, 540, 1080, 1080);
    //calls other functions
    updateMadeline();
    updateAnimation();
    drawMadeline();
    pressE();


}

//checks wether an image has finished loading
function isLoaded(img) {
    return img !== null && img !== undefined && img.width > 1;
}

function updateMadeline () {

    let directionX = 0;
    let directionY = 0;

    //wasd movement
     if (keyIsDown("KeyW")) {directionY -= 1;}
    if (keyIsDown("KeyS")) {directionY += 1;}
    if (keyIsDown("KeyA")) {directionX -= 1;}
    if (keyIsDown("KeyD")) {directionX += 1;}

    madeline.x += directionX * speed;
    madeline.y += directionY * speed;

    madeline.moving = directionY !== 0 || directionX !== 0;

    //if madeline goes down, show down sprite
    if (directionY > 0) {
         madeline.direction = "down";
     }

    //if madeline goes up, show up sprite
    else if (directionY < 0) {
        madeline.direction = "up";
    }

    //if madeline goes to the right, show right sprite
    else if (directionX > 0) {
        madeline.direction = "right"
    }

    //if madeline goes to the left, show left sprite
    else if (directionX < 0) {
        madeline.direction = "left"
    }


}

function updateAnimation () {
    //if madeline isn't moving, show idle sprite
    if (!madeline.moving) {
        animation.current = 0;
        animation.timer = 0;
        return;
    }

    //cycles through the different sprites
     animation.timer++;
     if (animation.timer >= animation.speed) {
        animation.timer = 0;
        animation.current = (animation.current + 1) % animation.frameCount;
     }

}

function drawMadeline () {
    //madeline sprite sheet variable
     let sheets = madeline.sheets[madeline.direction];
     //madeline idle sprite variable
    let idle = madeline.idle[madeline.direction];
    //if madeline isn't moving and idle sprite is loaded, show idle sprite
    if (!madeline.moving && isLoaded(idle)) {
        image(idle, madeline.x, madeline.y, 350, 350);
    }

    //if madeline is moving, and sprite sheet is loaded, show the moving sprites
    else if (madeline.moving && isLoaded(sheets)) {
        image(sheets, madeline.x, madeline.y, 350, 350,
            //this is what frames the different sprites.
        animation.current * animation.framew, 0, animation.framew, animation.frameh);
    }
}

//collision detection
function isTouchingTV() {
    let halfW = 40;
    let halfH = 40;

    let left = madeline.x - halfW;
    let right = madeline.x + halfW;
    let top = madeline.y - halfH;
    let bottom = madeline.y + halfH;

    return (
        right > tvhb.x &&
        left < tvhb.x + tvhb.width &&
        bottom > tvhb.y &&
        top < tvhb.y + tvhb.height
    )

}

function keyPressed() {
     //if madeline is touching the canvas, and "e" is pressed, you get redirected to the memory scene.
    if ((key === "e" || key === "E") && isTouchingTV()) {
        window.location.href = "memory1.html";
    }
}

function pressE() {
    if (isTouchingTV()) {
        textE();
    }
}

function textE() {
    fill(0);
    textSize(30);
    text("Press E", 800, 50);

}