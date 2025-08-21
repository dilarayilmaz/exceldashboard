import React, { useState } from "react";
import { useTranslation } from "react-i18next";

export default function CategoriesPage() {
    const { t } = useTranslation();

    const initialCategories = [
        { id: 1, name: "hardware" },
        { id: 2, name: "electric" },
        { id: 3, name: "stationery" },
    ];

    const [categories, setCategories] = useState(initialCategories);
    const [form, setForm] = useState({ name: "" });
    const [editingId, setEditingId] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [search, setSearch] = useState("");

    const filteredCategories = categories.filter(cat =>
        t(cat.name).toLowerCase().includes(search.toLowerCase())
    );

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = e => {
        e.preventDefault();
        if (!form.name) return;
        if (editingId) {
            setCategories(categories.map(c => c.id === editingId ? { ...c, ...form } : c));
            setEditingId(null);
        } else {
            setCategories([
                ...categories,
                { ...form, id: Date.now() },
            ]);
        }
        setForm({ name: "" });
        setShowModal(false);
    };

    const handleEdit = c => {
        setForm({ ...c });
        setEditingId(c.id);
        setShowModal(true);
    };

    const handleDelete = id => {
        setCategories(categories.filter(c => c.id !== id));
        if (editingId === id) {
            setForm({ name: "" });
            setEditingId(null);
        }
    };

    const handleAdd = () => {
        setForm({ name: "" });
        setEditingId(null);
        setShowModal(true);
    };

    return (
        <div className="min-h-screen bg-white py-8">
            <div className="max-w-3xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">{t("kategori_listesi")}</h1>
                    <button onClick={handleAdd} className="bg-[#006fff] text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-[#0056cc] transition">
                        + {t("kategori_ekle")}
                    </button>
                </div>
                <div className="mb-4">
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder={t("arama_yap")}
                        className="border border-[#E5E7EB] rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#78a2b3] text-base transition w-64"
                    />
                </div>
                <div className="bg-white rounded-2xl shadow p-6 border border-[#E5E7EB] overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr>
                                <th className="py-2 text-gray-700 font-medium">#</th>
                                <th className="py-2 text-gray-700 font-medium">{t("kategori_adi")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("islem")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCategories.map((c, i) => (
                                <tr key={c.id} className="border-t border-[#E5E7EB] hover:bg-[#F3F6F8] transition">
                                    <td className="py-2">{i + 1}</td>
                                    <td className="py-2">{t(c.name)}</td>
                                    <td className="py-2 flex gap-2">
                                        <button onClick={() => handleEdit(c)} className="px-3 py-1 bg-[#006fff] text-white rounded-lg hover:bg-[#0056cc] transition">{t("duzenle")}</button>
                                        <button onClick={() => handleDelete(c.id)} className="px-3 py-1 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition">{t("sil")}</button>
                                    </td>
                                </tr>
                            ))}
                            {filteredCategories.length === 0 && (
                                <tr>
                                    <td colSpan={3} className="text-center text-gray-400 py-4">{t("kayit_yok")}</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full">
                        <h2 className="text-xl font-bold mb-4 text-gray-900">{editingId ? t("kategori_duzenle") : t("kategori_ekle")}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block mb-1 font-medium text-gray-700">{t("kategori_adi")}</label>
                                <input type="text" name="name" value={form.name} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]" required />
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