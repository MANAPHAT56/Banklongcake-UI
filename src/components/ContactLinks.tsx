import { Facebook, Phone } from "lucide-react";
import { CONTACT_PHONE, FACEBOOK_URL } from "@/lib/contact";

export function ContactLinks({ className = "btn btn-soft" }: { className?: string }) {
  return (
    <>
      {FACEBOOK_URL && (
        <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" className={className}>
          <Facebook className="size-5" aria-hidden /> ทักทาง Facebook
        </a>
      )}
      {CONTACT_PHONE && (
        <a href={`tel:${CONTACT_PHONE}`} className={className}>
          <Phone className="size-5" aria-hidden /> โทร{" "}
          <span className="font-sans font-semibold">{CONTACT_PHONE}</span>
        </a>
      )}
    </>
  );
}
