import nodemailer from 'nodemailer';

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export async function sendContactEmail(formData: ContactFormData) {
  const { name, email, phone, company, message } = formData;

  // Email to admin
  const adminEmailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; padding: 20px; text-align: center;">
        <h1>📧 Nouvelle Demande de Contact</h1>
        <p>ScolApp - Plateforme Éducative</p>
      </div>
      
      <div style="background: #f8f9fa; padding: 30px;">
        <p>Vous avez reçu une nouvelle demande de contact :</p>
        
        <div style="margin: 15px 0;">
          <strong>👤 Nom complet :</strong><br>
          <div style="margin-top: 5px; padding: 10px; background: white; border-radius: 5px;">
            ${name}
          </div>
        </div>
        
        <div style="margin: 15px 0;">
          <strong>📧 Email :</strong><br>
          <div style="margin-top: 5px; padding: 10px; background: white; border-radius: 5px;">
            ${email}
          </div>
        </div>
        
        ${phone ? `
        <div style="margin: 15px 0;">
          <strong>📱 Téléphone :</strong><br>
          <div style="margin-top: 5px; padding: 10px; background: white; border-radius: 5px;">
            ${phone}
          </div>
        </div>
        ` : ''}
        
        ${company ? `
        <div style="margin: 15px 0;">
          <strong>🏫 Établissement :</strong><br>
          <div style="margin-top: 5px; padding: 10px; background: white; border-radius: 5px;">
            ${company}
          </div>
        </div>
        ` : ''}
        
        <div style="margin: 15px 0;">
          <strong>💬 Message :</strong><br>
          <div style="margin-top: 5px; padding: 10px; background: white; border-radius: 5px;">
            ${message}
          </div>
        </div>
        
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
        
        <p><small>Email envoyé automatiquement depuis le site ScolApp le ${new Date().toLocaleString('fr-FR')}</small></p>
      </div>
    </div>
  `;

  // Confirmation email to customer
  const customerEmailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; padding: 20px; text-align: center;">
        <h1>✅ Demande Bien Reçue</h1>
        <p>ScolApp - Merci pour votre intérêt</p>
      </div>
      
      <div style="background: #f8f9fa; padding: 30px;">
        <p>Bonjour <strong>${name}</strong>,</p>
        
        <p>Nous avons bien reçu votre demande de contact concernant ScolApp. Voici un récapitulatif :</p>
        
        <div style="background: #e0f2fe; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p><strong>📧 Email :</strong> ${email}</p>
          ${company ? `<p><strong>🏫 Établissement :</strong> ${company}</p>` : ''}
          <p><strong>💬 Votre message :</strong></p>
          <p>${message}</p>
        </div>
        
        <h3>📞 Prochaines étapes :</h3>
        <ul>
          <li><strong>Réponse sous 24h</strong> - Notre équipe vous contactera rapidement</li>
          <li><strong>Démo personnalisée</strong> - Nous préparerons une présentation adaptée à vos besoins</li>
          <li><strong>Devis gratuit</strong> - Estimation personnalisée pour votre établissement</li>
        </ul>
        
        <p>En attendant, n'hésitez pas à nous appeler au <strong>+253 77 85 45 12</strong> si vous avez des questions urgentes.</p>
        
        <p>Cordialement,<br>
        <strong>L'équipe ScolApp</strong><br>
        📧 contact@scolapp.com<br>
        🌐 https://scolapp.com</p>
      </div>
    </div>
  `;

  try {
    // Send email to admin
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.SMTP_USER,
      subject: 'Nouvelle demande de contact - ScolApp',
      html: adminEmailHtml,
    });

    // Send confirmation email to customer
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: 'Confirmation de votre demande - ScolApp',
      html: customerEmailHtml,
    });

    return { success: true };
  } catch (error) {
    console.error('Email sending failed:', error);
    throw new Error('Failed to send email');
  }
}