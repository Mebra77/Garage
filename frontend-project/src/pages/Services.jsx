import SimpleManager from './SimpleManager';

export default function Services() {
  return (
    <SimpleManager
      title="Services"
      description="Manage garage services offered to customers."
      endpoint="services"
      itemKey="service"
      idField="s_id"
      titleField="s_description"
      fields={[
        { name: 'vehicle_id', label: 'Vehicle ID', type: 'number' },
        { name: 's_description', label: 'Service description', type: 'text' },
        { name: 'service_cost', label: 'Service cost', type: 'number' },
        { name: 'service_date', label: 'Service date', type: 'date' },
      ]}
    />
  );
}
