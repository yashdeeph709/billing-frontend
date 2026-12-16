import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';

function currency(data){
  return "$"+data;
}

export default function BillView() {
  const { billId } = useParams();
  const navigate = useNavigate();

  const { data: bill, isPending, isError } = useQuery({
    queryKey: ['bill', billId],
    queryFn: () => api.get(`/bill/appointment/${billId}`),
    enabled: !!billId,
  });

  if (isPending) return <p>Loading bill...</p>;
  if (isError || !bill) return <p>Could not load bill.</p>;

  const rowStyle = { display: 'flex', justifyContent: 'space-between' };

  return (
    <div className="stack" style={{ maxWidth: '400px' }}>
      <h3>Consultation Bill #{bill.id}</h3>

      <div className="stack">
        <div style={rowStyle}>
          <span>Consultation Charge</span>
          <span>{currency(bill.baseFee)}</span>
        </div>

        <div style={rowStyle}>
          <span>Discount</span>
          <span>-{currency(bill.discount)}</span>
        </div>

        <div style={rowStyle}>
          <span>Tax (12%)</span>
          <span>{currency(bill.taxAmount)}</span>
        </div>

        <hr />

        <div style={rowStyle}>
          <strong>Total Bill Amount</strong>
          <strong>{currency(bill.totalAmount)}</strong>
        </div>

        <div style={rowStyle}>
          <span>Insurance Covered (90%)</span>
          <span>-{currency(bill.insuranceCovered)}</span>
        </div>

        <hr />

        <div style={rowStyle}>
          <strong>Final Payable (Copay)</strong>
          <strong>{currency(bill.finalDueAmount)}</strong>
        </div>
      </div>

      <button type="button" className="secondary" onClick={() => navigate(-1)}>
        Back
      </button>
    </div>
  );
}
