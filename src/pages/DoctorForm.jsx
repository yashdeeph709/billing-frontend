import { useForm } from 'react-hook-form';
import { useMutation, useQuery } from '@tanstack/react-query';
import { api } from '../api/client';


export default function DoctorForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  
  const { data: SPECIALITIES } = useQuery({
    queryKey: ['specialities'],
    queryFn: () => api.get('/doctor/specialities'),
  });


  const mutation = useMutation({
    mutationFn: (data) => api.post('/doctor', data),
    onSuccess: () => {
      reset();
    },
  });

  return (
    <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
      <h3>Add Doctor</h3>

      {mutation.isError && <div className="banner error">{mutation.error.message}</div>}

      <label>
        First Name
        <input {...register('firstName', { required: 'Required' })} />
        {errors.firstName && <span className="error">{errors.firstName.message}</span>}
      </label>

      <label>
        Last Name
        <input {...register('lastName', { required: 'Required' })} />
        {errors.lastName && <span className="error">{errors.lastName.message}</span>}
      </label>

      <label>
        NPI Number
        <input
          {...register('npiNo', {
            required: 'Required',
          })}
        />
        {errors.npiNo && <span className="error">{errors.npiNo.message}</span>}
      </label>

      <label>
        Speciality
        <select {...register('speciality', { required: 'Required' })}>
          <option value="">Select speciality...</option>
          {SPECIALITIES?.items?.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        {errors.speciality && <span className="error">{errors.speciality.message}</span>}
      </label>

      <label>
        Practice Start Date
        <input type="date" {...register('practiceStart', { required: 'Required' })} />
        {errors.practiceStart && <span className="error">{errors.practiceStart.message}</span>}
      </label>

      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? 'Saving...' : 'Save Doctor'}
      </button>
    </form>
  );
}
