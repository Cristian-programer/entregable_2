const Paginacion = ({ page, totalPages, onChange }) => {
  return (
    <div className="paginacion">
      <button onClick={() => onChange(1)} disabled={page === 1}>
        « Primera
      </button>
      <button onClick={() => onChange(page - 1)} disabled={page === 1}>
        ‹ Anterior
      </button>
      <span>Página {page} de {totalPages}</span>
      <button onClick={() => onChange(page + 1)} disabled={page === totalPages}>
        Siguiente ›
      </button>
      <button onClick={() => onChange(totalPages)} disabled={page === totalPages}>
        Última »
      </button>
    </div>
  );
};

export default Paginacion;
