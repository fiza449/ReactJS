export default function Recipe(props) {
  return (
    <main>
      <div className="AllRecipes">
        <div className="Recipe-image">
          <img src={props.img.src} className="main-image" alt={props.img.alt} />
        </div>

        <div className="Recipe-info">
          <h2>{props.title}</h2>

          <h3>Ingredients</h3>
          <ul>
            {props.ingredients && props.ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h4>Instructions</h4>
          <p>{props.instructions}</p>
        </div>
      </div>
    </main>
  );
}
