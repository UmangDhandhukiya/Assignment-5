"use client";

import Card from "@/_components/Card";
import Loading from "@/_components/Loading";
import { store } from "@/appStore/store";
import { setUsers } from "@/appStore/userSlice";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

/**
 * Renders the main Home component, fetching and displaying a list of user cards.
 * Parameters: None.
 * This component demonstrates fetching data using React Query and synchronizing that server state with a Redux store.
 */
export default function Home() {
  //----------------old method-------------------------

  // const [userDetails, setUserDetails] = useState([]);

  const userDetails = useSelector((state) => state.users);
  const dispatch = useDispatch();

  // async function apiCall() {
  //   const respons = await fetch("https://jsonplaceholder.typicode.com/users");
  //   const data = await respons.json();
  //   dispatch(setUsers(data));
  // }

  // useEffect(() => {
  //   apiCall();
  // }, []);

  const apiCall = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("Network response was not ok");
    return res.json();
  };

  // Use React Query
  const { data, isLoading, isError } = useQuery({
    queryKey: ["users"],
    queryFn: apiCall,
  });

  useEffect(() => {
    if (data) {
      dispatch(setUsers(data));
    }
  }, [data, dispatch]);

  if (userDetails.length === 0) {
    return <Loading />;
  }

  return (
    <>
      {userDetails.map((user) => (
        <div key={user.id}>
          <Card user={user} />
        </div>
      ))}
    </>
  );
}
