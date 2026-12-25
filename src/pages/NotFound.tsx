
import { Link } from "react-router-dom";
import { Plane, ArrowRight, Home } from "lucide-react";

const NotFound = () => {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-6 py-16">

      <div className="max-w-6xl w-full mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 md:gap-16">

          {/* LEFT: Aircraft illustration */}
          <div className="relative flex items-center justify-center min-h-[320px] md:min-h-[460px]">

            {/* Soft blue background circle */}
            <div className="absolute w-[280px] h-[280px] md:w-[420px] md:h-[420px] rounded-full bg-sky-50" />

            {/* Flight path */}
            <svg
              className="absolute w-full max-w-[480px]"
              viewBox="0 0 480 300"
              fill="none"
            >
              <path
                d="M35 235 C110 160, 180 270, 270 165 S390 100, 440 45"
                stroke="#93C5FD"
                strokeWidth="2"
                strokeDasharray="7 9"
                strokeLinecap="round"
              />
            </svg>

            {/* Aircraft */}
            <div className="relative z-10 -rotate-[15deg]">
              <Plane
                size={190}
                strokeWidth={0.8}
                className="text-[#164B82] drop-shadow-lg"
              />
            </div>

            {/* Small decorative detail */}
            <div className="absolute top-12 right-10 w-3 h-3 rounded-full bg-sky-200" />
            <div className="absolute bottom-16 left-12 w-2 h-2 rounded-full bg-sky-300" />

          </div>

          {/* RIGHT: 404 content */}
          <div className="text-center md:text-left">

            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-sky-600 mb-4">
              Flight Status: Not Found
            </p>

            <h1 className="text-[110px] md:text-[150px] leading-none font-bold tracking-tighter text-[#102F55]">
              404
            </h1>

            <h2 className="text-3xl md:text-4xl font-bold text-[#102F55] mt-4">
              Page Not Found
            </h2>

            <p className="mt-5 text-base md:text-lg text-slate-500 leading-relaxed max-w-md mx-auto md:mx-0">
              The page you're looking for might have been moved,
              removed, or never existed. It looks like you've
              taken an unexpected detour.
            </p>

            {/* Homepage button */}
            <div className="mt-9">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-3
                px-7 py-4 rounded-full bg-[#164B82] text-white
                font-medium text-sm transition-all duration-300
                hover:bg-[#10365F] hover:shadow-lg hover:-translate-y-1"
              >
                <Home size={18} />
                Back to Homepage
                <ArrowRight size={18} />
              </Link>
            </div>

            <p className="mt-10 text-sm text-slate-400">
              Thank you for flying with us.
            </p>

          </div>

        </div>

        {/* Bottom decorative flight line */}
        <div className="mt-16 flex items-center justify-center gap-5">
          <div className="h-px w-32 md:w-48 bg-sky-200" />
          <Plane size={19} className="text-sky-600 rotate-90" />
          <div className="h-px w-32 md:w-48 bg-sky-200" />
        </div>

      </div>
    </main>
  );
};

export default NotFound;
