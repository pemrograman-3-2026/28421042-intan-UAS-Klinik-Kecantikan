'use client'
import { api, baseURL } from "@/lib/axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ITransaksi } from "../transaksi/page";

export interface ITreatments {
    id: number
    nama_treatments: string
    gambar: string
    deskripsi: string 
    nama_dokter: string
    harga: number
    created_at: string
    updated_at: string
    transaksi: ITransaksi
    }

export default function AdminTreatmentsPage () {

    const [treatments, setTreatments] = useState<ITreatments[]>([])
    const getData = async () => {
        try {
            const res = await api.get('treatments/get-all')
            setTreatments(res.data as ITreatments[])
        } catch (error) {
            console.log(error)
            
        }
    }

    const deleteData = async (id: number) => {
        const isAgree = confirm('Apakah Anda yakin ingin menghapus treatment ini?')
        if (isAgree) {
            try {
                await api.delete(`treatments/delete/${id}`)
                getData()
            } catch (error) {
                console.log(error)
            }
        }
    }

    useEffect(() =>{
        getData()
    }, [])

    return (
        <div>
            <div className="d-flex justify-content-between">
                <h4>Data Treatments</h4>
                <Link href={'/admin/treatments/create'}>
                <button type="button" className="btn btn-primary">Tambah Treatment Yuks!</button>
                </Link>
            </div>

            <table className="table mt-4 table-hover table-striped ">
                <thead>
                    <tr>
                        <th>Nama Treatments</th>
                        <th>Nama Dokter</th>
                        <th>Deskripsi</th>
                        <th>Harga</th>
                        <th>Gambar</th>
                        <th>Aksi</th>
                    </tr>
                </thead>

                <tbody>
                    {treatments.map(treatments => {
                        return (
                            <tr key={treatments.id}>
                                <td>{treatments.nama_treatments}</td>
                                <td>{treatments.nama_dokter}</td>
                                <td width={300} height={300}>{treatments.deskripsi}</td>
                                <td>
                                    <Image width={300} height={300} src={`${baseURL}/image/${treatments.gambar}`} alt="" unoptimized/>
                                </td>
                                <td>{treatments.harga}</td>
                                <td>
                                    <div className="d-flex gap-2">
                                    <button type="button" className="btn btn-warning">Edit</button>
                                   <button 
                                            onClick={() => deleteData(treatments.id)}
                                            className="btn btn-danger btn-sm fw-medium px-3">
                                            Delete
                                        </button>
                                </div>        
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>

    )
}