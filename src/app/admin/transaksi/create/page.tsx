'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/axios";
import { showToast } from "@/components/toast/Toast";

export default function CreateTransaksiPage() {

    const router = useRouter();

    const [userId, setUserId] = useState("");
    const [treatmentId, setTreatmentId] = useState("");
    const [tanggalBooking, setTanggalBooking] = useState("");
    const [jamBooking, setJamBooking] = useState("");
    const [totalHarga, setTotalHarga] = useState("");
    const [buktiBayar, setBuktiBayar] = useState("");
    const [status, setStatus] = useState("Pending");

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();

        try {

            const res = await api.post("/transaksi/create", {
                userId: Number(userId),
                treatmentId: Number(treatmentId),
                tanggal_booking: tanggalBooking,
                jam_booking: jamBooking,
                total_harga: Number(totalHarga),
                bukti_bayar: buktiBayar,
                status: status
            });

            showToast(res.data.message, "success");

            router.push("/admin");

        } catch (error: any) {

            console.log(error);

            showToast(
                error.response?.data?.message || "Gagal menambah transaksi",
                "danger"
            );

        }
    };

    return (
        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-header">
                    <h3>Form Booking Treatment</h3>
                </div>

                <div className="card-body">

                    <form onSubmit={onSubmit}>

                        <div className="mb-3">
                            <label>User ID</label>
                            <input
                                type="number"
                                className="form-control"
                                value={userId}
                                onChange={(e)=>setUserId(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label>Treatment ID</label>
                            <input
                                type="number"
                                className="form-control"
                                value={treatmentId}
                                onChange={(e)=>setTreatmentId(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label>Tanggal Booking</label>
                            <input
                                type="date"
                                className="form-control"
                                value={tanggalBooking}
                                onChange={(e)=>setTanggalBooking(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label>Jam Booking</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="09:00"
                                value={jamBooking}
                                onChange={(e)=>setJamBooking(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label>Total Harga</label>
                            <input
                                type="number"
                                className="form-control"
                                value={totalHarga}
                                onChange={(e)=>setTotalHarga(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label>Bukti Bayar</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="contoh.jpg"
                                value={buktiBayar}
                                onChange={(e)=>setBuktiBayar(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label>Status</label>
                            <select
                                className="form-control"
                                value={status}
                                onChange={(e)=>setStatus(e.target.value)}
                            >
                                <option value="Pending">Pending</option>
                                <option value="Lunas">Lunas</option>
                            </select>
                        </div>

                        <button
                            className="btn btn-primary w-100"
                            type="submit"
                        >
                            Simpan Transaksi
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}