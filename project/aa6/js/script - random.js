	/*IE and windows phone fixing*/
	if (navigator.userAgent.match(/IEMobile\/10\.0/)) {
	  var msViewportStyle = document.createElement('style')
	  msViewportStyle.appendChild(
		document.createTextNode(
		  '@-ms-viewport{width:auto!important}'
		)
	  )
	  document.querySelector('head').appendChild(msViewportStyle)
	}

	
	/*conference and desk image fade in*/
	function swapImage(){
	  var $active = $('#SwappingImages .active');
	  var $next = ($('#SwappingImages .active').next().length > 0) ? $('#SwappingImages .active').next() : $('#SwappingImages img:first');
	  $active.fadeOut(function(){
		  $active.removeClass('active');
		  $next.fadeIn().addClass('active');
	  });
	}
	setInterval('swapImages()', 5000);


$(document).ready(function(e) {
	
	/*loading a random stylesheet in every time response or refresh*/
	var random_css = Math.floor(Math.random()*8);
	/*loading default on value less than 2*/
	if(random_css < 2){
		if (document.createStyleSheet){
                document.createStyleSheet('css/random_style/style_default.css');
		}
		else{
			$("head").append($("<link rel='stylesheet' href='css/random_style/style_default.css' type='text/css' media='screen' />"));	
		}
	}
	
	/*loading default on value 2-4*/
	if(random_css >= 2 && random_css < 4){
		if (document.createStyleSheet){
                document.createStyleSheet('css/random_style/style_green.css');
		}
		else{
			$("head").append($("<link rel='stylesheet' href='css/random_style/style_green.css' type='text/css' media='screen' />"));	
		}
	}
	
	/*loading default on value 4-6*/
	if(random_css >= 4 && random_css < 6){
		if (document.createStyleSheet){
                document.createStyleSheet('css/random_style/style_yellow.css');
		}
		else{
			$("head").append($("<link rel='stylesheet' href='css/random_style/style_yellow.css' type='text/css' media='screen' />"));	
		}
	}
	
	/*loading default on value 6-8*/
	if(random_css >= 6 && random_css < 8){
		if (document.createStyleSheet){
                document.createStyleSheet('css/random_style/style_rust.css');
		}
		else{
			$("head").append($("<link rel='stylesheet' href='css/random_style/style_rust.css' type='text/css' media='screen' />"));	
		}
	}
	
	
	/*local scroll for smooth scrolling like animation*/
	$('.main_menu').localScroll({
		duration:1800,
		easing: 'easeOutCirc'
	});
	
	
	
	
	/*parallax background moving*/
	
	//.parallax(xPosition, speedFactor, outerHeight) options:
	//xPosition - Horizontal position of the element
	//inertia - speed to move relative to vertical scroll. Example: 0.1 is one tenth the speed of scrolling, 2 is twice the speed of scrolling
	//outerHeight (true/false) - Whether or not jQuery should use it's outerHeight option to determine when a section is in the viewport
	
	/*$(".slider").parallax('50%', 0.2);*/
		/*Hide for IE Bug*/
		$(".feiry_island").parallax('50%', 0.25);
		$("#launchpad").parallax('50%', 0.3);
		$("#amenities").parallax('50%', 0.12);
		$(".getting_here").parallax('50%', 0.05);
		$(".gallary_show").parallax('50%', 0.22);
	
	/*hidden sub menu show on hover*/
	var winW = $(window).width();
	if(winW >991){
		$(".main_menu li").hover(function(e) {
			$(this).children('a').toggleClass('active');
			$(this).children("ul").slideToggle(600, 'easeOutCirc');
		});
	}
	
	
	$("#navigation_button_for_mobile").click(function(e) {
		$("#header_menu").slideToggle(600, 'easeOutCirc');
		$(this).find(".fa-bars").toggle();
		$(this).find(".fa-arrows-alt").toggle();
	});
	
	/*information hovering control*/
	/*$("table_part").find(".information").click(function(e){
		e.preventDefault();
		/*$(this).find(".hidden_information_box").hide();*/
		/*$(this).hide();
	});*/
	$(".table_part").find(".information").mouseenter(function(e) {
		$(this).find(".hidden_information_box").fadeIn();
	});
	$(".table_part").mouseleave(function(e) {
		$(this).find(".hidden_information_box").fadeOut(1600);
	});
	
	
		//google map
		
		var myCenter=new google.maps.LatLng(37.091592,-113.593344);
		
		function initialize()
		{
			var mapProp = {
			  center:myCenter,
			  zoom:7,
			  scrollwheel: false,
			  navigationControl: true,
			  zoomControl:true,
			  panControl:true,
			  mapTypeId:google.maps.MapTypeId.ROADMAP
		    };
		
		var map=new google.maps.Map(document.getElementById("googleMap"),mapProp);
		
		var marker=new google.maps.Marker({
		  position:myCenter,
		  icon:'Images/map_marker.png'
		  });
		
		marker.setMap(map);
		}
		
		google.maps.event.addDomListener(window, 'load', initialize);
		
		google.maps.event.addDomListener(window, 'load', initialize);
		
		
		/*adding youtube video in modal at coworking 101*/
		$('a.Video_Model_Button').on('click', function(e) {
		var src = $(this).attr('data-src');
		var height = $(this).attr('data-height') || 300;
		var width = $(this).attr('data-width') || 400;

		var iframeElement = $("#Youtube_in_model_launchPad iframe");
		console.log(src);
		
		iframeElement.attr('src',src);
		iframeElement.attr('height',height);
		iframeElement.attr('width',width);
	});
	 $('.modal').bind('hide', function () {
		var iframe = $(this).children('div.modal-body').find('iframe');
		var src = iframe.attr('src');
		iframe.attr('src', '');
		iframe.attr('src', src);
	});
	
	
	/*Gallary Big image show on click in a modal*/
	var winH = $(window).height();
	var winW = $(window).width();
	$("#gallary_image_show_model .modal-dialog").width(winW);
	$("#gallary_image_show_model .modal-dialog").height(winH);
	$('#image_gallary').find("a").click(function(e) {
		$('#gallary_image_show_model img').attr('src', $(this).attr('data-img-url'));
	});
	
	
	
	
	
	/*parallax moving effect on view in browser*/
	$('body').css('visibility','visible');

	// hide content until after title animation
	$('#content-wrapper').css('display','none');
	$("#launchpad h2").css('display','none');
	$("#launchpad h2").css('display','block');
	
	$(".animation_in_view").css('display','none');
	$(".animation_in_view").css('display','block');
	
	/*$(".way").css('display','none');
	$(".way").css('display','block');*/
	/*$(".way").css({'display':'none', 'overflow':'hidden'});
	$(".way").css({'display':'block', 'overflow':'visible'});*/
	/*$(".way").css('display','none');
	$(".way").css('display','inline-block');*/
	
	$('#content-wrapper').css('display','block');
	/*var controller = $.superscrollorama();*/
	var controller = $.superscrollorama({
		triggerAtCenter: true,
		enablePin:false
	})
	
	// individual element tween examples
	/*controller.addTween('#launchpad h2', TweenMax.fromTo( $('#launchpad h2'), 0.1, {css:{opacity: 0, fontSize: '2em',  immediateRender:true}}, {css:{opacity: 1, fontSize: '5em'}}));*/
	controller.addTween('#launchpad p', TweenMax.from( $('#launchpad p'), .2, {css:{opacity: 0}}));
	/*controller.addTween('#launchpad h2', TweenMax.fromTo( $('#launchpad h2'), .2, {css:{opacity: 0, font-size: '2em'}}));*/
	/*controller.addTween('#launchpad h2', TweenMax.from( $('#launchpad h2'), .5, {css:{width: '0px'}}));*/
	controller.addTween('#fly-it', TweenMax.from( $('#fly-it'), .25, {css:{right:'1000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animation_amenities_1', TweenMax.from( $('#animation_amenities_1'), 0.4, {css:{right:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_2', TweenMax.from( $('#animation_amenities_2'), 0.6, {css:{right:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_3', TweenMax.from( $('#animation_amenities_3'), 0.8, {css:{right:'2000px'}, ease:Quad.easeOutCirc}));
	
	controller.addTween('#animation_amenities_1', TweenMax.from( $('#animation_amenities_4'), 0.9, {css:{left:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_2', TweenMax.from( $('#animation_amenities_5'), 0.7, {css:{left:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_3', TweenMax.from( $('#animation_amenities_6'), 0.5, {css:{left:'2000px'}, ease:Quad.easeOutCirc}));
	
	controller.addTween('#animation_amenities_4', TweenMax.from( $('#animation_amenities_7'), .4, {css:{opacity: 0}}));
	controller.addTween('#animation_amenities_4', TweenMax.from( $('#animation_amenities_8'), .7, {css:{opacity: 0}}));
	controller.addTween('#animation_amenities_4', TweenMax.from( $('#animation_amenities_9'), 1, {css:{opacity: 0}}));
	
	controller.addTween('#fly-it', TweenMax.from( $('#fly-it'), .25, {css:{right:'1000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animation_amenities_7', TweenMax.from( $('#animation_amenities_10'), 0.4, {css:{right:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_7', TweenMax.from( $('#animation_amenities_11'), 0.6, {css:{right:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_7', TweenMax.from( $('#animation_amenities_12'), 0.8, {css:{right:'2000px'}, ease:Quad.easeOutCirc}));
	
	controller.addTween('#animation_amenities_10', TweenMax.from( $('#animation_amenities_13'), 0.9, {css:{left:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_10', TweenMax.from( $('#animation_amenities_14'), 0.7, {css:{left:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_10', TweenMax.from( $('#animation_amenities_15'), 0.5, {css:{left:'2000px'}, ease:Quad.easeOutCirc}));
	
/*	controller.addTween('.w_one', TweenMax.from( $('.w_one'), 0.3, {css:{transform: 'scale(0,1)'}, ease:Quad.easeOutCirc}));
	controller.addTween('.w_two', TweenMax.from( $('.w_two'), 0.7, {css:{transform: 'scale(0,1)'}, ease:Quad.easeOutCirc}));
	controller.addTween('.w_three', TweenMax.from( $('.w_three'), 1.1, {css:{transform: 'scale(0,1)'}, ease:Quad.easeOutCirc}));
	controller.addTween('.w_four', TweenMax.from( $('.w_four'), 1.5, {css:{transform: 'scale(0,1)'}, ease:Quad.easeOutCirc}));
	controller.addTween('.w_five', TweenMax.from( $('.w_five'), 1.9, {css:{transform: 'scale(0,1)'}, ease:Quad.easeOutCirc}));
	controller.addTween('.w_six', TweenMax.from( $('.w_six'), 2.3, {css:{transform: 'scale(0,1)'}, ease:Quad.easeOutCirc}));*/
	
	
	// parallax example, setting duration ties animation to scroll position
				// you can target a scroll position instead of an element (whose position can change)
/*				controller.addTween(
					'.feiry_island',
					(new TimelineLite())
						.append([
							TweenMax.fromTo($('.feiry_island'), 0.4, 
								{css:{top: 200}, immediateRender:true}, 
								{css:{top: -600}})
						]),
					500 // scroll duration of tween
				);*/
	
	
	
	
	/*scroll top button*/
	$(window).scroll(function(){
		if($(this).scrollTop()>300)
		{
			$('.scrollUp').fadeIn(1000,'easeOutBounce');
		}
		else{
			$('.scrollUp').fadeOut(1000,'easeInBounce');
		}
	});
	$('.scrollUp').click(function(e) {
		$("html, body").animate({ scrollTop: 0 }, 500, 'easeOutCirc');
		return false;
	})
});

//IE parallax effect controlling
		var isIE11 = !!navigator.userAgent.match(/Trident.*rv[ :]*11\./)
		if(isIE11 != 0){
					if (window.addEventListener) window.addEventListener('DOMMouseScroll', wheel, false);
		window.onmousewheel = document.onmousewheel = wheel;
		
		var time = 1300;
		var distance = 270;
		
		function wheel(event) {
			if (event.wheelDelta) delta = event.wheelDelta / 120;
			else if (event.detail) delta = -event.detail / 3;
		
			handle();
			if (event.preventDefault) event.preventDefault();
			event.returnValue = false;
		}
		
		function handle() {
		
			$('html, body').stop().animate({
				scrollTop: $(window).scrollTop() - (distance * delta)
			}, time);
		}
		
		
		$(document).keydown(function (e) {
		
			switch (e.which) {
				//up
				case 38:
					$('html, body').stop().animate({
						scrollTop: $(window).scrollTop() - distance
					}, time);
					break;
		
					//down
				case 40:
					$('html, body').stop().animate({
						scrollTop: $(window).scrollTop() + distance
					}, time);
					break;
			}
		});
		}


		