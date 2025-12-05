import { useState } from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="p-6 bg-white shadow w-full">
  <div className="flex justify-center w-full">
    <nav className="flex space-x-14">
      <a href="#home" className="hover:text-blue-500">Home</a>
      <a href="#videos" className="hover:text-blue-500">Videos</a>
      <a href="#about" className="hover:text-blue-500">About</a>
      <a href="#contact" className="hover:text-blue-500">Contact</a>
    </nav>
  </div>
</header>


      {/* HERO SECTION */}
      <section id="home" className="text-center py-20 bg-gradient-to-r from-blue-100 to-purple-100">
        <h2 className="text-4xl font-bold mb-4">Welcome to My Biology Learning Website</h2>
        <p className="text-lg max-w-xl mx-auto">
          Explore simplified biology lessons, diagrams, and videos to help you understand concepts easily.
        </p>
        <a href="https://youtube.com" target="_blank" className="mt-6 inline-block bg-blue-600 text-white px-6 py-3 rounded-xl shadow hover:bg-blue-700">Visit My YouTube Channel</a>
      </section>

      {/* VIDEOS SECTION */}
      <section id="videos" className="p-10">
        <h2 className="text-3xl font-bold mb-6 text-center">Latest Videos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded-xl shadow">
            <iframe className="w-full rounded-xl" height="200" src="https://www.youtube.com/embed/VIDEO_ID" allowFullScreen></iframe>
            <h3 className="mt-3 font-semibold">Video Title 1</h3>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <iframe className="w-full rounded-xl" height="200" src="https://www.youtube.com/embed/VIDEO_ID" allowFullScreen></iframe>
            <h3 className="mt-3 font-semibold">Video Title 2</h3>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <iframe className="w-full rounded-xl" height="200" src="https://www.youtube.com/embed/VIDEO_ID" allowFullScreen></iframe>
            <h3 className="mt-3 font-semibold">Video Title 3</h3>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-16 bg-gray-100">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="text-lg">
            I am a biology teacher and YouTuber who creates easy-to-understand biology tutorials for students. My mission is to make learning science simple and enjoyable.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16">
        <h2 className="text-3xl font-bold text-center mb-6">Contact</h2>
        <div className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow">
          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full p-3 rounded-xl border" />
            <input type="email" placeholder="Your Email" className="w-full p-3 rounded-xl border" />
            <textarea placeholder="Message" rows="4" className="w-full p-3 rounded-xl border"></textarea>
            <button className="w-full bg-blue-600 text-white py-3 rounded-xl shadow hover:bg-blue-700">Send Message</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-4 bg-gray-200 mt-10">
        © 2025 My Biology Channel. All rights reserved.
      </footer>
    </div>
  );
}
