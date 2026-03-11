import Filter from "../../../ui/Filter";
import { Outlet, useParams } from "react-router-dom";
import FilterProvider from "../../../contexts/FilterProvider";
import SelectedClass from "./SelectedClass";

export default function SelectTutor() {
  const params = useParams();
  console.log(params); // paste what this prints

  return (
    <>
      <FilterProvider>
        <Filter />
        <SelectedClass totalClass={params.total_class} />
      </FilterProvider>
    </>
  );
}
