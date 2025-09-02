import Header from "../components/Header";
import CardPizza from "../components/CardPizza";
import { pizzas } from "./pizzas";

const Home = () => {
  return (
    <div className="container mt-4">
      {/* Header */}
      <Header />

      {/* Sección de Pizzas */}
      <h2 className="my-4">Nuestras Pizzas</h2>
      <div className="row">
        {pizzas.map((pizza) => (
          <div className="col-md-4 mb-3" key={pizza.id}>
            <CardPizza
              name={pizza.name}
              price={pizza.price}
              ingredients={pizza.ingredients}
              img={pizza.img}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;