export default function Listing() {
  return (
    <div className="max-w-xs overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <img src="/engine.jpg" alt="Hyundai Solaris 2017 Engine" className="h-52 w-full object-cover" />

      <div className="p-5">
        <p className="text-2xl font-bold text-red-600">AED 4,500</p>
        <h2 className="text-lg font-semibold">Hyundai Solaris 2017 Engine</h2>

        <ul className="my-4 space-y-2 text-sm text-gray-600">
          <li className="flex justify-between">Availability: <b className="text-green-600">In Stock</b></li>
          <li className="flex justify-between">Condition: <b>Used</b></li>
          <li className="flex justify-between">Delivery: <b>Available</b></li>
          <li className="flex justify-between">Warranty: <b>Ask Supplier</b></li>
        </ul>

        <div className="grid grid-cols-2 gap-2 text-center text-sm font-semibold">
          <a href="https://wa.me/971500000000" className="rounded-lg bg-green-600 py-2 text-white transition hover:scale-105 hover:bg-green-700">
            Whatsapp
          </a>
          <a href="tel:+971500000000" className="rounded-lg border border-gray-300 py-2 transition hover:scale-105 hover:bg-gray-900 hover:text-white">
            Click to Call
          </a>
        </div>
      </div>
    </div>
  );
}
