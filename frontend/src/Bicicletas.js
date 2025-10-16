import React, { useEffect, useState } from 'react';
import './Navbar.css';
function Bicicletas() {
  const [bicicletas, setBicicletas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8000/bicicletas')
      .then(res => {
        if (!res.ok) {
          throw new Error('Network response was not ok');
        }
        return res.json();
      })
      .then(data => {
        setBicicletas(data);
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }, []);

  

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className='table-bicilcetas'>
      <h2>Bicicletas</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Marca</th>
            <th>Modelo</th>
            <th>Precio</th>
          </tr>
        </thead>
        <tbody>
          {bicicletas.map(bici => (
            <tr key={bici.id_bicicleta}>
              <td>{bici.id_bicicleta}</td>
              <td>{bici.marca}</td>
              <td>{bici.modelo}</td>
              <td>{bici.precio}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Bicicletas;
