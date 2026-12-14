import { useState } from "react"
import { useForm } from "react-hook-form"
export default function Auth() {
    const [mode, setMode] = useState('signup');
  
    const {
    register,
    handleSubmit,
    formState: { errors },
    } = useForm({
        defaultValues: {
        email: "",
        password: "",
        },
    });

    function onSubmit() {
        alert('hello')
    }

    return (
        <div className="page">
            <div className="container">
                <div className="auth-container">
                    <h1 className="page-title">
                        {mode === 'signup' ? 'Sign up' : 'Login'}
                    </h1>
                    <form action="" className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="email">Email</label>
                            <input className="form-input" type="email" id="email"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                    value: /^\S+@\S+\.\S+$/,
                                    message: "Enter a valid email address",
                                    },
                                })}/>
                                {errors.email && (
                                    <span className="form-error">{errors.email.message}</span>
                                )}
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="password">Password</label>
                            <input className="form-input" type="password" id="password"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                    value: 8,
                                    message: "Must be at least 8 characters",
                                    },
                                })}
                            />
                            {errors.password && (
                                <span className="form-error">{errors.password.message}</span>
                            )}
                        </div>
                        <button type="submit" className="btn btn-primary btn-large">
                            {mode === 'signup' ? 'Sign up' : 'Login'}
                        </button>
                    </form>

                    <div className="auth-switch">
                        {mode === 'signup' ? (
                            <p>Already have an account? <span className="auth-link" onClick={()=>{setMode('login')}}>Log in</span></p>
                        ) : (
                            <p>Don't have an account? <span className="auth-link" onClick={()=>{setMode('signup')}}>Sign up</span></p>
                        )}
                        
                    </div>
                </div>
            </div>
        </div>
    )
}