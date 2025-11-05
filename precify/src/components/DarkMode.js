import { useEffect } from "react";

const useDarkMode = (targetSelector) => {
    useEffect(() => {
        // Referencia al elemento que contendrá el tema (ej. .profile-container)
        const themeTarget = document.querySelector(targetSelector);
        const bodyElement = document.body;

        const modeToggle = document.getElementById("modeToggle");

        // Comprobación inicial al cargar la página
        const savedMode = localStorage.getItem("mode");
        if (savedMode === "dark") {
            if (themeTarget) themeTarget.classList.add("dark-mode");
            if (bodyElement) bodyElement.classList.add("dark-mode"); // Aplica también al body
        } else {
            if (themeTarget) themeTarget.classList.remove("dark-mode");
            if (bodyElement) bodyElement.classList.remove("dark-mode"); // Asegura que el body esté en light-mode
        }

        if (modeToggle) {
            const handleModeToggle = () => {
                // Alterna la clase en el elemento objetivo
                const isTargetDark = themeTarget
                    ? themeTarget.classList.toggle("dark-mode")
                    : false;
                // Alterna la clase en el body para cambiar el fondo de toda la página
                const isBodyDark = bodyElement
                    ? bodyElement.classList.toggle("dark-mode")
                    : false;

                // Si ambos se toggled de la misma manera (lo esperado), guarda esa preferencia
                localStorage.setItem("mode", isTargetDark ? "dark" : "light");
            };

            modeToggle.addEventListener("click", handleModeToggle);

            // Función de limpieza: se ejecuta cuando el componente que usa el hook se desmonta
            return () => {
                modeToggle.removeEventListener("click", handleModeToggle);
            };
        } else {
            console.error("Error: No se encontró el botón 'modeToggle'.");
            console.log(modeToggle)
        }

        // Limpieza al desmontar para el elemento themeTarget si fuera necesario,
    }, [targetSelector]);
};

export default useDarkMode;
