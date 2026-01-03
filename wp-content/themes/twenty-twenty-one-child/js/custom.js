// JavaScript Document

var $ = jQuery.noConflict();
 	 
$(document).ready(function () {

$(document).on('click', 'a[href^="#"]', function (event) {
    event.preventDefault();

    $('html, body').animate({
        scrollTop: $($.attr(this, 'href')).offset().top - $("header").outerHeight() - 10 
    }, 500);
});

$(".crm_radio_label").html(function(){
  var text= $(this).text().trim().split(" ");
  var first = text.shift();
  return (text.length > 0 ? "<span class='hide-text'>"+ first + "</span> " : first) + text.join(" ");
});
	  
	$('.enumenu_ul').responsiveMenu({
		'menuIcon_text': '',
		onMenuopen: function () {}
	});

	$('.search-toggle').addClass('closed');

$('.search-toggle .search-icon').click(function(e) {
  if ($('.search-toggle').hasClass('closed')) {
    $('.search-toggle').removeClass('closed').addClass('opened');
    $('.search-toggle, .search-container').addClass('opened');
    $('#search-terms').focus();
	  $('.modal-background').addClass('d-block');
  } else {
    $('.search-toggle').removeClass('opened').addClass('closed');
    $('.search-toggle, .search-container').removeClass('opened');
	 $('.modal-background').removeClass('d-block'); 
  }
});



$('.trending-now-slider').slick({
  infinite: true,
   autoplay: true,
   autoplaySpeed: 2000,
  nextArrow: '<i class="fa fa-chevron-right"></i>',
  prevArrow: '<i class="fa fa-chevron-left"></i>',
  slidesToShow: 1,
  slidesToScroll: 1
});
	$('.insta-slider').slick({
  infinite: true,
   autoplay: true,
   autoplaySpeed: 2000,
   dots: true,
   arrows: false,
   slidesToShow: 5,
   slidesToScroll: 1,
		 responsive: [{
          breakpoint: 991,
          settings: {
            slidesToShow: 4,
            slidesToScroll: 1
          }
        },
        {
           breakpoint: 767,
           settings: {
              arrows: false,
              slidesToShow: 2,
              slidesToScroll: 1
           }
        }]
});
	
 
});
 

$(window).resize(function () {

	$(".programme-list-content").equalHeight()

});
 

;
(function ($) {
	$('html, body').stop().animate({
		scrollTop: 3000
	})
	$('html, body').stop().animate({
		scrollTop: 0
	})
	
	$.fn.equalHeight = function (option) {
		var $this = this
		var get_height = function () {
			var maxheight = 0;
			$this.css("height", "")
			$this.each(function () {
				maxheight = $(this).height() > maxheight ? $(this).height() : maxheight;
			})
			$this.height(maxheight)
		}
		var init = function () {
			get_height()
			$(window).bind("resize", get_height)
		}
		$this.destroy = function () {
			$this.css("height", "")
			$(window).unbind("resize", get_height)
		}
		init()
		return this
	}
})(jQuery)

  $(window).on("load",function(){
 	 setTimeout(function(){  $("body").addClass("loaded");  }, 1000);
 });