
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { SignUp } from '../api/auth';
import useAuth from '../hooks/useAuth';

const Signup = () => {

    const [form, setForm] = useState({
        name: '',
        phone: '',
        email: '',
        password: '',
        role: 'Customer'
    });

    const { login } = useAuth();
    const navigate = useNavigate();

  const dashboardRoutes = {
    Agency: '/AgencyDashboard',
    Broker: '/BrokerDashboard',
    Owner: '/OwnerDashboard',
    Customer: '/Customerdashboard'
};

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await SignUp(form);

           
            login(
                res.data.user,
                res.data.accessToken,
                res.data.refreshToken
            );

            
            const dashboard = dashboardRoutes[res.data.user.role];

            navigate(dashboard, { replace: true });

        } catch (err) {
            alert(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Signup failed"
            );
        }
    };

    return (
        <>
            {/* <h2>Create Account</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter your name"
                    value={form.name}
                    required
                    onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                    }
                />
                <br />

                <input
                    type="tel"
                    placeholder="Enter your phone"
                    value={form.phone}
                    required
                    onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                    }
                />
                <br />

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={form.email}
                    required
                    onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                    }
                />
                <br />

                <input
                    type="password"
                    placeholder="Enter your password"
                    value={form.password}
                    required
                    onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                    }
                />
                <br />

                <select
                    value={form.role}
                    onChange={(e) =>
                        setForm({ ...form, role: e.target.value })
                    }
                >
                    <option value="Customer">Customer</option>
                    <option value="Owner">Owner</option>
                    <option value="Broker">Broker</option>
                    <option value="Agency">Agency</option>
                </select>
                <br />

                <button type="submit">Signup</button>
                <br />

                <NavLink to="/login">Already have an account? Login</NavLink>

            </form> */}


            <div className="min-h-screen bg-white flex items-center justify-center p-4 relative overflow-hidden">
  
  {/* Subtle Creative Background Accents */}
  <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
  <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-100 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

  <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_20px_50px_rgba(8,_112,_184,_0.08)] border border-slate-100 p-8 sm:p-10 relative z-10">
    
    {/* Top Decorative Accent Bar */}
    <div className="w-12 h-1.5 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full mx-auto mb-5"></div>

    <h2 className="text-3xl font-extrabold text-center bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent mb-6 tracking-tight">
      Create Account
    </h2>

    <form onSubmit={handleSubmit} className="space-y-4">

      <input
        type="text"
        placeholder="Enter your name"
        value={form.name}
        required
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
      />

      <input
        type="tel"
        placeholder="Enter your phone"
        value={form.phone}
        required
        onChange={(e) =>
          setForm({ ...form, phone: e.target.value })
        }
        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
      />

      <input
        type="email"
        placeholder="Enter your email"
        value={form.email}
        required
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
      />

      <input
        type="password"
        placeholder="Enter your password"
        value={form.password}
        required
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
      />

      <select
        value={form.role}
        onChange={(e) =>
          setForm({ ...form, role: e.target.value })
        }
        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200 cursor-pointer"
      >
        <option value="Customer">Customer</option>
        <option value="Owner">Owner</option>
        <option value="Broker">Broker</option>
        <option value="Agency">Agency</option>
      </select>

      <button
        type="submit"
        className="w-full py-3.5 mt-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white font-semibold tracking-wide shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-[0.98] transition-all duration-200 cursor-pointer"
      >
        Signup
      </button>

      <div className="text-center pt-3">
        <NavLink
          to="/login"
          className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
        >
          Already have an account?{" "}
          <span className="text-indigo-600 font-semibold hover:underline">
            Login
          </span>
        </NavLink>
      </div>

    </form>
  </div>
</div>



                    </>
    );
};

export default Signup;
