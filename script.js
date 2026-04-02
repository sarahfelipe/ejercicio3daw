// Ejecutar el código cuando el documento esté listo
$(document).ready(function() {

    // ==============================
    // Ejercicio 1: Imagen interactiva
    // ==============================

    // Redimensionar imagen con doble clic
    let originalWidth, originalHeight;
    let enlarged = false;

    $("#multimedia").on("load", function() {
        originalWidth = $(this).width();
        originalHeight = $(this).height();
    }).each(function() {
        if(this.complete) $(this).trigger("load");
    });

    $("#resizeImg").dblclick(function() {
        if (!enlarged) {
            $("#multimedia").width(originalWidth * 2);
            $("#multimedia").height(originalHeight * 2);
            enlarged = true;
        } else {
            $("#multimedia").width(originalWidth);
            $("#multimedia").height(originalHeight);
            enlarged = false;
        }
    });

    // Borde rojo al pasar el ratón
    $("#setBorderRed").hover(
        function() {
            $("#multimedia").css("border", "3px solid red");
        },
        function() {
            $("#multimedia").css("border", "none");
        }
    );

    // Fade in/out al hacer clic
    $("#fadeImg").click(function() {
        $("#multimedia").fadeToggle();
    });


    // ==============================
    // Ejercicio 2: Añadir y eliminar párrafos
    // ==============================
    $("#addCaption").click(function(event) {
        event.preventDefault(); // Evita recarga de la página

        let text = $("#captionText").val().trim();
        if(text !== "") {
            let p = $("<p></p>").text(text);
            $("#captions").append(p);
            $("#captionText").val("");

            // Eliminar párrafo al hacer clic
            p.click(function() {
                $(this).remove();
            });
        }
    });


    // ==============================
    // Ejercicio 3: Slider Slick
    // ==============================
    $('#gallery').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        nextArrow: $('#nextBtn'),
        prevArrow: $('#prevBtn'),
        responsive: [
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    arrows: false,
                    dots: true,
                    autoplay: false
                }
            }
        ]
    });

});