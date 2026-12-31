export default function Listing({ listingsdata }) {
  return (
    <div className="border border-neutral-200 bg-white hover:-translate-y-2 hover:border-neutral-300 hover:shadow-2xl transition duration-300">
      <img
        src={listingsdata.image}
        alt="Hyundai Solaris 2017 Engine"
        className="h-52 w-full object-cover"
        width={600}
        height={427}
      />

      <div className="p-5">
        <p className="text-2xl font-bold text-red-600">{listingsdata.price}</p>
        <h2 className="text-md font-semibold">{listingsdata.title}</h2>

        <ul className="my-4 space-y-2 text-sm text-gray-600">
          <li className="flex justify-between">
            Availability:
            <b className="text-green-600">{listingsdata.availability}</b>
          </li>
          <li className="flex justify-between">
            Condition: <b>{listingsdata.condition}</b>
          </li>
          <li className="flex justify-between">
            Delivery: <b>{listingsdata.delivery}</b>
          </li>
          <li className="flex justify-between">
            Warranty: <b>{listingsdata.warranty}</b>
          </li>
        </ul>

        <div className="grid grid-cols-2 gap-2 text-center text-sm font-semibold">
          <a
            href="https://wa.me/971500000000"
            className="rounded-lg bg-green-600 py-2 text-white transition duration-200 hover:shadow-lg hover:shadow-green-600/40 active:scale-95"
          >
            Whatsapp
          </a>
          <a
            href="tel:+971500000000"
            className="rounded-lg border border-blue-600 py-2 transition duration-200 hover:border-blue-600 focus-visible:text-white active:scale-95 hover:bg-blue-600 hover:text-white"
          >
            Click to Call
          </a>
        </div>
      </div>
    </div>
  );
}
