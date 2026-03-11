import { createContext, useReducer, useState, useEffect } from "react";

export const FilterContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case "setField":
      return { ...state, [action.field]: action.payload };
    default:
      return state;
  }
}

const initialFilterValues = { name: "", gender: "", timing: "" };
export default function FilterProvider({ children }) {
  const teachersData = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }];
  const itemsPerPage = 3;

  const [currentItems, setCurrentItems] = useState(() =>
    teachersData.slice(0, itemsPerPage),
  );
  const [filterValues, dispatch] = useReducer(reducer, initialFilterValues);

  // Filter runs on currentItems (paginated slice), not full data
  const newFilteredArray = currentItems.filter((item) => {
    const matchName = filterValues.name
      ? item.name?.toLowerCase().includes(filterValues.name.toLowerCase())
      : true;
    const matchGender = filterValues.gender
      ? item.gender === filterValues.gender
      : true;
    const matchTiming = filterValues.timing
      ? item.timing === filterValues.timing
      : true;

    return matchName && matchGender && matchTiming;
  });

  return (
    <FilterContext.Provider
      value={{
        filterValues,
        dispatch,
        newFilteredArray,
        currentItems,
        setCurrentItems,
        itemsPerPage,
        teachersData,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}
