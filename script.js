let count = 3

let countdown = document.getElementById("countdown")
let happy = document.getElementById("happy")
let birthday = document.getElementById("birthday")

let timer = setInterval(function(){

count--

if(count > 0){
countdown.innerText = count
}

else if(count === 0){
countdown.innerText = "1"
}

else{

clearInterval(timer)

countdown.style.display="none"
happy.style.display="block"

setTimeout(function(){

happy.style.display="none"
birthday.style.display="block"

},2000)

}

},1000)


// MATRIX EFFECT

const canvas = document.getElementById("matrix")
const ctx = canvas.getContext("2d")

canvas.height = window.innerHeight
canvas.width = window.innerWidth

let letters = "HAPPYBIRTHDAY123456789"
letters = letters.split("")

let fontSize = 14
let columns = canvas.width/fontSize

let drops = []

for(let x = 0; x < columns; x++)
drops[x] = 1

function draw(){

ctx.fillStyle = "rgba(0,0,0,0.05)"
ctx.fillRect(0,0,canvas.width,canvas.height)

ctx.fillStyle = "#ff2e88"
ctx.font = fontSize+"px monospace"

for(let i=0;i<drops.length;i++){

let text = letters[Math.floor(Math.random()*letters.length)]

ctx.fillText(text,i*fontSize,drops[i]*fontSize)

if(drops[i]*fontSize > canvas.height && Math.random()>0.975)
drops[i]=0

drops[i]++

}

}

setInterval(draw,33)

// HEART RAIN

function createHeart(){

const heart = document.createElement("div")

heart.classList.add("heart")

heart.innerHTML = "❤️"

heart.style.left = Math.random()*100 + "vw"

heart.style.animationDuration = Math.random()*3 + 2 + "s"

document.querySelector(".hearts").appendChild(heart)

setTimeout(()=>{
heart.remove()
},5000)

}

setInterval(createHeart,300)