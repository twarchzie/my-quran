import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
    const [surat, setSurat] = useState([]);

    useEffect(() => {
        fetch("https://equran.id/api/v2/surat")
            .then((res) => res.json())
            .then((data) => setSurat(data.data));
    }, []);

    return (
        <div className="sidebar-custom p-3 overflow-auto" style={{ width: "100%" }}>
            <h5 className="text-center mb-4 fw-bold" style={{ color: "#5d4037" }}>
                <i className="bi bi-book-half"></i> Qur'an Web
            </h5>
            <ul className="nav flex-column">
                <li className="nav-item mb-1">
                    <Link to="/" className="nav-link nav-link-custom rounded">
                        <i className="bi bi-house-door"></i> Dashboard
                    </Link>
                </li>
                <li className="nav-item">
                    <a className="nav-link nav-link-custom rounded mb-1" data-bs-toggle="collapse" href="#menuSurat">
                        <i className="bi bi-collection"></i> Daftar Surat
                    </a>
                    <div className="collapse show" id="menuSurat">
                        <ul className="nav flex-column ms-3">
                            {surat.map((s) => (
                                <li key={s.nomor}>
                                    <Link to={`/surat/${s.nomor}`} className="nav-link nav-link-custom small py-1">
                                        {s.nomor}. {s.namaLatin}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </li>
            </ul>
        </div>
    );
};

export default Navbar;