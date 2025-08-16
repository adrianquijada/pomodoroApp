import { Link } from 'react-router-dom'
import PomodoroTimerIMG from '/public/PomodoroTimerIMG.webp'


export default function LandingPage() {

  return (
    <>
      <section className="h-screen bg-gradient-to-b from-[#ee9ca7] to-[#ffdde1] flex flex-col justify-center overflow-hidden ">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center px-10 py-10 gap-8 ">
          <div className="flex flex-col justify-center gap-6 h-full text-center md:text-left">
            <h1 className="text-4xl font-serif">myPomodoro</h1>
            <h2 className="font-serif text-xl">
              "Build Discipline, One Pomodoro at a Time."
            </h2>
            <div className="flex gap-10 justify-center md:justify-start ">
              <Link to="/Sign-In">
                <button className="bg-amber-50 cursor-pointer px-4 py-2 rounded-2xl transition-all hover:bg-gray-200 hover:scale-105">
                  Sign in!
                </button>
              </Link>
              <Link to="/Register">
                <button className="bg-amber-50 cursor-pointer px-4 py-2 rounded-2xl transition-all hover:bg-gray-200 hover:scale-105">
                  Register!
                </button>
              </Link>
            </div>
          </div>

          <img
            src={PomodoroTimerIMG}
            className="w-full max-h-[50vh] object-contain rounded-2xl shadow-lg"
            alt="Pomodoro Timer"
          />
          <div className="md:col-span-2 text-center mt-6">
            <p className="text-lg font-medium">
              "Join thousands of users building focus and discipline with the
              Pomodoro method."
            </p>
          </div>
        </div>
      </section>

      <footer className="sticky bottom-0 bg-[#121212] text-white py-3 text-left pl-10">
        Copyright Adrian Q. Productions
        <Link to = "/Main"> 
        <button>Debugging</button>
        </Link>
      </footer>
    </>
  );
}
