import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = () => {
        if (email && password) {
            sessionStorage.setItem('registeredUser', JSON.stringify({ email, password }));
            toast.success('Registration successful');
            navigate('/');
        } else {
            toast.error('Please enter all fields');
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-lg-4">
                    <h2>Register</h2>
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
                    <button className="btn w-100 btn-success" onClick={handleRegister}>
                        Register
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Register;