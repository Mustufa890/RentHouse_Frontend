
import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { SocketContext } from '../../Context/SocketContext';
import { AuthContext } from '../../Context/AuthContext';

import {
    MyNotification,
    MarkRead,
    DeleteNotification
} from '../../api/notification';

const NotificationBell = () => {

    const { notifications, setNotifications } = useContext(SocketContext);
    const { user } = useContext(AuthContext);

    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    // Fetch old notifications from database
    useEffect(() => {

        const fetchNotifications = async () => {
            try {
                const response = await MyNotification();

                setNotifications(response.data.notifications || []);

            } catch (err) {
                console.error(
                    "Fetch Notification Error:",
                    err.response?.data || err.message
                );
            }
        };

        if (user?._id) {
            fetchNotifications();
        }

    }, [user?._id, setNotifications]);

    // Count unread notifications
    const unreadCount = notifications.filter(
        notification => !notification.isRead
    ).length;

    // Mark notification as read
    const handleNotificationClick = async (notification) => {

        try {

            if (!notification.isRead) {

                await MarkRead(notification._id);

                setNotifications(prev =>
                    prev.map(item =>
                        item._id === notification._id
                            ? { ...item, isRead: true }
                            : item
                    )
                );
            }

            setOpen(false);

            if (user?.role === 'Owner') {
                navigate('/owner/bookings');
            } else if (user?.role === 'Customer') {
                navigate('/my-bookings');
            }

        } catch (err) {
            console.error(
                "Mark Read Error:",
                err.response?.data || err.message
            );
        }
    };

    // Delete notification
    const handleDelete = async (id) => {

        try {

            await DeleteNotification(id);

            setNotifications(prev =>
                prev.filter(notification => notification._id !== id)
            );

        } catch (err) {
            console.error(
                "Delete Notification Error:",
                err.response?.data || err.message
            );
        }
    };

    return (
        // <div style={{ position: 'relative' }}>

        //     <button onClick={() => setOpen(!open)}>
        //         🔔 Notifications

        //         {unreadCount > 0 && (
        //             <span style={{
        //                 background: 'red',
        //                 color: 'white',
        //                 borderRadius: '50%',
        //                 padding: '3px 7px',
        //                 marginLeft: '6px'
        //             }}>
        //                 {unreadCount}
        //             </span>
        //         )}
        //     </button>

        //     {open && (
        //         <div style={{
        //             position: 'absolute',
        //             right: 0,
        //             top: '40px',
        //             width: '320px',
        //             maxHeight: '350px',
        //             overflowY: 'auto',
        //             background: 'white',
        //             color: '#222',
        //             border: '1px solid #ddd',
        //             padding: '12px',
        //             borderRadius: '8px',
        //             zIndex: 1000
        //         }}>

        //             <h3>Notifications</h3>

        //             {notifications.length === 0 && (
        //                 <p>No notifications yet.</p>
        //             )}

        //             {notifications.map(notification => (

        //                 <div
        //                     key={notification._id}
        //                     style={{
        //                         padding: '10px',
        //                         marginBottom: '8px',
        //                         background: notification.isRead
        //                             ? '#f5f5f5'
        //                             : '#e8f2ff',
        //                         borderRadius: '6px'
        //                     }}
        //                 >

        //                     <div
        //                         onClick={() =>
        //                             handleNotificationClick(notification)
        //                         }
        //                         style={{ cursor: 'pointer' }}
        //                     >

        //                         <p>{notification.message}</p>

        //                         <small>
        //                             {new Date(
        //                                 notification.createdAt
        //                             ).toLocaleString()}
        //                         </small>

        //                     </div>

        //                     <button
        //                         onClick={() =>
        //                             handleDelete(notification._id)
        //                         }
        //                         style={{
        //                             marginTop: '8px',
        //                             color: 'red',
        //                             cursor: 'pointer'
        //                         }}
        //                     >
        //                         Delete
        //                     </button>

        //                 </div>

        //             ))}

        //         </div>
        //     )}

        // </div>

        <div className="relative">

  {/* Bell Toggle Button */}
  <button
    onClick={() => setOpen(!open)}
    className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white hover:bg-indigo-50/70 text-slate-700 hover:text-indigo-600 text-sm font-semibold border border-slate-200/80 shadow-xs transition-all duration-200 cursor-pointer"
  >
    <span>🔔 Notifications</span>

    {unreadCount > 0 && (
      <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-gradient-to-r from-rose-500 to-red-600 text-white text-xs font-bold shadow-sm animate-pulse">
        {unreadCount}
      </span>
    )}
  </button>

  {/* Dropdown Panel */}
  {open && (
    <div className="absolute right-0 top-12 w-80 sm:w-96 max-h-[400px] overflow-y-auto bg-white text-slate-800 border border-slate-100 rounded-3xl shadow-[0_20px_50px_rgba(8,_112,_184,_0.14)] p-5 z-50">

      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
        <div>
          <div className="w-8 h-1 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full mb-1.5"></div>
          <h3 className="text-base font-extrabold bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent">
            Notifications
          </h3>
        </div>

        {unreadCount > 0 && (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100">
            {unreadCount} Unread
          </span>
        )}
      </div>

      {/* Empty State */}
      {notifications.length === 0 && (
        <div className="text-center py-8 px-4 rounded-2xl bg-slate-50/70 border border-slate-100">
          <p className="text-xs font-medium text-slate-500">
            No notifications yet.
          </p>
        </div>
      )}

      {/* Notifications List */}
      <div className="space-y-2.5">
        {notifications.map((notification) => (
          <div
            key={notification._id}
            className={`p-3.5 rounded-2xl border transition-all duration-200 ${
              notification.isRead
                ? "bg-slate-50/80 border-slate-100 hover:bg-slate-100/70"
                : "bg-gradient-to-r from-indigo-50/80 to-cyan-50/60 border-indigo-100 shadow-xs"
            }`}
          >
            <div
              onClick={() => handleNotificationClick(notification)}
              className="cursor-pointer"
            >
              <div className="flex items-start justify-between gap-2">
                <p
                  className={`text-xs leading-relaxed ${
                    notification.isRead
                      ? "text-slate-600 font-medium"
                      : "text-slate-800 font-semibold"
                  }`}
                >
                  {notification.message}
                </p>

                {!notification.isRead && (
                  <span className="w-2 h-2 rounded-full bg-indigo-600 shrink-0 mt-1.5"></span>
                )}
              </div>

              <small className="block text-[11px] text-slate-400 mt-1.5">
                {new Date(notification.createdAt).toLocaleString()}
              </small>
            </div>

            <div className="flex justify-end mt-2.5 pt-2 border-t border-slate-200/50">
              <button
                onClick={() => handleDelete(notification._id)}
                className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-500 text-rose-600 hover:text-white text-[11px] font-semibold transition-colors cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  )}

</div>

    );
};

export default NotificationBell;
