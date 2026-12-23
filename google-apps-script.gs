/**
 * Portfolio Contact Form -> Google Sheet (Database) + Gmail Alert
 * ---------------------------------------------------------------
 * HOW TO ACTIVATE (one-time, ~2 minutes, completely free):
 * 1. Open Google Sheets (https://sheets.google.com) and create a blank spreadsheet.
 * 2. Click Extensions -> Apps Script, delete any default code, and paste this file.
 * 3. Click Deploy -> New deployment -> Select type: "Web app":
 *      - Execute as: Me
 *      - Who has access: Anyone
 *    Click Deploy, authorize Gmail/Sheets access, and copy the Web App URL.
 * 4. Open portfolio/script.js and paste that URL into:
 *      const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/.../exec";
 *
 * After that, every click on "Send Message" saves a row in your Google Sheet
 * AND delivers an email immediately to surendratamatam02@gmail.com!
 */

const RECIPIENT_EMAIL = "surendratamatam02@gmail.com";

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const subject = String(data.subject || "Portfolio Contact").trim();
    const message = String(data.message || "").trim();

    if (!name || !email || !message) {
      return jsonResponse({ ok: false, error: "Missing required fields." });
    }

    // 1. Save submission to the active Google Sheet (acts as your free database)
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Name", "Email", "Subject", "Message"]);
    }
    sheet.appendRow([new Date().toISOString(), name, email, subject, message]);

    // 2. Deliver immediately to Gmail with Reply-To set to the sender
    const bodyText = [
      "You received a new message from your portfolio contact form:",
      "",
      "Name:    " + name,
      "Email:   " + email,
      "Subject: " + subject,
      "",
      "Message:",
      message,
      "",
      "---",
      "Saved automatically to your Portfolio Contacts Google Sheet."
    ].join("\n");

    MailApp.sendEmail({
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: "[Portfolio] " + subject,
      body: bodyText
    });

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
