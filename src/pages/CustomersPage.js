import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const PRIMARY = "#006fff";
const BORDER = "#E5E7EB";

const initialCustomers = [
    { id: 1, code: "A001", name: "Ali Yılmaz", phone: "05321234567", type: "Cari", debt: 5000, credit: 2000 },
    { id: 2, code: "A002", name: "Ayşe Demir", phone: "05329876543", type: "Tedarikçi", debt: 0, credit: 3500 },
];

export default function CustomersPage() {
    const { t } = useTranslation();
    const [customers, setCustomers] = useState(initialCustomers);
    const [form, setForm] = useState({ code: "", name: "", phone: "", type: "Cari", debt: 0, credit: 0 });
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
            setCustomers(customers.map(c => c.id === editingId ? { ...c, ...form } : c));
            setEditingId(null);
        } else {
            setCustomers([
                ...customers,
                { ...form, id: Date.now() },
            ]);
        }
        setForm({ code: "", name: "", phone: "", type: "Cari", debt: 0, credit: 0 });
        setShowModal(false);
    };

    const handleEdit = c => {
        setForm({ ...c });
        setEditingId(c.id);
        setShowModal(true);
    };

    const handleDelete = id => {
        setCustomers(customers.filter(c => c.id !== id));
        if (editingId === id) {
            setForm({ code: "", name: "", phone: "", type: "Cari", debt: 0, credit: 0 });
            setEditingId(null);
        }
    };

    const handleAdd = () => {
        setForm({ code: "", name: "", phone: "", type: "Cari", debt: 0, credit: 0 });
        setEditingId(null);
        setShowModal(true);
    };

    return (
        <div className="min-h-screen bg-white py-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">{t("cari_listesi")}</h1>
                    <button onClick={handleAdd} className="bg-[#006fff] text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-[#0056cc] transition">
                        + {t("cari_ekle")}
                    </button>
                </div>
                <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr>
                                <th className="py-2 text-gray-700 font-medium">{t("kod")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("unvan")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("telefon")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("tip")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("borc")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("alacak")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("bakiye")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("islem")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {customers.map((c) => {
                                const bakiye = (c.credit - c.debt);
                                return (
                                    <tr key={c.id} className="border-t border-gray-100 hover:bg-primary/5 transition">
                                        <td className="py-2">{c.code}</td>
                                        <td className="py-2">{c.name}</td>
                                        <td className="py-2">{c.phone}</td>
                                        <td className="py-2">{c.type}</td>
                                        <td className="py-2 text-red-500">₺{Number(c.debt).toLocaleString()}</td>
                                        <td className="py-2 text-green-600">₺{Number(c.credit).toLocaleString()}</td>
                                        <td className={`py-2 font-semibold ${bakiye < 0 ? "text-red-500" : "text-green-600"}`}>₺{bakiye.toLocaleString()}</td>
                                        <td className="py-2 flex gap-2">
                                            <button onClick={() => handleEdit(c)} className="px-3 py-1 bg-[#006fff] text-white rounded-lg hover:bg-[#0056cc] transition">{t("duzenle")}</button>
                                            <button onClick={() => handleDelete(c.id)} className="px-3 py-1 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition">{t("sil")}</button>
                                            <button onClick={() => navigate(`/cari/${c.id}/hareketler`)} className="px-3 py-1 bg-[#006fff]/10 text-[#006fff] rounded-lg hover:bg-[#006fff]/20 transition">{t("hareketler")}</button>
                                        </td>
                                    </tr>
                                );
                            })}
                            {customers.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="text-center text-gray-400 py-4">{t("kayit_yok")}</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-gray-100 relative">
                        <h2 className="text-xl font-bold mb-4 text-gray-900">{editingId ? t("cari_duzenle") : t("cari_ekle")}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block mb-1 font-medium text-gray-700">{t("kod")}</label>
                                <input name="code" value={form.code} onChange={handleChange} className="w-full border border-gray-100 rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary text-base transition" required />
                            </div>
                            <div>
                                <label className="block mb-1 font-medium text-gray-700">{t("unvan")}</label>
                                <input name="name" value={form.name} onChange={handleChange} className="w-full border border-gray-100 rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary text-base transition" required />
                            </div>
                            <div>
                                <label className="block mb-1 font-medium text-gray-700">{t("telefon")}</label>
                                <input name="phone" value={form.phone} onChange={handleChange} className="w-full border border-gray-100 rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary text-base transition" />
                            </div>
                            <div>
                                <label className="block mb-1 font-medium text-gray-700">{t("tip")}</label>
                                <select name="type" value={form.type} onChange={handleChange} className="w-full border border-gray-100 rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary text-base transition">
                                    <option value="Cari">{t("cari")}</option>
                                    <option value="Tedarikçi">{t("tedarikci")}</option>
                                </select>
                            </div>
                            <div className="flex gap-2">
                                <div className="flex-1">
                                    <label className="block mb-1 font-medium text-gray-700">{t("borc")}</label>
                                    <input name="debt" type="number" value={form.debt} onChange={handleChange} className="w-full border border-gray-100 rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary text-base transition" />
                                </div>
                                <div className="flex-1">
                                    <label className="block mb-1 font-medium text-gray-700">{t("alacak")}</label>
                                    <input name="credit" type="number" value={form.credit} onChange={handleChange} className="w-full border border-gray-100 rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary text-base transition" />
                                </div>
                            </div>
                            <div className="flex gap-2 mt-4">
                                <button type="submit" className="bg-[#006fff] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#0056cc] transition flex-1">{editingId ? t("guncelle") : t("ekle")}</button>
                                <button type="button" onClick={() => { setShowModal(false); setEditingId(null); }} className="px-6 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition flex-1">{t("iptal")}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
} 