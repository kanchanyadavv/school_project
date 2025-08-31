import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-600">
        Welcome to My School Project 🚀
      </h1>
      <button className="ml-4 px-6 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600">
        Click Me
      </button>
    </div>
  )
}

