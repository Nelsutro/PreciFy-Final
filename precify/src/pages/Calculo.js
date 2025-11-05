import React from "react";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";

import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { solicitudIA } from "../api/auth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faPaperPlane,
    faLightbulb,
    faCalculator,
    faDownload,
    faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import ReactMarkdown from "react-markdown";
import "../styles/calculo.css";

pdfMake.vfs = pdfFonts?.pdfMake?.vfs;

const Calculo = () => {
    // Limpia el texto de caracteres no estándar
    const limpiarTexto = (texto) => {
        if (!texto) return "";
        const regex = /[^\w\s\n.,¡!¿?áéíóúÁÉÍÓÚüÜ$€%#*:"'()\-–—/]/g;
        return texto.replace(regex, "");
    };

    // Convierte el texto en formato Markdown a la estructura de objetos de pdfmake
    const convertirMarkdownAPdfmake = (markdown) => {
        const contenido = [];
        const lineas = markdown.split("\n");

        let enLista = false;
        let itemsLista = [];

        // Función auxiliar para "vaciar" la lista actual y añadirla al contenido
        const flushLista = () => {
            if (enLista) {
                contenido.push({ ul: itemsLista, style: "lista" });
                itemsLista = [];
                enLista = false;
            }
        };

        lineas.forEach((linea) => {
            const lineaTrim = linea.trim();

            // Si es un Título H2 (##)
            if (lineaTrim.startsWith("## ")) {
                flushLista(); // Termina cualquier lista anterior
                contenido.push({ text: lineaTrim.substring(3), style: "h2" });
            }
            // Si es un Título H3 (###)
            else if (lineaTrim.startsWith("### ")) {
                flushLista();
                contenido.push({ text: lineaTrim.substring(4), style: "h3" });
            }
            // Si es un item de lista (*, -, •)
            else if (
                lineaTrim.startsWith("* ") ||
                lineaTrim.startsWith("- ") ||
                lineaTrim.startsWith("• ")
            ) {
                enLista = true; // Marca que estamos dentro de una lista
                const partes = lineaTrim.substring(2).split("**");
                const textoFormateado = partes.map((parte, index) =>
                    index % 2 === 1
                        ? { text: parte, bold: true }
                        : { text: parte }
                );
                itemsLista.push({ text: textoFormateado });
            }
            // Si es un párrafo normal (no está vacío)
            else if (lineaTrim !== "") {
                flushLista(); // Termina cualquier lista anterior
                const partes = lineaTrim.split("**");
                const textoFormateado = partes.map((parte, index) =>
                    index % 2 === 1
                        ? { text: parte, bold: true }
                        : { text: parte }
                );
                contenido.push({ text: textoFormateado, style: "p" });
            }
        });

        flushLista(); // Asegura que la última lista se añada al final
        return contenido;
    };

    const generarPDF = () => {
        if (!respuesta) {
            alert("No hay ningún resultado para descargar.");
            return;
        }

        //Limpia los caractéres no estándar del texto de la respuesta
        const textoLimpio = limpiarTexto(respuesta);
        //Convierte el Markdown a la estructura de pdfmake
        const contenidoPdf = convertirMarkdownAPdfmake(textoLimpio);

        //Define el documento completo, incluyendo estilos
        const docDefinition = {
            content: contenidoPdf,
            styles: {
                h2: {
                    fontSize: 16,
                    bold: true,
                    margin: [0, 10, 0, 8],
                    color: "#2c3e50",
                },
                h3: {
                    fontSize: 14,
                    bold: true,
                    margin: [0, 8, 0, 5],
                    color: "#34495e",
                },
                p: {
                    fontSize: 11,
                    lineHeight: 1.4,
                    alignment: "justify",
                    margin: [0, 0, 0, 8],
                },
                lista: {
                    margin: [10, 5, 0, 5],
                    lineHeight: 1.4,
                    alignment: "justify",
                },
            },
            defaultStyle: { font: "Roboto" },
        };

        //Crea y descarga el PDF
        pdfMake.createPdf(docDefinition).download("resultado_calculo.pdf");
    };

    const { handleSubmit } = useForm();
    const { usuario } = useAuth();

    const [prompt, setPrompt] = useState();
    const [respuesta, setRespuesta] = useState(null);
    const [cargando, setCargando] = useState(false);

    const consultarIa = async (prompt, usuario) => {
        setCargando(true);
        setRespuesta(null);
        try {
            console.log(prompt);
            console.log(usuario);
            const res = await solicitudIA({ prompt, usuario });
            setRespuesta(res.data.respuesta);
            console.log(respuesta);
        } catch (error) {
            console.log(error);
            setRespuesta("Hubo un error al obtener la respuesta.");
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="calculo-container">
            <div className="input-section">
                <div className="header">
                    <FontAwesomeIcon icon={faCalculator} size="2x" />
                    <h2>Calculadora Avanzada</h2>
                </div>

                <div className="consulta-form">
                    <form
                        className="input-group"
                        onSubmit={handleSubmit(() => {
                            consultarIa(prompt, usuario);
                        })}
                    >
                        <label htmlFor="caso">
                            <FontAwesomeIcon icon={faLightbulb} /> Describe tu
                            caso
                        </label>
                        <textarea
                            id="caso"
                            placeholder="Ej: Necesito calcular el precio de una página web que construiré para una pyme..."
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                        />

                        <button
                            type="submit"
                            className="boton-consulta"
                            disabled={cargando}
                        >
                            {cargando ? (
                                <>
                                    <FontAwesomeIcon
                                        icon={faSpinner}
                                        className="spin-icon"
                                    />
                                    Consultando...
                                </>
                            ) : (
                                <>
                                    <FontAwesomeIcon icon={faPaperPlane} />
                                    Calcular
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>

            <div className="results-section">
                {cargando ? (
                    <div className="calculo-placeholder loading">
                        <FontAwesomeIcon
                            icon={faSpinner}
                            className="spin-icon"
                            size="2x"
                        />
                        <p>Estamos procesando tu cálculo, aguarda un momento.</p>
                    </div>
                ) : respuesta ? (
                    <>
                        <div
                            className={`calculo-placeholder ${
                                respuesta ? "has-response" : ""
                            }`}
                        >
                            <ReactMarkdown>{respuesta}</ReactMarkdown>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="calculo-placeholder">
                            <FontAwesomeIcon icon={faLightbulb} size="3x" />
                            <p>
                                Ingresa tu consulta para ver los resultados aquí
                            </p>
                        </div>
                    </>
                )}
            </div>
            <button
                className="boton-flotante"
                type="button"
                onClick={generarPDF}
            >
                <FontAwesomeIcon icon={faDownload} /> Descargar resultado como
                PDF
            </button>
        </div>
    );
};

export default Calculo;
