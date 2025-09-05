import { createClient } from '@supabase/supabase-js';

// 🔧 CONFIGURACIÓN DE SUPABASE
// Reemplaza estos valores con los de tu proyecto de Supabase
const supabaseUrl = 'https://npeynvinbkjehsubzffw.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5wZXludmluYmtqZWhzdWJ6ZmZ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY3ODMwMDUsImV4cCI6MjA3MjM1OTAwNX0.HgcLuuNBlf59ukjnoKCvJ37eyCs8bpp4QVqyMdtcDWw';

export const supabase = createClient(supabaseUrl, supabaseKey);

// SERVICIOS DE AUTENTICACIÓN
export const authService = {
    // Registrar nuevo usuario
    async signUp(email, password, userData = {}) {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: userData
            }
        });
        return { data, error };
    },

    // Iniciar sesión
    async signIn(email, password) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });
        return { data, error };
    },

    // Cerrar sesión
    async signOut() {
        const { error } = await supabase.auth.signOut();
        return { error };
    },

    // Obtener usuario actual
    async getCurrentUser() {
        const { data: { user } } = await supabase.auth.getUser();
        return user;
    },

    // Restablecer contraseña
    async resetPassword(email) {
        const { data, error } = await supabase.auth.resetPasswordForEmail(email);
        return { data, error };
    },

    // Actualizar perfil de usuario
    async updateProfile(updates) {
        const { data, error } = await supabase.auth.updateUser({
            data: updates
        });
        return { data, error };
    }
};