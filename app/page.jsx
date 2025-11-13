'use client'
import React, { useState } from "react";
import emailjs from 'emailjs-com';

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "Rumah Tinggal",
    description: "",
    budget: "",
    startDate: "",
    agree: false
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    if(type === 'checkbox') setForm(s => ({...s, [name]: checked}));
    else setForm(s => ({...s, [name]: value}));
  }

  function validate() {
    if(!form.name.trim()) return 'Nama harus diisi';
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) return 'Email tidak valid';
    if(!form.phone.trim()) return 'Nomor telepon harus diisi';
    if(!form.description.trim()) return 'Deskripsi singkat harus diisi';
    if(!form.agree) return 'Setujui syarat layanan';
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const err = validate();
    if(err) return setMsg(err);
    setLoading(true);
    setMsg(null);

    const templateParams = {
      from_name: form.name,
      email: form.email,
      phone: form.phone,
      project_type: form.projectType,
      budget: form.budget,
      start_date: form.startDate,
      message: form.description
    };

    try {
      const res = await emailjs.send("service_fvkfbbe", "template_8qeaba8", templateParams, "4V1oxsoxCVY-unCEd");
      // on success, redirect to WhatsApp with prefilled message
      const waText = encodeURIComponent(
        `Halo, saya {name}. Saya ingin memesan jasa arsitek. Nama: ${form.name} | Email: ${form.email} | Telepon: ${form.phone} | Project: ${form.projectType} | Budget: ${form.budget} | Deskripsi: ${form.description}`
      );
      const waUrl = `https://wa.me/62882020068545?text=${waText}`;
      setMsg('Pesanan terkirim! Mengarahkan ke WhatsApp...');
      setForm({
        name: "",
        email: "",
        phone: "",
        projectType: "Rumah Tinggal",
        description: "",
        budget: "",
        startDate: "",
        agree: false
      });
      // small delay so user sees success
      setTimeout(() => {
        window.location.href = waUrl;
      }, 900);
    } catch (err) {
      console.error(err);
      setMsg('Gagal mengirim pesan. Cek konfigurasi EmailJS.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen p-6 sm:p-12">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h2 className="text-3xl font-extrabold">Arsitektur CiLik — Pesan Sekarang</h2>
          <p className="mt-2 text-gray-600">Isi formulir berikut, kami akan menghubungi Anda segera via email dan WhatsApp.</p>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-4">Form Pemesanan</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm">Nama</label>
                <input name="name" value={form.name} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2" />
              </div>

              <div>
                <label className="block text-sm">Email</label>
                <input name="email" value={form.email} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2" />
              </div>

              <div>
                <label className="block text-sm">Telepon / WhatsApp</label>
                <input name="phone" value={form.phone} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2" />
              </div>

              <div>
                <label className="block text-sm">Tipe Proyek</label>
                <select name="projectType" value={form.projectType} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2">
                  <option>Rumah Tinggal</option>
                  <option>Renovasi</option>
                  <option>Ruko / Komersial</option>
                  <option>Interior</option>
                  <option>Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block text-sm">Deskripsi singkat</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows="4" className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2" />
              </div>

              <div>
                <label className="block text-sm">Perkiraan Budget (opsional)</label>
                <input name="budget" value={form.budget} onChange={handleChange} placeholder="Rp 200.000.000" className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2" />
              </div>

              <div>
                <label className="block text-sm">Tanggal mulai</label>
                <input type="date" name="startDate" value={form.startDate} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2" />
              </div>

              <div className="flex items-start space-x-2">
                <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} />
                <label className="text-sm text-gray-600">Saya setuju menerima penawaran dan dihubungi oleh tim arsitek.</label>
              </div>

              <div className="flex items-center justify-between">
                <button type="submit" disabled={loading} className="px-4 py-2 bg-indigo-600 text-white rounded-md disabled:opacity-60">
                  {loading ? 'Mengirim...' : 'Kirim Pemesanan'}
                </button>
                <div className="text-sm text-gray-500">Atau hubungi via WA: <a href="https://wa.me/62882020068545" className="text-indigo-600">+62882020068545</a></div>
              </div>

              {msg && <p className="text-sm text-green-600 mt-2">{msg}</p>}
            </form>
          </section>

          <aside className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow">
              <h4 className="font-semibold">Kenapa pilih kami?</h4>
              <ul className="mt-3 space-y-2 text-gray-600 text-sm">
                <li>• Portofolio lengkap & testimoni klien</li>
                <li>• Rencana kerja terstruktur</li>
                <li>• Estimasi biaya transparan</li>
                <li>• Komunikasi cepat via WhatsApp</li>
              </ul>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
