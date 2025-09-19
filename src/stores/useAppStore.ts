import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { createRecipeSlice, RecipeSliceType } from "./slices/recipeSlice";
import {
  createNotificationSlice,
  NotificationSliceType,
} from "./slices/notificationSlice";
import {
  FavoritesSliceType,
  createFavoritesSlice,
} from "./slices/favoritesSlice";

export const useAppStore = create<
  RecipeSliceType & FavoritesSliceType & NotificationSliceType
>()(
  devtools((...a) => ({
    ...createRecipeSlice(...a),
    ...createFavoritesSlice(...a),
    ...createNotificationSlice(...a),
  }))
);
