import CardPizza from "./CardPizza";
import Header from "./header";
import espanola from "./assets/española.jpg";
import pepperoni from "./assets/peperoni.jpg";
import napolitana from "./assets/napolitana.jpg";

const Home = () => {
  return (
    <>
      <Header />
      <div
        className="totalcardpizza"
        style={{ display: "flex", justifyContent: "space-around" }}
      >
       <CardPizza/>
      </div>
    </>
  );
};

export default Home

