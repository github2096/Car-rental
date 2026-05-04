import React from "react";

export const About = () => {
  return (
    <div className="bg-white text-gray-800 px-0">
      {/* Banner Image */}
      <div className="mb-12 flex justify-center">
        <div className="w-full overflow-hidden shadow-2xl">
          <img
            src="/b3.jpg"
            alt="ASK Car Rental Banner"
            className="w-full h-40 sm:h-40 md:h-90 lg:h-[525px] xl:h-[550px] object-fill object-center"
          />
        </div>
      </div>


      {/* About Us Content */}
      <div className="max-w-5xl mx-auto space-y-10 px-4">
        {/* About Section */}
        <section>
          <h2 className="text-3xl font-bold text-indigo-700 mb-8">About Ask Car Rental</h2>
          <p className="text-lg leading-relaxed">
            Ask Car Rental is a Pune-based cab booking service dedicated to providing safe,
            reliable and affordable travel across Maharashtra and beyond. Whether it’s
            an airport transfer, corporate travel or a family trip, we ensure comfort,
            punctuality and a smooth booking experience every time. Our fleet ranges
            from sedans to luxury buses, driven by trained professionals who prioritize
            your safety and satisfaction.
          </p>
        </section>

        {/* Mission */}
        <section>
          <h3 className="text-2xl font-semibold text-green-700 mb-2">Our Mission</h3>
          <p className="text-base leading-relaxed">
            To redefine the local cab travel experience by combining technology,
            professionalism and trust. We strive to provide high-quality
            transportation services that are affordable, efficient and customer-focused.
          </p>
        </section>

        {/* Vision */}
        <section>
          <h3 className="text-2xl font-semibold text-green-700 mb-2">Our Vision</h3>
          <p className="text-base leading-relaxed">
            To become Maharashtra’s most trusted cab service brand by offering a seamless
            ride experience that connects people, cities, and opportunities — safely and
            responsibly.
          </p>
        </section>

        {/* Founder's Note */}
        <section className="bg-gray-100 p-6 mb-5 rounded-lg border-l-4 border-indigo-600 shadow-md">
          <h4 className="text-xl font-bold text-indigo-700 mb-3">A Word From the Founder</h4>
          <p className="italic">
            "Ask Car Rental started with a simple goal — to provide every passenger with a safe
            and dignified travel experience. As someone who values punctuality and
            professionalism, I wanted to create a service where quality speaks louder than
            advertisements. Every journey matters to us and that’s why we’re trusted by hundreds of
            happy customers across Pune and Mumbai."
          </p>
          <p className="mt-4 font-semibold">— Founder, Ask Car Rental</p>
        </section>
      </div>
    </div>
  );
};

export default About;
