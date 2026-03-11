import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import styles from './Auth.module.css';

const Login = () => {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate login
        navigate('/dashboard');
    };

    return (
        <AuthLayout
            title="Lumo Wallet"
            subtitle="Welcome back, please login to your account"
        >
            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.inputGroup}>
                    <label htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="name@example.com"
                        required
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        placeholder="••••••••"
                        required
                    />
                </div>
                <div className={styles.actions}>
                    <label className={styles.checkbox}>
                        <input type="checkbox" />
                        <span>Remember me</span>
                    </label>
                    <a href="#" className={styles.forgot}>Forgot password?</a>
                </div>
                <button type="submit" className={styles.submitBtn}>
                    Sign In
                </button>
                <p className={styles.switch}>
                    Don't have an account? <Link to="/signup">Create one</Link>
                </p>
            </form>
        </AuthLayout>
    );
};

export default Login;
