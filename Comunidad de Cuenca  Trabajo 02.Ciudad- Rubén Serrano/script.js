$(document).ready(function () {
    (function syncMenus() {
        var $nav = $('.nav-links');
        var $dropdown = $('.top-dropdown-menu');
        if ($nav.length && $dropdown.length) {
            var $navClone = $nav.clone();
            $navClone.find('li').has('#btn-login').remove();
            var $items = $navClone.find('li').clone();
            if ($items.length) {
                $dropdown.empty();
                $items.each(function () {
                    var $li = $(this);
                    if ($li.find('a').length) {
                        $dropdown.append($li);
                    }
                });
            }
        }
    })();

    $(".top-dropdown-btn").click(function (e) {
        e.stopPropagation();
        $(this).closest('.top-dropdown').toggleClass('open');
        if ($(window).width() <= 700) {
            $(".nav-links").slideToggle();
        }
    });

    $(".nav-links a").click(function () {
        if ($(window).width() <= 700) {
            $(".nav-links").slideUp();
        }
    });

    $(document).click(function () {
        $('.top-dropdown').removeClass('open');
        if ($(window).width() <= 700) {
            $('.nav-links').slideUp();
        }
    });

    $(document).on('click', '.top-dropdown-menu', function (e) {
        e.stopPropagation();
    });

    function openModal($modal) {
        $modal.show();
        setTimeout(function () { $modal.addClass('show'); }, 10);
    }

    function closeModal($modal) {
        $modal.removeClass('show');
        setTimeout(function () { $modal.hide(); }, 240);
    }

    $(document).on('click', '.modal', function () {
        closeModal($(this));
    });
    $(document).on('click', '.modal-contenido', function (e) {
        e.stopPropagation();
    });


    $(document).on('click', '.card', function (e) {
        if ($(e.target).closest('.fav-btn, button').length) return;

        var $card = $(this);
        var title = $card.find('h3').text();
        var imgSrc = $card.find('.img-container img').attr('src') || '';
        var text = $card.find('p').text() || $card.find('img').attr('alt') || '';

        $('#detail-title').text(title);
        $('#detail-img').attr('src', imgSrc).attr('alt', title);
        $('#detail-text').text(text);
        openModal($('#modal-detail'));
    });


    $(document).on('click', '#detail-save', function () {
        var title = $('#detail-title').text();
        if (title) {
            let favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
            favoritos.push(title);
            localStorage.setItem('favoritos', JSON.stringify(favoritos));
            alert(title + ' añadido a favoritos.');
            closeModal($('#modal-detail'));
        }
    });

    $(".fav-btn").click(function () {
        const item = $(this).data("item");
        let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
        favoritos.push(item);
        localStorage.setItem("favoritos", JSON.stringify(favoritos));
        alert(item + " añadido a favoritos.");
    });
});
