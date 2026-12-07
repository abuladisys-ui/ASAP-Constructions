// Header Fixed   
$(window).scroll(function () {
	var height = $(window).scrollTop();
	if (height > 20) {
		$('header').addClass('header-fixed');
	} else if (height == 0) {
		$('header').removeClass('header-fixed');
	}
});
$(document).ready(function () {
//leadership Carousel
    var owl = $('.hmeabtsli');
    owl.owlCarousel({
        items: 1,
        loop: true,
        nav: false,
        dots:false,
        video: true,
        animateOut: 'fadeOut',
        margin: 0,
        autoplay: 6000,
        slideSpeed: 100,
        smartSpeed: 6000,
        autoplayHoverPause:false,
    });
 var owl = $(".testislider");
  owl.owlCarousel({
      animateIn: 'fadeIn',
      animateOut: 'fadeOut',
      items: 3,
      mouseDrag: false,
      nav: true,
      loop: true,
      dots: false,
      margin: 0,
      autoplay: false,
      slideSpeed: 3000,
      smartSpeed: 2000,
      autoplayHoverPause: true,
      responsive: {
           0: {
               items: 1
           },
           568: {
               items: 2
           },
           768: {
               items: 2
           },
           1000: {
               items: 3
           },
           1280: {
               items: 3
           },
       }
  }); 

var video = document.getElementById("myVideo");
var btn = document.getElementById("myBtn");

function myFunction() {
  if (video.paused) {
    video.play();
    btn.innerHTML = "Pause";
  } else {
    video.pause();
    btn.innerHTML = "Play";
  }
}	
$('.carousel').carousel({})

$('.ReadMore').click(function () {
    $('.HideText').slideToggle();
    if ($('.ReadMore').text() == "Read Less") {
        $(this).text("Read More")
    } else {
        $(this).text("Read Less")
    }
});
// Copy icon
document.querySelectorAll(".copyBtn").forEach(btn => {
btn.addEventListener("click", () => {
      let block = btn.closest(".addresslist");
    let copyEl = block.querySelector(".copyText");
    let toast = block.querySelector(".toast");
    let text = "";
    // if there's an <a>, extract href (for tel/mailto) or inner text
    let anchor = copyEl.querySelector("a");
    if (anchor) {
      let href = anchor.getAttribute("href");
      if (href.startsWith("tel:")) {
        text = href.replace("tel:", "").trim();
      } else if (href.startsWith("mailto:")) {
        text = href.replace("mailto:", "").trim();
      } else {
        text = anchor.innerText.trim();
      }
    } else {
      // if no anchor, just grab plain text
      text = copyEl.innerText.trim();
    }
    navigator.clipboard.writeText(text).then(() => {
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2000);
    });
  });
});

});
// Load footer.html and highlight active menu + set copyright year
fetch('footer.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('footerSec').innerHTML = data;
    // Highlight the active menu item
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const menuItems = document.querySelectorAll('#footerSec a');
    menuItems.forEach(item => {
      const href = item.getAttribute('href');
      if (href === currentPage) {
        item.classList.add('active');
        if (item.parentElement) {
          item.parentElement.classList.add('active');
        }
      }
    });
    // Set copyright year
    const yearElem = document.getElementById('currentYear');
    if (yearElem) {
      yearElem.textContent = new Date().getFullYear();
    }
    // Enable "Back to Top" logic after footer loads (in case #toTop is inside footer)
    setupBackToTop(); 
  })
  .catch(error => {
    console.error('Error loading the footer:', error);
  });

// "Back to Top" scroll logic
function setupBackToTop() {
  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $('#toTop').fadeIn();
    } else {
      $('#toTop').fadeOut();
    }
  });

  $('#toTop').click(function () {
    setTimeout(function () {
      $('html, body').animate({ scrollTop: 0 }, 500);
    }, 200);
  });
}
// Load the Header dynamically from 'header.html'
fetch('header.html')
  .then(r => r.text())
  .then(d => {
    document.getElementById('header').innerHTML = d;

    // Highlight current page
    const current = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('#header a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === current || (href === 'index.html' && current === '')) {
        document.querySelectorAll('#header li').forEach(li => li.classList.remove('active'));
        const li = link.closest('li');
        if (li) li.classList.add('active');
      }
    });

    // Burger nav
    $('#menu').prepend('<div id="burgernav"><span></span></div>');
    $('#menu #burgernav').on('click', function () {
      $(this).next('ul').toggleClass('open');
    });

    // Submenu toggle
    $('.submenu-button').on('click', function () {
      const parent = $(this).closest('.has-sub');

      if (parent.hasClass('par-active')) {
        parent.removeClass('par-active');
        parent.find('.inner-nav-div').slideUp(500);
        $(this).addClass('mobile-nav-plus').removeClass('mobile-nav-minus');
      } else {
        $('.has-sub').removeClass('par-active').find('.inner-nav-div').slideUp(500);
        $('.submenu-button').addClass('mobile-nav-plus').removeClass('mobile-nav-minus');

        parent.addClass('par-active');
        parent.find('.inner-nav-div').slideDown(800);
        $(this).addClass('mobile-nav-minus').removeClass('mobile-nav-plus');
      }
    });

    // Popover toggle
    $(".popover-btn").click(function () {
      $(".pop-over").toggleClass("popover-open");
    });
  });

