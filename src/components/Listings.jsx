import { useEffect, useState } from "react";
import Listing from "./Listing";
import { getListingsApi } from "../api/Api";

const Listings = () => {
  const [listings, setListings] = useState([]);
  useEffect(() => {
    getListingsApi().then((response) => {
      return setListings(response.data);
    });
  }, []);
  return (
    <section className="listings mx-auto grid max-w-6xl py-10">
      <h2 className="text-center font-medium pb-3 text-2xl md:text-3xl lg:text-4xl">
        Discover the Best Prices on Auto Spare Parts for Sale
      </h2>
      <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2 lg:grid-cols-4 md:grid-cols-3 ">
        {listings.map((listing) => (
          <Listing key={listing.id} listingsdata={listing} />
        ))}
      </div>
    </section>
  );
};

export default Listings;
