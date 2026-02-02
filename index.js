const button = document.querySelector("#downloadBtn");
const percentage = document.querySelector("#percentage");
const progress = document.querySelector("#progressBar")
let grow = 0;
button.addEventListener('click',function(){
    button.style.pointerEvents = 'none';
    let download = setInterval(()=>{
        grow++;
        percentage.innerHTML = grow+'%';
        progress.style.width = grow+"%";
    },50)

    setTimeout(()=>{
        clearInterval(download);
        button.innerHTML = "Downloaded";
        button.style.opacity = 0.5;
        
    },5000)
})
