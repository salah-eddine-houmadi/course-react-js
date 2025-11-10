export default function Fruit({ fruits }) {
  const displayFruits = () => {
    return fruits.map((fruit, index) => <li key={index}>{fruit}</li>);
  };

  return (
    <>
      <h1 className="h1">Fruits :</h1>
      <ul>{displayFruits()}</ul>
    </>
  );
}
