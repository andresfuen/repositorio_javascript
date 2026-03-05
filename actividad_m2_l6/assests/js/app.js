$(document).ready(function () {
  // Cambiar color de texto
  $("#miLista li").css("color", "red");

  // Agregar cuarto elemento
  $("#miLista").append("<li>Elemento 4</li>");

  // Evento ocultar / mostrar
  $("#toggleBtn").click(function () {
    $("#miLista").toggle();

    if ($("#miLista").is(":visible")) {
      $(this).text("Ocultar lista");
    } else {
      $(this).text("Mostrar lista");
    }
  });
});
