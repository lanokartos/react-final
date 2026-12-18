import { useState, type SubmitEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { USERS } from '../data/users';

export default function LoginPage() {
  const { user, error, login, logout } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const isSuccess = login(email, password);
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

      <form className="form-stack" onSubmit={handleSubmit}>
        <div className="form-field">
          <label className="form-field__label" htmlFor="login-email">
            Email
          </label>
          <input
            id="login-email"
            className="form-field__input"
            type="email"
            required
            placeholder="anton@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label className="form-field__label" htmlFor="login-password">
            Password
          </label>
          <input
            id="login-password"
            className="form-field__input"
            type="password"
            required
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="form-error">{error}</p>}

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
