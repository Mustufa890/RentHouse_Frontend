
import React from 'react'
import { useNavigate } from 'react-router'
import useAuth from '../../hooks/useAuth'
import Sidebar from './Sidebar'
import NotificationBell from './NotificationBell'

const DashboardLayout = ({ title, children }) => {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login', { replace: true });
    };

    return (
        // <div style={{
        //     display: 'flex',
        //     minHeight: '100vh'
        // }}>

        //     <Sidebar />

        //     <div style={{
        //         flex: 1,
        //         padding: '20px'
        //     }}>

        //         <header style={{
        //             display: 'flex',
        //             justifyContent: 'space-between',
        //             alignItems: 'center',
        //             flexWrap: 'wrap',
        //             gap: '15px',
        //             borderBottom: '1px solid #ddd',
        //             paddingBottom: '15px'
        //         }}>

        //             <div>
        //                 <h2>{title}</h2>

        //                 <p>Welcome, {user?.name}</p>
        //                 <p>Role: {user?.role}</p>
        //             </div>

        //             <div style={{
        //                 display: 'flex',
        //                 alignItems: 'center',
        //                 gap: '15px'
        //             }}>

        //                 <NotificationBell />

        //                 <button onClick={handleLogout}>
        //                     Logout
        //                 </button>

        //             </div>

        //         </header>

        //         <main>
        //             {children}
        //         </main>

        //     </div>
        // </div>

        <div className="flex min-h-screen bg-white relative overflow-hidden">
  
  {/* Subtle Creative Background Accents */}
  <div className="absolute -top-24 right-1/4 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
  <div className="absolute bottom-0 right-10 w-96 h-96 bg-cyan-100 rounded-full blur-3xl opacity-40 pointer-events-none"></div>

  <Sidebar />

  <div className="flex-1 p-5 sm:p-8 relative z-10 flex flex-col">

    <header className="flex flex-wrap justify-between items-center gap-4 bg-white rounded-3xl px-6 py-5 mb-6 shadow-[0_10px_40px_rgba(8,_112,_184,_0.06)] border border-slate-100">

      <div>
        <div className="flex items-center gap-3 flex-wrap">
          <h2 className="text-2xl font-extrabold bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent tracking-tight">
            {title}
          </h2>
          <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100">
            Role: {user?.role}
          </span>
        </div>

        <p className="text-sm text-slate-500 mt-1">
          Welcome, <span className="font-semibold text-slate-700">{user?.name}</span>
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="p-2 rounded-2xl bg-slate-50/80 border border-slate-200/70 hover:bg-slate-100 transition-colors">
          <NotificationBell />
        </div>

        <button
          onClick={handleLogout}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white text-sm font-semibold shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/35 active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          Logout
        </button>

      </div>

    </header>

    <main className="flex-1">
      {children}
    </main>

  </div>
</div>

    );
};

export default DashboardLayout;
