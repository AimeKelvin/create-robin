import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/axios';

export default function Login() {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: 'Admin User', email: 'admin@example.com', password: 'password123' });
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isRegister ? '/users/register' : '/users/login';
      const payload = isRegister ? form : { email: form.email, password: form.password };
      const { data } = await api.post(endpoint, payload);
      if (isRegister) toast.success('Account created. You can login now.');
      else {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        toast.success('Welcome back');
        navigate('/');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Request failed');
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 p-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-slate-400">create-robin</p>
        <h1 className="mt-2 text-3xl font-black text-slate-950">{isRegister ? 'Create account' : 'Login'}</h1>
        <p className="mt-2 text-sm text-slate-500">Beginner-friendly fullstack starter.</p>
        <div className="mt-6 grid gap-3">
          {isRegister && <input className="input" name="name" value={form.name} onChange={change} placeholder="Name" />}
          <input className="input" name="email" value={form.email} onChange={change} placeholder="Email" />
          <input className="input" name="password" type="password" value={form.password} onChange={change} placeholder="Password" />
          <button className="btn">{isRegister ? 'Register' : 'Login'}</button>
        </div>
        <button type="button" onClick={() => setIsRegister(!isRegister)} className="mt-5 text-sm font-bold text-slate-600">
          {isRegister ? 'Already have an account? Login' : 'No account? Register'}
        </button>
      </form>
    </main>
  );
}
