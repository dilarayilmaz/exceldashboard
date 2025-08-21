import React from "react";
import { useTranslation } from "react-i18next";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const PRIMARY = "#006fff";
const BORDER = "#E5E7EB";

export default function ReportsPage() {
    const { t } = useTranslation();

    const data = [
        { month: t("january"), sales: 4000, expense: 2400 },
        { month: t("february"), sales: 3000, expense: 1398 },
        { month: t("march"), sales: 2000, expense: 980 },
        { month: t("april"), sales: 2780, expense: 3908 },
        { month: t("may"), sales: 1890, expense: 4800 },
        { month: t("june"), sales: 2390, expense: 3800 },
    ];

    return (
        <div className="min-h-screen bg-white py-8">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-2xl font-bold mb-6 text-gray-900">{t("reports")}</h1>
                <div className="bg-white rounded-2xl shadow p-6 mb-8 border border-[#E5E7EB]">
                    <h2 className="text-lg font-semibold mb-4 text-gray-900">{t("monthly_sales_expense")}</h2>
                    <div style={{ width: "100%", height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
                                <XAxis dataKey="month" stroke={PRIMARY} />
                                <YAxis stroke={PRIMARY} />
                                <Tooltip contentStyle={{ background: '#F3F6F8', color: '#22292f', borderRadius: 8 }} />
                                <Legend />
                                <Bar dataKey="sales" fill={PRIMARY} name={t("monthly_sales")} radius={[6, 6, 0, 0]} />
                                <Bar dataKey="expense" fill="#4a6a7a" name={t("monthly_expense")} radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow p-6 border border-[#E5E7EB]">
                    <h2 className="text-lg font-semibold mb-4 text-gray-900">{t("latest_transactions")}</h2>
                    <table className="w-full text-left">
                        <thead>
                            <tr>
                                <th className="py-2 text-gray-700 font-medium">{t("tarih")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("aciklama")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("tutar")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-[#E5E7EB] hover:bg-[#F3F6F8] transition">
                                <td className="py-2">2024-07-19</td>
                                <td className="py-2">{t("invoice_number")}</td>
                                <td className="py-2">₺1.200</td>
                            </tr>
                            <tr className="border-t border-[#E5E7EB] hover:bg-[#F3F6F8] transition">
                                <td className="py-2">2024-07-18</td>
                                <td className="py-2">{t("stock_entry")}</td>
                                <td className="py-2">₺500</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
} 