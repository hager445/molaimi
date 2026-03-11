// src/contexts/BookingProvider.jsx

import { createContext, useReducer, useState } from "react";

export const BookingContext = createContext();

const initialState = {
  teacherId: null,
  teacherName: "",
  date: "",
  time: "",
  packageName: "",
  lessonsPerWeek: 0,
  notes: "",
  confirmed: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_TEACHER":
      return {
        ...state,
        teacherId: action.payload.id,
        teacherName: action.payload.name,
      };

    case "SET_TIME":
      return {
        ...state,
        date: action.payload.date,
        time: action.payload.time,
      };

    case "SET_PACKAGE":
      return {
        ...state,
        packageName: action.payload.packageName,
        lessonsPerWeek: action.payload.lessonsPerWeek,
      };

    case "SET_NOTES":
      return {
        ...state,
        notes: action.payload,
      };

    case "CONFIRM_BOOKING":
      return {
        ...state,
        confirmed: true,
      };

    case "RESET_BOOKING":
      return initialState;

    default:
      return state;
  }
}

export default function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [tC, setTc] = useState();
  return (
    <BookingContext.Provider value={{ booking: state, dispatch, tC, setTc }}>
      {children}
    </BookingContext.Provider>
  );
}
