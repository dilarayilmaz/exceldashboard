import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function StockTransactionsPage() {
    const { t } = useTranslation();
    const { id } = useParams();
    const navigate = useNavigate();

    const demoStock = {
        id: 1,
        code: "S001",
        name: "Laptop",
        category: "electronics",
        unit: "adet",
    };

    const demoTransactions = [
        { id: 1, date: "2024-07-20", type: "stock_entry", desc: "manual_entry", entry: 10, exit: 0 },
        { id: 2, date: "2024-07-18", type: "stock_exit", desc: "sales", entry: 0, exit: 12 },
        { id: 3, date: "2024-07-15", type: "return_entry", desc: "return_received", entry: 5, exit: 0 },
    ];

    const stock = demoStock;
    const transactions = demoTransactions;
    const kalan = transactions.reduce((acc, tx) => acc + (tx.entry - tx.exit), 0);

    const [search, setSearch] = useState("");
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");

    const filteredTransactions = transactions.filter(tx => {
        const matchesSearch =
            t(tx.type).toLowerCase().includes(search.toLowerCase()) ||
            t(tx.desc).toLowerCase().includes(search.toLowerCase());
        const txDate = new Date(tx.date);
        const from = dateFrom ? new Date(dateFrom) : null;
        const to = dateTo ? new Date(dateTo) : null;
        const matchesFrom = from ? txDate >= from : true;
        const matchesTo = to ? txDate <= to : true;
        return matchesSearch && matchesFrom && matchesTo;
    });

    const getTypeLabel = (type) => {
        switch (type) {
            case "stock_entry": return t("stock_entry_type");
            case "stock_exit": return t("stock_exit_type");
            case "return_entry": return t("return_entry");
            default: return type;
        }
    };

    return (
        <div className="min-h-screen bg-[#F9FAFB] py-8">
            <div className="max-w-4xl mx-auto">
                <button onClick={() => navigate(-1)} className="mb-4 px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition">← {t("geri")}</button>
                <div className="bg-white rounded-2xl shadow p-6 border border-[#E5E7EB] mb-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                        <div>
                            <div className="font-bold text-lg text-gray-900">{stock.name} ({stock.code})</div>
                            <div className="text-gray-500 text-sm">{stock.category} • {t(stock.unit)}</div>
                        </div>
                        <div className="flex gap-4 mt-2 md:mt-0">
                            <div className="text-sm text-gray-600">{t("kalan")}:</div>
                            <div className={`font-bold text-lg ${kalan < 0 ? "text-red-500" : "text-green-600"}`}>{kalan.toLocaleString()}</div>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow p-6 border border-[#E5E7EB] mb-4 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                    <div className="flex flex-col md:flex-row gap-2">
                        <input
                            type="text"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder={t("arama_yap")}
                            className="border border-[#E5E7EB] rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#78a2b3] text-base transition w-48"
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
                    </div>
                    <div className="flex gap-2 mt-2 md:mt-0">
                        <button className="bg-[#006fff] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#0056cc] transition">{t("pdf")}</button>
                        <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition">{t("excel")}</button>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow p-6 border border-[#E5E7EB]">
                    <h2 className="text-lg font-semibold mb-4 text-gray-900">{t("stock_movements")}</h2>
                    <table className="w-full text-left">
                        <thead>
                            <tr>
                                <th className="py-2 text-gray-700 font-medium">{t("tarih")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("tip")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("aciklama")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("giris")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("cikis")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map(tx => (
                                <tr key={tx.id} className="border-t border-[#E5E7EB] hover:bg-[#F3F6F8] transition">
                                    <td className="py-2">{tx.date}</td>
                                    <td className="py-2">{getTypeLabel(tx.type)}</td>
                                    <td className="py-2">{t(tx.desc)}</td>
                                    <td className="py-2 text-green-600">{tx.entry ? tx.entry.toLocaleString() : "-"}</td>
                                    <td className="py-2 text-red-500">{tx.exit ? tx.exit.toLocaleString() : "-"}</td>
                                </tr>
                            ))}
                            {filteredTransactions.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="text-center text-gray-400 py-4">{t("kayit_yok")}</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
} 