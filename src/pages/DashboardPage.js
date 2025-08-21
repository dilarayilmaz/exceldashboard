import React from "react";
import { useTranslation } from "react-i18next";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { HiUserGroup, HiShoppingCart, HiDocumentText, HiCurrencyDollar } from "react-icons/hi2";
import { Link } from "react-router-dom";

const PRIMARY = "#006fff";
const BORDER = "#E5E7EB";

export default function DashboardPage() {
    const { t } = useTranslation();

    const stats = [
        {
            label: "total_customers",
            value: 1200,
            icon: <HiUserGroup className="w-7 h-7 text-primary" />,
            color: "bg-white border border-accent",
            valueColor: "#22292f",
            change: "+5%",
        },
        {
            label: "total_stock",
            value: 340,
            icon: <HiShoppingCart className="w-7 h-7 text-primary" />,
            color: "bg-white border border-accent",
            valueColor: "#22292f",
            change: "+2%",
        },
        {
            label: "invoice_count",
            value: 87,
            icon: <HiDocumentText className="w-7 h-7 text-primary" />,
            color: "bg-white border border-accent",
            valueColor: "#22292f",
            change: "+8%",
        },
        {
            label: "income",
            value: "₺45.000",
            icon: <HiCurrencyDollar className="w-7 h-7 text-primary" />,
            color: "bg-white border border-accent",
            valueColor: "#22292f",
            change: "+3%",
        },
    ];

    const chartData = [
        { month: t("january"), sales: 4000, expense: 2400 },
        { month: t("february"), sales: 3000, expense: 1398 },
        { month: t("march"), sales: 2000, expense: 980 },
        { month: t("april"), sales: 2780, expense: 3908 },
        { month: t("may"), sales: 1890, expense: 4800 },
        { month: t("june"), sales: 2390, expense: 3800 },
    ];

    const quickLinks = [
        { label: "add_customer", href: "/customers", color: "bg-white text-[#006fff] border border-[#006fff]" },
        { label: "add_stock", href: "/stock", color: "bg-white text-[#006fff] border border-[#006fff]" },
        { label: "create_invoice", href: "/invoices", color: "bg-white text-[#006fff] border border-[#006fff]" },
    ];

    const transactions = [
        { date: "2024-07-19", desc: "invoice_number", amount: 1200 },
        { date: "2024-07-18", desc: "stock_entry", amount: 500 },
        { date: "2024-07-17", desc: "customer_payment", amount: 800 },
        { date: "2024-07-16", desc: "stock_exit", amount: -300 },
    ];

    return (
        <div className="flex flex-col gap-10 min-h-screen pb-10 px-4 md:px-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div
                        key={i}
                        className={`flex flex-col justify-between p-6 rounded-3xl shadow-2xl transition-transform hover:scale-105 min-h-[120px] border border-blue-50 ${i === 0 ? 'bg-primary/10 text-primary' :
                            'bg-white text-primary'
                            }`}
                    >
                        <div className="flex items-center gap-4">
                            <div className={'flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary text-2xl'}>{stat.icon}</div>
                            <div>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <div className="text-sm font-medium opacity-90">{t(stat.label)}</div>
                            </div>
                        </div>
                        <div className="mt-4 text-xs font-semibold opacity-80 text-blue-300">{stat.change}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="col-span-2 bg-white rounded-3xl shadow-2xl p-8 flex flex-col justify-between border border-blue-50">
                    <h2 className="text-lg font-semibold mb-4 text-gray-900">{t("monthly_sales_expense")}</h2>
                    <div style={{ width: "100%", height: 260 }}>
                        <ResponsiveContainer>
                            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                                <XAxis dataKey="month" stroke="#006fff" />
                                <YAxis stroke="#006fff" />
                                <Tooltip contentStyle={{ background: '#F3F6F8', color: '#22292f', borderRadius: 8 }} />
                                <Legend />
                                <Bar dataKey="sales" fill="#006fff" name={t("monthly_sales")} radius={[6, 6, 0, 0]} />
                                <Bar dataKey="expense" fill="#b3d4fc" name={t("monthly_expense")} radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="bg-white rounded-3xl shadow-2xl p-6 flex flex-col gap-4 border border-blue-50">
                        <h3 className="text-lg font-semibold mb-2 text-gray-900">{t("quick_access")}</h3>
                        <div className="flex flex-col gap-2">
                            {quickLinks.map((link, i) => (
                                <Link key={i} to={link.href} className={`block px-4 py-2 rounded-lg font-medium text-center hover:scale-[1.03] transition ${link.color}`}>{t(link.label)}</Link>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white rounded-3xl shadow-2xl p-8 mt-8 border border-blue-50">
                        <h3 className="text-lg font-semibold mb-2 text-gray-900">{t("welcome")}</h3>
                        <p className="text-gray-600 mb-4">{t("welcome_description")}</p>
                        <button className="bg-[#006fff] text-white px-4 py-2 rounded font-semibold hover:bg-[#0056cc] transition">{t("more")}</button>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-8 mt-8 border border-blue-50">
                <h2 className="text-lg font-semibold mb-4 text-gray-900">{t("latest_transactions")}</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr>
                                <th className="py-2 text-gray-700">{t("tarih")}</th>
                                <th className="py-2 text-gray-700">{t("aciklama")}</th>
                                <th className="py-2 text-gray-700">{t("tutar")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.map((tx, i) => (
                                <tr key={i} className="border-t border-[#E5E7EB]">
                                    <td className="py-2">{tx.date}</td>
                                    <td className="py-2">{t(tx.desc)}</td>
                                    <td className={`py-2 font-semibold ${tx.amount < 0 ? "text-red-500" : "text-primary"}`}>{tx.amount < 0 ? "-" : "+"}₺{Math.abs(tx.amount).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
} 