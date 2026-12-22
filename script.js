const desc = document.querySelector('.desc');
const text = desc.textContent.trim();
desc.textContent = "";

let index = 0; 
function pechat(){
    if (index < text.length){
        desc.textContent += text[index];
        index++;
        setTimeout(pechat, 35);
    }
    else{
        desc.classList.add('none');
    }
}
setTimeout(pechat, 1000);