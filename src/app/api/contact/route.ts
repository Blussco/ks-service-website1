import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// E-Mail-Konfiguration
const RECIPIENT_EMAIL = 'info@ks-service24.de'

// SMTP-Konfiguration für Hostinger
const SMTP_HOST = process.env.SMTP_HOST || 'smtp.hostinger.com'
const SMTP_PORT = parseInt(process.env.SMTP_PORT || '465')
const SMTP_USER = process.env.SMTP_USER // info@ks-service24.de
const SMTP_PASS = process.env.SMTP_PASS // Dein E-Mail-Passwort

interface ContactFormData {
  name: string
  email: string
  phone?: string
  service?: string
  location?: string
  message: string
}

export async function POST(request: NextRequest) {
  try {
    const data: ContactFormData = await request.json()

    // Validierung
    if (!data.name || !data.email || !data.message) {
      return NextResponse.json(
        { error: 'Bitte füllen Sie alle Pflichtfelder aus.' },
        { status: 400 }
      )
    }

    // E-Mail-Validierung
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { error: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.' },
        { status: 400 }
      )
    }

    // Prüfen ob SMTP konfiguriert ist
    if (!SMTP_USER || !SMTP_PASS) {
      console.error('SMTP-Zugangsdaten sind nicht konfiguriert')
      // Im Development-Modus: Simuliere erfolgreichen Versand
      if (process.env.NODE_ENV === 'development') {
        console.log('📧 [DEV] E-Mail würde gesendet werden an:', RECIPIENT_EMAIL)
        console.log('📧 [DEV] Formulardaten:', data)
        return NextResponse.json({ success: true, message: 'Anfrage erfolgreich gesendet (Development-Modus)' })
      }
      return NextResponse.json(
        { error: 'E-Mail-Service ist nicht konfiguriert.' },
        { status: 500 }
      )
    }

    // Nodemailer Transporter erstellen
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465, // true für Port 465, false für andere Ports
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    })

    // E-Mail-Inhalt formatieren
    const emailHtml = `
      <h2>Neue Kontaktanfrage über ks-service24.de</h2>
      
      <h3>Kontaktdaten</h3>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd; background: #f5f5f5; width: 150px;"><strong>Name</strong></td>
          <td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(data.name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd; background: #f5f5f5;"><strong>E-Mail</strong></td>
          <td style="padding: 8px; border: 1px solid #ddd;"><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></td>
        </tr>
        ${data.phone ? `
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd; background: #f5f5f5;"><strong>Telefon</strong></td>
          <td style="padding: 8px; border: 1px solid #ddd;"><a href="tel:${escapeHtml(data.phone)}">${escapeHtml(data.phone)}</a></td>
        </tr>
        ` : ''}
        ${data.service ? `
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd; background: #f5f5f5;"><strong>Gewünschte Leistung</strong></td>
          <td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(data.service)}</td>
        </tr>
        ` : ''}
        ${data.location ? `
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd; background: #f5f5f5;"><strong>Einsatzort</strong></td>
          <td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(data.location)}</td>
        </tr>
        ` : ''}
      </table>
      
      <h3>Nachricht</h3>
      <div style="padding: 15px; background: #f9f9f9; border: 1px solid #ddd; border-radius: 4px;">
        ${escapeHtml(data.message).replace(/\n/g, '<br>')}
      </div>
      
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
      <p style="color: #666; font-size: 12px;">
        Diese Nachricht wurde über das Kontaktformular auf ks-service24.de gesendet.
      </p>
    `

    // E-Mail senden
    await transporter.sendMail({
      from: `"KS Service Website" <${SMTP_USER}>`,
      to: RECIPIENT_EMAIL,
      replyTo: data.email,
      subject: `Neue Anfrage: ${data.service || 'Allgemeine Anfrage'} - ${data.name}`,
      html: emailHtml,
    })

    return NextResponse.json({ 
      success: true, 
      message: 'Ihre Anfrage wurde erfolgreich gesendet. Wir melden uns schnellstmöglich bei Ihnen.' 
    })

  } catch (error) {
    console.error('Kontaktformular Fehler:', error)
    return NextResponse.json(
      { error: 'Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.' },
      { status: 500 }
    )
  }
}

// HTML-Escaping für Sicherheit
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  }
  return text.replace(/[&<>"']/g, (m) => map[m])
}
