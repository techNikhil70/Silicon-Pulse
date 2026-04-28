import {useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import {toast} from 'react-toastify'
import axios from 'axios'



const SignIn = () => {
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
  try{
        const res = await axios.post("http://localhost:5000/api/users/signin", {email, password});
        const {token, role} = res.data;
        localStorage.setItem("token", token);

        if (role === 'admin') navigate('/admin');
        else navigate('/');
        
        // toast.success("Login successful!");
        // navigate('/');      
      }catch(error){
        toast.error("Login failed. Please try again.");
      }

  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="p-6 font-bold text-lg text-yellow-500">
        <Link>Silicon Pulse</Link>
      </div>

      <div className="border border-gray-300 rounded p-6 w-full max-w-md">
        <h2 className="text-gray-600 tracking-wide">Sign in or create account</h2>
        <form onSubmit={handleSubmit}>
              {/* email */}
            <div className="my-2">
              <label htmlFor="email"
                className="font-bold text-sm tracking-wide"
              >Enter email</label>
              <input type="text" placeholder='Email' required
                className="flex w-full my-0.5 px-2 h-8 border rounded border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-600"
                value = {email}
                onChange={(e) => setEmail(e.target.value)}
              ></input>
            </div>
              {/* password */}
            <div className="my-2">
              <label htmlFor="password"
                className="font-bold text-sm tracking-wide"
              >Enter password</label>
              <input type="password" placeholder='Password' required
                className="flex w-full my-0.5 px-2 h-8 border rounded border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-600"
                value = {password}
                onChange = {(e) => setPassword(e.target.value)}
              ></input>
            </div>

            <button type="submit"
              className="w-full my-3 h-7 bg-yellow-400 border rounded-2xl border-gray-400 cursor-pointer hover:border-gray-800 hover:bg-yellow-500"
            >Sign in</button>
        </form>
        <p>New user? 
          <Link to='/signup'
            className="mx-0.5 text-blue-600 underline hover:text-blue-700"
          >signup</Link>here</p>
      </div>
    </div>
  )
}

export default SignIn;
