'use client'
import { showToast } from "@/components/toast/Toast"
import { api, baseURL } from "@/lib/axios"
import Link from "next/link"
import { useEffect, useState } from "react"
import Image from "next/image"

export interface ITransaksi {
    id: number
    tanggal_booking: string
    jam_booking: string
    total_harga: number
    bukti_bayar: string
    status: string
    userId: number

    user?: {
        nama: string
        no_telepon: string
    }

    treatment?: {
        nama_treatments: string
    }
}

export default function TransaksiPage () {

    const [data, setData] = useState<ITransaksi[]>([])

    const getData = async () => {
        try {
            const res = await api.get('transaksi/get-all')
            setData(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    const handleUpdateStatus = async (id: number, statusBaru: 'DISETUJUI' | 'BATAL') => {
        const konfirmasi = confirm(`Apakah Anda yakin ingin mengubah status transaksi ini menjadi ${statusBaru}?`)
        if (!konfirmasi) return

        try {
            const res = await api.put(`transaksi/update-status/${id}`, { status: statusBaru })
            if (res && res.data) {
                showToast(res.data.message || `Status berhasil diubah`, 'success')
                getData()
            }
        } catch (error: any) {
            console.error(error)
            showToast(error.response.data.message || 'Gagal memperbarui status', 'danger')
        }
    }

    const deleteData = async (id: number) => {
        const isAgree = confirm('Apakah Anda yakin ingin menghapus transaksi ini?')

        if (isAgree) {
            try {
                const res = await api.delete(`transaksi/delete/${id}`)
                showToast(res.data.message, 'success')
                getData()
            } catch (error: any) {
                showToast(error.response.data.message || 'Gagal menghapus data', 'danger')
            }
        }
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0">Validasi Jadwal Booking Pasien</h4>
                <Link href={'/admin/transaksi/create'}>
                    <button type="button" className="btn btn-primary fw-semibold">Tambah Transaksi</button>
                </Link>
            </div>

            <table className="table table-hover table-striped align-middle mt-4">
                <thead>
                    <tr className="table-dark">
                        <th>Nama Pasien</th>
                        <th>Nama Perawatan</th>
                        <th>Tanggal Booking</th>
                        <th>Jam Booking</th>
                        <th>Total Harga</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan={8} className="text-center text-muted py-4">Tidak ada data transaksi masuk saat ini.</td>
                        </tr>
                    ) : (
                        data.map(d => {
                            return (
                                <tr key={d.id}>
                                    <td>
                                        <div className="fw-semibold">{d.user?.nama || 'Umum'}</div>
                                        <small className="text-muted">{d.user?.no_telepon || '-'}</small>
                                    </td>
                                    <td className="fw-semibold text-black">{d.treatment?.nama_treatments || "-"}</td>
                                    <td>{d.tanggal_booking}</td>
                                    <td>{d.jam_booking} WIB</td>
                                    <td>Rp {d.total_harga?.toLocaleString('id-ID')}</td>

                                    <td>
                                        <div className="d-flex gap-2 justify-content-center">
                                            <button 
                                                disabled={d.status == 'DISETUJUI' || d.status == 'BATAL'}
                                                onClick={() => handleUpdateStatus(d.id, 'DISETUJUI')}
                                                type="button" 
                                                className="btn btn-sm btn-success fw-semibold"
                                            >
                                                Setujui
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )
                        })
                    )}
                </tbody>
            </table>
        </div>
    )
}