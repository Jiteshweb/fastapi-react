import api from "../api/axios"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

function Register() {
    const navigate = useNavigate()

    const handleRegister = async (e) => {
        e.preventDefault()

        const data = {
            full_name: e.target.full_name.value,
            email: e.target.email.value,
            password: e.target.password.value
        }

        try {
            const res = await api.post("auth/register", data)
            toast.success(res.data.message)
            setTimeout(() => navigate("/login"), 1500)
        } catch (err) {
            console.err(err);
            toast.error(err.response?.data?.detail || "Something went wrong")
        }
    }

    return (
        <>
            <section className="py-5">
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-md-6">

                            <div className="card shadow border-0 rounded-4 p-5">
                                <h2 className="text-center mb-4">Create Account</h2>

                                <form onSubmit={handleRegister}>
                                    <div className="mb-3">
                                        <label className="form-label">Full Name</label>
                                        <input type="text" name="full_name" className="form-control form-control-lg" placeholder="Enter your name" />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Email</label>
                                        <input type="email" name="email" className="form-control form-control-lg" placeholder="Enter your email" />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Password</label>
                                        <input type="password" name="password" className="form-control form-control-lg" placeholder="Enter password" />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Confirm Password</label>
                                        <input type="password" className="form-control form-control-lg" placeholder="Confirm password" />
                                    </div>

                                    <div className="form-check mb-3">
                                        <input className="form-check-input" type="checkbox" />
                                        <label className="form-check-label">
                                            I agree to Terms & Conditions
                                        </label>
                                    </div>

                                    <div className="d-grid">
                                        <button type="submit" className="btn btn-dark btn-lg">
                                            Sign Up
                                        </button>
                                    </div>

                                    <div className="text-center mt-3">
                                        <span>Already have an account? </span>
                                        <span
                                            onClick={() => navigate("/login")}
                                            style={{ cursor: "pointer" }}
                                            className="text-decoration-none"
                                        >
                                            Login
                                        </span>
                                    </div>
                                </form>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Register