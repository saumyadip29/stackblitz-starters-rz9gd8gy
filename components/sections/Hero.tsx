export default function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden">
              {/* Background Image */}
                    <img
                            src="https://picsum.photos/1920/1080?grayscale"
                                    alt="Hero"
                                            className="absolute inset-0 h-full w-full object-cover"
                                                  />

                                                        {/* Dark Overlay */}
                                                              <div className="absolute inset-0 bg-black/60" />

                                                                    {/* Content */}
                                                                          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
                                                                                  <p className="mb-4 uppercase tracking-[0.4em] text-sm text-yellow-500">
                                                                                            Street & Documentary Photography
                                                                                                    </p>

                                                                                                            <h1 className="mb-6 text-5xl font-bold md:text-7xl">
                                                                                                                      SAUMYADIP
                                                                                                                                <br />
                                                                                                                                          BHOWMICK
                                                                                                                                                  </h1>

                                                                                                                                                          <p className="mb-8 max-w-2xl text-gray-300">
                                                                                                                                                                    Capturing everyday stories, fleeting moments, and the soul of the
                                                                                                                                                                              streets through photography.
                                                                                                                                                                                      </p>

                                                                                                                                                                                              <button className="rounded-full border border-yellow-500 px-8 py-3 text-sm uppercase tracking-wider transition hover:bg-yellow-500 hover:text-black">
                                                                                                                                                                                                        Explore Portfolio
                                                                                                                                                                                                                </button>
                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                          </section>
                                                                                                                                                                                                                            );
                                                                                                                                                                                                                            }
}