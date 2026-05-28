/*script written by Ariful Ahsan*/


// GLOBAL CLOSURE VARIABLES
    var w = $(window), d = $(document);

    // WINDOW HEIGHT + WIDTH VARS
    var winH = w.height(), winW = w.width();
	
$(document).ready(function(e) {
	
	/*$('#first_div_detail').flexVerticalCenter({ cssAttribute: 'margin-top' });*/
	
	$('#header_background_video').videoBG({
		position:"fixed",
		zIndex:90,
		mp4:'videos/video_header.mp4',
		ogv:'videos/video_header.ogv',
		webm:'videos/video_header.webm',
		poster:'videos/video_header.jpg'
	});
	
	/*smooth scrolling in webkit engine like firefox*/
	
	
    $("#top_bar_navigation_button").click(function(e) {
		e.preventDefault();
		e.stopPropagation();
		$(this).toggleClass('active');
		/*$(".top_bar").toggleClass('active');*/
		$(this).find(".icon-align-justify").toggle();
		$(this).find(".fa-times").toggle();
        $("#top_bar_navigation_menu").slideToggle(500);
/*		if(!$(".top_bar").hasClass('active')){
			$(".top_bar").toggleClass('active');
		}*/
    });
	
	$(window).scroll(function(){
		if($("body").hasClass('index')){
			if($(this).scrollTop()>winH){
				$(".top_bar, #top_bar_navigation_menu").addClass('active');
				$("#first_div_detail, #scroll_next, #scroll_next a #header_background_video, #title-line1 span, #title-line2, .bottom_area a").css('visibility','hidden');
				/*TweenMax.from( $("#signup_button"), 1.1, {css:{top:'-500px'}, ease:Quad.easeInOut});		*/
				/*TweenMax.to( $("#signup_button"), 0.7, {css:{top:'0px'}, ease:Quad.easeInOut});*/
				/*TweenMax.fromTo("#signup_button", 1.4, {top:'-500px', scale:0}, {top:'0px', scale:1, force3D:true, delay:0.3, ease: Circ.easeOut});	*/
			}
			else{
				/*$(".top_bar, #signup_button").removeClass('active');*/
				$(".top_bar, #top_bar_navigation_menu").removeClass('active');
				$("#first_div_detail, #scroll_next, #scroll_next a, #header_background_video, #title-line1 span, #title-line2, .bottom_area a").css('visibility','visible');
				/*TweenMax.to( $("#signup_button"), 1.5, {css:{top:'-500px'}, ease:Quad.easeInOut});*/
			}
		}
		if($("body").hasClass('pricing') || $("body").hasClass('kickstarter')){
			if($(this).scrollTop()>100){
				$(".top_bar, #top_bar_navigation_menu").addClass('active');
				/*$("#first_div_detail, #scroll_next, #scroll_next a #header_background_video, #title-line1 span, #title-line2, .bottom_area a").css('visibility','hidden');*/
				/*TweenMax.from( $("#signup_button"), 1.1, {css:{top:'-500px'}, ease:Quad.easeInOut});		*/
				/*TweenMax.to( $("#signup_button"), 0.7, {css:{top:'0px'}, ease:Quad.easeInOut});*/
				/*TweenMax.fromTo("#signup_button", 1.4, {top:'-500px', scale:0}, {top:'0px', scale:1, force3D:true, delay:0.3, ease: Circ.easeOut});	*/
			}
			else{
				/*$(".top_bar, #signup_button").removeClass('active');*/
				$(".top_bar, #top_bar_navigation_menu").removeClass('active');
				/*$("#first_div_detail, #scroll_next, #scroll_next a, #header_background_video, #title-line1 span, #title-line2, .bottom_area a").css('visibility','visible');*/
				/*TweenMax.to( $("#signup_button"), 1.5, {css:{top:'-500px'}, ease:Quad.easeInOut});*/
			}
		}
		
		if($(this).scrollTop()>300){
			$('.scrollUp, #signup_button').addClass('active');
		}else{
			$('.scrollUp, #signup_button').removeClass('active');
		}		
	});
	
	$('.scrollUp').click(function(e) {
	  $("html, body").animate({ scrollTop: 0 }, 600);
	  return false;
  });
  
  /*$("first_div_detail").height();*/
	  
	 /*$(".main_content_navigations li a ").click(function(e) {
        $(".detail_panel_tab").css('display','none');
		var id_target = $(this).attr("data-detailDiv");
		$("#" + id_target).css('display','block');
    });*/
	
	$("#top_bar_navigation_menu ul.first a").click(function(e) {
		$("#top_bar_navigation_menu a").removeClass('active');
		$(this).addClass('active');
		$("#attract_navigation_ul li, #dm_attract_navigation_ul li").removeClass('active');
		var tab_target = $(this).attr("data-clickid");
		var id_target = $(this).attr("data-detailDiv");
		$("#attract_navigation_ul a, #dm_attract_navigation_ul a").each(function(e) {
			if($(this).attr("data-detailDiv") == id_target )
			{
				$(this).parent('li').addClass('active');
			};
		});
		$("#attrat_capture_engage .tab-pane").removeClass('active')
		if($("#attrat_capture_engage .tab-pane").hasClass('in')){
			$("#attrat_capture_engage .tab-pane").removeClass('in');
		}
        $("#detail_panel1").find(".detail_panel_tab").css('display','none');
		
		$("#" + tab_target).addClass('active in');
		$("#" + id_target).css('display','block');
		
    });
	
	$("#top_bar_navigation_menu ul.second a").click(function(e) {
		$("#top_bar_navigation_menu a").removeClass('active');
		$(this).addClass('active');
		$("#lead_navigation_ul li, #dm_lead_navigation_ul li").removeClass('active');
		var tab_target = $(this).attr("data-clickid");
		var id_target = $(this).attr("data-detailDiv");
		$("#lead_navigation_ul a, #dm_lead_navigation_ul a").each(function(e) {
			if($(this).attr("data-detailDiv") == id_target )
			{
				$(this).parent('li').addClass('active');
			};
		});
		$("#lead_to_customer_management .tab-pane").removeClass('active')
		if($("#lead_to_customer_management .tab-pane").hasClass('in')){
			$("#lead_to_customer_management .tab-pane").removeClass('in');
		}
        $("#detail_panel2").find(".detail_panel_tab").css('display','none');
		
		$("#" + tab_target).addClass('active in');
		$("#" + id_target).css('display','block');
    });
	
	$("#top_bar_navigation_menu ul.third a").click(function(e) {
		$("#top_bar_navigation_menu a").removeClass('active');
		$(this).addClass('active');
		$("#analyticsMetrics ul li").removeClass('active');
		var tab_target = $(this).attr("data-clickid");
		$("#analyticsMetrics ul li a").each(function(e) {
			if($(this).attr("href") == "#"+tab_target )
			{
				$(this).parent('li').addClass('active');
			};
		});
		$("#analytics_detail_panel .tab-pane").removeClass('active out')
		/*if($("#analytics_detail_panel .tab-pane").hasClass('in')){
			$("#analytics_detail_panel .tab-pane").removeClass('in').addClass('out');
		}*/				
		$("#" + tab_target).addClass('active in');
    });
	
	
	$("#attract_navigation_ul li a").click(function(e) {
        $("#detail_panel1").find(".detail_panel_tab").css('display','none');
		var id_target = $(this).attr("data-detailDiv");
		$("#" + id_target).css('display','block');
		$("#dm_attract_navigation_ul li").removeClass('active');
		$("#dm_attract_navigation_ul a").each(function(e) {
			if($(this).attr("data-detailDiv") == id_target )
			{
				$(this).parent('li').addClass('active');
			};
		});
    });
	$("#lead_navigation_ul li a").click(function(e) {
        /*$("#detail_panel1 .detail_panel_tab").css('display','none');*/
		$("#detail_panel2").find(".detail_panel_tab").css('display','none');
		var id_target = $(this).attr("data-detailDiv");
		$("#" + id_target).css('display','block');
		$("#dm_lead_navigation_ul li").removeClass('active');
		$("#dm_lead_navigation_ul a").each(function(e) {
			if($(this).attr("data-detailDiv") == id_target )
			{
				$(this).parent('li').addClass('active');
			};
		});
    });
	/*for dedicated menu*/
	$("#dm_attract_navigation_ul > li > a").click(function(e) {
		e.preventDefault();
        $("#detail_panel1").find(".detail_panel_tab").css('display','none');
		var id_target = $(this).attr("data-detailDiv");
		$("#" + id_target).css('display','block');
		/*var dropdown_target = $(this).attr("data-dropdownSelect");
		$(".temporary_nav_drop1").css('display','none');
		$("#dd_drop_" + dropdown_target).css('display','block');*/
    });
	$("#dm_lead_navigation_ul > li > a ").click(function(e) {
		e.preventDefault();
		$("#detail_panel2").find(".detail_panel_tab").css('display','none');
		var id_target = $(this).attr("data-detailDiv");
		$("#" + id_target).css('display','block');
		/*var dropdown_target = $(this).attr("data-dropdownSelect");
		$(".temporary_nav_drop2").css('display','none');
		$("#dd_drop_" + dropdown_target).css('display','block');*/
    });
	
	$(".dedicated-menu .main_content_navigations > li").click(function(e) {
		e.stopPropagation();		
		$(".sub_navigation").slideUp();
		$(".dedicated-menu .main_content_navigations > li").removeClass('active');
		$(this).addClass('active');
		$(".dedicated-menu .main_content_navigations li a i").removeClass('active');
		$(this).find("a i").toggleClass('active');
		$(this).find(".sub_navigation").stop(true, false).slideToggle();
		}
			/*function(e) { $(this).find(".sub_navigation").stop().slideToggle(); }*/		
	);
	$(".sub_navigation a").click(function(e) {
		e.preventDefault();
		$(".sub_navigation a").removeClass('active');
		$(this).addClass('active');
		$(this).find("i").removeClass('active');
		var carousel_name = $(this).attr("data-carousel-name");
		var carousel_number =  $(this).attr("data-carousel-number");
		$("#" + carousel_name).find(".item").removeClass('active');
		$("#" + carousel_name).find(".item" + carousel_number).addClass('active');
		$("#" + carousel_name).find(".carousel-indicators li").removeClass('active');
		$("#" + carousel_name).find(".carousel-indicators li:nth-child(" + carousel_number + ")").addClass('active');		
	});
	
	$(".dropdown_navigation").click(function(e) {
		e.stopPropagation();		
		$(this).toggleClass('active');
		$(this).find("a i").toggleClass('active');
		$(this).find(".sub_navigation").stop(true, false).slideToggle();
	});	
	
	$("body").click(function(e){
		/*top menu*/
		$("#top_bar_navigation_button").removeClass('active');
		$("#top_bar_navigation_button").find(".fa-times").hide();
		$("#top_bar_navigation_button").find(".icon-align-justify").show();
		$("#top_bar_navigation_menu").slideUp(500);
		/*dedicated menu*/
		$(".dedicated-menu .main_content_navigations li a i").removeClass('active');
		$('.dedicated-menu .main_content_navigations .sub_navigation:visible').slideUp();
		$(".dropdown_navigation, .dropdown_navigation a i").removeClass('active');
		$('.dropdown_navigation .sub_navigation:visible').slideUp();
	});
			
			/*$(this).find(".sub_navigation").stop(true, true).slideToggle();*/
			/*$(this).find(".sub_navigation").stop().slideToggle({queue: false});
			$(this).find(".sub_navigation").stop().slideToggle({queue: false});*/
		/*$(this).find(".sub_navigation").slideToggle();*/
	/*});*/
	
	
	/*stop default prevented behaviar for some anchor*/
	
	
	
	/*$("body.not('#top_header') ").click(function(e) {
        $("#top_bar_navigation_menu").slideUp(500);
    });*/
	
	/*dropdown navigation in small device less than 992 px*/
	
	$(".attract_navigation").click(function(e) {
		e.preventDefault();
		$(this).find(".fa-bars").toggle();
		$(this).find(".fa-times").toggle();
        $(this).siblings(".main_content_navigations").slideToggle();
    });
	
	$(".lead_navigation").click(function(e) {
		e.preventDefault();
		$(this).find(".fa-bars").toggle();
		$(this).find(".fa-times").toggle();
        $(this).siblings(".main_content_navigations").slideToggle();
    });

	/*custom dropdown*/
	function DropDown(el) {
		this.dd = el;
		this.placeholder = this.dd.children('span');
		this.opts = this.dd.find('ul.dropdown > li');
		this.val = '';
		this.index = -1;
		this.initEvents();
	}
	DropDown.prototype = {
		initEvents : function() {
			var obj = this;

			obj.dd.on('click', function(event){
				$(this).toggleClass('active');
				return false;
			});

			obj.opts.on('click',function(){
				var opt = $(this);
				obj.val = opt.text();
				obj.index = opt.index();
				obj.placeholder.text(obj.val);
			});
		},
		getValue : function() {
			return this.val;
		},
		getIndex : function() {
			return this.index;
		}
	}

	$(function() {

		var dd = new DropDown( $('#dd_drop_1') );
		var dd = new DropDown( $('#dd_drop_2') );
		var dd = new DropDown( $('#dd_drop_3') );
		var dd = new DropDown( $('#dd_drop_4') );
		var dd = new DropDown( $('#dd_drop_5') );
		var dd = new DropDown( $('#dd_drop_6') );
		var dd = new DropDown( $('#dd_drop_7') );
		var dd = new DropDown( $('#dd_drop_8') );
		var dd = new DropDown( $('#dd_drop_9') );
		var dd = new DropDown( $('#dd_drop_10') );
		var dd = new DropDown( $('#dd_drop_11') );
		var dd = new DropDown( $('#dd_drop_12') );
		var dd = new DropDown( $('#dd_drop_13') );
		
		/*dedicated menu addition*/
		var dd = new DropDown( $('#dd_drop_14') );
		var dd = new DropDown( $('#dd_drop_15') );
		
		var dd = new DropDown( $('#dd_drop_21') );
		var dd = new DropDown( $('#dd_drop_22') );
		var dd = new DropDown( $('#dd_drop_23') );
		var dd = new DropDown( $('#dd_drop_24') );
		var dd = new DropDown( $('#dd_drop_25') );
		var dd = new DropDown( $('#dd_drop_26') );
		var dd = new DropDown( $('#dd_drop_27') );
		
		var dd = new DropDown( $('#dd_drop_28') );
		var dd = new DropDown( $('#dd_drop_29') );
		var dd = new DropDown( $('#dd_drop_30') );
		var dd = new DropDown( $('#dd_drop_31') );
		var dd = new DropDown( $('#dd_drop_32') );
		var dd = new DropDown( $('#dd_drop_33') );

		$(document).click(function() {
			// all dropdowns
			$('.wrapper-dropdown').removeClass('active');
		});

	});
	
	/*suger crm pop up*/
	$('.popup-opener').magnificPopup({
	  type:'inline',
	  midClick: true // Allow opening popup on middle mouse click. Always set it to true if you don't provide alternative source in href.
	});
	/*$(".popup").dialog({
            modal: false,
            autoOpen: false
        });

        $('.popup-opener').each(function() {
            $(this).click(function() {
                target = $(this).attr('href');
                $(target).dialog("open");
                w = $(target).children('.screenshot').children('img').width() + 36,
                        $(target).dialog("option", "width", w);
                return false;
            })
        });

        $('.popup').click(function(event) {
            event.stopPropagation();
        });

        $('body').click(function(event) {
            $(".popup").dialog('close')
        });
		
		 target = $(this).attr('href');
		  $(target).dialog("open");
		  w = $(target).children('.screenshot').children('img').width() + 36,
			$(target).dialog("option", "width", w);
		  return false;*/
	
	
	/*dedicated-menu controlling*/
	/*$("#detail_panel1").hover(function(e) {
        $("#dedicated-menu-1").slideToggle();
    });*/
	
	
	/*calling jquery match height*/
	$('.match_height_1').matchHeight();
	$('.match_height_2').matchHeight();
	$('.match_height_3').matchHeight();
	
	/*var parentHeight = $('#analyticsMetrics').outerHeight();
	var childHeight = $('.analyticsMetricsMiddleArea').outerHeight();
	$('#analyticsMetrics').css('padding-top', (parentHeight - childHeight) / 2);*/
	
	
	
	
	if(winW > 997){
	  var lead_navigation_ul = $("#lead_navigation_ul").height();
		$("#wrapper_ul_lead_to_customer, #wrapper_ul_lead_to_customer container").height(lead_navigation_ul);
		$("#wrapper_ul_lead_to_customer .container").height(lead_navigation_ul);
	}
	
	/*local scroll for smooth scrolling like animation*/
	$('#scroll_next').localScroll({
		duration:1000,
		easing: 'easeOutCirc',
		offset: { top: 0 },
	});
	
	$('.pricing .bottom_area').localScroll({
		duration:1000,
		easing: 'easeOutCirc',
		offset: { top: -20 },
	});
	
	$(".go_to_detail_panel").localScroll({
		duration:600,
		easing: 'easeOutCirc',
		offset: { top: -60 },
	});
	$(".top_bar_navigation_menu ul.first").localScroll({
		duration:1500,
		easing: 'easeOutCirc',
		offset: { top: -30 },
	});
	$(".top_bar_navigation_menu ul.second").localScroll({
		duration:1650,
		easing: 'easeOutCirc',
		offset: { top: 120 },
	});
	$(".top_bar_navigation_menu ul.third").localScroll({
		duration:1800,
		easing: 'easeOutCirc',
		offset: { top: 10 },
	});
	
	/*pricing page*/
	$('.pricing #bottom_link_1').localScroll({
		duration:1000,
		easing: 'easeOutCirc',
		offset: { top: 0 },
	});
	
	
	/*gallery slideshow modal*/
	$("#gallary_image_show_model .modal-dialog").width(winW);
	$("#gallary_image_show_model .modal-dialog").height(winH);
	/*.css('height',"auto");*/
	
	$(".analytical_detail_division").click(function(e) {
		e.preventDefault();
		var activeSlide = $(this).attr('data-img-active');
		/*$(".carousel-indicators").children('li').attr();*/
		$('#carousel-in-modal .carousel-inner').children('.'+activeSlide).addClass('active');
		$('.carousel').carousel({interval: 5000});
    });
	$("#view_marketing_slideshow").click(function(e) {
		e.preventDefault();
		$('#carousel-in-modal .carousel-inner').children('.item1').addClass('active');
		$('.carousel').carousel({interval: 5000});
	});
	
	
	/*The code is rewrited with css*/
	/*// Find all YouTube videos
	  var $allVideos = $("iframe"),
	  
		  // The element that is fluid width
		  $fluidEl = $("body");
	  
	  // Figure out and save aspect ratio for each video
	  $allVideos.each(function() {
	  
		$(this)
		  .data('aspectRatio', this.height / this.width)
	  
		  // and remove the hard coded width/height
		  .removeAttr('height')
		  .removeAttr('width');
	  
	  });
	  
	  // When the window is resized
	  $(window).resize(function() {
	  
		var newWidth = $fluidEl.width();
	  
		// Resize all videos according to their own aspect ratio
		$allVideos.each(function() {
	  
		  var $el = $(this);
		  /*$el
			.width(newWidth)
			.height(newWidth * $el.data('aspectRatio'));*/
	/*	$el
			.width(newWidth*0.8)
			.height(newWidth * 0.5625 * 0.8);
	  
		});
	  
	  // Kick off one resize to fix all videos on page load
	  }).resize();*/
	  
	  
	
	
	
	/*$('#analytics_detail_panel').find("a").click(function(e) {
		$('#gallary_image_show_model img').attr('src', $(this).attr('data-img-url'));
	});*/
	/*$('.carousel').carousel({interval: 15000});*/
	
	/*parallax effect with superscrollorama*/
	
	/*parallax moving effect on view in browser*/
	$('body').css('visibility','visible');
	
	$(".animation_in_view").css('display','none');
	$(".animation_in_view").css('display','block');
	
	/*$(".middle_area h2").lettering();*/
	/*$('#title-line1').lettering();
	$('#title-line2').lettering();*/
	/*TweenMax.staggerFrom("#title-line1 span", 1, {scale:0.3, opacity:0, delay:0.5, top:-30, ease:Elastic.easeOut, force3D:true}, 0.2);*/
	/*TweenMax.from("#title-line1", 0.6, {opacity:0.8, delay:0.1, left:-500});*/
	/*TweenMax.staggerFrom("#title-line2 span", 0.3, {scale:0.3, opacity:0, delay:0.2, bottom: -30, ease:Elastic.easeOut, force3D:true}, 0.2);*/
	/*TweenMax.staggerFromTo( $demoText.find("span"), 0.2, {autoAlpha:0}, {autoAlpha:1}, 0.1 );*/
	
	/*var splitPhrase = new SplitText("#raining-text", {type: "chars"});
	var tl = new TimelineLite({delay:0.5});
	tl.set(splitPhrase.chars, {bottom: 250});
	tl.staggerTo(splitPhrase.chars, 2, {bottom: 5, ease: Bounce.easeOut}, 0.02);*/
	
	/*(new TimelineLite({onComplete:initScrollAnimations}))
				.from( $('#title-line1 span'), .4, {delay: 1, css:{right:'1000px'}, ease:Back.easeOut})
				.from( $('#title-line2'), .4, {css:{top:'1000px',opacity:'0'}, ease:Expo.easeOut});*/
				
				
	
	var revController =$.superscrollorama({
		triggerAtCenter: false,
		reverse: true,
		enablePin:false
	});
	
	var controller = $.superscrollorama({
		triggerAtCenter: true,
		reverse: false,
		enablePin:false
	});
	/*controller.addTween("#top_header",TweenMax.staggerFromTo( $demoText.find("span"), 0.2, {autoAlpha:0}, {autoAlpha:1}, 0.1 ));*/
	
	/*important*/
	/*revController.addTween('#detail_panel1', TweenMax.from( $('#dedicated-menu-1'), 0.4, {css:{top:'-400px', opacity:0, scale:0.5}, ease:Quad.easeOut, delay:1.1}));
	revController.addTween('#detail_panel2', TweenMax.from( $('#dedicated-menu-2'), 0.4, {css:{top:'-400px', opacity:0, scale:0.5}, ease:Quad.easeOut}));*/
	
	/*controller.addTween('#attrat_capture_engage', TweenMax.from( $("#signup_button"), 1.1, {css:{top:'-500px'}, ease:Quad.easeInOut}));*/
	
	controller.addTween('#lead_to_customer_management', TweenMax.from( $('#lead_to_customer_management > h2'), 0.4, {css:{scale:'0.4', opacity: '0'}, ease:Quad.easeOut}));
	
	controller.addTween('#animate_col_1', TweenMax.from( $('#animate_col_1'), 0.4, {css:{right:'2000px'}, ease:Quad.easeOut}));
	controller.addTween('#animate_col_1', TweenMax.from( $('#animate_col_2'), 0.65, {css:{right:'2000px'}, ease:Quad.easeOutBounce}));
	controller.addTween('#animate_col_1', TweenMax.from( $('#animate_col_3'), 0.9, {css:{right:'2000px'}, ease:Quad.easeOutBounce}));
	controller.addTween('#animate_col_1', TweenMax.from( $('#animate_col_4'), 1.15, {css:{right:'2000px'}, ease:Quad.easeOut}));
	
	controller.addTween('#animate_col_5', TweenMax.from( $('#animate_col_5'), 0.4, {css:{right:'2000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_5', TweenMax.from( $('#animate_col_6'), 0.65, {css:{right:'2000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_5', TweenMax.from( $('#animate_col_7'), 0.9, {css:{right:'2000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_5', TweenMax.from( $('#animate_col_8'), 1.15, {css:{right:'2000px'}, ease:Quad.easeInOut}));
	
	controller.addTween('#animate_col_9', TweenMax.from( $('#animate_col_9'), 0.4, {css:{right:'2000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_10', TweenMax.from( $('#animate_col_10'), 0.6, {css:{right:'2000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_11', TweenMax.from( $('#animate_col_11'), 0.8, {css:{right:'2000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_12', TweenMax.from( $('#animate_col_12'), 1, {css:{right:'2000px'}, ease:Quad.easeInOut}));	
	controller.addTween('#animate_col_13', TweenMax.from( $('#animate_col_13'), 0.4, {css:{left:'2000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_14', TweenMax.from( $('#animate_col_14'), 0.6, {css:{left:'2000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_15', TweenMax.from( $('#animate_col_15'), 0.8, {css:{left:'2000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_16', TweenMax.from( $("#animate_col_16"), 1, {css:{left:'2000px'}, ease:Quad.easeInOut}));
	
	controller.addTween('#animate_col_17', TweenMax.from( $('#animate_col_17'), 0.8, {css:{right:'1000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_18', TweenMax.from( $('#animate_col_18'), 0.8, {css:{right:'1000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_19', TweenMax.from( $('#animate_col_19'), 0.8, {css:{left:'1000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_20', TweenMax.from( $("#animate_col_20"), 1, {css:{left:'1000px'}, ease:Quad.easeInOut}));
	
	controller.addTween('#animate_col_21', TweenMax.from( $('#animate_col_21'), 0.8, {css:{right:'1000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_22', TweenMax.from( $('#animate_col_22'), 0.8, {css:{right:'1000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_23', TweenMax.from( $('#animate_col_23'), 0.8, {css:{left:'1000px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_col_24', TweenMax.from( $("#animate_col_24"), 1, {css:{left:'1000px'}, ease:Quad.easeInOut}));
	
	controller.addTween('#animate_analytics_detail_col_1', TweenMax.from( $("#animate_analytics_detail_col_1"), 0.3, {css:{right:'1800px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_analytics_detail_col_2', TweenMax.from( $("#animate_analytics_detail_col_2"), 0.6, {css:{right:'1800px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_analytics_detail_col_3', TweenMax.from( $("#animate_analytics_detail_col_3"), 0.9, {css:{right:'1800px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_analytics_detail_col_4', TweenMax.from( $("#animate_analytics_detail_col_4"), 0.3, {css:{left:'1800px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_analytics_detail_col_5', TweenMax.from( $("#animate_analytics_detail_col_5"), 0.9, {css:{left:'1800px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_analytics_detail_col_6', TweenMax.from( $("#animate_analytics_detail_col_6"), 0.9, {css:{left:'1800px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_analytics_detail_col_7', TweenMax.from( $("#animate_analytics_detail_col_7"), 0.3, {css:{right:'1800px'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_analytics_detail_col_8', TweenMax.from( $("#animate_analytics_detail_col_8"), 0.3, {css:{scale:'0'}, ease:Quad.easeInOut}));
	controller.addTween('#animate_analytics_detail_col_9', TweenMax.from( $("#animate_analytics_detail_col_9"), 0.9, {css:{left:'1800px'}, ease:Quad.easeInOut}));
	
	
	
	
		
		
		/*modal width and height*/
		
		$("#video_modal .modal-dialog, #video_modal .modal-dialog video").width(winW);
		$("#video_modal, #video_modal .modal-dialog").height(winH);
		$("#video_modal .modal-dialog video").innerHeight(winH);
		
		$(".play_video").click(function(e) {
			$(".video_laptop_view").css('display','none');
            var id_target = $(this).attr("data-video-id");
			$("#" + id_target).css('display','block');
        });
		
		
	
		/*controlling height for item in bootstrap carousel*/
		/*setCarouselHeight('#carousel-in-landing_pages_and_forms');
		setCarouselHeight('#carousel-in-email-marketing');*/

		/*function setCarouselHeight(id)
		{
			var slideHeight = [];
			$(id+' .item').each(function()
			{
				// add all slide heights to an array
				slideHeight.push($(this).height());
			});*/
	
			// find the tallest item
			/*max = Math.max.apply(null, slideHeight);*/
	
			// set the slide's height
			/*$(id+' .item').each(function()
			{	
				var realH = $(this).height();
				if(realH < max){
					var realN = max-realH;	
					$(this).css('marginTop',realN*.5+'px');
					$(this).css('marginBottom',realN*.5+'px');
				}
			});
		};*/
		
		
		/*pricing page hovering*/
		
		$(".p_choose li").hover(function(e) {
			$(this).next("li").find("a").toggleClass('border-adjust');
		});
		
		$("#email_pricing_choose li a").click(function(e) {
			e.preventDefault();
			if(!$(this).hasClass("quote_open")){
				/*$(".email_p_box").fadeIn();
				$("#email_marketer_form").fadeOut();*/
				$("#email_marketer_form").fadeOut(400, function(){
					$(".email_p_box").fadeIn(900);
				});
			}
			
			/*$(".p_choose li a").removeClass('active border-adjust');
			$(this).parent('li').prev("li").find("a").addClass('border-adjust');*/
			$("#email_pricing_choose li a").removeClass('active')
			$(this).toggleClass('active');
			var monthly = $(this).attr("data-month");
			var one_time = $(this).attr("data-flex");
			/*var fromselect = $('#e_calculated_monthly_price').html();*/
			/*alert(fromselect);*/
			$('#e_calculated_monthly_price').countTo({
				from:  179,
				to: monthly,
				speed: 1500,
			});
			$('#e_calculated_ot_price').countTo({
				from: 269,
				to: one_time,
				speed: 1500,
			});
		});
		$("#pro_pricing_choose li a").click(function(e) {
			e.preventDefault();
			if(!$(this).hasClass("quote_open")){
				/*$("#pro_marketer_form").fadeOut(10);
				$(".pro_p_box").fadeIn(300);	*/	
				$("#pro_marketer_form").fadeOut(400, function(){
					$(".pro_p_box").fadeIn(900);
				});		
			}
			/*$(".p_choose li a").removeClass('active border-adjust');
			$(this).parent('li').prev("li").find("a").addClass('border-adjust');*/
			$("#pro_pricing_choose li a").removeClass('active');
			$(this).toggleClass('active');
			var month = $(this).attr("data-month");
			var quarter = $(this).attr("data-quarter");
			var year = $(this).attr("data-year");
			/*var fromselect = $('#e_calculated_monthly_price').html();*/
			/*alert(fromselect);*/
			$('#p_calculated_monthly_price').countTo({
				from:  229,
				to: month,
				speed: 1500,
			});
			$('#p_calculated_quarter_price').countTo({
				from: 492,
				to: quarter,
				speed: 1500,
			});
			$('#p_calculated_yearly_price').countTo({
				from: 1968,
				to: year,
				speed: 1500,
			});
		});
		
		$("#email_pricing_choose li a.quote_open").click(function(e) {
			$(".email_p_box").fadeOut(400, function(){
				$("#email_marketer_form").fadeIn(900);
			});
			/*$("#email_marketer_form").fadeIn();*/
		});
		$("#pro_pricing_choose li a.quote_open").click(function(e) {
			$(".pro_p_box").fadeOut(400, function(){
				$("#pro_marketer_form").fadeIn(900);
			});
		});
		
		
		
	
}); /*end document.ready*/

/*$(window).load(function(e) {
    $('#first_div_detail').addClass('show');
});*/

$(window).resize(function(e) {	
	
	if(winW > 997){
	  var lead_navigation_ul = $("#lead_navigation_ul").height();
	  $("#wrapper_ul_lead_to_customer").height(lead_navigation_ul);
	  $("#wrapper_ul_lead_to_customer .container").height(lead_navigation_ul);
	}
});