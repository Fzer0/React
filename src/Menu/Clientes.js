import React, { useState, useEffect, useRef, useCallback } from 'react';
import Axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css';

// Chart.js
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';

// PDF y Excel
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import html2canvas from 'html2canvas';
import * as XLSX from 'xlsx';

// Registrar Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ChartDataLabels);

function Clientes() {
    const [Cedula, setCedula] = useState("");
    const [Nombre, setNombre] = useState("");
    const [Apellido, setApellido] = useState("");
    const [Direccion, setDireccion] = useState("");
    const [Genero, setGenero] = useState("");

    const [ClienteList, setCliente] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(5);
    const [loading, setLoading] = useState(false);

    const [modalMessage, setModalMessage] = useState("");
    const [showModal, setShowModal] = useState(false);

    const [editMode, setEditMode] = useState(false);
    const [selectedCedula, setSelectedCedula] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");

    const chartRef = useRef(null);

    // ---------------- CRUD ----------------
    const showAlert = (message) => { setModalMessage(message); setShowModal(true); };
    const clearInputFields = () => { setCedula(""); setNombre(""); setApellido(""); setDireccion(""); setGenero(""); };

    const getCliente = useCallback(() => {
        setLoading(true);
        Axios.get("http://localhost:3001/cliente")
            .then(res => setCliente(res.data))
            .catch(() => showAlert("Error al obtener los clientes"))
            .finally(() => setLoading(false));
    }, []);

    const add = () => {
        Axios.post("http://localhost:3001/create", { Cedula, Nombre, Apellido, Direccion, Genero })
            .then(() => { getCliente(); showAlert("Cliente registrado con éxito."); clearInputFields(); })
            .catch(() => showAlert("Error al registrar el cliente."));
    };

    const modify = (cedula) => {
        const client = ClienteList.find(c => c.Cedula === cedula);
        if (client) {
            setCedula(client.Cedula);
            setNombre(client.Nombre);
            setApellido(client.Apellido);
            setDireccion(client.Direccion);
            setGenero(client.Genero);
            setSelectedCedula(client.Cedula);
            setEditMode(true);
        }
    };

    const deleteClient = (cedula) => {
        if (window.confirm("¿Seguro que quieres eliminar este cliente?")) {
            Axios.delete(`http://localhost:3001/delete/${cedula}`)
                .then(() => { getCliente(); showAlert("Cliente eliminado con éxito."); })
                .catch(() => showAlert("Error al eliminar el cliente."));
        }
    };

    const updateClient = () => {
        Axios.put(`http://localhost:3001/update/${selectedCedula}`, { Cedula, Nombre, Apellido, Direccion, Genero })
            .then(() => { getCliente(); showAlert("Cliente actualizado con éxito."); clearInputFields(); setEditMode(false); })
            .catch(() => showAlert("Error al actualizar el cliente."));
    };

    // ---------------- PAGINACIÓN Y FILTRO ----------------
    const indexOfLastClient = currentPage * itemsPerPage;
    const indexOfFirstClient = indexOfLastClient - itemsPerPage;
    const filteredClients = ClienteList.filter(client =>
        client.Cedula.toString().includes(searchQuery) ||
        client.Nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.Apellido.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.Direccion.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.Genero.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const currentClients = filteredClients.slice(indexOfFirstClient, indexOfLastClient);
    const totalPages = Math.ceil(filteredClients.length / itemsPerPage);
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    useEffect(() => { getCliente(); }, [getCliente]);

    // ---------------- GRÁFICO ----------------
    const genderCounts = ClienteList.reduce((acc, c) => {
        if (c.Genero === "Masculino") acc.Masculino += 1;
        else if (c.Genero === "Femenino") acc.Femenino += 1;
        // LÓGICA PARA GÉNERO INCLUSIVO
        else if (c.Genero === "Otro") acc.Otro += 1; 
        return acc;
    }, { Masculino: 0, Femenino: 0, Otro: 0 }); 

    const chartData = {
        // AGREGAR 'Otro'
        labels: ["Masculino", "Femenino", "Otro"], 
        datasets: [{
            label: "Clientes por Género",
            // AGREGAR el conteo de 'Otro'
            data: [genderCounts.Masculino, genderCounts.Femenino, genderCounts.Otro],
            // AGREGAR el color del nuevo género
            backgroundColor: ["#1a5490", "#e74c3c", "#760088"], 
            borderWidth: 2,
            borderColor: ["#0d3a6b", "#c0392b", "#5b0066"] 
        }]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: { 
                position: "top",
                labels: {
                    font: { size: 13, weight: '600' },
                    padding: 15
                }
            },
            title: { 
                display: true, 
                text: "Distribución de Clientes por Género",
                font: { size: 16, weight: 'bold' },
                padding: { top: 10, bottom: 20 }
            },
            datalabels: {
                color: '#fff',
                anchor: 'center',
                align: 'center',
                font: { weight: 'bold', size: 14 },
                formatter: (value, context) => {
                    const total = context.chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
                    const percentage = total ? ((value / total) * 100).toFixed(1) : 0;
                    return `${value}\n(${percentage}%)`;
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    stepSize: 1
                }
            }
        }
    };

    // ---------------- EXPORT PDF ----------------
    const exportPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(18);
        doc.text("Reporte de Clientes", 14, 22);
        doc.setFontSize(12);
        doc.text(`Total de Clientes: ${ClienteList.length}`, 14, 30);

        const tableColumn = ["Cédula", "Nombre", "Apellido", "Dirección", "Género"];
        const tableRows = ClienteList.map(c => [c.Cedula, c.Nombre, c.Apellido, c.Direccion, c.Genero]);

        doc.autoTable({ head: [tableColumn], body: tableRows, startY: 40 });
        doc.save("reporte_clientes.pdf");
    };

    const exportPDFChart = async () => {
        if (!chartRef.current) return;
        const canvas = await html2canvas(chartRef.current, { scale: 3 });
        const imgData = canvas.toDataURL("image/png");
        
        const pdf = new jsPDF({
            orientation: "landscape",
            unit: "px",
            format: [canvas.width, canvas.height]
        });
        
        pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
        pdf.save("grafico_clientes.pdf");
    };

    const exportExcel = () => {
        const ws = XLSX.utils.json_to_sheet(ClienteList);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Clientes");
        XLSX.writeFile(wb, "reporte_clientes.xlsx");
    };

    // ---------------- RENDER ----------------
    return (
        <div className="clientes-container">
            <div className="clientes-header">
                <h1>Sistema de Gestión de Clientes</h1>
                <p>Administre y controle su cartera de clientes de forma eficiente</p>
            </div>

            <div className="row g-4">
                {/* FORMULARIO */}
                <div className="col-lg-7">
                    <div className="clientes-card">
                        <div className="clientes-card-header">
                            <h5 className="mb-0">
                                <i className="bi bi-person-plus-fill me-2"></i>
                                {editMode ? "Actualizar Cliente" : "Registro de Clientes"}
                            </h5>
                        </div>
                        <div className="clientes-card-body">
                            <div className="form-group-custom">
                                <label>Cédula</label>
                                <input 
                                    type="number" 
                                    className="form-control-custom" 
                                    placeholder="Ingrese la cédula"
                                    value={Cedula} 
                                    onChange={e => setCedula(e.target.value)} 
                                    disabled={editMode}
                                />
                            </div>
                            <div className="form-group-custom">
                                <label>Nombre</label>
                                <input 
                                    type="text" 
                                    className="form-control-custom" 
                                    placeholder="Ingrese el nombre"
                                    value={Nombre} 
                                    onChange={e => setNombre(e.target.value)}
                                />
                            </div>
                            <div className="form-group-custom">
                                <label>Apellido</label>
                                <input 
                                    type="text" 
                                    className="form-control-custom" 
                                    placeholder="Ingrese el apellido"
                                    value={Apellido} 
                                    onChange={e => setApellido(e.target.value)}
                                />
                            </div>
                            <div className="form-group-custom">
                                <label>Dirección</label>
                                <input 
                                    type="text" 
                                    className="form-control-custom" 
                                    placeholder="Ingrese la dirección"
                                    value={Direccion} 
                                    onChange={e => setDireccion(e.target.value)}
                                />
                            </div>
                            <div className="form-group-custom">
                                <label>Género</label>
                                <select 
                                    className="form-control-custom" 
                                    value={Genero} 
                                    onChange={e => setGenero(e.target.value)}
                                >
                                    <option value="">Seleccione</option>
                                    <option value="Masculino">Masculino</option>
                                    <option value="Femenino">Femenino</option>
                                    <option value="Otro">Otro / No Binario</option> {/* <--- NUEVA OPCIÓN */}
                                </select>
                            </div>
                        </div>
                        <div className="clientes-card-footer">
                            {editMode ? (
                                <>
                                    <button className="btn-custom btn-success" onClick={updateClient}>
                                        <i className="bi bi-check-circle me-1"></i> Actualizar
                                    </button>
                                    <button className="btn-custom btn-danger" onClick={() => { setEditMode(false); clearInputFields(); }}>
                                        <i className="bi bi-x-circle me-1"></i> Cancelar
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button className="btn-custom btn-primary" onClick={add}>
                                        <i className="bi bi-plus-circle me-1"></i> Registrar
                                    </button>
                                    <button className="btn-custom btn-info" onClick={getCliente}>
                                        <i className="bi bi-arrow-repeat me-1"></i> Listar
                                    </button>
                                    <button className="btn-custom btn-warning" onClick={exportPDF}>
                                        <i className="bi bi-file-pdf me-1"></i> PDF
                                    </button>
                                    <button className="btn-custom btn-success-alt" onClick={exportExcel}>
                                        <i className="bi bi-file-excel me-1"></i> Excel
                                    </button>
                                    <button className="btn-custom btn-secondary" onClick={exportPDFChart}>
                                        <i className="bi bi-graph-up me-1"></i> Gráfico
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* PANEL DERECHO */}
                <div className="col-lg-5">
                    <div className="clientes-card chart-card">
                        <div className="clientes-card-header">
                            <h5 className="mb-0">
                                <i className="bi bi-bar-chart-fill me-2"></i>Estadísticas
                            </h5>
                        </div>
                        <div className="clientes-card-body">
                            <div className="search-box mb-3">
                                <input 
                                    type="text" 
                                    className="form-control-custom" 
                                    placeholder="🔍 Buscar cliente..."
                                    value={searchQuery} 
                                    onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                                />
                            </div>
                            <div ref={chartRef} className="chart-wrapper">
                                <Bar data={chartData} options={chartOptions} />
                            </div>
                            <div className="stats-summary">
                                <div className="stat-item">
                                    <span className="stat-label">Total Clientes</span>
                                    <span className="stat-value">{ClienteList.length}</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-label">Masculino</span>
                                    <span className="stat-value stat-male">{genderCounts.Masculino}</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-label">Femenino</span>
                                    <span className="stat-value stat-female">{genderCounts.Femenino}</span>
                                </div>
                                {/* NUEVA ESTADÍSTICA PARA GÉNERO INCLUSIVO */}
                                <div className="stat-item">
                                    <span className="stat-label">Otro</span>
                                    <span className="stat-value" style={{ color: '#760088' }}>{genderCounts.Otro}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* TABLA DE CLIENTES */}
            <div className="clientes-card mt-4">
                <div className="clientes-card-header">
                    <h5 className="mb-0">
                        <i className="bi bi-table me-2"></i>Listado de Clientes
                    </h5>
                </div>
                <div className="table-responsive">
                    <table className="table-custom">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Cédula</th>
                                <th>Nombre</th>
                                <th>Apellido</th>
                                <th>Dirección</th>
                                <th>Género</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={7} className="text-center py-4">
                                    <div className="spinner-border text-primary" role="status">
                                        <span className="visually-hidden">Cargando...</span>
                                    </div>
                                </td></tr>
                            ) : currentClients.length > 0 ? (
                                currentClients.map((val, index) => (
                                    <tr key={val.Cedula}>
                                        <td>{indexOfFirstClient + index + 1}</td>
                                        <td><strong>{val.Cedula}</strong></td>
                                        <td>{val.Nombre}</td>
                                        <td>{val.Apellido}</td>
                                        <td>{val.Direccion}</td>
                                        <td>
                                            <span 
                                                className={`badge-gender ${
                                                    val.Genero === 'Masculino' 
                                                        ? 'badge-male' 
                                                        : val.Genero === 'Femenino' 
                                                            ? 'badge-female' 
                                                            : 'badge-other' // <--- NUEVA CLASE PARA GÉNERO 'OTRO'
                                                }`}
                                            >
                                                {val.Genero}
                                            </span>
                                        </td>
                                        <td>
                                            <button className="btn-action btn-edit" onClick={() => modify(val.Cedula)} title="Modificar">
                                                <i className="bi bi-pencil-square"></i>
                                            </button>
                                            <button className="btn-action btn-delete" onClick={() => deleteClient(val.Cedula)} title="Eliminar">
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan={7} className="text-center py-4">
                                    <i className="bi bi-inbox" style={{fontSize: '2rem', color: '#ccc'}}></i>
                                    <p className="text-muted mt-2">No hay clientes registrados que coincidan con la búsqueda.</p>
                                </td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* PAGINACIÓN */}
            {totalPages > 1 && (
                <nav className="pagination-wrapper">
                    <ul className="pagination-custom">
                        <li className={`page-item-custom ${currentPage <= 1 ? "disabled" : ""}`}>
                            <button 
                                className="page-link-custom" 
                                onClick={() => currentPage > 1 && paginate(currentPage - 1)}
                                disabled={currentPage <= 1}
                            >
                                <i className="bi bi-chevron-left"></i> Anterior
                            </button>
                        </li>
                        {[...Array(totalPages)].map((_, i) => (
                            <li 
                                className={`page-item-custom ${currentPage === i + 1 ? "active" : ""}`} 
                                key={i}
                            >
                                <button 
                                    className="page-link-custom" 
                                    onClick={() => paginate(i + 1)}
                                >
                                    {i + 1}
                                </button>
                            </li>
                        ))}
                        <li className={`page-item-custom ${currentPage >= totalPages ? "disabled" : ""}`}>
                            <button 
                                className="page-link-custom" 
                                onClick={() => currentPage < totalPages && paginate(currentPage + 1)}
                                disabled={currentPage >= totalPages}
                            >
                                Siguiente <i className="bi bi-chevron-right"></i>
                            </button>
                        </li>
                    </ul>
                </nav>
            )}

            {/* MODAL */}
            {showModal && <div className="modal-backdrop-custom" onClick={() => setShowModal(false)}></div>}
            <div className={`modal-custom ${showModal ? "show" : ""}`}>
                <div className="modal-dialog-custom">
                    <div className="modal-content-custom">
                        <div className="modal-header-custom">
                            <h5 className="modal-title-custom">
                                <i className="bi bi-info-circle me-2"></i>Notificación
                            </h5>
                            <button type="button" className="btn-close-custom" onClick={() => setShowModal(false)}>
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>
                        <div className="modal-body-custom">{modalMessage}</div>
                        <div className="modal-footer-custom">
                            <button className="btn-custom btn-secondary" onClick={() => setShowModal(false)}>
                                Cerrar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Clientes;

// =================================================================
// SECONDARY COMPONENT (RENAMED TO AVOID CONFLICT)
// =================================================================

const contentCardStyle = {
    padding: '50px',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    maxWidth: '1000px',
    margin: '40px auto',
};

const testimonialStyle = {
    backgroundColor: '#f8f9fa',
    padding: '35px',
    borderRadius: '10px',
    marginBottom: '30px',
    border: '1px solid #e9ecef',
    textAlign: 'left',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
};

const quoteStyle = {
    fontSize: '17px',
    fontStyle: 'italic',
    color: '#495057',
    borderLeft: '4px solid #1a5490',
    paddingLeft: '20px',
    lineHeight: '1.7',
};

const authorStyle = {
    marginTop: '20px',
    fontWeight: '600',
    color: '#1a5490',
    fontSize: '15px',
};

export function TestimonialClientes() { 
    return (
        <div style={contentCardStyle}>
            <h1 style={{ 
                color: '#1a5490', 
                borderBottom: '3px solid #1a5490', 
                paddingBottom: '15px',
                fontSize: '2.2rem',
                fontWeight: '700'
            }}>
                Nuestra Cartera de Clientes
            </h1>

            <p style={{ 
                fontSize: '18px', 
                color: '#6c757d', 
                marginBottom: '45px',
                marginTop: '25px'
            }}>
            </p>
        </div>
    );
}