$(document).ready(function(e) {
    $(".our_team_member ul li a").click(function(e) {
        e.preventDefault();
		$(".our_team_member ul li a").removeClass('active');
		$(this).addClass('active');
		var id_target = $(this).attr("data-detail-id");
		$(".our_team_member_detail div").slideUp();
		$("#" + id_target).slideDown();
		/*$(".our_team_member_detail div").fadeOut();
		$("#" + id_target).fadeIn();*/
    });
	
	
	var myCenter=new google.maps.LatLng(33.798935, -118.006296);
	
	function initialize(){
		var mapProp = {
			center:myCenter,
			zoom:17,
			disableDefaultUI:true, 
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