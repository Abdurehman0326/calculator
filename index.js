const display=document.getElementById("display")
const buttons=document.querySelectorAll("button")

let current="0"
let operator=null
let previous=null

buttons.forEach(btn=>{
btn.onclick=()=>{
const value=btn.textContent

if(!isNaN(value)||value==="."){
if(current==="0"&&value!==".") current=value
else current+=value
display.textContent=current
}

if(value==="AC"){
current="0"
previous=null
operator=null
display.textContent=current
}

if(value==="⌫"){
if(current.length>1) current=current.slice(0,-1)
else current="0"
display.textContent=current
}

if(value==="%"){
current=(parseFloat(current)/100).toString()
display.textContent=current
}

if(["+","−","×","÷"].includes(value)){
operator=value
previous=current
current="0"
}

if(value==="="&&operator){
let result=0
if(operator==="+") result=parseFloat(previous)+parseFloat(current)
if(operator==="−") result=parseFloat(previous)-parseFloat(current)
if(operator==="×") result=parseFloat(previous)*parseFloat(current)
if(operator==="÷") result=parseFloat(previous)/parseFloat(current)
current=result.toString()
display.textContent=current
operator=null
previous=null
}
}
})
