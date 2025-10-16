import React from "react";

const Home = () => {
  return (
    <section
      className="py-20 md:py-32 text-white relative overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(circle at top right,
            rgba(13, 141, 190, 0.95) 0%,
            rgba(13, 141, 190, 0.95) 46%,
            rgba(22, 153, 204, 0.95) 46%,
            rgba(22, 153, 204, 0.95) 49%,
            rgba(31, 166, 217, 0.95) 49%,
            rgba(31, 166, 217, 0.95) 52%,
            rgba(40, 178, 231, 0.95) 52%,
            rgba(40, 178, 231, 0.95) 54%,
            rgba(49, 190, 244, 0.95) 54%,
            rgba(49, 190, 244, 0.95) 100%
          ),
          url('https://static.wixstatic.com/media/84770f_c660539f21de4a5ca7e9f006beb92ef3~mv2.jpg/v1/fill/w_1530,h_748,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/84770f_c660539f21de4a5ca7e9f006beb92ef3~mv2.jpg')
        `,
        backgroundSize: "cover",
        backgroundPosition: "top right",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <p className="inline-block px-3 py-1 text-sm font-medium border border-white/80 rounded-full mb-6 backdrop-blur-sm bg-white/10">
              Creative Ideas That Inspire Growth
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-Poppins font-extrabold leading-tight mb-6 text-white drop-shadow-lg">
              World's Best Creative Agency Team
            </h1>
            <p className="text-lg mb-10 max-w-lg text-white/90">
              World's best creative agency team — crafting legendary brands
              through bold ideas, strategic genius, and flawless execution that
              dominates the global stage.
            </p>
            <div className="flex items-center space-x-6">
              <button className="px-8 py-3 text-lg font-semibold bg-white text-blue-700 rounded-md shadow-lg hover:bg-gray-100 transition duration-300">
                Get Started
              </button>
              <button className="flex items-center space-x-2 text-lg font-semibold text-white hover:text-gray-100 transition duration-300">
                <div
                  className="w-6 h-6 rounded-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://example.com/your-image.jpg')`,
                    border: "2px solid white",
                    boxShadow: "0 0 5px rgba(0,0,0,0.3)",
                  }}
                ></div>
                <span>Watch Demo</span>
              </button>
            </div>
          </div>
          <div className="hidden lg:block"></div>
        </div>
      </div>
    </section>
  );
};

export default Home;
