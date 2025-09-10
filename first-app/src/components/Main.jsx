import React from "react";
export default function Main(props){
	return(
		<article>
			<div className="main-image-container">
				<img src={props.img.src} alt={props.img.alt} className="main-image" />
			</div>
			<div>
				<img src="/src/marker.png" alt="marker" />
				<span>{props.country}</span>
				<a href={props.googleMapLink}>View on Google Map</a>
				<h2>{props.names}</h2>
				<h6>{props.date}</h6>
				<p>{props.about}</p>
			</div>
		</article>	
	)
}
