
import React, { useState, useContext } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { LoginUser } from '../api/auth'
import { AuthContext } from '../Context/AuthContext'

const Login = () => {
    const [form, setForm] = useState({
        email: '',
        password: ''
    });

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const dashboardRoutes = {
        Admin: '/AdminDashboard',
        Agency: '/AgencyDashboard',
        Broker: '/BrokerDashboard',
        Owner: '/OwnerDashboard',
        Customer: '/Customerdashboard'
    };

    const handlesubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await LoginUser(form);

           
            login(res.data.user,res.data.accessToken,res.data.refreshToken);

           
            const dashboard = dashboardRoutes[res.data.user.role];

            if (!dashboard) {
                throw new Error("Invalid user role");
            }

            navigate(dashboard, { replace: true });

        } catch (err) {
            alert(
                err.response?.data?.message ||
                err.response?.data?.error ||
                err.message ||
                "Login failed"
            );
        }
    };

    return (
        <>
            {/* <h2>Login</h2>

            <form onSubmit={handlesubmit}>
                <input
                    type="email"
                    placeholder="Enter your Email"
                    value={form.email}
                    required
                    onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                    }
                />
                <br />

                <input
                    type="password"
                    placeholder="Enter your Password"
                    value={form.password}
                    required
                    onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                    }
                />
                <br />

                <button type="submit">Login</button>
                <br />

                <NavLink to="/">Signup</NavLink>
                <br />

                <NavLink to="/ChangePassword">Change Password</NavLink>
                <br />

                <NavLink to="/ForgotPassword">Forgot Password</NavLink>
            </form> */}


            <div className="min-h-screen bg-white flex items-center justify-center p-4 relative overflow-hidden">
  
  {/* Subtle Creative Background Accents */}
  <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
  <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-100 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

  <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_20px_50px_rgba(8,_112,_184,_0.08)] border border-slate-100 p-8 sm:p-10 relative z-10">
    
    {/* Top Decorative Accent Bar */}
    <div className="w-12 h-1.5 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full mx-auto mb-5"></div>

    <h2 className="text-3xl font-extrabold text-center bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent mb-6 tracking-tight">
      Login
    </h2>

    <form onSubmit={handlesubmit} className="space-y-4">

      <input
        type="email"
        placeholder="Enter your Email"
        value={form.email}
        required
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
      />

      <input
        type="password"
        placeholder="Enter your Password"
        value={form.password}
        required
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
      />

      {/* Password Links Row */}
      <div className="flex items-center justify-between text-xs font-medium pt-1">
        <NavLink
          to="/ChangePassword"
          className="text-slate-500 hover:text-indigo-600 hover:underline transition-colors"
        >
          Change Password
        </NavLink>

        <NavLink
          to="/ForgotPassword"
          className="text-indigo-600 hover:text-indigo-700 hover:underline transition-colors"
        >
          Forgot Password
        </NavLink>
      </div>

      <button
        type="submit"
        className="w-full py-3.5 mt-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white font-semibold tracking-wide shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-[0.98] transition-all duration-200 cursor-pointer"
      >
        Login
      </button>

      <div className="text-center pt-3 border-t border-slate-100">
        <span className="text-sm text-slate-500">Don't have an account? </span>
        <NavLink
          to="/"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:underline transition-colors"
        >
          Signup
        </NavLink>
      </div>

    </form>
  </div>
</div>

        </>
    );
};

export default Login;
