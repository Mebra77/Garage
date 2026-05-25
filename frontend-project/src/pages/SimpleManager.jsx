import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000';

export default function SimpleManager({ title, description, endpoint, itemKey, idField, titleField, fields }) {
  const emptyForm = fields.reduce((values, field) => ({ ...values, [field.name]: '' }), {});
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  async function loadItems() {
    try {
      const response = await fetch(`${API_BASE_URL}/${endpoint}`);
      const data = await response.json();
      setItems(data);
    } catch (error) {
      setMessage(`Failed to load ${title.toLowerCase()}.`);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');

    try {
      const response = await fetch(`${API_BASE_URL}/${endpoint}${editingId ? `/${editingId}` : ''}`, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || `Failed to add ${title.toLowerCase()}.`);
        return;
      }

      if (editingId) {
        setItems((currentItems) => currentItems.map((item) => (item[idField] === editingId ? data[itemKey] : item)));
      } else {
        setItems((currentItems) => [...currentItems, data[itemKey]]);
      }
      setFormData(emptyForm);
      setEditingId(null);
      setMessage(`${title.slice(0, -1)} saved successfully.`);
    } catch (error) {
      setMessage('Failed to connect to backend.');
    }
  }

  function editItem(item) {
    const nextFormData = fields.reduce((values, field) => ({ ...values, [field.name]: item[field.name] || '' }), {});
    setFormData(nextFormData);
    setEditingId(item[idField]);
    setMessage('');
  }

  async function deleteItem(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/${endpoint}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const data = await response.json();
        setMessage(data.message || 'Delete failed.');
        return;
      }

      setItems((currentItems) => currentItems.filter((item) => item[idField] !== id));
      setMessage('Deleted successfully.');
    } catch (error) {
      setMessage('Failed to connect to backend.');
    }
  }

  return (
    <section className="mx-auto max-w-4xl text-center">
      <div className="mb-6">
        <p className="font-bold text-blue-600">Garage Management</p>
        <h1 className="mt-2 text-3xl font-bold">{title}</h1>
        <p className="mt-3 text-gray-600">{description}</p>
        <Link className="mt-4 inline-block rounded bg-gray-700 px-4 py-2 text-white" to="/dashboard">
          Back to Dashboard
        </Link>
      </div>

      <div className="mb-4 grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <article className="rounded bg-white p-6 shadow" key={item[idField]}>
            <h2 className="mb-4 text-xl font-bold">{item[titleField]}</h2>
            <div className="grid gap-2">
              {fields.map((field) => (
                <span className="rounded bg-gray-100 p-3" key={field.name}>
                  {field.label}: {item[field.name]}
                </span>
              ))}
            </div>
            <button className="mt-4 w-full rounded bg-gray-700 px-4 py-2 text-white" type="button" onClick={() => editItem(item)}>
              Edit
            </button>
            <button className="mt-2 w-full rounded bg-red-600 px-4 py-2 text-white" type="button" onClick={() => deleteItem(item[idField])}>
              Delete
            </button>
          </article>
        ))}
      </div>

      <form className="grid gap-4 rounded bg-white p-6 shadow" onSubmit={handleSubmit}>
        <h2 className="text-xl font-bold">{editingId ? 'Update' : 'Add'} {title.slice(0, -1)}</h2>
        {fields.map((field) => (
          <input
            className="rounded border p-3 text-center"
            key={field.name}
            type={field.type}
            name={field.name}
            value={formData[field.name]}
            onChange={handleChange}
            placeholder={field.label}
            required
          />
        ))}
        <button className="rounded bg-blue-600 px-4 py-2 text-white" type="submit">
          {editingId ? 'Update' : 'Add'} {title.slice(0, -1)}
        </button>
        {editingId && (
          <button className="rounded bg-gray-300 px-4 py-2" type="button" onClick={() => {
            setEditingId(null);
            setFormData(emptyForm);
          }}>
            Cancel Edit
          </button>
        )}
        {message && <p className="text-blue-600">{message}</p>}
      </form>
    </section>
  );
}
