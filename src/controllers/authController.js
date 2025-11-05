import bcrypt from 'bcrypt';
import * as UserModel from '../models/UserModel.js';

// NOTA: En un entorno real, el valor de 'saltRounds' debería ser una variable de entorno.
const saltRounds = 10;

// Controlador para la lógica de Registro
export const register = async (req, res) => {
  const { username, email, password } = req.body;

  // 1. Verificación de existencia
  if (UserModel.getUserByUsername(username)) {
    return res.status(409).json({ message: 'El nombre de usuario ya está en uso.' });
  }
  if (UserModel.getUserByEmail(email)) {
    return res.status(409).json({ message: 'El correo electrónico ya está registrado.' });
  }

  try {
    // 2. Hashing de Contraseña (Simulado)
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 3. Creación y guardado del usuario
    const newUser = UserModel.createUser({ username, email, password: hashedPassword });

    // 4. Respuesta exitosa
    // (No enviamos el hash en la respuesta)
    const userResponse = { username: newUser.username, email: newUser.email };
    return res.status(201).json({ message: 'Registro exitoso.', user: userResponse });

  } catch (error) {
    console.error("Error en el registro:", error);
    return res.status(500).json({ message: 'Error interno del servidor.' });
  }
};

// Controlador para la lógica de Login
export const login = async (req, res) => {
  const { username, password } = req.body;

  // 1. Buscar usuario
  const user = UserModel.getUserByUsername(username);

  if (!user) {
    return res.status(401).json({ message: 'Credenciales incorrectas.' });
  }

  try {
    // 2. Comparación de Contraseña (Simulado)
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({ message: 'Credenciales incorrectas.' });
    }

    // 3. Respuesta exitosa (Simulando generación de token)
    return res.status(200).json({
      message: 'Login exitoso.',
      token: 'fake-jwt-token-12345',
      user: { username: user.username, email: user.email }
    });

  } catch (error) {
    console.error("Error en el login:", error);
    return res.status(500).json({ message: 'Error interno del servidor.' });
  }
};