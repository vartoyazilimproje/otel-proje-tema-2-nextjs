import { Send } from "lucide-react";
import { createContactMessage } from "@/lib/site-actions";

export function ContactForm() {
  return (
    <div className="flex flex-col justify-center rounded-xl bg-surface-container-lowest p-lg shadow-ambient">
      <h2 className="mb-lg font-heading text-4xl font-semibold leading-tight text-on-surface">Bize Mesaj Gönderin</h2>
      <form action={createContactMessage} className="flex flex-col gap-md">
        <label className="grid gap-xs label-caps text-on-surface-variant">
          Adınız Soyadınız
          <input name="name" className="form-field text-base normal-case" placeholder="Adınız Soyadınız" required />
        </label>
        <label className="grid gap-xs label-caps text-on-surface-variant">
          E-posta Adresiniz
          <input name="email" type="email" className="form-field text-base normal-case" placeholder="ornek@email.com" required />
        </label>
        <label className="grid gap-xs label-caps text-on-surface-variant">
          Konu
          <input name="subject" className="form-field text-base normal-case" placeholder="Nasıl yardımcı olabiliriz?" required />
        </label>
        <label className="grid gap-xs label-caps text-on-surface-variant">
          Mesajınız
          <textarea
            name="message"
            rows={5}
            className="form-field resize-none text-base normal-case"
            placeholder="Mesajınızı buraya yazın..."
            required
          />
        </label>
        <button className="mt-sm inline-flex w-full items-center justify-center gap-sm rounded-lg bg-primary-container px-8 py-4 text-base font-semibold text-white transition hover:bg-primary">
          Mesaj Gönder
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}