// Animate plugin
if ($(window).width() >= 992) {
    $(window).on({
        scroll: function () {
            var sc = $(window).scrollTop();
            if ($('.visionWrap').length > 0) {
                visionOn(sc)
            }
            mainMotion(sc)
        }
    });
    function mainMotion(sc) {
        $('.mtMain').each(function () {
            if (($(this).offset().top - 600) < sc) {
                $(this).addClass('active');
            } else {
                $(this).removeClass('active');
            }
        })
    }
}
//Cookies
/*
 * Bootstrap Cookie Alert by Wruczek
 * https://github.com/Wruczek/Bootstrap-Cookie-Alert
 * Released under MIT license
 */
(function () {
    "use strict";
    var cookieAlert = document.querySelector(".cookiealert");
    var acceptCookies = document.querySelector(".acceptcookies");
    if (!cookieAlert) {
       return;
    }
    cookieAlert.offsetHeight; // Force browser to trigger reflow (https://stackoverflow.com/a/39451131)
    // Show the alert if we cant find the "acceptCookies" cookie
    if (!getCookie("acceptCookies")) {
        cookieAlert.classList.add("show");
    }
    // When clicking on the agree button, create a 1 year
    // cookie to remember user's choice and close the banner
    acceptCookies.addEventListener("click", function () {
        setCookie("acceptCookies", true, 365);
        cookieAlert.classList.remove("show");
    });
    // Cookie functions from w3schools
    function setCookie(cname, cvalue, exdays) {
        var d = new Date();
        d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
        var expires = "expires=" + d.toUTCString();
        document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
    }
    function getCookie(cname) {
        var name = cname + "=";
        var decodedCookie = decodeURIComponent(document.cookie);
        var ca = decodedCookie.split(';');
        for (var i = 0; i < ca.length; i++) {
            var c = ca[i];
            while (c.charAt(0) === ' ') {
                c = c.substring(1);
            }
            if (c.indexOf(name) === 0) {
                return c.substring(name.length, c.length);
            }
        }
        return "";
    }
})();


//Phone Email Valid Form
const usPhone = v => v.replace(/\D/g, "").slice(0, 10).replace(/(\d{0,3})(\d{0,3})(\d{0,4})/, (m, a, b, c) => a ? `(${a}${b ? `) ${b}${c ? `-${c}` : ""}` : ""}` : ""), rmErr = e => { const g = e.closest(".form_group"); g && g.querySelector(".error-message")?.remove() }, showErr = (e, m) => { rmErr(e); const g = e.closest(".form_group"), d = document.createElement("div"); d.className = "error-message"; d.style = "color:red;font-size:12px;margin-top:4px"; d.textContent = m; g.appendChild(d) };

document.addEventListener("input", e => {
    if (e.target.classList.contains("phone")) e.target.value = usPhone(e.target.value);
});

document.addEventListener("blur", e => {
    const el = e.target;
    if (el.classList.contains("phone")) {
        const ok = /^\(\d{3}\)\s\d{3}-\d{4}$/.test(el.value);
        ok ? (el.style.borderColor = "", rmErr(el)) : (el.style.borderColor = "red", showErr(el, "Please enter a valid 10-digit phone number."));
    }
    if (el.classList.contains("email")) {
        const ok = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(el.value);
        ok ? (el.style.borderColor = "", rmErr(el)) : (el.style.borderColor = "red", showErr(el, "Please enter a valid email address."));
    }
}, true);

document.addEventListener("submit", e => {
    if (!e.target.classList.contains("validateForm")) return;
    let ok = true, f = e.target;
    f.querySelectorAll(".phone").forEach(i => { if (!/^\(\d{3}\)\s\d{3}-\d{4}$/.test(i.value)) ok = false, i.style.borderColor = "red", showErr(i, "Please enter a valid 10-digit US phone number."); });
    f.querySelectorAll(".email").forEach(i => { if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(i.value)) ok = false, i.style.borderColor = "red", showErr(i, "Please enter a valid email address."); });
    if (!ok) e.preventDefault(), f.querySelector(".error-message")?.scrollIntoView({ behavior: "smooth", block: "center" });
});















