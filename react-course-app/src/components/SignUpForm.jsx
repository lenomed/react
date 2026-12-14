import {useForm} from 'react-hook-form';


export default function SignupForm() {
  const {register, handleSubmit, formState: { errors }} = useForm();

  function onSubmit(data) {
    alert(`Account created with the email: ${data.email} and password: ${data.password}`);
    
  }

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h1>Sign Up</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: "1rem" }}>
          <label>
            Email
            <input
              type="email"
              placeholder="you@example.com"
              {...register("email", { required: 'Email is required' })}
            />
          </label>

          {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>
            Password
            <input type="password" placeholder="••••••••" {...register("password", { required: 'Password is required', minLength: {
              value: 8,
              message: 'Password must be at least 8 characters long'
            }, maxLength: {
              value: 15,
              message: 'Password must not exceed 15 characters'
            } })} />
          </label>

          {errors.password && <p style={{ color: "red" }}>{errors.password.message}</p>}
        </div>

        <button type="submit">Create account</button>
      </form>
    </div>
  );
}
