import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom'


export default function MainPomodoroTimer() {

    const userName = localStorage.getItem("userName");
    const session = localStorage.getItem("session");
 
    const [displaySession, setDisplaySession] = useState(() => {
           const parsedSession = parseInt(session, 10);

           if (!isNaN(parsedSession)) {
            return parsedSession
           } else {
            return 0;
           }

    });
    
    const timeLeft = localStorage.getItem("timeLeft");

    const [Timer, setTimer] = useState(() => {

    const parsed = parseInt(timeLeft, 10);

    return !isNaN(parsed) && parsed >= 0 ? parsed : 1500;  //isNaN means not a number
    });

  const [hasClicked, setHasClicked] = useState(false);
  const [mode, setMode] = useState("work")
  const intervalRef = useRef(null); //this will store the timer, holds a mutable object with a .current property that you can read anytime. Since it is declared in the same component, everything is in scope
  const minutes = Math.floor(Timer / 60); //useref is a hook that lets you create a mutable container that holds a value across renders
  const seconds = Timer % 60;
  const formattedTime = `${minutes}:${seconds.toString().padStart(2, "0")}`;

  async function saveDate() {
    const token = localStorage.getItem("token");

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        userName: userName,
        timeLeft: Timer,
        session: session
      }),
    };
    try {
      const response = await fetch(
        "https://localhost:5174/Main",
        options
      );
      if (!response.ok) {
        console.log("System error, please try again");
      }
      const data = await response.json();

      console.log("Save sucessful, time, ", data);
    } catch (err) {
      console.log("Login was not successful, please try again");
    }
  }

  useEffect(() => {
    localStorage.setItem("timeLeft", Timer.toString());
  }, [Timer]); 


  useEffect(() => {
    localStorage.setItem("session", displaySession.toString());
  }, [displaySession]); 


  const startTimer = () => {
    //Makes the timer go down
    if (hasClicked) return;

    setHasClicked(true); //the variable that affects original function
    intervalRef.current = setInterval(() => {
      setTimer((currentTime) => {
        /* when you pass in any value, it automatically passes in that state as the argument */
        if (currentTime <= 0) {
            if (mode === "work") {
        clearInterval(intervalRef.current);
          setHasClicked(false);
          setMode("break")
          return 300;
            } else {
            clearInterval(intervalRef.current);
            setHasClicked(false);
            setMode("work");
            setDisplaySession((prev) => {
                return prev + 0.5;
            })
            return 1500
            }
          
        }
        return currentTime - 1;
      });
    }, 1000);
  };

  const pauseTimer = () => {
    //function that pauses timer
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;

    saveDate();
  };

  const resumeTimer = () => {
    if (!hasClicked) return;

    if (intervalRef.current == null)
      intervalRef.current = setInterval(() => {
        setTimer((currentTime) => {
          if (currentTime <= 0) {
            clearInterval(intervalRef.current);
            setHasClicked(false);
            return 0;
          }
          return currentTime - 1;
        });
      }, 1000);
  };

  const restartTimer = () => {
    //if hasnt
    if (hasClicked) {
      setTimer(1500);
      clearInterval(intervalRef.current);
      setHasClicked(false);
      localStorage.removeItem("timeLeft");
      localStorage.removeItem("session")
      localStorage.removeItem("userName")

      saveDate()
    }
  };

  return (
    <section className="h-screen bg-gradient-to-b from-[#ee9ca7] to-[#ffdde1] flex justify-center items-center">
      <div className="flex flex-col justify-center items-center ">
        <h3 className="mb-5 text-2xl">Session: {displaySession}</h3>
        <div className="text-9xl bg-gradient-to-r from-[#ff9a9e] to-[#00f2fe] w-[5ch] rounded-xl border-8 flex justify-center">
          {formattedTime}
        </div>
        <div className="flex gap-15 mt-10 mb-10">
          <button
            onClick={pauseTimer}
            className="bg-red-400 cursor-pointer px-2 rounded-md border"
          >
            Pause
          </button>

          <button
            onClick={resumeTimer}
            className="bg-green-500 cursor-pointer px-2 rounded-md border"
          >
            Resume
          </button>

          <button
            onClick={startTimer}
            className={`bg-blue-300 px-2 rounded-md border ${
              hasClicked ? "bg-neutral-500" : "bg-cyan-300"
            }`}
          >
            {" "}
            Start!
          </button>
        </div>
         <Link to="/">
        <button
          onClick={restartTimer}
          className="bg-red-500 text-shadow-amber-50 cursor-pointer px-2 rounded-md border"
        >
          Log Out
        
        </button>
        </Link>

      </div>
    </section>
  );
}