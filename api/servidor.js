const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Base de datos simulada (array)
let alumnos = [];
let idCounter = 1;

// ============ RUTAS ============

// POST - Crear alumno
app.post('/alumnos', (req, res) => {
  const { nombre, curso } = req.body;
  
  if (!nombre || !curso) {
    return res.status(400).json({ error: 'Nombre y curso son requeridos' });
  }
  
  const alumno = {
    id: idCounter++,
    nombre: nombre,
    curso: curso
  };
  
  alumnos.push(alumno);
  res.status(201).json({
    mensaje: 'Alumno creado correctamente',
    alumno: alumno
  });
});

// GET - Obtener todos los alumnos
app.get('/alumnos', (req, res) => {
  if (alumnos.length === 0) {
    return res.json({
      mensaje: 'No hay alumnos registrados',
      alumnos: []
    });
  }
  
  res.json({
    total: alumnos.length,
    alumnos: alumnos
  });
});

// GET - Obtener alumno por ID
app.get('/alumnos/:id', (req, res) => {
  const alumno = alumnos.find(a => a.id === parseInt(req.params.id));
  
  if (!alumno) {
    return res.status(404).json({ error: 'Alumno no encontrado' });
  }
  
  res.json(alumno);
});

// PUT - Actualizar alumno
app.put('/alumnos/:id', (req, res) => {
  const { nombre, curso } = req.body;
  const alumno = alumnos.find(a => a.id === parseInt(req.params.id));
  
  if (!alumno) {
    return res.status(404).json({ error: 'Alumno no encontrado' });
  }
  
  if (nombre) alumno.nombre = nombre;
  if (curso) alumno.curso = curso;
  
  res.json({
    mensaje: 'Alumno actualizado correctamente',
    alumno: alumno
  });
});

// DELETE - Borrar alumno
app.delete('/alumnos/:id', (req, res) => {
  const index = alumnos.findIndex(a => a.id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.status(404).json({ error: 'Alumno no encontrado' });
  }
  
  const alumnoEliminado = alumnos.splice(index, 1);
  
  res.json({
    mensaje: 'Alumno eliminado correctamente',
    alumno: alumnoEliminado[0]
  });
});

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Bienvenido a la API de Alumnos',
    endpoints: {
      POST: '/alumnos - Crear alumno',
      GET: '/alumnos - Obtener todos los alumnos',
      GET_ID: '/alumnos/:id - Obtener alumno por ID',
      PUT: '/alumnos/:id - Actualizar alumno',
      DELETE: '/alumnos/:id - Eliminar alumno'
    }
  });
});

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`✅ API de alumnos disponible en http://localhost:${PORT}/alumnos`);
});