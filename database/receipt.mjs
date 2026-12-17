import PDFDocument from "pdfkit";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);

export function receiptPdf({ name, amount, id, created_at, monthly }, test) {
  return new Promise((resolve, reject) => {
    const date = new Date(created_at * 1000);
    const doc = new PDFDocument({
      size: "A4",
      margin: 48,
      info: { CreationDate: date, Title: "Donation receipt SK-" + id },
    });
    const parts = [];
    doc.on("data", (part) => parts.push(part));
    doc.on("error", reject);
    doc.on("end", () => resolve(Buffer.concat(parts)));
    doc.registerFont(
      "Marathi",
      require.resolve("@fontsource/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-400-normal.woff"),
    );
    doc.rect(0, 0, 596, 155).fill("#114c40");
    doc.fillColor("white").font("Helvetica-Bold").fontSize(23).text("Sevakund Trust", 48, 46);
    doc.font("Helvetica").fontSize(12).text("Dr. Anilkumar Gaikwad Samajik Sevakund Trust", 48, 84);
    doc.text(test ? "TEST PAYMENT - NOT A VALID RECEIPT" : "DONATION RECEIPT", 48, 116);
    doc
      .fillColor("#114c40")
      .fontSize(29)
      .text("INR " + (amount / 100).toFixed(2), 48, 196);
    doc.fontSize(13).text(monthly ? "Monthly membership" : "One-time donation", 48, 238);
    let y = 300;
    for (const [label, value] of [
      ["Receipt number", "SK-" + id],
      ["Transaction ID", id],
      ["Payment date", date.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST"],
      ["Donor", name],
    ]) {
      doc
        .strokeColor("#cedbd6")
        .moveTo(48, y - 12)
        .lineTo(545, y - 12)
        .stroke();
      doc.fillColor("#40645c").font("Helvetica").fontSize(12).text(label, 48, y);
      doc.fillColor("#162e28").fontSize(14);
      const runs = value.match(/[\u0900-\u097f\u200c\u200d]+|[^\u0900-\u097f\u200c\u200d]+/gu);
      runs.forEach((run, i) =>
        doc
          .font(/[\u0900-\u097f]/u.test(run) ? "Marathi" : "Helvetica")
          .text(run, i ? undefined : 195, i ? undefined : y, {
            width: 345,
            continued: i < runs.length - 1,
          }),
      );
      y += 58;
    }
    doc.font("Helvetica-Bold").fontSize(16).text("Thank you for supporting Sevakund.", 48, 665);
    doc
      .font("Helvetica")
      .fontSize(11)
      .text("This payment acknowledgement is not a tax exemption certificate.", 48, 697);
    doc.end();
  });
}

export async function emailReceipt(env, details, pdf) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: "Bearer " + env.RESEND_API_KEY,
      "Content-Type": "application/json",
      "Idempotency-Key": "receipt/" + details.id,
    },
    body: JSON.stringify({
      from: env.RECEIPT_FROM,
      to: [details.email],
      subject:
        (env.RAZORPAY_KEY_ID.startsWith("rzp_test_") ? "[TEST] " : "") +
        "Sevakund donation receipt SK-" +
        details.id,
      text:
        "Thank you for your donation of INR " +
        (details.amount / 100).toFixed(2) +
        ". Your receipt is attached. Transaction ID: " +
        details.id,
      attachments: [{ filename: "SK-" + details.id + ".pdf", content: pdf.toString("base64") }],
    }),
  });
  if (!response.ok || !(await response.json()).id) throw new Error("Receipt delivery failed");
}
