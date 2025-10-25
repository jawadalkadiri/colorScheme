const btnSubmit = document.getElementById('submit')
let colorArray = []
let htmlColor = document.getElementById('main')
let htmlHex = document.getElementById('bottom')
function render(){
    colorArray.forEach(function(color){
         htmlColor.innerHTML += `<div class="col" style="color:${color.rgb.value} ;background-color:${color.rgb.value}">hi</div>`
         htmlHex.innerHTML += `<h3>${color.hex.value.slice(1)}</h3>`
        console.log(colorArray)
    })}
   

btnSubmit.addEventListener('click',function(e){
    htmlColor.innerHTML = ""
    htmlHex.innerHTML = ""
    const hexVal = document.getElementById('color').value.slice(1)
    console.log(hexVal)
    const modeVal = document.getElementById('mode').value
    e.preventDefault()
    fetch(`https://www.thecolorapi.com/scheme?hex=${hexVal}&count=5&mode=${modeVal}&format=json` , {method : "GET"})
    .then(res => res.json())
    .then(data => {
        colorArray = []
        console.log(data.colors)
        colorArray.push(...data.colors)
        render()
    })
})
