import Image from "next/image";
import type { CaseBlock, CaseListItem } from "@/content/types";
import ImageSlider from "./ImageSlider";
import ZoomableImage from "./ZoomableImage";

function ListItem({ item }: { item: CaseListItem }) {
  if (typeof item === "string") return <li>{item}</li>;

  return (
    <li>
      <strong className="font-semibold text-ink">{item.lead}</strong> {item.text}
      {item.items && (
        <ul className="mt-2 list-[circle] space-y-1.5 pl-5">
          {item.items.map((subItem) => (
            <li key={subItem}>{subItem}</li>
          ))}
        </ul>
      )}
    </li>
  );
}

function Block({ block }: { block: CaseBlock }) {
  switch (block.type) {
    case "text":
      return <p>{block.text}</p>;

    case "subtitle":
      return <h3 className="pt-3 font-accent text-xl text-ink italic">{block.text}</h3>;

    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List className={`space-y-2 pl-5 ${block.ordered ? "list-decimal" : "list-disc"}`}>
          {block.items.map((item) => (
            <ListItem key={typeof item === "string" ? item : item.lead} item={item} />
          ))}
        </List>
      );
    }

    case "table":
      return (
        <div className="liquid-glass glass-soft overflow-x-auto rounded-2xl">
          <table className="w-full text-left text-sm leading-snug">
            {block.head && (
              <thead>
                <tr className="border-b border-white/15">
                  {block.head.map((cell) => (
                    <th key={cell} scope="col" className="p-3 font-semibold text-ink">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {block.rows.map(([name, ...cells]) => (
                <tr key={name} className="border-b border-white/10 last:border-b-0">
                  <th scope="row" className="p-3 align-top font-semibold text-ink">
                    {name}
                  </th>
                  {cells.map((cell, index) => (
                    <td key={index} className="p-3 align-top">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "slider":
      return <ImageSlider images={block.images} showCaptions={block.showCaptions} />;

    case "image":
      return (
        <figure className={`py-2 ${block.small ? "mx-auto max-w-[17rem]" : ""}`}>
          <div className="liquid-glass glass-soft rounded-3xl p-2.5">
            {block.src ? (
              // Ancho completo; el alto se ajusta a la proporción de cada imagen
              <ZoomableImage src={block.src} alt={block.caption} className="block w-full rounded-2xl">
                <Image
                  src={block.src}
                  alt={block.caption}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className="h-auto w-full rounded-2xl"
                />
              </ZoomableImage>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/25 bg-white/5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-8"
                >
                  <rect x="3" y="4" width="18" height="16" rx="3" />
                  <circle cx="9" cy="10" r="1.6" />
                  <path d="m4 18 5-5 4 4 3-3 4 4" />
                </svg>
                <span className="text-sm">Imagen pendiente</span>
              </div>
            )}
          </div>
          {!block.hideCaption && (
            <figcaption className="mt-2 text-sm leading-snug italic">{block.caption}</figcaption>
          )}
        </figure>
      );
  }
}

export default function CaseBlocks({ blocks }: { blocks: CaseBlock[] }) {
  return (
    <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-soft">
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  );
}
