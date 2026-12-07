import { Eye, EyeOff, Lock, User } from "lucide-react";
import { useState } from "react";

function Login() {


    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="min-h-screen bg-[#080808] flex items-center justify-center text-white">

            <div className="w-full max-w-md bg-[#080808] md:bg-[#181818] p-8 rounded-2xl md:border border-white/10">

                <h1 className="text-3xl font-bold text-center mb-2">
                    Chukur <span className="text-[#FFB800]">Burger</span>
                </h1>

                <p className="text-gray-400 text-center mb-8">
                    Admin panelga xush kelibsiz
                </p>

                <form className="space-y-5">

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
                                placeholder="Loginni kiriting"
                                className="w-full p-3 pl-10 rounded-lg bg-[#202020] border border-white/10 outline-none focus:border-[#FFB800]"
                            />
                        </div>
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
                                placeholder="Parolni kiriting"
                                className="w-full p-3 pl-10 pr-10 rounded-lg bg-[#202020] border border-white/10 outline-none focus:border-[#FFB800]"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                            >
                                {showPassword ? <Eye size={18} /> : <EyeOff size={18} /> }
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#FFB800] text-black font-bold py-3 rounded-lg hover:bg-[#e6a600] transition cursor-pointer"
                    >
                        Kirish
                    </button>

                </form>

            </div>
        </div>
    );
}

export default Login;
