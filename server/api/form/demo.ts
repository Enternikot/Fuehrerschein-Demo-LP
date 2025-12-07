export default defineEventHandler(() => {
  console.log(process.env.SMTP_HOST)
  return true
})
