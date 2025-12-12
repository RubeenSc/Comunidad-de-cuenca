// MENU RESPONSIVE
$(document).ready(function () {
    $(".menu-btn, .menu-toggle").click(function () {
        $(".nav-links").slideToggle();
    });

    // cerrar menú al pulsar un enlace en móvil
    $(".nav-links a").click(function () {
        if ($(window).width() <= 700) {
            $(".nav-links").slideUp();
        }
    });

    // Top-right dropdown behavior
    $(".top-dropdown-btn").click(function (e) {
        e.stopPropagation();
        $(this).closest('.top-dropdown').toggleClass('open');
    });

    // cerrar al hacer clic fuera
    $(document).click(function () {
        $('.top-dropdown').removeClass('open');
    });

    // evitar que clics dentro del menú cierren al hacer click en enlaces
    $(document).on('click', '.top-dropdown-menu', function (e) {
        e.stopPropagation();
    });

    // MODAL LOGIN
    $("#btn-login").click(function () {
        $("#modal-login").fadeIn();
    });

    $("#cerrar-modal").click(function () {
        $("#modal-login").fadeOut();
    });

    // GUARDAR USUARIO
    $("#guardar-usuario").click(function () {
        const user = $("#user").val();
        const pass = $("#pass").val();

        if (user && pass) {
            localStorage.setItem("usuario", user);
            alert("Sesión iniciada como: " + user);
            $("#modal-login").fadeOut();
        } else {
            alert("Introduce usuario y contraseña.");
        }
    });

    // GUARDAR FAVORITOS
    $(".fav-btn").click(function () {
        const item = $(this).data("item");
        let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
        favoritos.push(item);
        localStorage.setItem("favoritos", JSON.stringify(favoritos));
        alert(item + " añadido a favoritos.");
    });
});
