import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000';

export default function Report() {
  const [users, setUsers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [services, setServices] = useState([]);
  const [payments, setPayments] = useState([]);
  const [message, setMessage] = useState('');

  async function loadReportData() {
    try {
      const [usersResponse, vehiclesResponse, techniciansResponse, servicesResponse, paymentsResponse] = await Promise.all([
        fetch(`${API_URL}/users`),
        fetch(`${API_URL}/vehicles`),
        fetch(`${API_URL}/technicians`),
        fetch(`${API_URL}/services`),
        fetch(`${API_URL}/payments`),
      ]);

      setUsers(await usersResponse.json());
      setVehicles(await vehiclesResponse.json());
      setTechnicians(await techniciansResponse.json());
      setServices(await servicesResponse.json());
      setPayments(await paymentsResponse.json());
    } catch (error) {
      setMessage('Failed to load report data. Make sure the backend is running.');
    }
  }

  useEffect(() => {
    loadReportData();

    const onRefresh = () => loadReportData();
    window.addEventListener('report:refresh', onRefresh);

    return () => {
      window.removeEventListener('report:refresh', onRefresh);
    };
  }, []);

  return (
    <section className="mx-auto max-w-5xl">
      <div className="mb-6 text-center">
        <p className="font-bold text-blue-600">Database Report</p>
        <h1 className="mt-2 text-3xl font-bold">Garage System Tables</h1>
        <p className="mt-3 text-gray-600">These tables retrieve the current saved data from the backend.</p>
        {message && <p className="mt-3 text-red-600">{message}</p>}
        <Link className="mt-4 inline-block rounded bg-gray-700 px-4 py-2 text-white" to="/dashboard">
          Back to Dashboard
        </Link>
      </div>

      <div className="grid gap-6">
        <ReportTable
          title="Users"
          headers={['user_id', 'username', 'password']}
          rows={users}
          crud={{
            endpoint: 'users',
            idField: 'user_id',
            fieldOrder: ['username', 'password'],
            labelMap: { username: 'Username', password: 'Password' },
          }}
        />

        <ReportTable
          title="Vehicles"
          headers={['vehicle_id', 'licence_plate', 'vehicle_type', 'vehicle_model', 'year_of_manufacture', 'owner_name', 'owner_contact', 'user_id']}
          rows={vehicles}
          crud={{
            endpoint: 'vehicles',
            idField: 'vehicle_id',
            fieldOrder: ['licence_plate', 'vehicle_type', 'vehicle_model', 'year_of_manufacture', 'owner_name', 'owner_contact', 'user_id'],
            labelMap: {
              licence_plate: 'Licence plate',
              vehicle_type: 'Vehicle type',
              vehicle_model: 'Vehicle model',
              year_of_manufacture: 'Year of manufacture',
              owner_name: 'Owner name',
              owner_contact: 'Owner contact',
              user_id: 'User ID',
            },
          }}
        />

        <ReportTable
          title="Technician"
          headers={['tech_id', 'name', 'role', 'assigned_tasks']}
          rows={technicians}
          crud={{
            endpoint: 'technicians',
            idField: 'tech_id',
            fieldOrder: ['name', 'role', 'assigned_tasks'],
            labelMap: { name: 'Name', role: 'Role', assigned_tasks: 'Assigned tasks' },
          }}
        />

        <ReportTable
          title="Service"
          headers={['s_id', 'vehicle_id', 's_description', 'service_cost', 'service_date']}
          rows={services}
          crud={{
            endpoint: 'services',
            idField: 's_id',
            fieldOrder: ['vehicle_id', 's_description', 'service_cost', 'service_date'],
            labelMap: { vehicle_id: 'Vehicle ID', s_description: 'Service description', service_cost: 'Service cost', service_date: 'Service date' },
          }}
        />

        <ReportTable
          title="Payments"
          headers={['paymentID', 'vehicle_id', 's_id', 'PaymentAmount', 'PaymentDate']}
          rows={payments}
          crud={{
            endpoint: 'payments',
            idField: 'paymentID',
            fieldOrder: ['vehicle_id', 's_id', 'PaymentAmount', 'PaymentDate'],
            labelMap: {
              vehicle_id: 'Vehicle ID',
              s_id: 'Service ID',
              PaymentAmount: 'Payment Amount',
              PaymentDate: 'Payment Date',
            },
          }}
        />
      </div>
    </section>
  );
}


function ReportTable({ title, headers, rows, crud, onCrudSuccess }) {
  const { endpoint, idField, fieldOrder, labelMap } = crud;


  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (editingId == null) return;
    const row = rows.find((r) => r[idField] === editingId);
    if (!row) return;
    const next = {};
    fieldOrder.forEach((f) => {
      next[f] = row[f] ?? '';
    });
    setFormData(next);
  }, [editingId, rows, fieldOrder, idField]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((cur) => ({ ...cur, [name]: value }));
  }

  async function handleUpdate(e) {
    e.preventDefault();
    setMessage('');

    try {
      const response = await fetch(`http://localhost:5000/${endpoint}/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message || 'Update failed');
        return;
      }

      setMessage('Updated successfully');
      setEditingId(null);
      if (onCrudSuccess) onCrudSuccess();
      window.dispatchEvent(new Event('report:refresh'));
    } catch {
      setMessage('Failed to connect to backend');
    }
  }

  async function handleDelete(id) {
    setMessage('');
    try {
      const response = await fetch(`http://localhost:5000/${endpoint}/${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message || 'Delete failed');
        return;
      }
      window.dispatchEvent(new Event('report:refresh'));
    } catch {
      setMessage('Failed to connect to backend');
    }
  }

  return (
    <div className="overflow-x-auto rounded bg-white p-4 shadow">
      <h2 className="mb-3 text-xl font-bold text-blue-600">{title}</h2>

      <table className="w-full border-collapse text-left">
        <thead>
          <tr>
            {headers.map((header) => (
              <th className="border bg-gray-100 p-2" key={header}>{header}</th>
            ))}
            <th className="border bg-gray-100 p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className="border p-2 text-center text-gray-500" colSpan={headers.length + 1}>
                No data found
              </td>
            </tr>
          ) : (
            rows.map((row, index) => (
              <tr key={`${title}-${index}`}>
                {headers.map((header) => (
                  <td className="border p-2" key={header}>{row[header] ?? ''}</td>
                ))}
                <td className="border p-2">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <button
                      className="rounded bg-gray-700 px-3 py-1 text-white"
                      type="button"
                      onClick={() => setEditingId(row[idField])}
                    >
                      Edit
                    </button>
                    <button
                      className="rounded bg-red-600 px-3 py-1 text-white"
                      type="button"
                      onClick={() => handleDelete(row[idField])}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div />
        <button
          className="rounded bg-blue-600 px-4 py-2 text-white"
          type="button"
          onClick={() => {
            // “Add new” uses the same form UI, but posts to the collection endpoint.
            setEditingId('NEW');
            const next = {};
            fieldOrder.forEach((f) => {
              next[f] = '';
            });
            setFormData(next);
            setMessage('');
          }}
        >
          Add
        </button>
      </div>

      {(editingId != null || (crud && typeof editingId !== 'undefined')) && editingId === 'NEW' && (
        <form className="mt-4 grid gap-3 rounded bg-gray-50 p-4" onSubmit={(e) => {
          e.preventDefault();
          // For add, reuse handleUpdate logic by switching request method.
          // If you need a dedicated POST later, this block can be refactored.
          // We implement add here to avoid changing other logic.
          (async () => {
            setMessage('');
            try {
              const response = await fetch(`http://localhost:5000/${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
              });
              const data = await response.json();
              if (!response.ok) {
                setMessage(data.message || 'Add failed');
                return;
              }
              setMessage('Added successfully');
              setEditingId(null);
              setFormData({});
              window.dispatchEvent(new Event('report:refresh'));
            } catch {
              setMessage('Failed to connect to backend');
            }
          })();
        }}>
          <h3 className="text-lg font-bold text-blue-600">Add new {title.slice(0, -1)}</h3>
          {fieldOrder.map((field) => (
            <input
              key={field}
              className="rounded border p-2 text-center"
              name={field}
              value={formData[field] ?? ''}
              onChange={handleChange}
              placeholder={labelMap?.[field] || field}
              required={field !== undefined}
            />
          ))}
          <div className="flex flex-col gap-2 sm:flex-row">
            <button className="rounded bg-blue-600 px-4 py-2 text-white" type="submit">Add</button>
            <button
              className="rounded bg-gray-300 px-4 py-2"
              type="button"
              onClick={() => {
                setEditingId(null);
                setFormData({});
                setMessage('');
              }}
            >
              Cancel
            </button>
          </div>
          {message && <p className="text-blue-600">{message}</p>}
        </form>
      )}

      {editingId != null && editingId !== 'NEW' && (
        <form className="mt-4 grid gap-3 rounded bg-gray-50 p-4" onSubmit={handleUpdate}>
          <h3 className="text-lg font-bold text-blue-600">Update {title}</h3>
          {fieldOrder.map((field) => (
            <input
              key={field}
              className="rounded border p-2 text-center"
              name={field}
              value={formData[field] ?? ''}
              onChange={handleChange}
              placeholder={labelMap?.[field] || field}
              required={field !== undefined}
            />
          ))}
          <div className="flex flex-col gap-2 sm:flex-row">
            <button className="rounded bg-blue-600 px-4 py-2 text-white" type="submit">Update</button>
            <button
              className="rounded bg-gray-300 px-4 py-2"
              type="button"
              onClick={() => {
                setEditingId(null);
                setFormData({});
                setMessage('');
              }}
            >
              Cancel
            </button>
          </div>
          {message && <p className="text-blue-600">{message}</p>}
        </form>
      )}

    </div>
  );
}

