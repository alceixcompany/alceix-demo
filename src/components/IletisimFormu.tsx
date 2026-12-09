'use client';
import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';

export default function IletisimFormu({ wa, ad, hizmetler }: { wa?: string; ad: string; hizmetler: string[] }) {
  const [v, setV] = useState({ isim: '', hizmet: hizmetler[0] || '', mesaj: '' });
  if (!wa) return null;
  const gonder = (e: React.FormEvent) => {
    e.preventDefault();
    const metin = `Merhaba ${ad}, ben ${v.isim}. ${v.hizmet ? v.hizmet + ' hakkında bilgi almak istiyorum. ' : ''}${v.mesaj}`;
    window.open(`${wa.split('?')[0]}?text=${encodeURIComponent(metin)}`, '_blank', 'noopener');
  };
  return <form className="lx-form" onSubmit={gonder}>
    <label>Adınız<input required value={v.isim} onChange={e => setV({ ...v, isim: e.target.value })} placeholder="Adınız soyadınız" /></label>
    <label>Hizmet<select value={v.hizmet} onChange={e => setV({ ...v, hizmet: e.target.value })}>{hizmetler.map(h => <option key={h}>{h}</option>)}<option value="">Diğer</option></select></label>
    <label>Mesajınız<textarea rows={4} value={v.mesaj} onChange={e => setV({ ...v, mesaj: e.target.value })} placeholder="Size uygun gün/saat ya da sorunuz" /></label>
    <button className="lx-btn lx-btn-wa" type="submit"><FaWhatsapp aria-hidden="true" /> WhatsApp ile gönder</button>
    <small>Mesajınız WhatsApp üzerinden doğrudan {ad}’e iletilir.</small>
  </form>;
}
