import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../store/authContext";

const PRIMARY = "#006fff";
const BORDER = "#E5E7EB";

export default function SettingsPage() {
    const { t, i18n } = useTranslation();
    const { logout, user } = useAuth();
    const [profile, setProfile] = useState({
        username: user?.username || "demo",
        email: "demo@example.com",
        avatar: "https://ui-avatars.com/api/?name=Demo+User&background=78a2b3&color=fff&size=128"
    });
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [theme, setTheme] = useState("light");
    const [emailNotif, setEmailNotif] = useState(true);
    const [sysNotif, setSysNotif] = useState(false);

    const handleProfileChange = e => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen bg-white py-8">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-2xl font-bold mb-6 text-gray-900">{t("settings")}</h1>
                <div className="bg-white rounded-2xl shadow p-8 border border-[#E5E7EB] flex flex-col gap-8">
                    <div>
                        <label className="block mb-2 font-medium text-gray-700">{t("profile_info")}</label>
                        <div className="flex items-center gap-4 mb-4">
                            <img src={profile.avatar} alt="avatar" className="w-16 h-16 rounded-full border border-[#E5E7EB]" />
                            <div>
                                <input name="username" value={profile.username} onChange={handleProfileChange} className="border border-[#E5E7EB] rounded-lg px-4 py-2 mb-2 w-48 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#78a2b3] text-base transition" />
                                <input name="email" value={profile.email} onChange={handleProfileChange} className="border border-[#E5E7EB] rounded-lg px-4 py-2 w-48 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#78a2b3] text-base transition" />
                            </div>
                        </div>
                        <button onClick={() => setShowPasswordModal(true)} className="bg-[#006fff] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#0056cc] transition">{t("change_password")}</button>
                    </div>
                    <div>
                        <label className="block mb-2 font-medium text-gray-700">{t("language_theme")}</label>
                        <div className="flex gap-2 mb-2">
                            <button
                                onClick={() => i18n.changeLanguage("tr")}
                                className={`px-4 py-2 rounded-lg font-semibold text-base transition border border-[#E5E7EB] ${i18n.language === "tr" ? "bg-[#006fff] text-white" : "bg-white text-[#006fff]"}`}
                            >TR</button>
                            <button
                                onClick={() => i18n.changeLanguage("en")}
                                className={`px-4 py-2 rounded-lg font-semibold text-base transition border border-[#E5E7EB] ${i18n.language === "en" ? "bg-[#006fff] text-white" : "bg-white text-[#006fff]"}`}
                            >EN</button>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => setTheme("light")} className={`px-4 py-2 rounded-lg font-semibold text-base transition border border-[#E5E7EB] ${theme === "light" ? "bg-[#006fff] text-white" : "bg-white text-[#006fff]"}`}>{t("light_theme")}</button>
                            <button onClick={() => setTheme("dark")} className={`px-4 py-2 rounded-lg font-semibold text-base transition border border-[#E5E7EB] ${theme === "dark" ? "bg-[#22292f] text-white" : "bg-white text-[#006fff]"}`}>{t("dark_theme")}</button>
                        </div>
                    </div>
                    <div>
                        <label className="block mb-2 font-medium text-gray-700">{t("notifications")}</label>
                        <div className="flex items-center gap-4 mb-2">
                            <input type="checkbox" checked={emailNotif} onChange={() => setEmailNotif(!emailNotif)} className="accent-[#78a2b3] w-5 h-5" />
                            <span>{t("email_notifications")}</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <input type="checkbox" checked={sysNotif} onChange={() => setSysNotif(!sysNotif)} className="accent-[#78a2b3] w-5 h-5" />
                            <span>{t("system_notifications")}</span>
                        </div>
                    </div>
                    <div>
                        <label className="block mb-2 font-medium text-gray-700">{t("security")}</label>
                        <div className="flex flex-col gap-2">
                            <span>{t("last_login")}: 2024-07-20 14:32 (127.0.0.1)</span>
                            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition">{t("manage_sessions")}</button>
                        </div>
                    </div>
                    <div>
                        <label className="block mb-2 font-medium text-gray-700">{t("account_actions")}</label>
                        <div className="flex gap-2">
                            <button onClick={logout} className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-semibold hover:bg-red-200 transition">{t("logout")}</button>
                            <button onClick={() => setShowDeleteModal(true)} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition">{t("delete_account")}</button>
                        </div>
                    </div>
                </div>
            </div>
            {showPasswordModal && (
                <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-[#E5E7EB] relative">
                        <h2 className="text-xl font-bold mb-4 text-gray-900">{t("change_password")}</h2>
                        <form className="space-y-4">
                            <div>
                                <label className="block mb-1 font-medium text-gray-700">{t("current_password")}</label>
                                <input type="password" className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#78a2b3] text-base transition" />
                            </div>
                            <div>
                                <label className="block mb-1 font-medium text-gray-700">{t("new_password")}</label>
                                <input type="password" className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#78a2b3] text-base transition" />
                            </div>
                            <div>
                                <label className="block mb-1 font-medium text-gray-700">{t("confirm_password")}</label>
                                <input type="password" className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#78a2b3] text-base transition" />
                            </div>
                            <div className="flex gap-2 mt-4">
                                <button type="button" onClick={() => setShowPasswordModal(false)} className="px-6 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition flex-1">{t("cancel")}</button>
                                <button type="submit" className="bg-[#006fff] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#0056cc] transition flex-1">{t("save")}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {showDeleteModal && (
                <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-[#E5E7EB] relative">
                        <h2 className="text-xl font-bold mb-4 text-gray-900">{t("delete_account")}</h2>
                        <p className="mb-4 text-gray-700">{t("delete_account_confirm")}</p>
                        <div className="flex gap-2 mt-4">
                            <button type="button" onClick={() => setShowDeleteModal(false)} className="px-6 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition flex-1">{t("cancel")}</button>
                            <button type="button" className="bg-red-100 text-red-600 px-6 py-2 rounded-lg font-semibold hover:bg-red-200 transition flex-1">{t("delete")}</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
} 