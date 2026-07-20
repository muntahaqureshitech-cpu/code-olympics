$(function(){

  // ===== Countdown Timer (sirf Home page pe kaam karega, agar #countdownTimer element mile) =====
  if($('#countdownTimer').length){
    function updateCountdown(){
      var target = new Date($('#countdownTimer').data('target')).getTime();
      var now = new Date().getTime();
      var diff = target - now;
      if(diff < 0) diff = 0;
      var d = Math.floor(diff/(1000*60*60*24));
      var h = Math.floor((diff%(1000*60*60*24))/(1000*60*60));
      var m = Math.floor((diff%(1000*60*60))/(1000*60));
      var s = Math.floor((diff%(1000*60))/1000);
      $('#cd-days').text(String(d).padStart(2,'0'));
      $('#cd-hours').text(String(h).padStart(2,'0'));
      $('#cd-mins').text(String(m).padStart(2,'0'));
      $('#cd-secs').text(String(s).padStart(2,'0'));
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // ===== Scroll reveal animation (IntersectionObserver) - har page pe kaam karega =====
  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        $(entry.target).addClass('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  $('.reveal').each(function(){ observer.observe(this); });

// ===== GSAP-style staggered fade-in on scroll (news + athlete images) =====
var fadeObserver = new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    if(entry.isIntersecting){
      var $el = $(entry.target);
      var index = $el.index(); // uska position row ke andar (0,1,2,3...)
      setTimeout(function(){
        $el.addClass('is-visible');
      }, 400 + (index * 350)); // pehla item 400ms baad shuru, har agla +350ms delay se
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

$('.fade-left-on-scroll').each(function(){
  fadeObserver.observe(this);
});

  // ===== Navbar shadow on scroll =====
  $(window).on('scroll', function(){
    if($(window).scrollTop() > 40){
      $('#mainNav').css('box-shadow','0 4px 20px rgba(0,0,0,.25)');
    } else {
      $('#mainNav').css('box-shadow','none');
    }
    if($(window).scrollTop() > 400){
      $('#scrollTopBtn').fadeIn(200);
    } else {
      $('#scrollTopBtn').fadeOut(200);
    }
  });

  // ===== Scroll to top button =====
  $('#scrollTopBtn').on('click', function(){
    $('html, body').animate({ scrollTop: 0 }, 600);
  });

  // ===== News slider arrows (sirf Home/News page pe kaam karega, agar element mile) =====
  $('#newsNext').on('click', function(){
    $('.news-row').animate({ scrollLeft: '+=300' }, 400);
  });
  $('#newsPrev').on('click', function(){
    $('.news-row').animate({ scrollLeft: '-=300' }, 400);
  });

  // ===== Smooth scroll for in-page anchor links (e.g. #medals, #places) =====
  $('a[href^="#"]').on('click', function(e){
    var target = $(this).attr('href');
    if(target && target.length > 1 && $(target).length){
      e.preventDefault();
      $('html, body').animate({ scrollTop: $(target).offset().top - 80 }, 700);
      $('#navMenu').collapse('hide');
    }
  });

  // ===== Contact form submit (Contact page ke liye, agar form mile) =====
  $('#contactForm').on('submit', function(e){
    e.preventDefault();
    alert('Your message has been sent! We will get back to you soon.');
    this.reset();
  });

});