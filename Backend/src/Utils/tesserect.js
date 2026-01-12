import fs from 'fs/promises'
import path from 'path'
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs'

async function extractTextFromPDF(fileUrl) {
  try {
    const absolutePath = path.join(process.cwd(), fileUrl)

    const buffer = await fs.readFile(absolutePath)

    // 🔑 THIS is the missing piece
    const uint8Array = new Uint8Array(buffer)

    const pdf = await pdfjs.getDocument({ data: uint8Array }).promise

    let text = ''

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i)
      const content = await page.getTextContent()
      text += content.items.map(item => item.str).join(' ') + '\n'
    }

    return text
  } catch (err) {
    console.error('PDF extract failed:', err)
    return ''
  }
}

export default extractTextFromPDF
