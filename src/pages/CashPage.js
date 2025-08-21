import React, { useState } from "react";
import { useTranslation } from "react-i18next";

export default function CashPage() {
    const { t } = useTranslation();

    const demoTransactions = [
        { id: 1, code: "A001", customer: "Ali Yılmaz", type: "sales", date: "2024-07-20", desc: "product_sale", entry: 753.2, exit: 0 },
        { id: 2, code: "A002", customer: "Fatih", type: "payment", date: "2024-07-18", desc: "transfer", entry: 0, exit: 127 },
        { id: 3, code: "A003", customer: "Mehmet Kaplan", type: "purchase", date: "2024-07-16", desc: "product_purchase", entry: 0, exit: 1805 },
    ];

    const [search, setSearch] = useState("");
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");

    const filteredTransactions = demoTransactions.filter(tx => {
        const matchesSearch =
            tx.customer.toLowerCase().includes(search.toLowerCase()) ||
            tx.code.toLowerCase().includes(search.toLowerCase()) ||
            t(tx.desc).toLowerCase().includes(search.toLowerCase());
        const txDate = new Date(tx.date);
        const from = dateFrom ? new Date(dateFrom) : null;
        const to = dateTo ? new Date(dateTo) : null;
        const matchesFrom = from ? txDate >= from : true;
        const matchesTo = to ? txDate <= to : true;
        return matchesSearch && matchesFrom && matchesTo;
    });

    const totalEntry = filteredTransactions.reduce((acc, tx) => acc + (tx.entry || 0), 0);
    const totalExit = filteredTransactions.reduce((acc, tx) => acc + (tx.exit || 0), 0);
    const balance = totalEntry - totalExit;

    const getTypeLabel = (type) => {
        switch (type) {
            case "sales": return t("satis_faturasi");
            case "purchase": return t("alis_faturasi");
            case "payment": return t("payment_process");
            default: return type;
        }
    };

    return (
        <div className="min-h-screen bg-white py-8">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-2xl font-bold mb-6 text-gray-900">{t("kasa_islemleri")}</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-white rounded-2xl shadow p-6 border border-[#E5E7EB] flex flex-col items-center">
                        <div className="text-gray-500 text-sm mb-1">{t("toplam_giris")}</div>
                        <div className="text-2xl font-bold text-green-600">₺{totalEntry.toLocaleString()}</div>
                    </div>
                    <div className="bg-white rounded-2xl shadow p-6 border border-[#E5E7EB] flex flex-col items-center">
                        <div className="text-gray-500 text-sm mb-1">{t("toplam_cikis")}</div>
                        <div className="text-2xl font-bold text-red-500">₺{totalExit.toLocaleString()}</div>
                    </div>
                    <div className="bg-white rounded-2xl shadow p-6 border border-[#E5E7EB] flex flex-col items-center">
                        <div className="text-gray-500 text-sm mb-1">{t("bakiye")}</div>
                        <div className={`text-2xl font-bold ${balance < 0 ? "text-red-500" : "text-green-600"}`}>₺{balance.toLocaleString()}</div>
                    </div>
                </div>
                <div className="mb-4 flex flex-col md:flex-row gap-2 md:items-end md:justify-between">
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder={t("arama_yap")}
                        className="border border-[#E5E7EB] rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#78a2b3] text-base transition w-64"
                    />
                    <input
                        type="date"
                        value={dateFrom}
                        onChange={e => setDateFrom(e.target.value)}
                        className="border border-[#E5E7EB] rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#78a2b3] text-base transition"
                    />
                    <input
                        type="date"
                        value={dateTo}
                        onChange={e => setDateTo(e.target.value)}
                        className="border border-[#E5E7EB] rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#78a2b3] text-base transition"
                    />
                    <div className="flex gap-2 mt-2 md:mt-0">
                        <button className="bg-[#006fff] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#0056cc] transition">{t("pdf")}</button>
                        <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition">{t("excel")}</button>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow p-6 border border-[#E5E7EB] overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr>
                                <th className="py-2 text-gray-700 font-medium">{t("kod")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("cari")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("tip")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("tarih")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("aciklama")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("giris")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("cikis")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map((tx) => (
                                <tr key={tx.id} className="border-t border-[#E5E7EB] hover:bg-[#F3F6F8] transition">
                                    <td className="py-2">{tx.code}</td>
                                    <td className="py-2">{tx.customer}</td>
                                    <td className="py-2">{getTypeLabel(tx.type)}</td>
                                    <td className="py-2">{tx.date}</td>
                                    <td className="py-2">{t(tx.desc)}</td>
                                    <td className="py-2 text-green-600">{tx.entry ? tx.entry.toLocaleString() : "-"}</td>
                                    <td className="py-2 text-red-500">{tx.exit ? tx.exit.toLocaleString() : "-"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
} 