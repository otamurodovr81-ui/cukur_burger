import { Eye, EyeOff, Lock, User } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {


    const [showPassword, setShowPassword] = useState(false);
    
    const [errors, setErrors] = useState({
        login: "",
        password: "",
    });

    const [formData, setFormData] = useState({
        login: "",
        password: "",
    });
    
    // login porol xatosi
    const [serverError, setServerError] = useState("");

    const navigate = useNavigate();

    const emailRegex = /^[a-zA-Z 0-9]{2,}$/;

    
    const handleLogin = async (e) => {
        e.preventDefault();

        const newErrors = {
            login: "",
            password: "",
        };

        if (!emailRegex.test(formData.login)) {
            newErrors.login = "Login noto'g'ri kiritildi!";
        }

        if (!formData.password.trim()) {
            newErrors.password = "Parolni kiriting!";
        }

        setErrors(newErrors);

        if (newErrors.login || newErrors.password) {
            return;
        }

        try {
            const res = await fetch("https://cukur-burger-beckent-3.onrender.com/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message);
            }

            
            localStorage.setItem("adminToken", data.token);

            console.log("Admin muvaffaqiyatli kirdi!");

            navigate("/admin/products");

        } catch (error) {
            setServerError(error.message);
        }
    };



    return (
        <div className="min-h-[100dvh] bg-[#080808] flex items-center justify-center text-white">

            <div className="w-full max-w-md bg-[#080808] md:bg-[#181818] p-8 rounded-2xl md:border border-white/10">

                <h1 className="text-3xl font-bold text-center mb-2">
                    Chukur <span className="text-[#FFB800]">Burger</span>
                </h1>

                <p className="text-gray-400 text-center mb-8">
                    Admin panelga xush kelibsiz
                </p>

                <form
                    onSubmit={handleLogin}
                    className="space-y-5"
                >

                    <div>
                        <label className="block mb-2 text-sm">
                            Login
                        </label>

                        <div className="relative  group">
                            <User
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none group-focus-within:text-[#FFB800]"
                            />

                            <input
                                type="text"
                                value={formData.login}
                                onChange={(e) =>
                                    setFormData({ ...formData, login: e.target.value })
                                }
                                placeholder="Loginni kiriting"
                                className="w-full p-3 pl-10 rounded-lg bg-[#202020] border border-white/10 outline-none focus:border-[#FFB800]"
                            />
                           
                        </div>
                        {errors.login && (
                            <p className="text-red-500 text-xs mt-2">
                                {errors.login}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block mb-2 text-sm">
                            Parol
                        </label>

                        <div className="relative group">
                            <Lock
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-[#FFB800] transition-colors pointer-events-none"
                            />

                            <input
                                type={showPassword ? "text" : "password"}
                                value={formData.password}
                                onChange={(e) =>
                                    setFormData({ ...formData, password: e.target.value })
                                }
                                placeholder="Parolni kiriting"
                                className="w-full p-3 pl-10 pr-10 rounded-lg bg-[#202020] border border-white/10 outline-none focus:border-[#FFB800]"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword) }
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                            >
                                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                            </button>

                            
                        </div>
                        {errors.password && (
                            <p className="text-red-500 text-xs mt-2">
                                {errors.password}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#FFB800] text-black font-bold py-3 rounded-lg hover:bg-[#e6a600] transition cursor-pointer"
                    >
                        Kirish
                    </button>

                    {serverError && (
                        <p className="text-red-500 text-sm text-center">
                            {serverError}
                        </p>
                    )}

                </form>

            </div>
        </div>
    );
}

export default Login;
