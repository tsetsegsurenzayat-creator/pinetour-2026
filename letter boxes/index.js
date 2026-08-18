const word= document.getElementById("word")
const button= document.getElementById("button")
const box= document.getElementById("boxes")

button.addEventListener('click', function() {
    const words= word.value
    for( let i=0; i<words.length; i++) {
        const boxes=document.createElement('div')
        boxes.innerHTML=words[i]
        boxes.style.border='1px, black, solid'
        box.appendChild(boxes)
        console.log(words[i])
        box.style.display='flex'
        box.style.gap='20px'     
    }
})