import React from 'react'
import { NavLink } from 'react-router'
import useAuth from '../../hooks/useAuth'

const menuItems = {

    Admin: [
        { name: 'Dashboard', path: '/AdminDashboard' },
        { name: 'Users', path: '/admin/users' },
        { name: 'Agencies', path: '/admin/agencies' },
        { name: 'Properties', path: '/admin/properties' },
        { name: 'Bookings', path: '/admin/bookings' }
    ],

    Agency: [
        { name: 'Dashboard', path: '/AgencyDashboard' },
        { name: 'Agency Profile', path: '/agency/profile' },
        { name: 'Brokers', path: '/agency/brokers' },
        { name: 'Properties', path: '/agency/properties' },
        { name: 'Bookings', path: '/agency/bookings' }
    ],

    Broker: [
        { name: 'Dashboard', path: '/BrokerDashboard' },
        { name: 'Properties', path: '/broker/properties' },
        { name: 'Bookings', path: '/broker/bookings' }
    ],

   Owner: [
    { name: 'Dashboard', path: '/OwnerDashboard' },
    { name: 'Create Property', path: '/create-property' },
    { name: 'My Properties', path: '/owner/properties' },
    { name: 'Bookings', path: '/owner/bookings' }
],

    Customer: [
        { name: 'Dashboard', path: '/Customerdashboard' },
        { name: 'Browse Properties', path: '/properties' },
        { name: 'My Bookings', path: '/my-bookings' }
    ]
};

const Sidebar = () => {

    const { user } = useAuth();

    const links = menuItems[user?.role] || [];

    return (
        // <aside>
        //     <h3>{user?.role} Menu</h3>

        //     <nav>
        //         {links.map((item) => (
        //             <NavLink
        //                 key={item.path}
        //                 to={item.path}
        //                 style={({ isActive }) => ({
        //                     display: 'block',
        //                     padding: '10px',
        //                     textDecoration: 'none',
        //                     color: isActive ? 'blue' : 'black'
        //                 })}
        //             >
        //                 {item.name}
        //             </NavLink>
        //         ))}
        //     </nav>
        // </aside>

        <aside className="w-64 sm:w-72 min-h-screen bg-white border-r border-slate-100 shadow-[10px_0_40px_rgba(8,_112,_184,_0.05)] p-6 flex flex-col justify-between relative z-20 shrink-0">
  
  <div>
    {/* Top Brand / Role Header */}
    <div className="mb-8 pb-5 border-b border-slate-100">
      <div className="w-10 h-1.5 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full mb-3"></div>
      <span className="inline-block px-3 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100 mb-2">
        Navigation
      </span>
      <h3 className="text-xl font-extrabold bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent tracking-tight">
        {user?.role} Menu
      </h3>
    </div>

    {/* Navigation Links */}
    <nav className="space-y-2">
      {links.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex items-center justify-between px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all duration-200 ${
              isActive
                ? "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/25 translate-x-1"
                : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600 hover:translate-x-1"
            }`
          }
        >
          <span>{item.name}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-current opacity-75"></span>
        </NavLink>
      ))}
    </nav>
  </div>

  {/* Bottom Subtle Footer Card */}
  <div className="mt-8 p-4 rounded-2xl bg-slate-50/80 border border-slate-100 text-center">
    <p className="text-xs font-semibold text-slate-700">{user?.role} Portal</p>
    <p className="text-[11px] text-slate-400 mt-0.5">Real Estate Management</p>
  </div>

</aside>

    )
}

export default Sidebar;