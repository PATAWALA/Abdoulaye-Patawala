import { NextResponse } from 'next/server';
import { createPublicClient } from '@/lib/supabase/public';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Champ piège : invisible pour un humain, rempli par les robots.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? '').trim().slice(0, 120);
  const email = String(body.email ?? '').trim().slice(0, 160);
  const message = String(body.message ?? '').trim().slice(0, 4000);
  if (!name || !email || !message) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // 1) On enregistre toujours le message d'abord : il ne se perd jamais.
  const supabase = createPublicClient();
  const { error } = await supabase
    .from('contacts')
    .insert([{ name, email, message, message_type: 'Projet', rating: null }]);
  if (error) {
    console.error('[contact] supabase', error.message);
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  // 2) Notification par e-mail (Resend). Un échec ici ne bloque pas le visiteur.
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (apiKey && to && from) {
    try {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from,
          to: [to],
          subject: `Nouveau projet — ${name}`,
          ...(isEmail ? { reply_to: email } : {}),
          html: `
            <div style="font-family:Arial,sans-serif;line-height:1.6;color:#14110F">
              <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
              <p><strong>${isEmail ? 'E-mail' : 'WhatsApp / contact'} :</strong> ${escapeHtml(email)}</p>
              <p><strong>Projet :</strong></p>
              <p style="white-space:pre-wrap;border-left:3px solid #B93015;padding-left:12px">${escapeHtml(message)}</p>
            </div>`,
        }),
      });
      if (!res.ok) console.error('[contact] resend', res.status, await res.text());
    } catch (e) {
      console.error('[contact] resend', e);
    }
  } else {
    console.warn('[contact] e-mail non configuré (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL)');
  }

  return NextResponse.json({ ok: true });
}
