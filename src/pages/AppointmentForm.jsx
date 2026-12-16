import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';

export default function AppointmentForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const { data: doctors, isPending: isLoadingDoctor } = useQuery({
    queryKey: ['doctors'],
    queryFn: () => api.get('/doctor'),
  });

  const { data: patients, isPending: isLoadingPatients } = useQuery({
    queryKey: ['patients'],
    queryFn: () => api.get('/patient'),
  });

  const { data: appointments, isPending: isLoadingAppointments, refetch } = useQuery({
    queryKey: ['appointments'],
    queryFn: () => api.get('/appointment'),
  });

  const isLoading = isLoadingDoctor || isLoadingPatients;

  const createMutation = useMutation({
    mutationFn: (data) => api.post('/appointment', data),
    onSuccess: (created) => {
      if (created?.id) navigate(`/appointments/${created.id}`);
      refetch();
      reset();
    },
  });

  const completeMutation = useMutation({
    mutationFn: (apptId = id) => api.put(`/appointment/${apptId}/complete`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointment', id] });
      refetch();
    },
  });

  const cancelMutation = useMutation({
    mutationFn: (apptId = id) => api.put(`/appointment/${apptId}/cancel`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointment', id] });
      refetch();
    },
  });

  const activeError = createMutation.error || completeMutation.error || cancelMutation.error;
  const rowStyle = { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr) 2fr', gap: '8px', alignItems: 'center' };
  const items = appointments?.items || appointments || [];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px', alignItems: 'start' }}>
      
      {/* LEFT: Booking Form */}
      <div className="stack">
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <form onSubmit={handleSubmit((data) => createMutation.mutate(data))}>
            <h3>{'Book Appointment'}</h3>
            {activeError && <div className="banner error">{activeError.message}</div>}

            <label>
              Select Doctor
              <select {...register('doctorId', { required: 'Required' })}>
                <option value="">Select Doctor...</option>
                {doctors?.items?.map((s) => (
                  <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>
                ))}
              </select>
              {errors.doctor && <span className="error">{errors.doctor.message}</span>}
            </label>

            <label>
              Select Patient
              <select {...register('patientId', { required: 'Required' })}>
                <option value="">Select Patient...</option>
                {patients?.items?.map((s) => (
                  <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>
                ))}
              </select>
              {errors.patients && <span className="error">{errors.patients.message}</span>}
            </label>

            <label>
              Date
              <input type="date" {...register('appointmentDate', { required: 'Required' })} />
              {errors.appointmentDate && <span className="error">{errors.appointmentDate.message}</span>}
            </label>

            <div className="row">
              <label style={{ flex: 1 }}>
                Start Time
                <input type="time" {...register('startTime', { required: 'Required' })} />
              </label>
              <label style={{ flex: 1 }}>
                End Time
                <input type="time" {...register('endTime', { required: 'Required' })} />
              </label>
            </div>

            <div className="row">
              <button type="submit" disabled={createMutation.isPending}>
                {createMutation.isPending ? 'Booking...' : 'Book'}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* RIGHT: Appointments Grid */}
      <div className="stack">
        <h3>Appointments</h3>
        {isLoadingAppointments ? (
          <p>Loading...</p>
        ) : (
          <>
            <div style={{ ...rowStyle, fontWeight: 'bold' }}>
              <div>ID</div>
              <div>Doctor</div>
              <div>Patient</div>
              <div>Date</div>
              <div>Start</div>
              <div>End</div>
              <div>Status</div>
              <div>Actions</div>
            </div>

            {items.map((appt) => (
              <div key={appt.appointmentId} style={rowStyle}>
                <div>{appt.appointmentId}</div>
                <div>{appt.doctorId}</div>
                <div>{appt.patientId}</div>
                <div>{(new Date(appt.appointmentDate)).toLocaleString()}</div>
                <div>{appt.startTime}</div>
                <div>{appt.endTime}</div>
                <div>{appt.status}</div>
                <div className="row">
                  {appt.status === 'SCHEDULED' && (
                    <>
                      <button type="button" onClick={() => completeMutation.mutate(appt.appointmentId)}>
                        Complete
                      </button>
                      <button type="button" onClick={() => cancelMutation.mutate(appt.appointmentId)}>
                        Cancel
                      </button>
                    </>
                  )}
                  {appt.status === 'COMPLETED' && (
                    <button type="button" onClick={() => navigate(`/bills/${appt.appointmentId}`)}>
                      View Bill
                    </button>
                  )}
                </div>
              </div>
            ))}
          </>
        )}
      </div>

    </div>
  );
}
