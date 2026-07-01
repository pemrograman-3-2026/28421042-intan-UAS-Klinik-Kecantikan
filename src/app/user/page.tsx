'use client'
import { api, baseURL } from "@/lib/axios"
import { useEffect, useState } from "react"
import Image from "next/image"
import { ITreatments } from "../admin/treatments/page"
import { useRouter } from "next/navigation"

export default function UserDahsboardPage () {

    const [treatments, setTreatments] = useState<ITreatments[]>([])
    const router = useRouter() 

    const getData = async () => {
        try {
            const res = await api.get('treatments/get-all')
            setTreatments(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <div>
            <div className="row">
                {treatments.map(treatment =>  (
                    <div key={treatment.id} className="col-md-4 col-sm-6 col-12 mb-4">
                        <div className="card h-100 shadow-sm">
                            <Image
                                unoptimized
                                alt={treatment.nama_treatments}
                                src={`${baseURL}/image/${treatment.gambar}`}
                                width={451}
                                height={350}
                            />
                            <div className="card-body">
                                <h5 className="card-title fw-bold">{treatment.nama_treatments}</h5>
                                <p className="card-text text-muted mb-1">{treatment.nama_dokter}</p>
                                <p className="card-text text-secondary small">{treatment.deskripsi}</p>
                                <h5 className="card-text text-black fw-bold mb-3">
                                    Rp {treatment.harga?.toLocaleString('id-ID')}
                                </h5>
                                <div className="d-flex gap-1">
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}