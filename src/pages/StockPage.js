import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const PRIMARY = "#006fff";
const BORDER = "#E5E7EB";

export default function StockPage() {
    const { t } = useTranslation();

    const initialStock = [
        { id: 1, category: "hardware", code: "STK001", name: "bolt", unit: "adet", price: 10, entry: 350, exit: 221.47 },
        { id: 2, category: "hardware", code: "HRD556", name: "nut", unit: "kutu", price: 6.8, entry: 0, exit: 328 },
    ];

    const [stock, setStock] = useState(initialStock);
    const [form, setForm] = useState({ category: "", code: "", name: "", unit: "adet", price: "", entry: 0, exit: 0 });
    const [editingId, setEditingId] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate();

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = e => {
        e.preventDefault();
        if (!form.code || !form.name) return;
        if (editingId) {
            setStock(stock.map(s => s.id === editingId ? { ...s, ...form } : s));
            setEditingId(null);
        } else {
            setStock([
                ...stock,
                { ...form, id: Date.now() },
            ]);
        }
        setForm({ category: "", code: "", name: "", unit: "adet", price: "", entry: 0, exit: 0 });
        setShowModal(false);
    };

    const handleEdit = s => {
        setForm({ ...s });
        setEditingId(s.id);
        setShowModal(true);
    };

    const handleDelete = id => {
        setStock(stock.filter(s => s.id !== id));
        if (editingId === id) {
            setForm({ category: "", code: "", name: "", unit: "adet", price: "", entry: 0, exit: 0 });
            setEditingId(null);
        }
    };

    const handleAdd = () => {
        setForm({ category: "", code: "", name: "", unit: "adet", price: "", entry: 0, exit: 0 });
        setEditingId(null);
        setShowModal(true);
    };

    const getCategoryLabel = (category) => {
        return t(category);
    };

    const getNameLabel = (name) => {
        return t(name);
    };

    const getUnitLabel = (unit) => {
        return t(unit);
    };

    return (
        <div className="min-h-screen bg-white py-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">{t("stok_listesi")}</h1>
                    <button onClick={handleAdd} className="bg-[#006fff] text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-[#0056cc] transition">
                        + {t("urun_ekle")}
                    </button>
                </div>
                <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr>
                                <th className="py-2 text-gray-700 font-medium">{t("kategori")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("kod")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("urun_adi")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("birim")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("fiyat")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("giris")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("cikis")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("kalan")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("islem")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stock.map((s) => {
                                const kalan = (Number(s.entry) - Number(s.exit));
                                return (
                                    <tr key={s.id} className="border-t border-gray-100 hover:bg-primary/5 transition">
                                        <td className="py-2">{getCategoryLabel(s.category)}</td>
                                        <td className="py-2">{s.code}</td>
                                        <td className="py-2">{getNameLabel(s.name)}</td>
                                        <td className="py-2">{getUnitLabel(s.unit)}</td>
                                        <td className="py-2">₺{Number(s.price).toLocaleString()}</td>
                                        <td className="py-2 text-green-600">{Number(s.entry).toLocaleString()}</td>
                                        <td className="py-2 text-red-500">{Number(s.exit).toLocaleString()}</td>
                                        <td className={`py-2 font-semibold ${kalan < 0 ? "text-red-500" : "text-green-600"}`}>{kalan.toLocaleString()}</td>
                                        <td className="py-2 flex gap-2">
                                            <button onClick={() => handleEdit(s)} className="px-3 py-1 bg-[#006fff] text-white rounded-lg hover:bg-[#0056cc] transition">{t("duzenle")}</button>
                                            <button onClick={() => handleDelete(s.id)} className="px-3 py-1 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition">{t("sil")}</button>
                                            <button onClick={() => navigate(`/stok-hareket/${s.id}`)} className="px-3 py-1 bg-[#006fff]/20 text-[#006fff] rounded-lg hover:bg-[#006fff]/30 transition">{t("hareketler")}</button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-bold mb-4 text-gray-900">{editingId ? t("urun_duzenle") : t("urun_ekle")}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block mb-1 font-medium text-gray-700">{t("kategori")}</label>
                                    <input type="text" name="category" value={form.category} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]" />
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium text-gray-700">{t("kod")}</label>
                                    <input type="text" name="code" value={form.code} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]" required />
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium text-gray-700">{t("urun_adi")}</label>
                                    <input type="text" name="name" value={form.name} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]" required />
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium text-gray-700">{t("birim")}</label>
                                    <select name="unit" value={form.unit} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]">
                                        <option value="adet">{t("adet")}</option>
                                        <option value="kutu">{t("kutu")}</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium text-gray-700">{t("fiyat")}</label>
                                    <input type="number" step="0.01" name="price" value={form.price} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]" />
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium text-gray-700">{t("giris")}</label>
                                    <input type="number" name="entry" value={form.entry} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]" />
                                </div>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button type="submit" className="bg-[#006fff] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#0056cc] transition flex-1">{editingId ? t("guncelle") : t("ekle")}</button>
                                <button type="button" onClick={() => setShowModal(false)} className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition flex-1">{t("iptal")}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
} 