const Hero = () => {
  return (
    <section className="w-full bg-linear-to-b from-gray-100 to-gray-300 px-4 pb-10 pt-3 font-sans">
      <h1 className="mb-4 text-center text-2xl lg:text-4xl md:text-3xl font-medium text-black">
        Auto Spare Parts for Sale in UAE
      </h1>

      <div className="mx-auto max-w-6xl flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-center">
        {/* Search card */}
        <form className="w-full max-w-md rounded border-2 border-[#e57124] bg-white px-4 pb-4 pt-4 shadow-lg">
          <p className="text-center text-sm text-black">100% FREE</p>
          <strong className="mb-4 text-center text-2xl font-bold text-[#e57124]">
            Search Your Part Here
          </strong>

          <div className="flex flex-col gap-4">
            {/* Make */}
            <div className="relative">
              <select
                aria-label="Make"
                className="h-12 w-full appearance-none rounded border-2 border-gray-300 bg-gray-200 px-2 pr-10 text-base font-medium text-black focus:outline-none"
              >
                <option>Abarth</option>
                <option>Acura</option>
                <option>Audi</option>
                <option>BMW</option>
                <option>Toyota</option>
              </select>
              <svg
                className="pointer-events-none absolute right-3 top-1/2 h-3 w-3 -translate-y-1/2 text-gray-500"
                viewBox="0 0 10 10"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M1 3h8L5 7z" />
              </svg>
            </div>

            {/* Model */}
            <div className="relative">
              <select
                aria-label="Model"
                className="h-12 w-full appearance-none rounded border-2 border-gray-300 bg-gray-200 px-2 pr-10 text-base font-medium text-black focus:outline-none"
              >
                <option>500-595-695</option>
                <option>124 Spider</option>
                <option>Punto</option>
              </select>
              <svg
                className="pointer-events-none absolute right-3 top-1/2 h-3 w-3 -translate-y-1/2 text-gray-500"
                viewBox="0 0 10 10"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M1 3h8L5 7z" />
              </svg>
            </div>

            {/* Year */}
            <div className="relative">
              <select
                aria-label="Year"
                className="h-12 w-full appearance-none rounded border-2 border-gray-300 bg-gray-200 px-2 pr-10 text-base font-medium text-black focus:outline-none"
              >
                <option>2026</option>
                <option>2025</option>
                <option>2024</option>
                <option>2023</option>
                <option>2022</option>
                <option>2021</option>
                <option>2020</option>
              </select>
              <svg
                className="pointer-events-none absolute right-3 top-1/2 h-3 w-3 -translate-y-1/2 text-gray-500"
                viewBox="0 0 10 10"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M1 3h8L5 7z" />
              </svg>
            </div>

            {/* Add another part */}
            <input
              type="text"
              placeholder="+ Add another part"
              className="h-12 w-full rounded border-2 border-gray-300 bg-gray-200 px-2 text-base text-black placeholder-gray-500 focus:outline-none"
            />
          </div>

          {/* Condition */}
          <fieldset className="mt-4 border-0 p-0">
            <legend className="mb-2 p-0 text-base font-bold text-black">
              Condition Required ?
            </legend>
            <div className="flex items-center gap-2">
              <label className="flex h-7 cursor-pointer items-center gap-1 rounded-full bg-gray-100 px-2 pr-4 text-xs font-semibold text-black">
                <input
                  type="radio"
                  name="condition"
                  value="used"
                  className="m-0 h-3 w-3 accent-orange-700"
                />
                Used
              </label>
              <label className="flex h-7 cursor-pointer items-center gap-1 rounded-full bg-gray-100 px-2 pr-4 text-xs font-semibold text-black">
                <input
                  type="radio"
                  name="condition"
                  value="new"
                  className="m-0 h-3 w-3 accent-orange-700"
                />
                New
              </label>
              <label className="flex h-7 cursor-pointer items-center gap-1 rounded-full bg-gray-100 px-2 pr-4 text-xs font-semibold text-black">
                <input
                  type="radio"
                  name="condition"
                  value="any"
                  className="m-0 h-3 w-3 accent-orange-700"
                />
                Doesn't matter
              </label>
            </div>
          </fieldset>

          <button
            type="submit"
            className="mt-4 h-12 w-full rounded-full bg-[#e57124] text-xl font-medium text-white hover:bg-[#cf631b] focus:outline-none"
          >
            Find My Part
          </button>
        </form>

        {/* Hero visual */}
        <div className="relative h-96 w-full max-w-xl lg:mt-16">
          <img
            src="https://www.thepartfinder.ae/assets/theme/pf-main/images/banner/parts/p-parts-uae.webp"
            alt="Car surrounded by assorted auto spare parts"
            className="h-full w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
