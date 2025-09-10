import React from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import MountFuji from '/src/mountainfuji.jpeg'
import SydneyOpera from '/src/sydneyopera.jpeg'
import Geiranger from '/src/geiranger.jpg'
import data from "/src/Data.js"

export default function App(){
	const AllData = data.map((EachInfo) => {
		return(
			<Main
				key={EachInfo.id}
				entry = {EachInfo}
			/>
		)
	})
	return(
		<>
			<Header />
			{AllData}
		</>

	)
}