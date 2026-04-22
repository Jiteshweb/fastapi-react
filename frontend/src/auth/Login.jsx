import api from "../api/axios"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { useAuth } from "../AuthContext";

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem("access")
        if (token) {
            navigate("/")
        }
    }, [])

    const handleLogin = async (e) => {
        e.preventDefault()

        const payload = {
            email: e.target.email.value,
            password: e.target.password.value
        }

        try {
            const res = await api.post("auth/login", payload)
            const data = res.data;

            login(data.access, data.user);
            toast.success("Login successful")
            const isAdmin = Number(res?.data?.user?.is_superadmin) === 1
            navigate(isAdmin ? '/admin/roles' : '/')

        } catch (err) {
            console.log(err);
            toast.error("Invalid credentials ")
        }
    }

    return (
        <section className="vh-100 d-flex align-items-center bg-light">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5">
                        <div className="card border-0 shadow-lg rounded-4 p-4">
                            <h3 className="text-center mb-4">Login</h3>

                            <form onSubmit={handleLogin}>
                                <input name="email" type="email" className="form-control mb-3" placeholder="Email" />
                                <input name="password" type="password" className="form-control mb-3" placeholder="Password" />

                                <button className="btn btn-dark w-100 py-2">Login</button>

                                <p className="text-center mt-3 mb-0">
                                    Don't have account? <span onClick={() => navigate("/sign-up")} style={{ cursor: "pointer" }}>Register</span>
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Login