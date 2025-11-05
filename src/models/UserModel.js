import fs from 'fs';
import path from 'path';

const USERS_FILE = path.resolve(path.join(path.dirname(new URL(import.meta.url).pathname), '../../data/users.json'));

const ensureFileExists = () => {
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, '[]', 'utf-8');
  }
};

export const getAllUsers = () => {
  try {
    ensureFileExists();
    const data = fs.readFileSync(USERS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Error al leer users.json", error.message);
    return [];
  }
};

export const saveAllUsers = (users) => {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
  } catch (error) {
    console.error("Error al escribir en users.json", error.message);
  }
}

export const getUserByUsername = (username) => {
  const users = getAllUsers();
  return users.find(u => u.username === username);
};

export const getUserByEmail = (email) => {
  const users = getAllUsers();
  return users.find(u => u.email === email);
};

export const createUser = (user) => {
  const users = getAllUsers();
  const newUser = { id: Date.now(), ...user };
  users.push(newUser);
  saveAllUsers(users);
  return newUser;
};