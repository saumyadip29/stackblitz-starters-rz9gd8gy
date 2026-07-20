export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-md text-white z-50">
              <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
                      <h1 className="text-xl font-bold tracking-widest">
                                SAUMYADIP
                                        </h1>

                                                <ul className="hidden md:flex gap-8 text-sm uppercase tracking-wider">
                                                          <li className="hover:text-yellow-400 cursor-pointer">Portfolio</li>
                                                                    <li className="hover:text-yellow-400 cursor-pointer">Stories</li>
                                                                              <li className="hover:text-yellow-400 cursor-pointer">About</li>
                                                                                        <li className="hover:text-yellow-400 cursor-pointer">Workshops</li>
                                                                                                  <li className="hover:text-yellow-400 cursor-pointer">Contact</li>
                                                                                                          </ul>

                                                                                                                  <button className="md:hidden text-2xl">
                                                                                                                            ☰
                                                                                                                                    </button>
                                                                                                                                          </div>
                                                                                                                                              </nav>
                                                                                                                                                );
                                                                                                                                                }
}