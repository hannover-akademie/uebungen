// Hannover Sprachakademie – Netlify Function: Proxy für Google Apps Script
// Löst das CORS-Problem: Google's 302-Redirect hat kein Access-Control-Allow-Origin.
// Der Browser fragt /.netlify/functions/api (gleiche Domain = kein CORS),
// die Function leitet die Anfrage serverseitig an Apps Script weiter.
const GAS = 'https://script.google.com/macros/s/AKfycbxHLXh0ZC-odt3pExGLlj1qxJBTYPAlWupx0b5GbgJsHgsiD5hbH2jaLdyCrnB8shrH/exec';

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }
  try {
    var r = await fetch(GAS, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: event.body,
      redirect: 'follow'
    });
    var json = await r.json();
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(json)
    };
  } catch (err) {
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, fehler: 'SERVER', message: String(err) })
    };
  }
};
