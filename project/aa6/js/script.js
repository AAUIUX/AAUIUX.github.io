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

$(document).ready(function(e) {
	
	var winW = $(window).width();
	var winH = $(window).height();
	
	/*$("#header_background_video").width(winW).height('auto');
	$(".background_video").width(winW).height('auto');*/
	
	$('#header_background_video').videoBG({
		position:"fixed",
		zIndex:1,
		mp4:'video/video_header.mp4',
		ogv:'video/video_header.ogv',
		webm:'video/video_header.webm',
		poster:'video/video_header.jpg'
	});
	
	
	/*local scroll for smooth scrolling like animation*/
	$('.main_menu').localScroll({
		duration:1800,
		easing: 'easeOutCirc',
		offset: { top: -80 },
	});
	$('#launchpad').localScroll({
		duration:1000,
		easing: 'easeOutCirc',
		offset: { top: -80 },
	});
	$('.join_community').localScroll({
		duration:1000,
		easing: 'easeOutCirc',
		offset: { top: -78 },
	});
	
	$('#scrool_next').localScroll({
		duration:1000,
		easing: 'easeOutCirc',
		offset: { top: -80 },
	});
	$('.bottom_area').localScroll({
		duration:1800,
		easing: 'easeOutCirc',
		offset: { top: -80 },
	});
	
	/*contact us form validation*/
	

	$("#form-106").on('submit', function(e) {
		var email = $("#field-1402877977-text").val();
		var confirmEmail = $("#field-1402877977-text-confirm").val();
	
		if (email!=confirmEmail) {
		   alert('Please check your email address!');
		   e.preventDefault(); //form will not be submitted
		   $("#field-1402877977-confirm-label").css('color',' #FF8787');
		   $("#field-1402877977-label").find('span').css('color',' #FF8787');
		}
	});
	
	
	
		/*Hide for IE Bug or control IE default scrolling with custom javascript in the last line*/
		$("#launchpad").parallax('50%', 0.15);
		$("#Coworking_space").parallax('50%', 0.15);
		
		$("#amenities").parallax('50%', 0.15);
		$(".getting_here").parallax('50%', 0.15);
		$(".gallary_show_first").parallax('50%', 0.2);
	
	/*hidden sub menu show on hover*/
	
	if(winW >991){
		$(".main_menu li").hover(function(e) {
			$(this).children('a').toggleClass('active');
			$(this).children("ul").slideToggle(600, 'easeOutCirc');
		});
	}
	
	
	$("#navigation_button_for_mobile").click(function(e) {
		$(this).toggleClass('active');
		$("#header_menu").slideToggle(600, 'easeOutCirc');
		$(this).find(".fa-bars").toggle();
		$(this).find(".fa-arrows-alt").toggle();
	});
	
	/*gallary image toggling button*/
	$("#image_gallary_toggle").click(function(e) {
		$(this).toggleClass('active');
		$(".image_gallary_row").toggleClass('active');
	});
	
	
	$(".table_part").find(".information").mouseenter(function(e) {
		$(this).find(".hidden_information_box").fadeIn();
	});
	$(".table_part").mouseleave(function(e) {
		$(this).find(".hidden_information_box").fadeOut(1600);
	});
	$(".table_part").find(".information").click(function(e) {
		e.preventDefault();
	});
	
	
		//google map
		
		var myCenter=new google.maps.LatLng(40.640503, -74.0761392);
		
		function initialize()
		{
			var mapProp = {
			  center:myCenter,
			  zoom:15,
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
	$('.compare_option').find("a").click(function(e) {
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
	
	$('#content-wrapper').css('display','block');
	/*var controller = $.superscrollorama();*/
	var controller = $.superscrollorama({
		triggerAtCenter: true,
		reverse: false,
		enablePin:false
	})
	
	// individual element tween

	controller.addTween('#fly-it', TweenMax.from( $('#fly-it'), .25, {css:{right:'1000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animation_amenities_1', TweenMax.from( $('#animation_amenities_1'), 0.4, {css:{right:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_2', TweenMax.from( $('#animation_amenities_2'), 0.6, {css:{right:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_3', TweenMax.from( $('#animation_amenities_3'), 0.8, {css:{right:'2000px'}, ease:Quad.easeOutCirc}));
	
	controller.addTween('#animation_amenities_4', TweenMax.from( $('#animation_amenities_4'), 0.9, {css:{left:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_5', TweenMax.from( $('#animation_amenities_5'), 0.7, {css:{left:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_6', TweenMax.from( $('#animation_amenities_6'), 0.5, {css:{left:'2000px'}, ease:Quad.easeOutCirc}));
	
	controller.addTween('#animation_amenities_7', TweenMax.from( $('#animation_amenities_7'), .4, {css:{opacity: 0}}));
	controller.addTween('#animation_amenities_8', TweenMax.from( $('#animation_amenities_8'), .7, {css:{opacity: 0}}));
	controller.addTween('#animation_amenities_9', TweenMax.from( $('#animation_amenities_9'), 1, {css:{opacity: 0}}));
	
	controller.addTween('#animation_amenities_10', TweenMax.from( $('#animation_amenities_10'), 0.4, {css:{right:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_11', TweenMax.from( $('#animation_amenities_11'), 0.6, {css:{right:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_12', TweenMax.from( $('#animation_amenities_12'), 0.8, {css:{right:'2000px'}, ease:Quad.easeOutCirc}));
	
	controller.addTween('#animation_amenities_13', TweenMax.from( $('#animation_amenities_13'), 0.9, {css:{left:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_14', TweenMax.from( $('#animation_amenities_14'), 0.7, {css:{left:'2000px'}, ease:Quad.easeOutCirc}));
	controller.addTween('#animation_amenities_15', TweenMax.from( $('#animation_amenities_15'), 0.5, {css:{left:'2000px'}, ease:Quad.easeOutCirc}));
	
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
	
	
	/*new added on february 2015*/
	$(window).scroll(function(){
		if($(this).scrollTop()>winH){
			$(".top_bar").addClass('active');
			$("#first_div_detail").css('visibility','hidden');
			$("#header_background_video").css('visibility','hidden');
			$("#scrool_next").css('visibility','hidden');
		}
		else{
			$(".top_bar").removeClass('active');
			/*$("#first_div_detail").css('visibility','visible');*/
			$("#first_div_detail").css('visibility','visible');
			$("#header_background_video").css('visibility','visible');
			$("#scrool_next").css('visibility','visible');
		}
	});
	
});

//IE parallax effect controlling( smooth the verticle scroll in IE 11)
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


		