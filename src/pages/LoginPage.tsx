import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { USERS } from '../data/users';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useAuthStore } from '../store/useAuthStore';

const loginSchema = z.object({
  email: z.email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const user = useAuthStore((state) => state.user);
  useDocumentTitle(user !== null ? 'Account | Shop' : 'Sign in | Shop');
  const error = useAuthStore((state) => state.error);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);

  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  function onSubmit(values: LoginFormValues) {
    const isSuccess = login(values.email, values.password);
    if (isSuccess) {
      navigate('/');
    }
  }

  if (user !== null) {
    return (
      <section className="auth-card">
        <h1 className="auth-card__title">Account</h1>
        <p className="auth-card__subtitle">
          Signed in as {user.name} ({user.email})
        </p>
        <button type="button" className="btn-secondary" onClick={logout}>
          Logout
        </button>
      </section>
    );
  }

  return (
    <section className="auth-card">
      <h1 className="auth-card__title">Sign in</h1>
      <p className="auth-card__subtitle">
        Use one of the demo accounts below to log in.
      </p>

      <form className="form-stack" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-field">
          <label className="form-field__label" htmlFor="login-email">
            Email
          </label>
          <input
            id="login-email"
            className="form-field__input"
            type="email"
            placeholder="anton@gmail.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'login-email-error' : undefined}
            {...register('email')}
          />
          {errors.email && (
            <p id="login-email-error" className="form-error">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="form-field">
          <label className="form-field__label" htmlFor="login-password">
            Password
          </label>
          <input
            id="login-password"
            className="form-field__input"
            type="password"
            placeholder="Enter password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? 'login-password-error' : undefined
            }
            {...register('password')}
          />
          {errors.password && (
            <p id="login-password-error" className="form-error">
              {errors.password.message}
            </p>
          )}
        </div>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn-primary">
          Sign in
        </button>
      </form>

      <div className="auth-hint">
        <strong>Demo accounts:</strong>
        {USERS.map((demoUser) => (
          <div key={demoUser.id}>
            {demoUser.email} / {demoUser.password}
          </div>
        ))}
      </div>
    </section>
  );
}
