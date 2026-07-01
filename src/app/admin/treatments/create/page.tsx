'use client'
import { api } from "@/lib/axios"
import { useEffect, useState } from "react"
import { showToast } from "@/components/toast/Toast"
import { useRouter } from "next/navigation"

export default function AdminCreateTreatmentsPage () {
    
   const router = useRouter()
   const [nama_treatments, setNamaTreatments] = useState('')
   const [nama_dokter, setNamaDokter] = useState('')
   const [deskripsi, setDeskripsi] = useState('')
   const [harga, setHarga] = useState(0)
   const [image, setImage] = useState<File | null>(null)

   
   const onSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
            const formData = new FormData()
            formData.append('nama_treatments', nama_treatments)
            formData.append('nama_dokter', nama_dokter)
            formData.append('harga', harga.toString())
            formData.append('deskripsi', deskripsi)

            if (!image) {
                showToast('Mohon pilih gambar', 'danger')
                return
            }

            formData.append('image', image)

            const res = await api.post('treatments/create', formData)
            showToast(res.data.message, 'success')
            router.push('/admin/treatments/create')
        } catch (error) {
            console.log(error)
            
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
        const fileSelected = e.target.files ? e.target.files[0] : null
        setImage(fileSelected)
    }

    return (
        <div>
            <h4>Tambah Treatment!!!</h4>
                <div className="row">
                    <div className="col-md-6">
                        <form onSubmit={onSubmit}>
                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Treatments</label>
                                <input type="text" 
                                name="nama_treatments"
                                className="form-control"
                                placeholder="Masukkan nama treatments"
                                value={nama_treatments}
                                onChange={e => setNamaTreatments(e.target.value)} 
                                required/>
                            </div>

                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Dokter</label>
                                <input type="text" 
                                name="nama_dokter"
                                className="form-control"
                                placeholder="Masukkan nama dokter"
                                value={nama_dokter}
                                onChange={e => setNamaDokter(e.target.value)} />
                            </div>

                            <div className="mb3">
                                <label className="form-label small fw-semibold">Harga</label>
                                <input type="text"
                                name="harga"
                                className="form-control"
                                onChange={(e) => setHarga(Number(e.target.value))}/>
                            </div>

                            <div className="mb3">
                                <label className="form-label small fw-semibold">Deskripsi</label>
                                <textarea name="Deskripsi"
                                className="form-control"
                                onChange={(e) => setDeskripsi(e.target.value)}
                                rows={5}></textarea>
                            </div>
                            
                            <div className="mb3">
                                <label className="form-label small fw-semibold">Gambar Treatments</label>
                                <input type="file"
                                name="image"
                                className="form-control"
                                onChange={handleFileChange}/>
                            </div>
                            <button type="submit" className="btn btn-primary">Simpan Treatments</button>
                        </form>
                    </div>
                    
                </div>
        </div>
    )
}