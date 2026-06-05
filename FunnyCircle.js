function circle (x, y, radius){
    this.x = x;
    this.y = y;
    this.radius = radius;
}

function getRandomHex(){
    return Math.floor(Math.random()*255);
}

function getRandomColor(){
   var red = getRandomHex();
   var green = getRandomHex();
   var blue = getRandomHex();
	 return "rgb(" + red + "," + green + "," + blue +")";
}

function createCircle(){
    var canvas = document.getElementById('myBall');
    var ctx = canvas.getContext("2d");
    var radius = Math.floor(Math.random() * 80);
    var color = getRandomColor();
    var x = Math.random() * canvas.width;
    var y = Math.random() * canvas.height;
    var newcircle = new circle(x, y, radius);
    ctx.beginPath();
    ctx.arc(newcircle.x, newcircle.y, newcircle.radius, 0, 2*Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
}

function createMultipleCircle(n){
		for(var i = 0; i < n; i++){
    	createCircle();
    }
}

createMultipleCircle(40);