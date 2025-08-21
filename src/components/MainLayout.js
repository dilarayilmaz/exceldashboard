import React from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { HiHome, HiUserGroup, HiShoppingCart, HiDocumentText, HiTag, HiCurrencyDollar, HiCog, HiOutlineQuestionMarkCircle } from "react-icons/hi2";

const menu = [
    { to: "/dashboard", label: "dashboard", icon: <HiHome size={22} /> },
    { to: "/cari", label: "customers", icon: <HiUserGroup size={22} /> },
    { to: "/stok", label: "stock", icon: <HiShoppingCart size={22} /> },
    { to: "/fatura", label: "invoices", icon: <HiDocumentText size={22} /> },
    { to: "/kategori", label: "categories", icon: <HiTag size={22} /> },
    { to: "/kasa", label: "cash", icon: <HiCurrencyDollar size={22} /> },
    { to: "/settings", label: "settings", icon: <HiCog size={22} /> },
];

export default function MainLayout() {
    const location = useLocation();
    const { t, i18n } = useTranslation();

    return (
        <div className="min-h-screen flex">
            <aside className="w-72 bg-gray-50 hidden md:flex flex-col px-4 pt-8 pb-6">
                {/* Logo */}
                <div className="flex items-center gap-2 font-bold text-xl mb-8 px-2">
                    <span className="text-2xl"><HiHome /></span>
                    Logo
                </div>
                {/* Main Menu */}
                <nav className="flex flex-col gap-3">
                    {menu.map(item => {
                        const active = location.pathname.startsWith(item.to);
                        return (
                            <Link
                                key={item.to}
                                to={item.to}
                                className={`flex items-center gap-3 px-2 py-2 rounded-2xl transition font-medium text-base ${active ? "bg-white shadow border border-primary/20" : "hover:bg-white hover:shadow"}`}
                            >
                                <span className={`flex items-center justify-center w-10 h-10 rounded-xl transition text-lg ${active ? "bg-primary/90 text-white" : "bg-white text-gray-500"}`}>{item.icon}</span>
                                <span className={`${active ? "text-primary font-bold" : "text-gray-700"}`}>{t(item.label)}</span>
                            </Link>
                        );
                    })}
                </nav>
                {/* Help Card */}
                <div className="mt-10 mb-2 bg-white rounded-2xl shadow px-4 py-6 flex flex-col items-center">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 mb-2">
                        <HiOutlineQuestionMarkCircle size={22} className="text-gray-500" />
                    </div>
                    <div className="text-gray-800 font-semibold mb-1 text-sm">{t("need_help")}</div>
                    <div className="text-gray-400 text-xs mb-3 text-center">{t("check_docs")}</div>
                    <button className="bg-white border border-gray-200 rounded-xl px-4 py-2 font-bold text-sm shadow hover:bg-primary hover:text-white transition">{t("documentation")}</button>
                </div>
                {/* Upgrade Button */}

            </aside>
            <div className="flex-1 flex flex-col">
                <header className="h-16 bg-white shadow flex items-center px-4 justify-between">
                    <span className="font-bold text-lg md:hidden">Logo</span>
                    <div className="ml-auto flex items-center gap-2">
                        <button
                            onClick={() => i18n.changeLanguage("tr")}
                            className={`px-2 py-1 rounded ${i18n.language === "tr" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"}`}
                        >TR</button>
                        <button
                            onClick={() => i18n.changeLanguage("en")}
                            className={`px-2 py-1 rounded ${i18n.language === "en" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"}`}
                        >EN</button>
                    </div>
                </header>
                <main className="flex-1 p-4">
                    <Outlet />
                </main>
            </div>
        </div>
    );
} 