function doPost(e) {
  var secret = PropertiesService.getScriptProperties().getProperty("GLOBAL_ED_SECRET");
  var body = {};

  if (e && e.postData && e.postData.contents) {
    body = JSON.parse(e.postData.contents);
  }

  if (secret && body.secret !== secret) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, message: "Unauthorized request" })
    ).setMimeType(ContentService.MimeType.JSON);
  }

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.appendRow([
    body.timestamp || "",
    body.fullName || "",
    body.phone || "",
    body.email || "",
    body.city || "",
    body.destination || "",
    body.desiredCourse || "",
    body.intake || "",
    body.qualification || "",
    body.budget || "",
    body.message || "",
    body.formType || "",
    body.sourcePage || "",
    body.utmSource || "",
    body.utmMedium || "",
    body.utmCampaign || ""
  ]);

  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, message: "Lead stored successfully" })
  ).setMimeType(ContentService.MimeType.JSON);
}
