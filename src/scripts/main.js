document.addEventListener('DOMContentLoaded', function () {
    console.log('Exercicio Grunt carregado');

    var botoes = document.querySelectorAll('.product-button');
    botoes.forEach(function (botao) {
        botao.addEventListener('click', function (evento) {
            evento.preventDefault();
            console.log('Produto clicado');
        });
    });
});
