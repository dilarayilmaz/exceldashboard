import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const initialInvoices = [
    { id: 1, code: "A001", customer: "Ali Yılmaz", type: "sales", date: "2024-07-20", desc: "product_sale", total: 127.16, vat: 11.56, discount: 0, grand: 127.16 },
    { id: 2, code: "A002", customer: "Fatih", type: "purchase", date: "2024-07-18", desc: "product_purchase", total: 1350.63, vat: 15.03, discount: 0, grand: 1350.63 },
];

export default function InvoicesPage() {
    const { t } = useTranslation();
    const [invoices, setInvoices] = useState(initialInvoices);
    const [form, setForm] = useState({ code: "", customer: "", type: "sales", date: "", desc: "", total: "", vat: "", discount: "", grand: "" });
    const [editingId, setEditingId] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("");

    const filteredInvoices = invoices.filter(inv =>
        (inv.customer.toLowerCase().includes(search.toLowerCase()) ||
            inv.code.toLowerCase().includes(search.toLowerCase()) ||
            inv.desc.toLowerCase().includes(search.toLowerCase())) &&
        (typeFilter ? inv.type === typeFilter : true)
    );

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = e => {
        e.preventDefault();
        if (!form.code || !form.customer) return;
        if (editingId) {
            setInvoices(invoices.map(i => i.id === editingId ? { ...i, ...form } : i));
            setEditingId(null);
        } else {
            setInvoices([
                ...invoices,
                { ...form, id: Date.now() },
            ]);
        }
        setForm({ code: "", customer: "", type: "sales", date: "", desc: "", total: "", vat: "", discount: "", grand: "" });
        setShowModal(false);
    };

    const handleEdit = i => {
        setForm({ ...i });
        setEditingId(i.id);
        setShowModal(true);
    };

    const handleDelete = id => {
        setInvoices(invoices.filter(i => i.id !== id));
        if (editingId === id) {
            setForm({ code: "", customer: "", type: "sales", date: "", desc: "", total: "", vat: "", discount: "", grand: "" });
            setEditingId(null);
        }
    };

    const handleAdd = () => {
        setForm({ code: "", customer: "", type: "sales", date: "", desc: "", total: "", vat: "", discount: "", grand: "" });
        setEditingId(null);
        setShowModal(true);
    };

    const getTypeLabel = (type) => {
        return type === "sales" ? t("satis_faturasi") : t("alis_faturasi");
    };

    return (
        <div className="min-h-screen bg-white py-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">{t("fatura_listesi")}</h1>
                    <button onClick={handleAdd} className="bg-[#006fff] text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-[#0056cc] transition">
                        + {t("fatura_ekle")}
                    </button>
                </div>
                <div className="mb-4 flex flex-col md:flex-row gap-2 md:items-end md:justify-between">
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder={t("arama_yap")}
                        className="border border-[#E5E7EB] rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#78a2b3] text-base transition w-64"
                    />
                    <select
                        value={typeFilter}
                        onChange={e => setTypeFilter(e.target.value)}
                        className="border border-[#E5E7EB] rounded-lg px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#78a2b3] text-base transition w-48"
                    >
                        <option value="">{t("tum_tipler")}</option>
                        <option value="sales">{t("satis_faturasi")}</option>
                        <option value="purchase">{t("alis_faturasi")}</option>
                    </select>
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
                                <th className="py-2 text-gray-700 font-medium">{t("tutar")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("kdv")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("iskonto")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("yekun")}</th>
                                <th className="py-2 text-gray-700 font-medium">{t("islem")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredInvoices.length > 0 ? (
                                filteredInvoices.map(inv => (
                                    <tr key={inv.id} className="border-t border-[#E5E7EB] hover:bg-gray-50">
                                        <td className="py-2">{inv.code}</td>
                                        <td className="py-2">{inv.customer}</td>
                                        <td className="py-2">{getTypeLabel(inv.type)}</td>
                                        <td className="py-2">{inv.date}</td>
                                        <td className="py-2">{t(inv.desc)}</td>
                                        <td className="py-2">₺{inv.total}</td>
                                        <td className="py-2">₺{inv.vat}</td>
                                        <td className="py-2">₺{inv.discount}</td>
                                        <td className="py-2">₺{inv.grand}</td>
                                        <td className="py-2 flex gap-2">
                                            <button onClick={() => handleEdit(inv)} className="px-3 py-1 bg-[#006fff] text-white rounded-lg hover:bg-[#0056cc] transition">{t("duzenle")}</button>
                                            <button onClick={() => handleDelete(inv.id)} className="px-3 py-1 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition">{t("sil")}</button>
                                            <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition">{t("detay")}</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={10} className="text-center text-gray-400 py-4">{t("kayit_yok")}</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-bold mb-4 text-gray-900">{editingId ? t("fatura_duzenle") : t("fatura_ekle")}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block mb-1 font-medium text-gray-700">{t("kod")}</label>
                                    <input type="text" name="code" value={form.code} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]" required />
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium text-gray-700">{t("cari")}</label>
                                    <input type="text" name="customer" value={form.customer} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]" required />
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium text-gray-700">{t("tip")}</label>
                                    <select name="type" value={form.type} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]">
                                        <option value="sales">{t("satis_faturasi")}</option>
                                        <option value="purchase">{t("alis_faturasi")}</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium text-gray-700">{t("tarih")}</label>
                                    <input type="date" name="date" value={form.date} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]" />
                                </div>
                            </div>
                            <div>
                                <label className="block mb-1 font-medium text-gray-700">{t("aciklama")}</label>
                                <textarea name="desc" value={form.desc} onChange={handleChange} rows="3" className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]"></textarea>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div>
                                    <label className="block mb-1 font-medium text-gray-700">{t("tutar")}</label>
                                    <input type="number" step="0.01" name="total" value={form.total} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]" />
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium text-gray-700">{t("kdv")}</label>
                                    <input type="number" step="0.01" name="vat" value={form.vat} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]" />
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium text-gray-700">{t("iskonto")}</label>
                                    <input type="number" step="0.01" name="discount" value={form.discount} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]" />
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium text-gray-700">{t("yekun")}</label>
                                    <input type="number" step="0.01" name="grand" value={form.grand} onChange={handleChange} className="w-full border border-[#E5E7EB] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#78a2b3]" />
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