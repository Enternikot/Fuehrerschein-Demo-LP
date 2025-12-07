/*
  Lieber Leser,

  auch wenn es nicht teil der Gestellten Aufgabe war, haben wir uns dazu entschieden,
  ein mini Endpunkt zu schrieben, der die versendeten Daten via SMTP versendet.
  Hierzu haben wir eine simple E-Mail im Assets Folder vorbereitet.
  Diese wird hier eingeladen und an die entsprechende Empfänger E-Mail versendet.
  
  Angedacht war es auch, dass man eine PDF erhält.
  Aus zeitlichen Gründen haben wir auf diesen Punkt verzichtet.

  Zusätzlich werden leider die Daten für den Barometer nur im Browser abgelgt.
  Gerne hätten wir auch hier mit einer kleinen DB gearbeitet.
  
*/

import { sendMail } from '~~/server/services/SendMail'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const mailTemplate = await useStorage('assets:server').getItem('mail.hbs')
  await sendMail(
    'Vielen Dank für Ihre Spende',
    body.email,
    '',
    body,
    mailTemplate
  )

  return {
    status: true,
  }
})
