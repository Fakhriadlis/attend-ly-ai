import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import api from '../api/axios';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [inputHover, setInputHover] = useState({});
  const [inputMousePos, setInputMousePos] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('Konfirmasi password baru tidak cocok!');
      return;
    }

    if (formData.newPassword.length < 6) {
      toast.error('Password minimal 6 karakter!');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/forgot-password', {
        email: formData.email,
        newPassword: formData.newPassword,
      });

      toast.success(response.data.message || 'Password berhasil diperbarui!');
      navigate('/login');
    } catch (err) {
      const msg = err.response?.data?.message || 'Gagal me-reset password.';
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
      <div className="w-full max-w-md border border-[#2C333A] rounded-2xl overflow-hidden bg-[#161A1D] shadow-2xl p-6 sm:p-8 relative">

        <div
          className={`absolute pointer-events-none w-[300px] h-[300px] bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-purple-500/20 rounded-full blur-3xl transition-opacity duration-200 ${
            isHovering ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            transform: `translate(${mousePosition.x - 150}px, ${mousePosition.y - 150}px)`,
            transition: 'transform 0.08s ease-out',
          }}
        />

        <div
          className="relative z-10 w-full"
          onMouseMove={handlePageMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >

          <div className="text-center mb-6">
            <h1 className="text-2xl font-extrabold text-[#DEE4EA] tracking-tight mb-2">
              Reset Password
            </h1>
            <p className="text-xs text-[#596773]">
              Masukkan email terdaftar dan buat password baru kamu.
            </p>
          </div>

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
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                placeholder="Password Baru"
                required
                className="peer relative z-10 border-2 border-[#2C333A] h-12 w-full rounded-lg bg-[#161A1D] px-4 text-sm text-[#C7D1DB] outline-none transition-all duration-200 focus:bg-[#101214] focus:border-blue-500 placeholder:text-[#596773]"
                onMouseMove={(e) => handleInputMouseMove('newPassword', e)}
                onMouseEnter={() => setInputHover((prev) => ({ ...prev, newPassword: true }))}
                onMouseLeave={() => setInputHover((prev) => ({ ...prev, newPassword: false }))}
              />
              {inputHover.newPassword && (
                <div
                  className="absolute pointer-events-none top-0 left-0 right-0 h-[2px] z-20 overflow-hidden"
                  style={{
                    background: `radial-gradient(30px circle at ${inputMousePos.newPassword?.x || 0}px 0px, #C7D1DB 0%, transparent 70%)`,
                  }}
                />
              )}
            </div>

         
            <div className="relative w-full">
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Konfirmasi Password Baru"
                required
                className="peer relative z-10 border-2 border-[#2C333A] h-12 w-full rounded-lg bg-[#161A1D] px-4 text-sm text-[#C7D1DB] outline-none transition-all duration-200 focus:bg-[#101214] focus:border-blue-500 placeholder:text-[#596773]"
                onMouseMove={(e) => handleInputMouseMove('confirmPassword', e)}
                onMouseEnter={() => setInputHover((prev) => ({ ...prev, confirmPassword: true }))}
                onMouseLeave={() => setInputHover((prev) => ({ ...prev, confirmPassword: false }))}
              />
              {inputHover.confirmPassword && (
                <div
                  className="absolute pointer-events-none top-0 left-0 right-0 h-[2px] z-20 overflow-hidden"
                  style={{
                    background: `radial-gradient(30px circle at ${inputMousePos.confirmPassword?.x || 0}px 0px, #C7D1DB 0%, transparent 70%)`,
                  }}
                />
              )}
            </div>

    
            <button
              type="submit"
              disabled={loading}
              className="group/button relative inline-flex justify-center items-center overflow-hidden rounded-lg bg-blue-600 hover:bg-blue-700 py-3 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/30 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer mt-2"
            >
              <span>{loading ? 'Memproses...' : 'Ubah Password'}</span>
              <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-13deg)_translateX(-100%)] group-hover/button:duration-1000 group-hover/button:[transform:skew(-13deg)_translateX(100%)]">
                <div className="relative h-full w-8 bg-white/20" />
              </div>
            </button>

            <div className="mt-4 text-center">
              <Link
                to="/login"
                className="text-xs text-[#596773] hover:text-[#C7D1DB] hover:underline transition-colors"
              >
                ← Kembali ke Halaman Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;