/**@type {HTMLCanvasElement}*/

let canvas = document.getElementById("polyCanvas");
let ctx = canvas.getContext("2d");

class Polygon {

    getArea() {
        return this.area;
    }
    getParameter() {
        return this.parameter;
    }
    toString() {
        return `Area = ${this.getArea()} and Parameter = ${this.getParameter()}`

    }

}


class Rectangle extends Polygon {

    constructor(w = 0, h = 0) {
        super();
        this.width = w;
        this.height = h;
        this.area = w * h;
        this.parameter = 2 * (w + h);
    }
    //draw(ctx) => because i will send the drawing tool to the shape
    //so the shape can use it 
    draw(ctx) {
        ctx.fillStyle = "red";
        //(x,y,width,height)=> *20 for scaling it because it would be tiny
        ctx.fillRect(50, 50, this.width * 20, this.height * 20);
    }

}


class Square extends Rectangle {

    constructor(side = 0) {
        super(side, side); // w=h=side
    }

    draw(ctx) {
        ctx.fillStyle = "blue";
        ctx.fillRect(260, 50, this.width * 20, this.height * 20);
    }

}


class Triangle extends Polygon {

    constructor(b = 0, h = 0) {
        super();
        this.base = b;
        this.height = h;
        this.area = 0.5 * b * h;
        //calculating c from b and h according to pythagoras
        let c = Math.sqrt(b * b + h * h);
        this.parameter = b + h + c;
    }

    draw(ctx) {
        //to scale it up and let it change
        let b = this.base * 20;
        let h = this.height * 20;

        ctx.beginPath();
        ctx.moveTo(200, 200 - h); //top
        ctx.lineTo(200 - b / 2, 200); //bottomleft
        ctx.lineTo(200 + b / 2, 200); //bottomright
        ctx.closePath();
        ctx.fillStyle = "green";
        ctx.fill();
    }

}


class Circle extends Polygon {
    constructor(r = 0) {
        super();
        this.radius = r;
        this.area = Math.PI * r * r;
        this.parameter = 2 * Math.PI * r;
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(350, 250, this.radius * 15, 0, 2 * Math.PI);
        ctx.fillStyle = "purple";
        ctx.fill();
    }
}


let rect = new Rectangle(4, 7);
console.log(rect.toString());
rect.draw(ctx);

let sq = new Square(5);
console.log(sq.toString());
sq.draw(ctx);

let tri = new Triangle(5, 4);
console.log(tri.toString());
tri.draw(ctx);

let cir = new Circle(4);
console.log(cir.toString());
cir.draw(ctx);
