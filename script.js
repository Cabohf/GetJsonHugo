const frases = [
    "Excelente servicio. Lo recomiendo.",
    "Muy buena experiencia con la empresa.",
    "La atención al cliente fue fantástica.",
    "Volvería a contratar sus servicios.",
    "Todo perfecto y muy profesional.",
    "Quedé muy satisfecho con el resultado."
];

$("#btnGenerar").click(function () {

    $.get("https://randomuser.me/api/", function (datos) {

        let usuario = datos.results[0];

        let nombre = usuario.name.first + " " + usuario.name.last;
        let foto = usuario.picture.large;

        let frase = frases[Math.floor(Math.random() * frases.length)];

        $("#testimonios").append(`
            <div class="testimonio">
                <img src="${foto}" alt="usuario">
                <div class="nombre">${nombre}</div>
                <p>"${frase}"</p>
                <button class="btnEliminar">Eliminar</button>
            </div>
        `);

    });

});

$(document).on("click", ".btnEliminar", function () {
    $(this).parent().remove();
});