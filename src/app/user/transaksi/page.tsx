'use client'

import { api } from "@/lib/axios"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function TransaksiPage() {
    const [transaksi, setTransaksi] = useState([])

    const getData = async () => {
        try {
            const token = localStorage.getItem('token') || sessionStorage.getItem('token')
            const res = await api.get('transaksi/get-all', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setTransaksi(res.data)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <div className="container-fluid py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold">Validasi Jadwal Booking Pasien</h3>
            </div>

            <div className="table-responsive bg-white rounded shadow-sm">
                <table className="table table-hover align-middle mb-0">
                    <thead className="table-dark text-white">
                        <tr>
                            <th className="py-3">Nama Perawatan</th>
                            <th className="py-3">Tanggal Booking</th>
                            <th className="py-3">Jam Booking</th>
                            <th className="py-3">Total Harga</th>
                            <th className="py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transaksi.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="text-center py-5 text-muted small">
                                    Tidak ada data transaksi masuk saat ini.
                                </td>
                            </tr>
                        ) : (
                            transaksi.map((item: any) => (
                                <tr key={item.id}>
                                    <td>{item.treatment?.nama_treatments || '-'}</td>
                                    <td>{item.tanggal_booking ? new Date(item.tanggal_booking).toLocaleDateString('id-ID') : '-'}</td>
                                    <td>{item.jam_booking || '-'}</td>
                                    <td>Rp {item.total_harga?.toLocaleString('id-ID')}</td>
                                    <td>
                                        <span className={`badge ${item.status === 'PENDING' ? 'bg-warning' : 'bg-success'}`}>
                                            {item.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}