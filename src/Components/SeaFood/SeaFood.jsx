import CategoryPage from "../CategoryPage/CategoryPage";
import BgSeafood from "../../assets/seafood-banner.jpg";

const SeaFood = () => {
  return (
    <div>
      <CategoryPage
        title="Meat & SeaFood"
        bgImage={BgSeafood}
        categories={["SeaFood", "Meat"]}
      />
    </div>
  );
};

export default SeaFood;
