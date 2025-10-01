import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { BiEnvelope, BiLock } from "react-icons/bi";

const Login = () => {
  const navigate = useNavigate();
  const { handleLogin } = useContext(AppContext);
  const [isModal, setIsModal] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleModalClose = () => {
    setIsModal(false);
    navigate('/');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin(formData.email, formData.password);
    setIsModal(false);
    navigate('/');
  };

  return (
    <>
      {isModal && (
        <div className="fixed inset-0 bg-gradient-to-b from-green-600 via-green-500 to-green-400 z-50 flex items-center justify-center p-6">
          <div className="bg-green-900 bg-opacity-70 rounded-3xl w-full max-w-md p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 text-white">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl md:text-3xl font-extrabold">Login</h2>
              <button 
                onClick={handleModalClose} 
                className="text-white/70 hover:text-white text-3xl font-bold transition-colors"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div className="relative group">
                <label className="absolute -top-5 left-1 px-1 text-sm font-medium transition-all group-focus-within:text-base">
                  Email
                </label>
                <div className="flex items-center gap-3 bg-white bg-opacity-10 rounded-xl px-3 py-2 border border-white/30 focus-within:border-emerald-400 focus-within:ring-1 focus-within:ring-emerald-400 transition transform hover:scale-[1.02]">
                  <BiEnvelope className="text-white/70 text-xl transition-colors group-focus-within:text-emerald-300" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full outline-none px-1 py-1 text-white placeholder-white/60 bg-transparent"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="relative group">
                <label className="absolute -top-5 left-1 px-1 text-sm font-medium transition-all group-focus-within:text-base">
                  Password
                </label>
                <div className="flex items-center gap-3 bg-white bg-opacity-10 rounded-xl px-3 py-2 border border-white/30 focus-within:border-emerald-400 focus-within:ring-1 focus-within:ring-emerald-400 transition transform hover:scale-[1.02]">
                  <BiLock className="text-white/70 text-xl transition-colors group-focus-within:text-emerald-300" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full outline-none px-1 py-1 text-white placeholder-white/60 bg-transparent"
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-3 rounded-2xl font-semibold text-lg hover:from-emerald-600 hover:to-emerald-700 shadow-lg transform hover:scale-105 transition duration-300"
              >
                Login
              </button>
            </form>

            <p className="text-sm text-center mt-6">
              Don&apos;t have an account?{" "}
              <button 
                onClick={() => navigate('/register')} 
                className="text-emerald-300 hover:underline font-medium"
              >
                Register
              </button>
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;
