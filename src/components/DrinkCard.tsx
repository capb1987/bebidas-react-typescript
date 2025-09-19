import { useAppStore } from "../stores/useAppStore";
import { Drink } from "../types";

type DrinkCardProps = {
  drink: Drink;
};
export default function DrinkCard({ drink }: DrinkCardProps) {
  const selectRecipe = useAppStore((state) => state.selectRecipe);
  return (
    <div className="border shadow-lg hover:bg-orange-200 transition-colors duration-500">
      <div className="overflow-hidden">
        <img
          className="hover:scale-120 transition-transform hover:rotate-2"
          src={drink.strDrinkThumb}
          alt={`imagen de ${drink.strDrink}`}
        />
      </div>

      <div className="p-5">
        <h2 className="text-2xl truncate font-black">{drink.strDrink}</h2>
        <button
          className="bg-orange-400 hover:bg-orange-500 mt-5 w-full p-3 font-bold text-white transition-colors duration-300 ease-in-out text-lg uppercase"
          onClick={() => selectRecipe(drink.idDrink)}
        >
          Ver Receta
        </button>
      </div>
    </div>
  );
}
