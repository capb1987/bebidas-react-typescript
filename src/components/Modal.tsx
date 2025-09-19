import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Fragment } from "react";
import { useAppStore } from "../stores/useAppStore";
import { Recipe } from "../types";

export default function Modal() {
  const modal = useAppStore((state) => state.modal);
  const closeModal = useAppStore((state) => state.closeModal);
  const selectedRecipe = useAppStore((state) => state.selectedRecipe);
  const handleClickFavorite = useAppStore((state) => state.handleClickFavorite);
  const favoriteExists = useAppStore((state) => state.favoriteExists);

  const renderingIngredients = () => {
    const ingredients: JSX.Element[] = [];
    for (let i = 1; i <= 6; i++) {
      const ingredient = selectedRecipe[`strIngredient${i}` as keyof Recipe];
      const measure = selectedRecipe[`strMeasure${i}` as keyof Recipe];

      if (ingredient && measure) {
        ingredients.push(
          <li key={i} className="text-base md:text-lg font-normal">
            {ingredient} {measure}
          </li>
        );
      }
    }
    return ingredients;
  };
  return (
    <>
      <Transition appear show={modal} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-10"
          onClose={() => {
            closeModal();
          }}
        >
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-70" />
          </TransitionChild>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <TransitionChild
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <DialogPanel className="relative transform overflow-hidden rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl md:max-w-xl  sm:p-6">
                  <DialogTitle
                    as="h3"
                    className="text-gray-900 text-3xl md:text-4xl font-extrabold my-5 text-center"
                  >
                    {selectedRecipe.strDrink}
                  </DialogTitle>
                  <DialogTitle
                    as="h3"
                    className="text-gray-900 text-xl text-center md:text-left lg:text-2xl font-extrabold my-5"
                  >
                    Ingredientes y Cantidades
                  </DialogTitle>
                  <img
                    className="mx-auto w-2/3 sm:w-1/2 md:w-[220px] my-5"
                    src={selectedRecipe.strDrinkThumb}
                    alt={selectedRecipe.strDrink}
                  />
                  <DialogTitle
                    as="h3"
                    className="text-gray-900 text-xl md:text-2xl font-extrabold my-5"
                  >
                    Instrucciones
                  </DialogTitle>

                  {renderingIngredients()}

                  <p className="text-base md:text-lg">
                    {selectedRecipe.strInstructions}
                  </p>

                  <div className="mt-5 flex justify-between gap-4 flex-col md:flex-row">
                    <button
                      type="button"
                      className="w-full rounded bg-gray-600 text-white shadow hover:bg-gray-500 transition-colors duration-300 font-bold uppercase p-3"
                      onClick={closeModal}
                    >
                      Cerrar
                    </button>
                    <button
                      type="button"
                      className={`w-full rounded ${
                        favoriteExists(selectedRecipe.idDrink)
                          ? "bg-red-600 hover:bg-red-500"
                          : "bg-orange-600 hover:bg-orange-500"
                      } text-white shadow ransition-colors duration-300 font-bold uppercase p-3`}
                      onClick={() => {
                        handleClickFavorite(selectedRecipe);
                      }}
                    >
                      {favoriteExists(selectedRecipe.idDrink)
                        ? "Eliminar Favorito"
                        : "Agregar a Favoritos"}
                    </button>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
