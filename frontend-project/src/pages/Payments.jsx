import SimpleManager from './SimpleManager';

export default function Payments() {
  return (
    <SimpleManager
      title="Payments"
      description="Record and manage customer garage payments."
      endpoint="payments"
      itemKey="payment"
      idField="paymentID"
      titleField="PaymentAmount"
      fields={[
        { name: 'vehicle_id', label: 'Vehicle ID', type: 'number' },
        { name: 's_id', label: 'Service ID', type: 'number' },
        { name: 'PaymentAmount', label: 'Payment amount', type: 'number' },
        { name: 'PaymentDate', label: 'Payment date', type: 'date' },
      ]}
    />
  );
}
