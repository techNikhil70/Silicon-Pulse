import {useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import {toast} from 'react-toastify';
import axios from "axios";


const SignUp = () => {
    const[formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmpassword: "",
    });

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const {username, email, password, confirmpassword} = formData;

        //validation
        if(username.length < 3 ){
            toast.error("Name must be 3 character long.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)){
            toast.error("Please enter a valid email address.");
            return;
        }

        if(password.length < 6){
            toast.error("Password must be 6 character long.");
            return;
        }

        if(confirmpassword !== password){
            toast.error("Both password must be same.");
            return;
        }

        try{
            const res = await axios.post("http://localhost:5000/api/users/signup", formData);
            if(res.status === 201){
                toast.success("New account created!");
                navigate('/signin');
                return;
            }            
        }catch(error){
                toast.error("Signup failed. Please try again.");
        }

    }

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="p-6 font-bold text-lg text-yellow-500">
        <p>Silicon Pulse</p>
      </div>

      <div className="border border-gray-300 rounded p-6 w-full max-w-md">
        <h2 className="text-gray-600 tracking-wide">Create new account</h2>
        <form onSubmit={handleSubmit}>
              {/* username */}
            <div className="my-2">
            <label htmlFor="username"
              className="font-bold text-sm tracking-wide"
            >Enter your name</label>
            <input type="text" placeholder='Name' required
              className="flex w-full my-0.5 px-2 h-8 border rounded border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-600"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            ></input>
            </div>
              {/* email */}
            <div className="my-2">
            <label htmlFor="email"
              className="font-bold text-sm tracking-wide"
            >Enter your email</label>
            <input type="text" placeholder='Email' required
              className="flex w-full my-0.5 px-2 h-8 border rounded border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-600"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            ></input>
            </div>
              {/* password */}
            <div className="my-2">
            <label htmlFor="password"
              className="font-bold text-sm tracking-wide"
            >Enter password</label>
            <input type="password" placeholder='Password' required
              className="flex w-full my-0.5 px-2 h-8 border rounded border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-600"
              value = {formData.password}
              onChange = {(e) => setFormData({...formData, password: e.target.value})}
            ></input>
            </div>
              {/* confirmpassword */}
            <div className="my-2">
            <label htmlFor="confirmpassword"
              className="font-bold text-sm tracking-wide"
            >Confirm password</label>
            <input type="password" placeholder='Confirm Password' required
              className="flex w-full my-0.5 px-2 h-8 border rounded border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-600"
              value = {formData.confirmpassword}
              onChange = {(e) => setFormData({...formData, confirmpassword: e.target.value})}
            ></input>
            </div>

            <button type = "submit"
              className="w-full my-3 h-7 bg-yellow-400 border rounded-2xl border-gray-400 cursor-pointer hover:border-gray-800 hover:bg-yellow-500"
            >Sign up</button>
        </form>
        <p>Already have an account? 
          <Link to='/signin'
            className="mx-0.5 text-blue-600 underline hover:text-blue-700"
          >signin</Link>here</p>
      </div>
    </div>
  )
}

export default SignUp
