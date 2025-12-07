import * as nodemailer from 'nodemailer'
import Handlebars from 'handlebars'

export const sendMail = async (
  betreff: string,
  to: string,
  cc: string,
  data: any,
  source: any
) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  })
  const template = Handlebars.compile(source)
  const mailRes = await transporter.sendMail({
    from: `${process.env.SMTP_SENDER_NAME} <${process.env.SMTP_SENDER_EMAIL}>`,
    to: to,
    cc: cc,
    subject: `${betreff}`,
    html: await template(data),
  })
  return await mailRes
}
