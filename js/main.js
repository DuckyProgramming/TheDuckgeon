var current
function setup(){
    createCanvas(windowWidth-50,windowHeight-50)
    setupGraphics()
    current=new operation()
}
function draw(){
    if(!dev.close){
        current.display(graphics.main)
    }
    current.update(graphics.main)
    displayMain(graphics.main)
}
function windowResized(){
    resizeCanvas(windowWidth-50,windowHeight-50)
}
function mouseClicked(){
    if(constants.init){
        current.onClick(graphics.main,{position:{...inputs.mouse.rel}})
    }
}
function keyPressed(){
    if(constants.init){
        current.onKey(graphics.main,key)
    }
}