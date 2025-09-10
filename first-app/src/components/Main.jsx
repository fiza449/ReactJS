import React from "react";
export default function Main(props){
	console.log(props)
	return(
		<article>
			<div className="main-image-container">
				<img src={props.img.src} alt={props.img.alt} className="main-image" />
			</div>
			<div>
				<img src="/src/marker.png" alt="marker" />
				<span>{props.country}</span>
				<a href={props.Map}>View on Google Map</a>
				<h2>{props.title}</h2>
				<h6>{props.date}</h6>
				<p>{props.info}</p>
			</div>
		</article>	
	)
}
