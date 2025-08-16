import { Link , useNavigate } from 'react-router-dom';
import {useState} from 'react'

export default function SignInPage() {
  let navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState(false);

 async function handleAttemptSignIn(event) {
    event.preventDefault()
    const formData = new FormData(event.target)
    const attemptedPassword = formData.get("password")
    const attemptedUsername = formData.get("username")
    
   
      const option = {method: 'POST',
        headers:  {'Content-Type': 'application/json'}, 
        body: JSON.stringify({
          userName: attemptedUsername,
          password: attemptedPassword
        })
      };
      try {
        const response = await fetch("http://localhost:5174/Sign-In", option)

        if (!response.ok) {
          throw new Error("Server response error")
        }
        const data = await response.json()

        localStorage.setItem("token", data.token);

        setErrorMessage(false)
        console.log("Login was successful") 
        navigate('/Main') //backend will render user specific data
        localStorage.setItem("userName", data.userName) //save as local storage so it persists across re-renders
        localStorage.setItem("timeLeft", data.timeLeft)
        localStorage.setItem("session", data.session)
        

      } catch (err) {
        console.log("Login was not successful, please try again");
        setErrorMessage(true)
      }

      event.target.reset();

  }
    return (
      <section className="bg-amber-300 flex flex-col items-center justify-center min-h-screen">
        {errorMessage && <div className = "font-red">Your attempt has failed, please try again</div>}
        <form onSubmit={handleAttemptSignIn} className="flex flex-col">
          <div className="border-2 pl-4 pr-4">Sign in here!</div>
          Username
          <input
            type="text"
            name="username"
            className="bg-white rounded-2xl mb-5"
          />
          Password
          <input
            type="password"
            name="password"
            className="bg-white rounded-2xl"
          />
          <button className="cursor-pointer bg">Submit</button>
        </form>
        <div className="mt-10">
          <Link to="/">
            <button className="bg-red-500 rounded-2xl px-5 cursor-pointer hover:bg-red-600 font-color-#FFFDD0">
              Click Here to go back!
            </button>
          </Link>
        </div>
      </section>
    );
}