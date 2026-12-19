import { Link } from "react-router-dom";

const Content = () => {
  return (
    <main className="bg-white text-slate-700 container">
      <header className="py-10 text-center sm:py-16 w-full">
        <h1 className="text-3xl font-bold text-black sm:text-4xl">
          Why We Are the Best Partfinder<sup>®</sup> for You
        </h1>
      </header>

      <article className="space-y-5 py-8 text-base leading-relaxed sm:py-12 sm:text-lg">
        <p>
          Finding a part for your car or van is an extremely hassling and pricey
          process, which can end up being a nasty piece of work that you don't
          want to do especially when you are in any of the GCC states and its
          exhausting hot summer. We really understand that! That's the reason
          we're here as we know the game with our own 40 years' experience in
          the field of car spare parts. We know it's not always the case that
          you know about which part to buy and from where. That's the main
          reason for our presence in the GCC and the UAE market and we'd be keen
          on introducing ourselves.
        </p>

        <h2 className="pt-6 text-2xl font-bold text-slate-900 sm:text-3xl">
          Who We Are
        </h2>
        <p>
          The job we do and how we operate everything is really simple. You need
          a part and you search it through our website. We, then carry your
          message to the sellers and tell them you need a part for your car.
          Then, the focus switches on to the sellers who'll get in touch with
          you quickly and let you know about the part in detail. You choose the
          part, select the seller to purchase the part from and hey-ho! The deal
          is sealed and you'll soon get your hands on the part you desire. But,
          you need to keep one thing in mind. We're not just any other company
          who's just come into this parts business. We've been doing this for
          over 40 years. 40 years! Can you believe that? We have the experience
          and the knowledge required to find the ideal part for your car. The
          whole process is ultra-simple. All you need to do is:
        </p>

        <ol className="list-decimal space-y-2 pl-6">
          <li>Select your car.</li>
          <li>Choose what kind of part you want.</li>
          <li>Fill in the contact details to get quotes.</li>
          <li>Get free quotes from the part suppliers.</li>
        </ol>

        <p>
          And one more thing! We will never share your details with anyone.
          Never! If you find the price and still choose not to buy the part,
          it's OK, you won't be obliged to purchase it. You can back off anytime
          you want.
        </p>

        <h2 className="pt-6 text-2xl font-bold text-slate-900 sm:text-3xl">
          Our Origin Story
        </h2>
        <p>
          The reason we work in the automotive industry is that we've been in
          the same place as you have. We've got a hands-on experience of being
          instructed to pay a lot of money for simple parts who're not worth the
          fuss of paying so much, let's be clear about it. That's no good. And
          it's really unfortunate to visit so many different part sellers and
          still coming back home empty-handed. So, it was 40 years ago when we
          realized that the world, this world that we live in could be connected
          in a way so that part-seeking people would be connected with people
          who sell parts at a bargain price, to say the least. Partfinder
          <sup>®</sup> is not something that's popped up from nowhere. We've
          been there, done that, that too for a long, long time.
        </p>

        <h2 className="pt-6 text-2xl font-bold text-slate-900 sm:text-3xl">
          Some Trust Dust
        </h2>
        <p>
          We know purchasing parts online is a very risky thing, trust us we do.
          But, here's the twist. All suppliers who sell parts are approved by
          Partfinder<sup>®</sup> already. Yeah, you heard that right! No seller
          on our portal can sell any parts without our permission and approval.
          We're not just any other portal who connects suppliers with possible
          clients. We are an established business whose been doing this for a
          long time. It's very weird to see cars and vans in salvage yards
          considering only one or two parts of them don't work while the
          remaining parts are in outstanding shape, and ready to be recycled.
          The sellers we work with know what they're doing and they recycle
          parts with perfection to use them for sale.
        </p>
        <p>
          The portal is designed to be very user-friendly. After all, it has
          been made for you so that you can find the best deal for yourself. Are
          you ready?{" "}
          <Link
            to="/"
            className="inline-block font-bold text-blue-700 uppercase"
          >
            Find a Part
          </Link>
        </p>
      </article>
    </main>
  );
};

export default Content;
