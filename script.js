
    let titulo = document.querySelector('h1#título')
    let texto = document.querySelector('div#tempo')
    let botão = document.querySelector('button#botao')
    let imagem = document.querySelector('img#imagem')
    let clique = true

    function comecarTimer(duracao, display) {
        let timer = duracao, minutos, segundos
        setInterval(function () {
            minutos = parseInt(timer / 60, 10)
            segundos = parseInt(timer % 60, 10)

            minutos = minutos < 10 ? "0" + minutos : minutos
            segundos = segundos < 10 ? "0" + segundos : segundos

            display.textContent = minutos + ":" + segundos

            if (--timer < 0) {
                timer = 0;
            }
        }, 1000)
    }
    let vinteCincoMinutos = 60 * 25
    
botão.addEventListener("click", () => {
    if (clique) {
        comecarTimer(vinteCincoMinutos, texto)

        texto.style.color = '#307f37'
        botão.style.backgroundColor  = '#307f37'
        document.body.style.backgroundColor = '#daffc3'

        botão.innerHTML = 'PAUSAR'
        
        imagem.src = './assets/snoopy-verde.png'
        imagem.width = 200

        clique = false
    } else {
        clearInterval(texto)
    }
})

botão.removeEventListener("click", () =>{
    clique = false
})
    

