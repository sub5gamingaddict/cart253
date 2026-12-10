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

let animation = {

    frameh: 1080,
    framew: 1080,
    frameCount: 4,
    speed: 10,
    current:0,
    timer:0,
}


let tvhb = {
    x: 475,
    y: 0,
    width: 190,
    height: 60,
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

    background(40);

    image(tvroom, 540, 540, 1080, 1080);
    updateMadeline();
    updateAnimation();
    drawMadeline();
    // drawtvhb();


}

function isLoaded(img) {
    return img !== null && img !== undefined && img.width > 1;
}

function updateMadeline () {

    let directionX = 0;
    let directionY = 0;

     if (keyIsDown("KeyW")) {directionY -= 1;}
    if (keyIsDown("KeyS")) {directionY += 1;}
    if (keyIsDown("KeyA")) {directionX -= 1;}
    if (keyIsDown("KeyD")) {directionX += 1;}

    madeline.x += directionX * speed;
    madeline.y += directionY * speed;

    madeline.moving = directionY !== 0 || directionX !== 0;

    if (directionY > 0) {
         madeline.direction = "down";
     }

    else if (directionY < 0) {
        madeline.direction = "up";
    }

    else if (directionX > 0) {
        madeline.direction = "right"
    }

    else if (directionX < 0) {
        madeline.direction = "left"
    }


}

function updateAnimation () {
    if (!madeline.moving) {
        animation.current = 0;
        animation.timer = 0;
        return;
    }

     animation.timer++;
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

// function drawtvhb() {
//     fill(0, 0, 0)
//     rect(tvhb.x, tvhb.y, tvhb.width, tvhb.height);
// }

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
    if ((key === "e" || key === "E") && isTouchingTV()) {
        window.location.href = "memory1.html";
    }
}