import { useCallback, useEffect, useReducer } from "react";

const initialState = {
  bookings: [],
  loading: true,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, loading: true, error: null };
    case "success":
      return { bookings: action.payload, loading: false, error: null };
    case "error":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

export function useBookings() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const loadBookings = useCallback(async () => {
    dispatch({ type: "loading" });

    try {
      const response = await fetch("/bookings.json");

      if (!response.ok) {
        throw new Error(`Unable to load bookings.json (${response.status})`);
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("bookings.json must contain an array of bookings.");
      }

      dispatch({ type: "success", payload: data });
    } catch (error) {
      dispatch({
        type: "error",
        payload: error instanceof Error ? error.message : "Unknown loading error",
      });
    }
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  return { ...state, retry: loadBookings };
}
