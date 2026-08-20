import { Link, useNavigate } from 'react-router-dom'

export default function RegisterPage() {

let navigate = useNavigate();

 async function handleAttemptSignIn(event) {
    event.preventDefault()
    const formData = new FormData(event.target)
    const attemptedPassword = formData.get("password")
    const attemptedUsername = formData.get("username")
    
   
      const option = {
        method: 'POST',
        headers:  {'Content-Type': 'application/json'}, 
        body: JSON.stringify({
          userName: attemptedUsername,
          password: attemptedPassword
        })
      };
      try {
        const response = await fetch("http://localhost:5174/Register", option)

        if (!response.ok) {
          throw new Error("Server response error")
        }
        const data = await response.json()
        localStorage.setItem("token", data.token)
        console.log("Sign up was successful", data) 
        navigate("/Main");
        localStorage.setItem("userName", data.userName) //save as local storage so it persists across re-renders
        localStorage.setItem("timeLeft", data.timeLeft)
        localStorage.setItem("session", data.session)

      } catch (err) {
        console.log("Login was not successful, please try again");
      }

      event.target.reset();

  }
    return (
      <section className="bg-gradient-to-br from-[#c21500] to-[#ffc500]  flex flex-col items-center justify-center min-h-screen">
        <form onSubmit={handleAttemptSignIn} className="flex flex-col">
          <div className="border-2 pl-4 pr-4">
            Register for an account here!
          </div>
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