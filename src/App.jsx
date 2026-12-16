import { Routes, Route, Navigate, NavLink } from 'react-router-dom';
import PatientForm from './pages/PatientForm';
import DoctorForm from './pages/DoctorForm';
import AppointmentForm from './pages/AppointmentForm';
import BillView from './pages/BillView';

export default function App() {
  return (
    <>
      <nav>
        <strong>Clinic</strong>
        <NavLink to="/patients/new">Patients</NavLink>
        <NavLink to="/doctors/new">Doctors</NavLink>
        <NavLink to="/appointments/new">Appointments</NavLink>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/patients/new" replace />} />
          <Route path="/patients/new" element={<PatientForm />} />
          <Route path="/doctors/new" element={<DoctorForm />} />
          <Route path="/appointments/new" element={<AppointmentForm mode="create" />} />
          <Route path="/appointments/:id" element={<AppointmentForm mode="view" />} />
          <Route path="/bills/:billId" element={<BillView />} />
        </Routes>
      </main>
    </>
  );
}
