import { MapPin, Mail, Phone } from "lucide-react";
import type { Ibottum } from "../types/buttom";

function Bottum({}: Ibottum) {
  return (
    <div className="flex flex-col md:flex-row gap-10 md:gap-24 px-8 py-12 bg-gradient-to-br from-blue-950 via-indigo-600 to-blue-800">
  <div className="w-full md:w-1/2 flex flex-col text-center md:text-left space-y-6">
    <div className="flex items-center gap-5">
      <div className="bg-blue-600 p-3 rounded-full text-white shadow-md">
        <MapPin className="w-6 h-6" />
      </div>
      <div>
        <p className="font-semibold text-white text-left text-lg">Location</p>
        <p className="text-sm text-gray-200 text-left">Lahore, Pakistan</p>
      </div>
    </div>
    <div className="flex items-center gap-5">
      <div className="bg-blue-600 p-3 rounded-full text-white shadow-md">
        <Mail className="w-6 h-6" />
      </div>
      <div>
        <p className="font-semibold text-white text-left text-lg">Email</p>
        <p className="text-sm text-gray-200 text-left">anamullahali9@email.com</p>
      </div>
    </div>
    <div className="flex items-center gap-5">
      <div className="bg-blue-600 p-3 rounded-full text-white shadow-md">
        <Phone className="w-6 h-6" />
      </div>
      <div>
        <p className="font-semibold text-white text-left text-lg">Phone</p>
        <p className="text-sm text-gray-200 text-left">+92 3011588219</p>
      </div>
    </div>
  </div>
  <div className="w-full md:w-1/2 flex items-center justify-center">
    <div className="w-full md:w-[90%] bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/20">
      <form className="space-y-5">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full px-4 py-3 bg-white/90 rounded-lg text-gray-800 placeholder-gray-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full px-4 py-3 bg-white/90 rounded-lg text-gray-800 placeholder-gray-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
        />
        <input
          type="text"
          placeholder="Subject"
          className="w-full px-4 py-3 bg-white/90 rounded-lg text-gray-800 placeholder-gray-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
        />
        <textarea
          placeholder="Your Message"
          className="w-full h-32 px-4 py-3 bg-white/90 rounded-lg text-gray-800 placeholder-gray-500 shadow-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
        ></textarea>
        <button
          type="submit"
          className="cursor-pointer w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
        >
          Send Message
        </button>
      </form>
    </div>
  </div>
</div>

  );
}

export default Bottum;
