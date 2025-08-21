import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/authContext";
import { useTranslation } from "react-i18next";
import backImg from "../assets/back.jpg";

export default function LoginPage() {
    const { t, i18n } = useTranslation();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { login, user } = useAuth();

    React.useEffect(() => {
        if (user) navigate("/dashboard");
    }, [user, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const success = login("admin", "1234");
        if (success) {
            navigate("/dashboard");
        } else {
            setError(t("error_login"));
        }
    };

    const handleDirectLogin = () => {
        const success = login("admin", "1234");
        if (success) {
            navigate("/dashboard");
        } else {
            setError(t("error_login"));
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            <div className="w-full h-[50vh] min-h-[320px] max-h-[600px] overflow-hidden rounded-b-3xl shadow-xl p-0 m-0 relative flex items-center justify-center">
                <img src={backImg} alt="Banner" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute top-8 right-8 flex gap-2 z-20">
                    <button
                        onClick={() => i18n.changeLanguage("en")}
                        className={`px-3 py-1 rounded font-semibold text-sm transition ${i18n.language === "en" ? "bg-black text-white" : "bg-gray-200 text-gray-700"}`}
                    >EN</button>
                    <button
                        onClick={() => i18n.changeLanguage("tr")}
                        className={`px-3 py-1 rounded font-semibold text-sm transition ${i18n.language === "en" ? "bg-gray-200 text-gray-700" : "bg-black text-white"}`}
                    >TR</button>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-2/3 flex flex-col items-center justify-center z-10 w-full px-4">
                    <h1 className="text-2xl md:text-3xl font-bold text-white mb-1 drop-shadow-lg">{t("login")}</h1>
                    <p className="text-white text-sm md:text-base opacity-90 drop-shadow mb-2 text-center">{t("login_subtitle")}</p>
                </div>
                <div className="absolute inset-0 bg-black/40" />
            </div>
            <div className="flex flex-1 items-center justify-center">
                <div className="bg-white rounded-2xl shadow-2xl p-14 md:p-16 w-full max-w-xl flex flex-col gap-10 border border-gray-100 min-h-[420px] md:min-h-[480px] -translate-y-1/4">
                    {error && <div className="text-red-500 text-center font-medium text-sm">{error}</div>}

                    {/* Direkt giriş butonu */}
                    <button
                        onClick={handleDirectLogin}
                        className="w-full bg-black text-white py-3 rounded-lg font-semibold text-lg shadow hover:bg-gray-900 transition"
                    >
                        {t("direct_login")}
                    </button>

                    <div className="text-center text-gray-500 text-sm">
                        {t("or_login_with_form")}
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        <div>
                            <label className="block mb-1 font-medium text-gray-700 text-base">{t("username")}</label>
                            <input
                                type="text"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black text-base transition"
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                                required
                                autoFocus
                            />
                        </div>
                        <div>
                            <label className="block mb-1 font-medium text-gray-700 text-base">{t("password")}</label>
                            <input
                                type="password"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black text-base transition"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="w-full bg-gray-800 text-white py-3 rounded-lg font-semibold text-lg shadow hover:bg-gray-700 transition">{t("login")}</button>
                    </form>
                </div>
            </div>
        </div>
    );
} 