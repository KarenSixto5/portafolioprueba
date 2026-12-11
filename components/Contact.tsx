import { contact } from "@/content/contact";
import CopyButton from "./CopyButton";
import SkyPage from "./SkyPage";

function IconBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-ink">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
      >
        {children}
      </svg>
    </span>
  );
}

interface SocialLinkProps {
  href: string;
  label: string;
  /** Color de marca que toma el botón al pasar el cursor */
  hoverClass: string;
  children: React.ReactNode;
}

function SocialLink({ href, label, hoverClass, children }: SocialLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className={`liquid-glass flex size-14 items-center justify-center rounded-full text-ink transition duration-300 hover:text-white motion-safe:hover:-translate-y-1 ${hoverClass}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-7">
        {children}
      </svg>
    </a>
  );
}

export default function Contact() {
  return (
    <SkyPage>
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <h1 className="font-accent text-4xl leading-tight text-balance text-ink italic sm:text-5xl">
          ¿Construimos tu próximo proyecto?
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-balance text-ink-soft sm:text-lg">
          Disponible para proyectos freelance y roles de tiempo completo.
          Escríbeme y respondo en menos de 24h.
        </p>

        <div className="liquid-glass glass-soft mt-10 w-full max-w-md rounded-3xl p-4 text-left sm:p-5">
          <div className="flex items-center gap-3">
            <IconBadge>
              <rect x="3" y="5" width="18" height="14" rx="3" />
              <path d="m4 7.5 8 6 8-6" />
            </IconBadge>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-ink-soft">Correo electrónico</p>
              <a
                href={`mailto:${contact.email}`}
                className="text-sm font-semibold break-all text-ink hover:underline sm:text-base"
              >
                {contact.email}
              </a>
            </div>
            <CopyButton value={contact.email} />
          </div>

          <div className="mt-4 flex items-center gap-3 border-t border-white/15 pt-4">
            <IconBadge>
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
            </IconBadge>
            <div>
              <p className="text-sm text-ink-soft">Teléfono</p>
              <a
                href={contact.phoneHref}
                className="text-sm font-semibold text-ink hover:underline sm:text-base"
              >
                {contact.phoneLabel}
              </a>
            </div>
          </div>
        </div>

        <h2 className="mt-8 text-sm text-ink-soft">Redes sociales</h2>
        <div className="mt-3 flex items-center gap-4">
          <SocialLink
            href={contact.whatsappUrl}
            label="Escríbeme por WhatsApp"
            hoverClass="hover:bg-[#25d366]"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
          </SocialLink>

          <SocialLink
            href={contact.linkedinUrl}
            label="Mira mi perfil en LinkedIn"
            hoverClass="hover:bg-[#0a66c2]"
          >
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </SocialLink>

          <SocialLink
            href={contact.behanceUrl}
            label="Mira mi portafolio en Behance"
            hoverClass="hover:bg-[#1769ff]"
          >
            <path d="M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.717 4.717 0 0 1 2.626.683c.74.46 1.328 1.126 1.693 1.917.401.88.595 1.84.568 2.807v.8h-7.68c-.044.74.208 1.467.7 2.021zm3.313-5.76a2.1 2.1 0 0 0-1.627-.6 2.349 2.349 0 0 0-1.248.289 2.62 2.62 0 0 0-.766.7 2.4 2.4 0 0 0-.385.835 3.7 3.7 0 0 0-.115.664h4.7c-.07-.782-.349-1.382-.86-1.888zM15.652 6.54H21V7.81h-5.348zM7.7 19.5H0V4.5h7.275c.666-.014 1.33.075 1.968.263a3.9 3.9 0 0 1 1.452.793c.395.373.7.833.894 1.343.208.58.307 1.193.292 1.81.01.704-.151 1.4-.468 2.027-.346.62-.882 1.108-1.529 1.393.846.253 1.57.8 2.043 1.54.43.752.646 1.608.625 2.474.008.644-.12 1.283-.376 1.874a4.1 4.1 0 0 1-1.066 1.46 4.637 4.637 0 0 1-1.616.9A6.51 6.51 0 0 1 7.7 19.5zM3.1 6.935v3.7h3.5c.5.014.99-.1 1.4-.37.395-.273.59-.76.59-1.46 0-.4-.07-.73-.213-.99a1.5 1.5 0 0 0-.572-.6 2.226 2.226 0 0 0-.833-.3 5.4 5.4 0 0 0-.98-.075zm0 6.3v4.5h3.9c.38 0 .76-.04 1.13-.127.35-.08.68-.22.973-.42.28-.2.51-.46.67-.76.17-.34.25-.71.24-1.09.01-.46-.07-.86-.27-1.19a1.9 1.9 0 0 0-.7-.7 3.07 3.07 0 0 0-1-.4 5.4 5.4 0 0 0-1.1-.12z" />
          </SocialLink>
        </div>
      </div>
    </SkyPage>
  );
}
