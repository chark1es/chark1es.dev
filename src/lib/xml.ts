export const escapeXml = (text: string) =>
    text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

export const xmlResponse = (body: string) =>
    new Response(`<?xml version="1.0" encoding="UTF-8"?>${body}`, {
        headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
