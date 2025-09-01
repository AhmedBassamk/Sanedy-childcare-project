$(document).ready(() => {

    $(window).scroll(() => {
        if ($(window).scrollTop() >= 50) {
            $('header').addClass('bg-white');
            $('header').removeClass('bg-[#ffffffaf]');
            $('header').addClass('py-4');

        } else {
            $('header').removeClass('bg-white');
            $('header').addClass('bg-[#ffffffaf]');
            $('header').removeClass('py-4');
        }
    });
    const swiper = new Swiper(".swiper", {
        // Optional parameters
        direction: "horizontal",
        loop: true,
        autoHeight: false,
        centeredSlides:true,
        slidesPerView: 1,
      // Responsive breakpoints
      breakpoints: {
            640: {
          slidesPerView:2,
                  spaceBetween: 40,
        },
        992: {
          slidesPerView: 3,
                  spaceBetween: 40,
        }
      },
    
        // If we need pagination
        pagination: {
            el: ".swiper-pagination"
        },
    
        // Navigation arrows
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        }
    
        // And if we need scrollbar
        /*scrollbar: {
        el: '.swiper-scrollbar',
      },*/
    });
    
               $('.menu').click(() => {
          const $menu = $("[data-target='menu']");
          if ($menu.hasClass('hidden')) {
            $menu
              .css({ right: '-100vw', opacity: 0, display: 'flex' })
              .removeClass('hidden')
              .addClass('flex')
              .animate({ right: '0', opacity: 1 }, 400);
          } else {
            $menu
              .animate({ right: '-100vw', opacity: 0 }, 400, function () {
                $menu.addClass('hidden').removeClass('flex').css({ display: '' });
              });
          }
        });
  const openId = localStorage.getItem("openFaqId");
  if (openId) {
    const $item = $(`.faq-item[data-id="${openId}"]`);
    $item.addClass("active");
    $item.find(".faq-answer").slideDown();
  }

  $(".faq-question").on("click", function () {
    const $item = $(this).closest(".faq-item");

    // Collapse all others
    $(".faq-item").not($item).removeClass("active").find(".faq-answer").slideUp();

    // Toggle this one
    $item.toggleClass("active");
    $item.find(".faq-answer").slideToggle();

    // Save to localStorage if open
    if ($item.hasClass("active")) {
      localStorage.setItem("openFaqId", $item.data("id"));

      // Scroll smoothly to opened FAQ
      $('html, body').animate({
        scrollTop: $item.offset().top - 20
      }, 500);
    } else {
      localStorage.removeItem("openFaqId");
    }
  });
    AOS.init();
});
