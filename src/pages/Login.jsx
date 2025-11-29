import { useState, useEffect } from 'react';
import { useNavigate, Link, useNavigationType } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, logout, user } = useAuth();
  const navigationType = useNavigationType();
  const [captchaQuestion, setCaptchaQuestion] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState(null);
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaError, setCaptchaError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    // validate captcha
    if (captchaAnswer === null) {
      setCaptchaError('Captcha not generated');
      return;
    }

    if (String(captchaAnswer) !== String(captchaInput).trim()) {
      setCaptchaError('Captcha answer is incorrect');
      return;
    }

    setCaptchaError('');

    const result = login(email, password, { captchaVerified: true });
    if (result.success) {
      if (result.user.role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/user-dashboard');
      }
    } else {
      setError(result.error);
    }
  };

  const generateCaptcha = () => {
    const { question, answer } = generateRandomCaptchaPair();
    setCaptchaQuestion(question);
    setCaptchaAnswer(answer);
    setCaptchaInput('');
    setCaptchaError('');
  };

  useEffect(() => {
    if (navigationType === 'POP' && user) {
      // arrived via browser back/forward navigation — force logout so credentials are required again
      logout();
    }
  }, [navigationType, user, logout]);

  useEffect(() => {
    generateCaptcha();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Login to Smart City</h2>

        <div className="demo-credentials">
          <p><strong>Demo Credentials:</strong></p>
          <p>Admin: admin@smartcity.com / admin123</p>
          <p>User: user@smartcity.com / user123</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          <div className="form-group captcha-group">
            <label htmlFor="captcha">Captcha — prove you're human</label>
            <div className="captcha-row">
              <div className="captcha-question">{captchaQuestion || 'Loading...'}</div>
              <button
                type="button"
                className="captcha-refresh"
                onClick={() => {
                  generateCaptcha();
                }}
                title="Refresh captcha"
              >
                ↻
              </button>
            </div>

            <input
              type="text"
              id="captcha"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
              placeholder="Enter captcha answer"
            />

            {captchaError && <div className="error-message small">{captchaError}</div>}
          </div>

          <button type="submit" className="auth-button">Login</button>
        </form>

        <p className="auth-link">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
};

// generate simple arithmetic captcha on initial load
function generateRandomCaptchaPair() {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  const ops = ['+', '-'];
  const op = ops[Math.floor(Math.random() * ops.length)];
  const question = `What is ${a} ${op} ${b}?`;
  const answer = op === '+' ? a + b : a - b;
  return { question, answer };
}

// ensure captcha is generated when component mounts
// (we use a small HOC here to keep the function pure above and still call set state)
// react hooks used in component so regenerate only when component renders next


export default Login;
