import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Login = ({ setUser }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = () => {
        const storedUser = JSON.parse(sessionStorage.getItem('registeredUser'));
        if (storedUser && storedUser.email === email && storedUser.password === password) {
            setUser({ email });
            toast.success('Login successful');
            navigate('/dashboard');
        } else {
            toast.error('Invalid credentials');
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-lg-4">
                    <h2>Login</h2>
                    <input
                        type="email"
                        className="form-control mb-2"
                        placeholder="Enter email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        className="form-control mb-2"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button className="btn w-100 btn-primary mb-2" onClick={handleLogin}>
                        Login
                    </button>
                    <div>
                        <span>Don't have an account?</span> <Link style={{ color: 'blue', textDecoration: 'none' }} to="/register"> Register</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;