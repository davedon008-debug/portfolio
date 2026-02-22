import Head from "next/head";

<head>
  <title>David Donald 1 Frontend Developer </title>
  <meta
    name="description"
    content="Frontend Developer skilled in React and Tailwind CSS"
  />
</head>;
export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-800 to bg-black text-white px-4 md:px-20 sm:px-6 ">
      <section className="py-10 flex flex-col justify-between md:flex-row items-center gap-10">
        <div className="max-w-xl space-y-6 text-center md:text-left">
          <p className="text-orange-500 text-2xl font-bold">Hello.</p>
          <h1 className="text-4xl md:text-3xl font-medium">I'm Donald</h1>
          <h2 className="text-2xl md:text-4xl text-gray-300 font-bold">
            Frontend Developer
          </h2>

          <div className="gap-4 flex sm:flex-row justify-center md:justify-start">
            <button className="rounded-lg bg-amber-500 text-black px-6 py-2 hover:bg-white hover: border-2">
              Contact me Below
            </button>
            <button className="rounded-lg bg-amber-500 text-white px-6 py-2 border-2 bg-gradient-to-b from-slate-700 to bg-black">
              Hire Me
            </button>
          </div>
        </div>
        <div className=" inset-0 md:mt-5 flex flex-col md:flex-row ">
          <img
            src="/Snapchat-1872710992.jpg"
            className="w-80 h-80 md:w-72 md:h-72 object-cover rounded-full  "
          />
        </div>
      </section>

      <section>
        <div className="border border-gray-700 bg-gray-600 overflow-x-auto">
          <ul className="flex gap-6 min-w-max text-sm sm:text-base justify-between p-4 font-bold">
            <li className="hover:underline">
              <a href="">Html</a>
            </li>
            <li className="hover:underline">
              <a href="">Css</a>
            </li>
            <li className="hover:underline">
              <a href="">Tailwind</a>
            </li>
            <li className="hover:underline">
              <a href="">React</a>
            </li>
            <li className="hover:underline">
              <a href="">Node.js</a>
            </li>
            <li className="hover:underline">
              <a href="">Git</a>
            </li>
            <li className="hover:underline">
              <a href="">GitHub</a>
            </li>
          </ul>
        </div>
      </section>

      <section className="py-30 px-10 md:px-20 grid grid-cols-1 md:grid-cols-2 gap-10 ">
        <div className="max-w-4xl px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 border-l-4 border-amber-500 pl-4">
            About Me
          </h2>

          <div className="p-8 rounded-2xl shadow-lg border  ">
            <p className="text-gray-300 leading-relaxed text-lg">
              My journey into web development started with curiosity and grew
              into a deep passion for building digital experiences. I enjoy
              transforming ideas into beautiful and functional websites using
              React and Next.js.
            </p>

            <p className="text-gray-400 leading-relaxed text-lg mt-4">
              I am dedicated to continuous learning and creating projects that
              are not just visually appealing, but also efficient and impactful.
            </p>
          </div>
        </div>
        <div className="">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 border-l-4 border-amber-500 pl-4">
              View my Projects
            </h2>
          </div>
          <div>
            <a
              href="https://github.com/davedon008"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white  px-4 py-2 rounded-lg hover:bg-gray-800 transition"
            >
              <button className="rounded-lg bg-amber-500 text-black px-6 py-2 hover:bg-white hover: border-2 w-full sm:w-auto">
                View My Projects
              </button>
            </a>
          </div>
        </div>
      </section>

      <section className="text-center ">
        <div className="text-center mb-12">
          <h1 className="font-bold text-4xl">Get in Touch</h1>
          <p className="text-sm text-gray-600">
            Please feel free to reach out through any of the options below
          </p>
        </div>

        <div className="flex bg-black gap-6 p-3 justify-center flex-col md:flex-row items-center">
          <div className="bg-gray-900 flex flex-col w-full border-white/10 border-1 rounded-2xl shadow-lg justify-center items-center text-white p-2 sm:w-80">
            <h3 className="text-lg font-semibold mb-4">Chat on Whatsapp</h3>
            <img src="/icons8-whatsapp-logo-94.png" className="w-15" />
            <p className="text-white mb-4 ">+2348165235398</p>
            <a
              href="https://wa.me/2348165235398"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 w-40 p-2 text-center rounded-lg font-medium"
            >
              Message Me
            </a>
          </div>
          <div className="bg-gray-900  flex flex-col w-full border-white/10 border-1 rounded-2xl shadow-lg justify-center items-center text-white p-2 sm:w-80">
            <h3 className="text-lg font-semibold mb-4">Send me an Email</h3>
            <img src="/icons8-email-100.png" className="w-15" />
            <span className="flex flex-col gap-3 justify-center item-center text-center">
              <p className="text-white mb-4 ">davedon008@gmail.com</p>
              <a
                href="mailto:davedon008@gmail.com"
                target="_blank"
                rel=""
                className="bg-blue-500 hover:bg-green-600 rounded-lg font-medium p-2 w-40 text-center"
              >
                Email me
              </a>
            </span>
          </div>
          <div className="bg-gray-900  flex flex-col w-full  border-white/10 border-1 rounded-2xl shadow-lg justify-center items-center text-white p-2 sm:w-80n">
            <h3 className="text-lg font-semibold mb-4">Call me</h3>
            <img src="/icons8-phone-48.png" className="w-15" />
            <span className="flex flex-col gap-3 justify-center item-center text-center">
              <p className="text-white ">+2348165235398</p>
              <p className="bg-black hover:bg-green-600 rounded-lg p-2 w-40 text-center font-medium">
                Call Now
              </p>
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
