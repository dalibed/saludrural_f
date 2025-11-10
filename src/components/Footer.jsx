// src/components/Footer.jsx
export default function Footer() {
    return (
        <footer className="text-center py-3 mt-auto">
        <p className="mb-0 text-white small">
            © {new Date().getFullYear()} SaludRural — Todos los derechos reservados.
        </p>
        </footer>
    );
}
