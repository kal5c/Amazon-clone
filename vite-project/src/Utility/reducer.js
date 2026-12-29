import { Type } from "./action.type.js";

export const initialState = {
  basket: [],
  user: null,
};

export const reducer = (state, action) => {
  switch (action.type) {
    // Add product to basket
    case Type.ADD_TO_BASKET: {
      const existingItem = state.basket.find(
        (item) => String(item.id) === String(action.item.id),
      );

      if (existingItem) {
        return {
          ...state,
          basket: state.basket.map((item) =>
            String(item.id) === String(action.item.id)
              ? { ...item, amount: (item.amount || 1) + 1 }
              : item,
          ),
        };
      }

      return {
        ...state,
        basket: [...state.basket, { ...action.item, amount: 1 }],
      };
    }

    // Remove one product or decrease its quantity
    case Type.REMOVE_FROM_BASKET: {
      const id = String(action.id ?? action.item?.id);
      const existingItem = state.basket.find((item) => String(item.id) === id);

      if (!existingItem) {
        return state;
      }

      if ((existingItem.amount || 1) > 1) {
        return {
          ...state,
          basket: state.basket.map((item) =>
            String(item.id) === id
              ? { ...item, amount: item.amount - 1 }
              : item,
          ),
        };
      }

      return {
        ...state,
        basket: state.basket.filter((item) => String(item.id) !== id),
      };
    }

    // Clear the basket after payment
    case Type.EMPTY_BASKET:
      return {
        ...state,
        basket: [],
      };

    // Save signed-in user
    case Type.SET_USER:
      return {
        ...state,
        user: action.user,
      };

    default:
      return state;
  }
};
