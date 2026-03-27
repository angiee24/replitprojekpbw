import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/", (req, res) => {
  res.json({
    guidelines: [
      "Ajukan permohonan izin acara minimal 14 hari sebelum acara berlangsung",
      "Sertakan proposal acara lengkap dengan rincian kegiatan, jumlah peserta, dan jadwal",
      "Lampirkan fotokopi KTP penanggungjawab acara",
      "Sertakan surat rekomendasi dari instansi terkait jika diperlukan",
      "Pembayaran biaya administrasi dapat dilakukan di kantor pengelola Citra Niaga",
      "Pengajuan izin dapat dilakukan secara langsung di kantor atau melalui email",
      "Keputusan persetujuan akan diberikan dalam 7 hari kerja setelah dokumen lengkap diterima",
    ],
    contactName: "Pengelola Citra Niaga Samarinda",
    contactPhone: "+62 541-123456",
    contactEmail: "info@citra-niaga-samarinda.id",
    address: "Jl. Niaga Selatan No. 1, Pasar Pagi, Samarinda Kota, Kota Samarinda, Kalimantan Timur 75111",
  });
});

export default router;
