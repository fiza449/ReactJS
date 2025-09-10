import Spaghetti from '/src/Sphagetti.jpg'
import Pancakes from '/src/Pancake.jpg'
import Cake from '/src/cake.jpg'
import Pasta from '/src/pasta.jpg'
const recipes = [
	{
		id: 1,
		img: {
			src: Spaghetti,
			alt:"Spaghetti Image"	
		},
		title: "Spaghetti Agilo e Olio",
		ingredients: ["Spaghetti", "Garlic", "Olive oil", "Chili flakes", "Parsley", "Salt"],
		instructions: "Boil pasta. Sauté garlic in olive oil, add chili flakes, then toss pasta with sauce and parsley."
	},
	{
		id: 2,
		img: {
			src:Pancakes,
			alt:"Pancakes Image"
		},
		 title: "Pancakes",
    	ingredients: ["Flour", "Milk", "Eggs", "Sugar", "Baking powder", "Salt"],
    	instructions: "Mix dry and wet ingredients separately, then combine. Cook batter on a hot pan until golden."
	},
	{
    	id: 3,
		img:{
			src:Cake,
			alt:"Cake Image"
		},
  		title: "Chocolate Cake",
  		ingredients: ["Flour", "Sugar", "Cocoa Powder", "Eggs", "Butter", "Baking Powder", "Milk"],
  		instructions: "Mix dry ingredients together. Add eggs, melted butter, and milk. Pour into a greased pan and bake at 180°C (350°F) for 30–35 minutes."
  	},
	{
		id: 4,
		img:{
			src: Pasta,
			alt:"Pasta Image"
		},
  		title: "Pasta Alfredo",
  		ingredients: ["Pasta", "Butter", "Garlic", "Cream", "Parmesan Cheese", "Salt", "Pepper"],
  		instructions: "Cook pasta until al dente. In a pan, melt butter, sauté garlic, add cream and parmesan. Mix pasta into the sauce and season with salt and pepper."
	}
]

export default recipes;