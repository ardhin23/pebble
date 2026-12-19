export const inbox = "ardhin23@gmail.com";

export function draftAddress(subject, body) {
  // Keep line breaks in the body only. Encode delimiters and literal + signs.
  const query = new URLSearchParams({
    subject: subject.replace(/[\r\n]+/g, " "),
    body: body.replace(/\r?\n/g, "\r\n"),
  });
  return "mailto:" + inbox + "?" + query.toString().replaceAll("+", "%20");
}
