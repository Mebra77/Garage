import { Link } from 'react-router-dom';

export default function Dashboard({ user, onLogout }) {
  const stats = [
    { title: 'Appointments', value: '3', text: 'Upcoming garage visits' },
    { title: 'Vehicles', value: '1', text: 'Registered vehicle' },
    { title: 'Payments', value: '1', text: 'Recorded payment' },
  ];

  const links = [
    { title: 'Manage Vehicles', path: '/vehicles' },
    { title: 'Manage Services', path: '/services' },
    { title: 'Manage Technicians', path: '/technicians' },
    { title: 'Manage Payments', path: '/payments' },
    { title: 'View Report', path: '/report' },
  ];

  return (
    <section className="mx-auto max-w-4xl text-center">
      <div className="mb-6">
        <p className="font-bold text-blue-600">User Dashboard</p>
        <h1 className="mt-2 text-3xl font-bold">Welcome back, {user?.username || 'User'}</h1>
        <p className="mt-3 text-gray-600">Manage your garage appointments, vehicle details, and service updates in one place.</p>
        <button className="mt-4 rounded bg-red-600 px-4 py-2 text-white" type="button" onClick={onLogout}>
          Logout
        </button>
      </div>

      <div className="mb-4 grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <article className="rounded bg-white p-6 shadow" key={stat.title}>
            <h2 className="text-3xl font-bold text-blue-600">{stat.value}</h2>
            <h3 className="mt-2 font-bold">{stat.title}</h3>
            <p className="text-gray-600">{stat.text}</p>
          </article>
        ))}
      </div>

      <div className="mb-4 grid gap-4 md:grid-cols-5">
        {links.map((link) => (
          <Link className="rounded bg-blue-600 px-4 py-3 text-white" key={link.path} to={link.path}>
            {link.title}
          </Link>
        ))}
      </div>

      <div className="rounded bg-white p-6 shadow">
        <h2 className="text-xl font-bold">Recent Activity</h2>
        <ul className="mt-4 grid gap-3">
          <li className="rounded bg-gray-100 p-3">Oil change appointment confirmed</li>
          <li className="rounded bg-gray-100 p-3">Vehicle inspection report is ready</li>
          <li className="rounded bg-gray-100 p-3">New message from XYZ Garage</li>
        </ul>
      </div>
    </section>
  );
}
