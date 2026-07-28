import Foto from "../assets/persona.jpg";

function Perfil() {
  return (
    <>
      <section>
        <div className="contenedor">
          <img src={Foto} alt="Foto de perfil" className="foto" />

          <h2>Información Personal</h2>
          <p><strong>Nombre:</strong> Jesus David</p>
          <p><strong>Edad:</strong> 20 años</p>
          <p><strong>Ciudad:</strong> Bogotá</p>
          <p><strong>Correo:</strong> duenasjesus2005@gmail.com</p>
          <p><strong>Programa:</strong> Tecnólogo en Análisis y Desarrollo de Software</p>
        </div>
      </section>
    </>
  );
}

export default Perfil;