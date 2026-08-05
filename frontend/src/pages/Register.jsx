import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner'; 
import api from '../api/axios';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'karyawan', 
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      await api.post('/register', formData);

      toast.success('Registrasi Berhasil!', {
        description: 'Silakan login dengan akun yang telah dibuat.',
      });

      navigate('/login');
    } catch (error) {
      const msg = error.response?.data?.message || 'Gagal melakukan registrasi.';
      setErrorMsg(msg);


      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#101214] text-[#C7D1DB] flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-[#161A1D] border border-[#2C333A] p-6 sm:p-8 rounded-2xl shadow-2xl space-y-6">
 
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/30 rounded-2xl flex items-center justify-center mx-auto text-2xl">
            📝
          </div>
          <h2 className="text-2xl font-extrabold text-[#DEE4EA] tracking-tight">
            Daftar Akun Attendly
          </h2>
          <p className="text-xs text-[#596773]">
            Buat akun baru karyawan untuk mulai presensi
          </p>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs text-center font-medium animate-fade-in">
            ⚠️ {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-xs font-semibold text-[#DEE4EA] uppercase tracking-wider mb-1.5">
              Nama Lengkap
            </label>
            <input
              type="text"
              name="name"
              placeholder="Contoh: John Doe"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 bg-[#101214] border border-[#2C333A] rounded-xl text-sm text-[#DEE4EA] placeholder-[#596773] focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#DEE4EA] uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="nama@email.com"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 bg-[#101214] border border-[#2C333A] rounded-xl text-sm text-[#DEE4EA] placeholder-[#596773] focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#DEE4EA] uppercase tracking-wider mb-1.5">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 bg-[#101214] border border-[#2C333A] rounded-xl text-sm text-[#DEE4EA] placeholder-[#596773] focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Memproses Registrasi...' : 'Register Sekarang'}
          </button>
        </form>

        <p className="text-xs text-center text-[#596773]">
          Sudah punya akun?{' '}
          <Link
            to="/login"
            className="text-indigo-400 font-semibold hover:underline transition-all"
          >
            Login di sini
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Register;