// var a = Math.random()*100;
// var b = Math.floor(a);
//in one line
// var b = Math.floor(Math.random()*10)
// console.log(b);//range 0-1.


var btn = document.querySelector("button");
var box = document.querySelector("#box");

btn.addEventListener('click',function(){
    // console.log('hello');
    var c1 = Math.floor(Math.random()*256);
    var c2 = Math.floor(Math.random()*256);
    var c3 = Math.floor(Math.random()*256);
    console.log(c1,c2,c3);
    box.style.backgroundColor=`rgb(${c1},${c2},${c3})`;
    // box.innerHTML=`rgb(${c1},${c2},${c3})`;
})
