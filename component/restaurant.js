import { useEffect, useState } from "react";
import Restcard from "./restcard";

export default function Restaurant() {
  const [restdata, setRestdata] = useState([]);

  useEffect(() => {
    async function fetchdata() {
      const swiggyapi =
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
      const proxy = "https://api.allorigins.win/raw?url="; // or any working proxy

      try {
        const response = await fetch(`${proxy}${encodeURIComponent(swiggyapi)}`);
        const json = await response.json();
        console.log("Full Swiggy list response:", json);

        // Find the restaurant list card
        const cards = json?.data?.cards || [];
        let restaurantList = [];

        for (const c of cards) {
          const maybeRestaurants = c?.card?.card?.gridElements?.infoWithStyle?.restaurants;
          if (maybeRestaurants && Array.isArray(maybeRestaurants)) {
            restaurantList = maybeRestaurants;
            break;
          }
        }

        setRestdata(restaurantList);
      } catch (error) {
        console.error("Error fetching restaurant list:", error);
      }
    }

    fetchdata();
  }, []);

  return (
    <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-15">
      {restdata.length > 0 ? (
        restdata.map((element) => (
          <Restcard key={element.info.id} element={element} />
        ))
      ) : (
        <p className="w-full text-center">Loading restaurants...</p>
      )}
    </div>
  );
}


