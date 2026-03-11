import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import styles from './Auth.module.css';

const Signup = () => {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate signup
        navigate('/dashboard');
    };

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Join Lumo and manage your assets with ease"
        >
            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.inputGroup}>
                    <label htmlFor="name">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        placeholder="John Doe"
                        required
                    />
                </div>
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
                <button type="submit" className={styles.submitBtn}>
                    Register
                </button>
                <p className={styles.switch}>
                    Already have an account? <Link to="/login">Sign In</Link>
                </p>
            </form>
        </AuthLayout>
    );
};

export default Signup;
