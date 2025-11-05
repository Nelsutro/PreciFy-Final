import { z } from "zod";

//módulo de validación de datos del registro
export const schemaRegistro = z.object({
    nombre: z.string({
        required_error: "Se necesita un nombre",
    }),
    usuario: z.string({
        required_error: "Se necesita un nombre de usuario",
    }),
    correo: z
        .string({
            required_error: "Se requiere de una direccion de correo",
        })
        .email({
            message: "La direccion de correo entregada no es valida",
        }),
    contrasenia: z
        .string({
            required_error: "Una contraseña es requerida",
        })
        .min(8, {
            message:
                "La contraseña debe de tener al menos 8 caractéres",
        })
        .regex(/[A-Z]/, {
            message:
                "Debe contener al menos una letra mayúscula",
        })
        .regex(/[^A-Za-z0-9]/, {
            message:
                "Debe contener al menos un caracter especial",
        }),
        // confirmarContrasenia: z.string(),
    })
    // .refine((data) => data.contrasenia === data.confirmarContrasenia, {
    //     message: "Las contraseñas no coinciden",
    //     path: ["confirmarContrasenia"],
    // })
//módulo de validación de datos del login
export const schemaLogin = z.object({
    correo: z
        .string({
            required_error: "Se requiere de una direccion de correo",
        })
        .email({
            message: "La direccion de correo entregada no es valida",
        }),
    contrasenia: z
        .string({
            required_error: "Una contraseña es requerida",
        })
});
