import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import parse from "html-react-parser";

const DetailSurat = () => {
    const { id } = useParams();
    const [surat, setSurat] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        fetch(`https://equran.id/api/v2/surat/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setSurat(data.data);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="p-5 text-center text-brown">Memuat...</div>;

    return (
        <div className="vh-100 overflow-auto" style={{ backgroundColor: "#fdfaf1" }}>
            <div className="p-4">
                {/* Header */}
                <div className="mb-4 p-4 rounded-4 shadow-sm text-center" style={{ backgroundColor: "#e7d8c9", color: "#5d4037" }}>
                    <h2 className="fw-bold">{surat.namaLatin}</h2>
                    <h3 className="arabic-text text-center mt-2">{surat.nama}</h3>
                    <p className="mb-0 opacity-75">{surat.arti} • {surat.jumlahAyat} Ayat</p>
                </div>

                {/* List Ayat */}
                <div className="d-flex flex-column gap-3">
                    {surat.ayat.map((ayat) => (
                        <div className="p-4 rounded-4 shadow-sm bg-white border-0" key={ayat.nomorAyat}>
                            <div className="d-flex justify-content-between align-items-start mb-3">
                                <span className="badge rounded-circle d-flex align-items-center justify-content-center"
                                    style={{ backgroundColor: "#b08968", width: "35px", height: "35px" }}>
                                    {ayat.nomorAyat}
                                </span>
                                <h3 className="arabic-text mb-0">{ayat.teksArab}</h3>
                            </div>
                            <hr style={{ color: "#e7d8c9" }} />
                            <p className="mb-0" style={{ color: "#5d4037", textAlign: "left" }}>{ayat.teksIndonesia}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DetailSurat;