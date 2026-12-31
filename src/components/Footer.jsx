const Footer = () => {
  return (
    <footer className="w-full bg-[#353b43] text-[#d9dbde]">
      <div className="mx-auto max-w-6xl grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <img
            src={
              "https://www.thepartfinder.ae/assets/website/pf-uae/images/logo-footer.webp"
            }
            alt="Partfinder UAE"
            className="h-12.5 "
          />
          <p className="mt-4 max-w-70 text-sm italic leading-5.5 text-white">
            Partfinder<sup>®</sup> is an officially registered UAE trademark
            (Class 35). The only authentic and official Partfinder<sup>®</sup>{" "}
            UAE website is thepartfinder.ae. Any similarly named websites are
            not affiliated.
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-[#f26b2a]">Part Condition</h3>
          <ul className="mt-5 space-y-2.5 text-sm font-medium leading-5">
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                Used Car Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                New Car Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                Reconditioned Car Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                Aftermarket Car Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                Genuine Car Parts
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-base font-bold text-[#f26b2a]">Vehicle Origin</h3>
          <ul className="mt-5 space-y-2.5 text-sm font-medium leading-5">
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                Japanese Car Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                German Car Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                American Car Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                Korean Car Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                British Car Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                European Car Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                Chinese Car Parts
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-base font-bold text-[#f26b2a]">
            Vehicle Segment
          </h3>
          <ul className="mt-5 space-y-2.5 text-sm font-medium leading-5">
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                Sports/Exotic Car Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                Luxury Car Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                Performance Car Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                SUV/4x4 Spare Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                Truck Spare Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                EV Car Parts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#f26b2a]">
                Hybrid Car Parts
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
