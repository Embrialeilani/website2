import Image from "next/image";

export default function Home() {
  return (
 <div>
    <main className="bg-white text-black font-sans">
      {/* Header */}
      <header className="py-6 px-10 flex justify-between items-center border-b border-green-800">
        <h1 className="text-orange-400 text-2xl font-bold">Embria Leilani </h1>
        <nav className="space-x-6 text-bold font-semibold uppercase tracking-wider hidden md:inline">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Service</a>
          <a href="#">Portfolio</a>
          <a href="#">Contact</a>
        </nav>
        <button className="md:hidden absolute right-10 top- w-10">
          <img src="img/Hamburger.png" alt=""></img>
        </button>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between px-20 py-20">
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold">
            I am a <span className="text-orange-400">Embria Leilani .S</span><br/>
            <span className="text-orange-400">Web</span> |
          </h2>
          <p className="mt-4 text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            eget consectetur lorem.
          </p>
          <button className="mt-6 bg-orange-400 text-white px-6 py-2 rounded font-semibold">
            Contact Me
          </button>
        </div>
        <div className="md:w-1/2 md:ml-20">
        <img src="img/All role.png" alt="" width={100} height={100} className="w-100 h-100 rounded-full object-cover"></img>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="flex md:flex-row flex-col px-10 py-10 bg-orange-100 justify-center text-center">
        <div className="md:w-1/2 w-full">
        <img src="img/komputer.png" alt="" width={100} height={100} className="md:w-100 md:h-100 w-full rounded-full object-cover"></img>
        </div>
        <div className="md:w-1/2 text-center md:text-left">
        <h3 className="text-2xl font-bold mb-4">
          My Real Life is Up to You? I am a <span className="text-orange-400">WordPress Developer</span>
        </h3>
        <p className="max-w-xl mx-auto text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente sed repudiandae nostrum vitae est at 
          reprehenderit modi perferendis minima placeat laudantium sequi tempora dolorum cum repellat, eos, cupiditate doloremque possimus.
        </p> 
        <div className="Flex space-x-5">
          <button className="mt-6 bg-orange-400 text-white px-6 py-2 rounded">Portofolio</button>
          <button className="mt-6 bg-orange-400 text-white px-6 py-2 rounded">Hire Me</button>
        </div>
        </div>
      </section>
      <section className="bg-orange-100 text-orange-400 py-10">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-white border-3 border-0range-600 p-8 rounded-2xl shadow-lg">
            <div>
              <h3 className="text-xl font-semibold mb-4">Contact Now</h3>
              <p className="text-gray-600 mb-2">Machachessecake@gmail.com</p>
              <p className="text-gray-600">+62577889922</p>
            </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4">Adress</h3>
            <p className="text-gray-600">Jl. Strawberry, Jawa Timur, Indonesia</p>
          </div>
          </div>
        </div>
      </section>
    
      {/* Services Section */}
      <section id="services" className="px-20 py-10 bg-white text-center">
          <h3 className="text-2xl font-bold mb-4">
          Our <span className="text-orange-400">Service</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-left">
          <div>
            <h4 className="text-black font-bold text-lg mb-2">Web & Inside Apps</h4>
            <p className="text-gray-600">Membuat aplikasi berbasis web & desktop untuk kebutuhan bisnis kamu.</p>
          </div>
          <div>
            <h4 className="text-black font-bold text-lg mb-2">Web & Mobile Apps</h4>
            <p className="text-gray-600">Membangun aplikasi cross-platform dengan performa tinggi.</p>
          </div>
          <div>
            <h4 className="text-black font-bold text-lg mb-2">SEO Marketing</h4>
            <p className="text-gray-600">Optimasi SEO agar website kamu mudah ditemukan di Google.</p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="flex px-10 py-20 text-center bg-orange-100">
        <div className="md:w-1/2 text-center md:text-left">
        <h3 className="text-2xl font-bold mb-4">
          Some History Of My Life <span className="text-orange-400">2008-2025</span>
        </h3>
        <p className="max-w-xl mx-auto text-gray-600">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus
          leo nec ornare diam. Sed commodo nibh ante.
        </p>
        <div className="mt-8 flex items-center justify-center">
          <img src="img/fotoku.png" alt="bia" width={50} height={50} className="rounded-full" />
          <span className="ml-4">Deks Of Birth — 27 April 2008</span>
        </div>
        <button className="mt-6 bg-orange-400 text-white px-6 py-2 rounded">
          My Profession
        </button>
      </div>
      <div className="md:w:1/2 max-w-2xl mx-auto text-gray-600 text-left space-y-4">
          <p><strong>1980:</strong> Born in Dhaka, Bangladesh</p>
          <p><strong>1995:</strong> Started learning web design</p>
          <p><strong>2008:</strong> Became full-time WordPress Developer</p>
          <p><strong>2019:</strong> Reached 100+ projects milestone</p>
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-8 md:px-16 py-12 flex flex-col md:flex-row items-center justify-between bg-white">
        <h3 className="text-xl font-semibold mb-4 md:mb-0 text-black-900">Newsletter</h3>
        <div className="flex w-full md:w-1/2">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-grow px-4 py-2 rounded-l bg-orange-100 text-black placeholder-gray-400 focus:outline-none"
          />
          <button className="px-5 py-2 bg-orange-400 text-white font-semibold rounded-r hover:bg-orange-400 transition">
            Subscribe
          </button>
        </div>
      </section>
  
      {/* Footer */}
      <footer className="text-center py-6 bg-orange-400 border-t border-orange-400">
        <p className="text-sm text-white">© 2025 Ashadul Islam. All rights reserved.</p>
      </footer>
    </main>
 </div>
  );
}
