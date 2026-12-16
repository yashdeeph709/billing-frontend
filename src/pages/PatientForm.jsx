import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { api } from '../api/client';

export default function PatientForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const mutation = useMutation({
    mutationFn: (data) => api.post('/patient', data),
    onSuccess: () => {
      reset();
    },
  });

  return (
    <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
      <h3>Add Patient</h3>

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
        Date of Birth
        <input type="date" {...register('dateOfBirth')} />
      </label>

      <hr style={{ width: '100%', border: 0, borderTop: '1px solid #eee' }} />

      <label>
        BIN No.
        <input {...register('binNo', { required: 'Required' })} />
        {errors?.binNo && <span className="error">{errors.binNo.message}</span>}
      </label>

      <label>
        PCN No.
        <input {...register('pcnNo', { required: 'Required' })} />
        {errors?.pcnNo && <span className="error">{errors.pcnNo.message}</span>}
      </label>

      <label>
        Member ID
        <input {...register('memberId')} />
      </label>

      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? 'Saving...' : 'Save Patient'}
      </button>
    </form>
  );
}
