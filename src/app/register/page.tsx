'use client'

import { showToast } from "@/components/toast/Toast";
import { api } from "@/lib/axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {

  const [nama, setNama] = useState('') 
  const [username, setUsername] = useState('')  
  const [password, setPassword] = useState('')
  const [no_telepon, setNo_Telepon] = useState('')
  const [email, setEmail] = useState('')
  const [alamat, setAlamat] = useState('')   
  const router = useRouter()
  
 const onSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault()
    try {
        const res = await api.post('user/register',{
            nama,
            username,
            password,
            no_telepon: no_telepon,
            email,
            alamat
        })
      showToast(res.data.message, 'success')
        router.push('/')
    } catch (error: any) {
        showToast(error.response.data.message, 'danger')
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div
        className="card border-0 shadow"
        style={{ width: "100%", maxWidth: "400px", borderRadius: "12px" }}
      >
        <div className="card-body p-4 p-md-5">
          <div className="d-flex align-items-center justify-content-center flex-column">
            <h5 className="fw-bold mb-1">Register Klinik Tanora</h5>
            <p className="text-muted small mb-4">Daftarkan Akun Anda di Klinik Kecantikan Tanora</p>
          </div>

          <form onSubmit={onSubmit}>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Nama Anda</label>
              <input
                type="text"
                name="nama"
                className="form-control form-control-sm py-2"
                placeholder="Masukan Nama Anda"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Username</label>
              <input
                type="text"
                name="username"
                className="form-control form-control-sm py-2"
                placeholder="Masukan Username anda"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Password</label>
              <input
                type="password"
                name="password"
                className="form-control form-control-sm py-2"
                placeholder="Masukan Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">No Telp</label>
              <input
                type="Number"
                name="no_telp"
                className="form-control form-control-sm py-2"
                placeholder="Masukan no telpon"
                value={no_telepon}
                onChange={(e) => setNo_Telepon(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Email</label>
              <input
                type="email"
                name="email"
                className="form-control form-control-sm py-2"
                placeholder="Masukan Email Anda"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Alamat</label>
              <input
                type="text"
                name="alamat"
                className="form-control form-control-sm py-2"
                placeholder="Masukan Alamat Anda"
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn w-100 py-2 text-white fw-semibold"
              style={{ background: "#ee6861da", borderRadius: "8px" }}>
              Daftar
            </button>
          </form>

          <p className="text-center text-muted small mt-4 mb-0">
            Sudah Punya Akun Tanora Skin?
          </p>
          <Link href={'/'}>
            <button
                type="button"
                className="btn w-100 py-2 text-white fw-semibold"
                style={{ background: "#e19bed", borderRadius: "8px" }}
              >
                Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}