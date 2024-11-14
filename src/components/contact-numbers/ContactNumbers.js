import { useState, useEffect } from 'react';

const ContactNumbers = () => {
  const [phones, setPhones] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const phonesPerPage = 10; // Puedes ajustar la cantidad de teléfonos por página

  useEffect(() => {
    const loadPhones = async () => {
      setLoading(true);
      const res = await fetch('/phones.json'); // Ruta hacia el archivo en /public
      const data = await res.json();
      setPhones(data);
      setLoading(false);
    };

    loadPhones();
  }, []);

  const indexOfLastPhone = page * phonesPerPage;
  const indexOfFirstPhone = indexOfLastPhone - phonesPerPage;
  const currentPhones = phones.slice(indexOfFirstPhone, indexOfLastPhone);
  // Calcula el total de páginas
  const totalPages = Math.ceil(phones.length / phonesPerPage);

  const handleNextPage = () => setPage(page + 1);
  const handlePrevPage = () => setPage(page - 1);

  return (
    <div>
      {loading ? (
        <p>Cargando...</p>
      ) : (
        <div className='numbersWrapper'>
          {currentPhones.map((item, index) => (
            <a href={`tel:55${item.phone}`} key={index}>{item.phone}</a>
          ))}
        </div>
      )}
      <div className='pagination'>
        <button onClick={handlePrevPage} disabled={page === 1}>
          Anterior
        </button>
        <p>{page} / {totalPages}</p>
        <button onClick={handleNextPage} disabled={indexOfLastPhone >= phones.length}>
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default ContactNumbers;