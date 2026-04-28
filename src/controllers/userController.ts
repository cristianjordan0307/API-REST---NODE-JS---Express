import type { Request, Response } from 'express';
import { users } from '../models/User';
import type { User } from '../models/User.ts';

// GET: Obtener todos los usuarios
export const getAllUsers = (req: Request, res: Response): void => {
    res.json({
        success: true,
        data : users,
        total: users.length
    })
};


// GET: Obtener un usuario por ID
export const getUserById = (req: Request, res: Response): void => {
    const { id } = req.params;
    const user = users.find(u => u.id === parseInt(id as string));

    if (!user) {
        res.status(404).json(
            {
            success: false,
            message: `Usuario no encontrado`
            }
        );
        return;
    }

    res.json({
        success: true,
        data : user
    });
}

// POST: Crear un nuevo usuario
export const createUser = (req: Request, res: Response): void => {
    const { name, email, age } = req.body as User;

    //Validaciones
    if (!name || !email || age === undefined) {
        res.status(400).json({
            success: false,
            error: 'Por favor, complete todos los campos requeridos'
        });
        return;
    }

    const newUser: User = {
        id: users.length >0 ? Math.max(...users.map(u => u.id)) + 1 : 1, // Generar un nuevo ID
        name,
        email,
        age
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: 'Usuario creado exitosamente',
        data: newUser
    });
};

// PUT: Actualizar un usuario existente
export const updateUser = (req: Request, res: Response): void => {
    const { id } = req.params;
    const { name, email, age } = req.body;

    const user = users.find(u => u.id === parseInt(id as string));

    if (!user) {
        res.status(404).json({
            success: false,
            message: `Usuario con ID ${id} no encontrado`
        });
        return;
    }

    if(name) user.name = name;
    if(email) user.email = email;
    if(age) user.age = age;

    res.json({
        success: true,
        message: 'Usuario actualizado exitosamente',
        data: user
    });
};

// DELETE: Eliminar un usuario
export const deleteUser = (req: Request, res: Response): void => {
    const { id } = req.params;
    const index = users.findIndex(u => u.id === parseInt(id as string));

    if (index === -1) {
        res.status(404).json({
            success: false,
            error: `Usuario con ID ${id} no encontrado`
        });
        return;
    }
    const deletedUser = users.splice(index, 1);
    res.json({
        success: true,
        message: 'Usuario eliminado exitosamente',
        data: deletedUser[0]

    });
};





