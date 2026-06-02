import nodemailer from 'nodemailer';
import { User } from '@/types';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Sends a welcome email to a newly created user.
 * @param user - The user object with nombre, email, and the role.
 * @param plaintextPassword - The original plaintext password (before hashing).
 */
export async function sendWelcomeEmail(
  user: Pick<User, 'nombre' | 'email' | 'role'>,
  plaintextPassword: string
): Promise<void> {
  const mailOptions = {
    from: `"User Manager" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject: '🎉 ¡Bienvenido a User Manager!',
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #0a0f1e 0%, #1a1f3e 100%); border-radius: 16px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #6366f1, #8b5cf6); padding: 40px 30px; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 28px;">¡Bienvenido, ${user.nombre}!</h1>
          <p style="color: #e0e7ff; margin-top: 8px; font-size: 16px;">Tu cuenta ha sido creada exitosamente</p>
        </div>
        <div style="padding: 30px;">
          <p style="color: #cbd5e1; font-size: 15px; line-height: 1.6;">
            Nos alegra tenerte en la plataforma. Aquí están tus credenciales de acceso:
          </p>
          <div style="background: rgba(99, 102, 241, 0.1); border: 1px solid rgba(99, 102, 241, 0.3); border-radius: 12px; padding: 20px; margin: 20px 0;">
            <p style="color: #a5b4fc; margin: 0 0 10px 0;"><strong>📧 Email:</strong> <span style="color: #e0e7ff;">${user.email}</span></p>
            <p style="color: #a5b4fc; margin: 0 0 10px 0;"><strong>🔑 Contraseña:</strong> <span style="color: #e0e7ff;">${plaintextPassword}</span></p>
            <p style="color: #a5b4fc; margin: 0;"><strong>👤 Rol:</strong> <span style="color: #e0e7ff;">${user.role}</span></p>
          </div>
          <p style="color: #94a3b8; font-size: 13px; margin-top: 20px;">
            ⚠️ Por seguridad, te recomendamos cambiar tu contraseña después de iniciar sesión por primera vez.
          </p>
        </div>
        <div style="background: rgba(0,0,0,0.3); padding: 20px; text-align: center;">
          <p style="color: #64748b; font-size: 12px; margin: 0;">© ${new Date().getFullYear()} User Manager — Gestión de usuarios</p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Welcome email sent to ${user.email}`);
  } catch (error) {
    console.error('Error sending welcome email:', error);
  }
}
