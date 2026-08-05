import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner'; 
import api from '../api/axios';
import login from '../assets/login.jpg';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // State pendukung efek interaktif UI
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [inputHover, setInputHover] = useState({});
  const [inputMousePos, setInputMousePos] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const response = await api.post('/login', formData);
      const { access_token } = response.data;

      localStorage.setItem('access_token', access_token);

      const profileRes = await api.get('/my-profile');
      
      const { id, _id, name, role } = profileRes.data.data; 

      localStorage.setItem('user_id', id || _id); 
      localStorage.setItem('user_name', name);
      localStorage.setItem('user_role', role);

      toast.success(`Selamat datang kembali, ${name}!`);

      if (role?.toLowerCase() === 'hrd') {
        navigate('/hrd/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Email atau password salah.';
      setErrorMsg(msg);
 
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handlePageMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleInputMouseMove = (id, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setInputMousePos((prev) => ({
      ...prev,
      [id]: { x: e.clientX - rect.left, y: e.clientY - rect.top },
    }));
  };

  return (
    <div className="min-h-screen w-full bg-[#101214] text-[#C7D1DB] flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-4xl flex justify-between h-[580px] border border-[#2C333A] rounded-2xl overflow-hidden bg-[#161A1D] shadow-2xl">

        <div
          className="w-full lg:w-1/2 px-6 lg:px-12 py-8 flex flex-col justify-center relative overflow-hidden"
          onMouseMove={handlePageMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >

          <div
            className={`absolute pointer-events-none w-[400px] h-[400px] bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-purple-500/20 rounded-full blur-3xl transition-opacity duration-200 ${
              isHovering ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: `translate(${mousePosition.x - 200}px, ${mousePosition.y - 200}px)`,
              transition: 'transform 0.08s ease-out',
            }}
          />

          <div className="z-10 w-full">
            <div className="text-center mb-6">
              <h1 className="text-3xl font-extrabold text-[#DEE4EA] tracking-tight mb-1">
                Login Attendly
              </h1>
              <p className="text-sm text-[#596773]">Masukan email dan password kamu</p>
            </div>
            {errorMsg && (
              <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs text-center font-medium">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="relative w-full">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="peer relative z-10 border-2 border-[#2C333A] h-12 w-full rounded-lg bg-[#161A1D] px-4 text-sm text-[#C7D1DB] outline-none transition-all duration-200 focus:bg-[#101214] focus:border-blue-500 placeholder:text-[#596773]"
                  onMouseMove={(e) => handleInputMouseMove('email', e)}
                  onMouseEnter={() => setInputHover((prev) => ({ ...prev, email: true }))}
                  onMouseLeave={() => setInputHover((prev) => ({ ...prev, email: false }))}
                />
                {inputHover.email && (
                  <div
                    className="absolute pointer-events-none top-0 left-0 right-0 h-[2px] z-20 overflow-hidden"
                    style={{
                      background: `radial-gradient(30px circle at ${inputMousePos.email?.x || 0}px 0px, #C7D1DB 0%, transparent 70%)`,
                    }}
                  />
                )}
              </div>
              <div className="relative w-full">
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  required
                  className="peer relative z-10 border-2 border-[#2C333A] h-12 w-full rounded-lg bg-[#161A1D] px-4 text-sm text-[#C7D1DB] outline-none transition-all duration-200 focus:bg-[#101214] focus:border-blue-500 placeholder:text-[#596773]"
                  onMouseMove={(e) => handleInputMouseMove('password', e)}
                  onMouseEnter={() => setInputHover((prev) => ({ ...prev, password: true }))}
                  onMouseLeave={() => setInputHover((prev) => ({ ...prev, password: false }))}
                />
                {inputHover.password && (
                  <div
                    className="absolute pointer-events-none top-0 left-0 right-0 h-[2px] z-20 overflow-hidden"
                    style={{
                      background: `radial-gradient(30px circle at ${inputMousePos.password?.x || 0}px 0px, #C7D1DB 0%, transparent 70%)`,
                    }}
                  />
                )}
              </div>

              <Link 
                to="/forgot-password" 
                className="text-xs text-[#596773] hover:text-[#C7D1DB] hover:underline self-end transition-colors"
              >
                Lupa Password?
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="group/button relative inline-flex justify-center items-center overflow-hidden rounded-lg bg-blue-600 hover:bg-blue-700 py-3 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/30 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer mt-2"
              >
                <span>{loading ? 'Memproses...' : 'Sign In'}</span>
                <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-13deg)_translateX(-100%)] group-hover/button:duration-1000 group-hover/button:[transform:skew(-13deg)_translateX(100%)]">
                  <div className="relative h-full w-8 bg-white/20" />
                </div>
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-[#596773]">
              Belum punya akun?{' '}
              <Link to="/register" className="text-blue-400 font-medium hover:underline">
                Daftar di sini
              </Link>
            </p>
          </div>
        </div>
        <div className="hidden lg:block w-1/2 relative h-full overflow-hidden bg-black/40">
          <img
            src={login}
            alt="Attendly Visual"
            className="w-full h-full object-cover opacity-40 hover:scale-105 transition-transform duration-500"
          />
        </div>

      </div>
    </div>
  );
};

export default Login;