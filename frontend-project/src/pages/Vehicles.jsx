import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000/vehicles';

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({
    licence_plate: '',
    vehicle_type: '',
    vehicle_model: '',
    year_of_manufacture: '',
    owner_name: '',
    owner_contact: '',
    user_id: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  async function loadVehicles() {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setVehicles(data);
    } catch (error) {
      setMessage('Failed to load vehicles. Make sure the backend is running.');
    }
  }

  useEffect(() => {
    loadVehicles();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const response = await fetch(`${API_URL}${editingId ? `/${editingId}` : ''}`, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || 'Failed to add vehicle.');
        return;
      }

      if (editingId) {
        setVehicles((currentVehicles) => currentVehicles.map((vehicle) => (vehicle.vehicle_id === editingId ? data.vehicle : vehicle)));
      } else {
        setVehicles((currentVehicles) => [...currentVehicles, data.vehicle]);
      }
      setFormData({
        licence_plate: '',
        vehicle_type: '',
        vehicle_model: '',
        year_of_manufacture: '',
        owner_name: '',
        owner_contact: '',
        user_id: '',
      });
      setEditingId(null);
      setMessage('Vehicle saved successfully.');
    } catch (error) {
      setMessage('Failed to connect to the backend.');
    }
  }

  function editVehicle(vehicle) {
    setFormData({
      licence_plate: vehicle.licence_plate,
      vehicle_type: vehicle.vehicle_type,
      vehicle_model: vehicle.vehicle_model,
      year_of_manufacture: vehicle.year_of_manufacture,
      owner_name: vehicle.owner_name,
      owner_contact: vehicle.owner_contact,
      user_id: vehicle.user_id || '',
    });
    setEditingId(vehicle.vehicle_id);
    setMessage('');
  }

  async function deleteVehicle(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const data = await response.json();
        setMessage(data.message || 'Failed to delete vehicle.');
        return;
      }

      setVehicles((currentVehicles) => currentVehicles.filter((vehicle) => vehicle.vehicle_id !== Number(id)));
      setEditingId(null);
      setMessage('Vehicle deleted successfully.');
    } catch (error) {
      setMessage('Failed to connect to the backend.');
    }
  }

  return (
    <section className="mx-auto max-w-4xl text-center">
      <div className="mb-6">
        <p className="font-bold text-blue-600">My Vehicles</p>
        <h1 className="mt-2 text-3xl font-bold">Vehicle Details</h1>
        <p className="mt-3 text-gray-600">View your registered vehicle and keep basic service information in one place.</p>
        <Link className="mt-4 inline-block rounded bg-gray-700 px-4 py-2 text-white" to="/dashboard">
          Back to Dashboard
        </Link>
       </div>

      <div className="mb-4 grid gap-4 md:grid-cols-2">
        {vehicles.map((vehicle) => (
          <article className="rounded bg-white p-6 shadow" key={vehicle.vehicle_id}>
            <h2 className="text-xl font-bold">{vehicle.vehicle_model}</h2>
            <p className="mt-2 font-bold text-blue-600">{vehicle.licence_plate}</p>
            <div className="mt-4 grid gap-2">
              <span className="rounded bg-gray-100 p-3">Type: {vehicle.vehicle_type}</span>
              <span className="rounded bg-gray-100 p-3">Year: {vehicle.year_of_manufacture}</span>
              <span className="rounded bg-gray-100 p-3">Owner: {vehicle.owner_name}</span>
              <span className="rounded bg-gray-100 p-3">Contact: {vehicle.owner_contact}</span>
              <span className="rounded bg-gray-100 p-3">User ID: {vehicle.user_id || 'None'}</span>
            </div>
            <button className="mt-4 w-full rounded bg-gray-700 px-4 py-2 text-white" type="button" onClick={() => editVehicle(vehicle)}>
              Edit
            </button>
            <button className="mt-2 w-full rounded bg-red-600 px-4 py-2 text-white" type="button" onClick={() => deleteVehicle(vehicle.vehicle_id)}>
              Delete
            </button>
          </article>
        ))}

        <article className="rounded bg-white p-6 shadow">
          <h2 className="text-xl font-bold">Service Reminder</h2>
          <p className="mt-2 text-gray-600">Next service is due in 15 days.</p>
        </article>
      </div>

      <form className="grid gap-4 rounded bg-white p-6 shadow" onSubmit={handleSubmit}>
        <h2 className="text-xl font-bold">{editingId ? 'Update Vehicle' : 'Add New Vehicle'}</h2>
        <input
          className="rounded border p-3 text-center"
          type="text"
          name="licence_plate"
          value={formData.licence_plate}
          onChange={handleChange}
          placeholder="Licence plate"
          required
        />
        <input
          className="rounded border p-3 text-center"
          type="text"
          name="vehicle_type"
          value={formData.vehicle_type}
          onChange={handleChange}
          placeholder="Vehicle type"
          required
        />
        <input
          className="rounded border p-3 text-center"
          type="text"
          name="vehicle_model"
          value={formData.vehicle_model}
          onChange={handleChange}
          placeholder="Vehicle model"
          required
        />
        <input
          className="rounded border p-3 text-center"
          type="number"
          name="year_of_manufacture"
          value={formData.year_of_manufacture}
          onChange={handleChange}
          placeholder="Year of manufacture"
          required
        />
        <input
          className="rounded border p-3 text-center"
          type="text"
          name="owner_name"
          value={formData.owner_name}
          onChange={handleChange}
          placeholder="Owner name"
          required
        />
        <input
          className="rounded border p-3 text-center"
          type="text"
          name="owner_contact"
          value={formData.owner_contact}
          onChange={handleChange}
          placeholder="Owner contact"
          required
        />
        <input
          className="rounded border p-3 text-center"
          type="number"
          name="user_id"
          value={formData.user_id}
          onChange={handleChange}
          placeholder="User ID"
        />
        <button className="rounded bg-blue-600 px-4 py-2 text-white" type="submit">{editingId ? 'Update Vehicle' : 'Add Vehicle'}</button>
        {editingId && (
          <button className="rounded bg-gray-300 px-4 py-2" type="button" onClick={() => {
            setEditingId(null);
            setFormData({
              licence_plate: '',
              vehicle_type: '',
              vehicle_model: '',
              year_of_manufacture: '',
              owner_name: '',
              owner_contact: '',
              user_id: '',
            });
          }}>
            Cancel Edit
          </button>
        )}
        {message && <p className="text-blue-600">{message}</p>}
      </form>
    </section>
  );
}
