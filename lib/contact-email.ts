import { GENERAL_INFO } from './data';

interface Message {
    name: string;
    email: string;
    need: string;
    message: string;
}

// Everything a visitor types goes through this before it reaches the HTML.
const escape = (text: string) =>
    text.replace(
        /[&<>"']/g,
        (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!,
    );

const INK = '#14072f';
const LAVENDER = '#d2c4f5';
const ACID = '#c3ed3c';
const CANDY = '#ef4b88';
const ULTRA = '#5000fa';

const BODY = "Geist,'Helvetica Neue',Helvetica,Arial,sans-serif";
const DISPLAY = "Anton,Impact,'Arial Narrow Bold','Arial Black',sans-serif";

const label = (text: string, colour: string) =>
    `<p style="margin:0 0 4px;font:700 12px/1.3 ${BODY};color:${colour};">${text}</p>`;

export const contactText = ({ name, email, need, message }: Message) =>
    `Name: ${name}\nEmail: ${email}\nNeeds: ${need || '-'}\n\n${message}`;

// Tables and inline styles only: mail apps ignore most modern CSS.
export const contactHtml = ({ name, email, need, message }: Message) => {
    const safeName = escape(name);
    const safeEmail = escape(email);
    const text = escape(message).replace(/\r?\n/g, '<br>');
    const subject = encodeURIComponent(`Re: ${need || 'your message'}`);
    const reply = `mailto:${encodeURIComponent(email)}?subject=${subject}`;

    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>New message from ${safeName}</title>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Geist:wght@500;700;800&display=swap" rel="stylesheet">
</head>
<body style="margin:0;padding:0;background:${LAVENDER};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escape(message.slice(0, 110))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${LAVENDER}" style="background:${LAVENDER};">
<tr><td align="center" style="padding:28px 14px 36px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">

<tr><td bgcolor="${INK}" style="background:${INK};border-radius:28px 28px 0 0;padding:26px 30px 34px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
    <td width="44" style="width:44px;"><img src="${GENERAL_INFO.siteUrl}/brand/haseeb-mark.png" width="44" height="44" alt="H" style="display:block;border:0;"></td>
    <td style="padding-left:12px;font:800 15px/1.05 ${BODY};color:#ffffff;">Haseeb<br>Ur Rehman</td>
    <td align="right"><span style="display:inline-block;background:${CANDY};color:#ffffff;border-radius:99px;padding:9px 16px;font:800 13px/1 ${BODY};">${escape(need || 'Message')}</span></td>
  </tr></table>
  <h1 style="margin:34px 0 0;font:400 56px/0.98 ${DISPLAY};letter-spacing:-1px;text-transform:uppercase;color:${LAVENDER};">You&#39;ve got<br>a project</h1>
</td></tr>

<tr><td bgcolor="${ACID}" style="background:${ACID};padding:24px 30px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
    <td valign="top" style="padding-right:16px;">${label('From', INK)}<p style="margin:0;font:800 22px/1.15 ${BODY};color:${INK};word-break:break-word;">${safeName}</p></td>
    <td valign="top" align="right">${label('Email', INK)}<a href="mailto:${encodeURIComponent(email)}" style="font:700 15px/1.4 ${BODY};color:${INK};word-break:break-all;">${safeEmail}</a></td>
  </tr></table>
</td></tr>

<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:30px 30px 34px;">
  ${label('Message', ULTRA)}
  <p style="margin:6px 0 28px;font:500 17px/1.55 ${BODY};color:${INK};word-break:break-word;">${text}</p>
  <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
    <td bgcolor="${INK}" style="background:${INK};border-radius:99px;"><a href="${reply}" style="display:inline-block;padding:17px 30px;font:800 16px/1 ${BODY};color:${ACID};text-decoration:none;">Reply to ${safeName} &#8599;</a></td>
  </tr></table>
</td></tr>

<tr><td bgcolor="${ULTRA}" style="background:${ULTRA};border-radius:0 0 28px 28px;padding:18px 30px;">
  <p style="margin:0;font:700 12px/1.4 ${BODY};color:${LAVENDER};">Sent from the form on <a href="${GENERAL_INFO.siteUrl}" style="color:#ffffff;">${GENERAL_INFO.siteUrl.replace('https://', '')}</a></p>
</td></tr>

</table>
</td></tr>
</table>
</body>
</html>`;
};
