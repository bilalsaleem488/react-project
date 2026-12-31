import { useEffect, useState } from "react";
import Listing from "./Listing";
import { getListingsApi } from "../api/Api";

const Listings = () => {
  const [listings, setListings] = useState([]);
  useEffect(() => {}, [
    getListingsApi().then((response) => {
      console.log("Listings api response is", response);
      return setListings(response.data);
    }),
  ]);
  return (
    <section className="listings">
      <h2 className="text-center text-3xl font-medium">Discover the Best Prices on Auto Spare Parts for Sale</h2>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 p-4 sm:grid-cols-2 lg:grid-cols-4 ">
        {listings.map((listing) => (
          <Listing key={listing.id} listingsdata={listing} />
        ))}
      </div>
    </section>
  );
};

export default Listings;
