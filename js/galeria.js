document.addEventListener('DOMContentLoaded', function() {

    new Swiper('.swiper', {
        slidesPerView: 1,
        spaceBetween: 16,
        rewind: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },
        breakpoints: {
            481: {
                slidesPerView: 3
            }
        }
    });
});