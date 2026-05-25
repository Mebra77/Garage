import SimpleManager from './SimpleManager';

export default function Technicians() {
  return (
    <SimpleManager
      title="Technicians"
      description="Manage mechanics and technicians available at the garage."
      endpoint="technicians"
      itemKey="technician"
      idField="tech_id"
      titleField="name"
      fields={[
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'role', label: 'Role', type: 'text' },
        { name: 'assigned_tasks', label: 'Assigned tasks', type: 'text' },
      ]}
    />
  );
}
