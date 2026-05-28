$(document).ready(function(e) {
	/*$(".our_services_area").find('a').hover(function(e) {
		$(this).find('i').toggleClass('shadow');
		$(this).find('h3').toggleClass('hover_color_of_blue');
		$(this).find('h4').toggleClass('hover_color_of_blue');
	});*/
	$("#toggle_button").click(function(e) {
		$("#main_navigation_menu").slideToggle();
	});
	$('.carousel').carousel();
	$(".what_we_do .icon_seo_service").addClass('shadow');
	
	
	$(".what_we_do .icon_seo_service").addClass('mouseover_top_move');
	$("#cross_menu").click(function(e) {
		$("#main_navigation_menu").slideUp();
	});
	
	$(".our_services_area").find('a').mouseover(function(e) {
		$(this).find('i').addClass('shadow');
		$(this).find('h3').addClass('hover_color_of_blue');
		$(this).find('h4').addClass('hover_color_of_blue');
		$(this).find('i').addClass('mouseover_top_move');
	});
	$(".our_services_area").find('a').mouseout(function(e) {
		$(this).find('i').removeClass('shadow');
		$(this).find('h3').removeClass('hover_color_of_blue');
		$(this).find('h4').removeClass('hover_color_of_blue');
		$(this).find('i').removeClass('mouseover_top_move');
	});	
/*	$(".our_services_area").find('a').hover(
			function(){
			 $(this).find('i').filter(':not(:animated)').animate({
			     marginTop:'-13px'
			  },'fast');
			// This only fires if the row is not undergoing an animation when you mouseover it
			},
			function() {
			 $(this).find('i').animate({
			     marginTop:'0px'
			  },'fast');
	});*/
	$(".portfolio").find('a').hover(function(e) {
		$(this).find('i').toggleClass('shadow');
		$(this).find('i').toggleClass('border_color_change');
		$(this).find('h4').toggleClass('hover_color_of_blue');
	});
	$(".portfolio").find('a').hover(
			function(){
			 $(this).find('i').filter(':not(:animated)').animate({
			    top:'-20px'
			  },'fast');
			// This only fires if the row is not undergoing an animation when you mouseover it
			},
			function() {
			 $(this).find('i').animate({
			     top:'0px'
			  },'fast');
	});
	$('.what_we_do a').click(function(event){
		$(this).unbind('mouseout');
		$(".what_we_do a i").removeClass('shadow');
		$(".what_we_do a i").removeClass('mouseover_top_move');
		$(".what_we_do a h4").removeClass('hover_color_of_blue');
		$(this).find('i').addClass('mouseover_top_move');		 
		$(this).find('i').addClass('shadow');
		$(this).find('h3').addClass('hover_color_of_blue');
		$(this).find('h4').addClass('hover_color_of_blue');       
	   	 var link = $(this).attr('href');
	    	$(".detail_what_i_do").hide(); 
		//$(link).slideToggle(500);
		  $(link).fadeIn(400);
	});
	
	$(".portfolio_page_area a").mouseover(function(e) {
		$(this).find("img").css('opacity',1);
		$(this).find("p:last-child").css('color','#025AB5');
	});
	$(".portfolio_page_area a").mouseout(function(e) {
		$(this).find("img").css('opacity',0.7);
		$(this).find("p:last-child").css('color','#5498C9');
	});
	
	//google map
/*var myCenter=new google.maps.LatLng(30.033360,31.015535‏);*/
var myCenter=new google.maps.LatLng(51.508742,-0.120850);

function initialize()
{
var mapProp = {
  center:myCenter,
  zoom:5,
  mapTypeId:google.maps.MapTypeId.ROADMAP
  };

var map=new google.maps.Map(document.getElementById("googleMap"),mapProp);

var marker=new google.maps.Marker({
  position:myCenter,
  });

marker.setMap(map);
}

google.maps.event.addDomListener(window, 'load', initialize);

google.maps.event.addDomListener(window, 'load', initialize);


});