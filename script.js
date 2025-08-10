document.addEventListener('DOMContentLoaded', function(){

    function getRandomColor() {
        let letters = "1123456789ABCCCC";
        let color = "#";
        for (var i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    var btnEnviar = document.getElementById("btnEnviar");
        
    btnEnviar.addEventListener("click", function(){
        var postit = document.createElement("div");
        postit.setAttribute("class", "div-principal");
        postit.style.background = getRandomColor();

        var btnDel = document.createElement("button");
        btnDel.setAttribute("class", "btnDel");
        btnDel.textContent = "X";

        postit.appendChild(btnDel);
    
        var textoInput = document.getElementsByName("textoDiv")[0].value;
        var textoPostit = document.createTextNode(textoInput);
    
        postit.appendChild(textoPostit);
        
        const divao = document.getElementById("divao");
        divao.appendChild(postit);

        btnDel.addEventListener("click", function(){
            divao.removeChild(postit);
        })
    })
});