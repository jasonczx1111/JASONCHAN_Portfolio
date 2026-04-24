function setup() {
    createCanvas(600, 600);
    frameRate(20); 
    noFill();
}

function draw() {
    // 1. Paper Stock Background
    background(245, 242, 235); 

    // The moving grain effect
    stroke(30, 30, 50, 40); 
    for (var i = 0; i < 4000; i++) {
        var x = randomGaussian(width / 2, 250);
        var y = random(0, height);
        point(x, y);
        var vx = random(0, width);
        var vy = randomGaussian(height / 2, 250);
        point(vx, vy);
    }

    translate(width / 2, height / 2);

    // The shadow for the planet (Blue)
    stroke(0, 70, 200, 160); 
    for (var i = 0; i < 5000; i++) {
        var radius = max(random(0, 160), random(0, 160));
        var angle = random(0, TWO_PI);
        // Offset by +5 to create color overlap
        var x = cos(angle) * radius + 5;
        var y = sin(angle) * radius + 5;
        point(x, y);
    }

    // The main planet (Pink/Red)
    stroke(255, 30, 100, 160); 
    for (var i = 0; i < 6000; i++) {
        var radius = sqrt(random(0, 1)) * 145;
        var angle = random(0, TWO_PI);
        // Offset by -5 to create color overlap
        var x = cos(angle) * radius - 5;
        var y = sin(angle) * radius - 5;
        point(x, y);
    }

    // The planet ring
    stroke(40, 40, 60, 200);
    push();
    rotate(PI / 4); 
    for (var i = 0; i < 3000; i++) {
        var angle = random(0, TWO_PI);
        var dist = random(200, 225); 
        var x = cos(angle) * dist;
        var y = sin(angle) * (dist * 0.35);

        // I added a dashed effect to the ring, giving it a more dynamic appearance.
        if (cos(angle * 8) > -0.5) { 
            point(x, y);
        }
    }
    pop();
    
    // The planet atmosphere
    stroke(80, 80, 100, 150);
    for (var i = 0; i < 1500; i++) {
        var angle = random(0, TWO_PI);
        var radius = 175 + random(-3, 3); 
        var x = cos(angle) * radius;
        var y = sin(angle) * radius;
        point(x, y);
    }
}