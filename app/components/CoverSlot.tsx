type Props = { src?: string; placeholder: string };

/** Static stand-in for the original <image-slot>: a cover image or the dashed empty state. */
export default function CoverSlot({ src, placeholder }: Props) {
  return (
    <div className="slot">
      <div className="slot-frame">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="" draggable={false} />
        ) : (
          <div className="slot-empty">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
            </svg>
            <div className="cap">{placeholder}</div>
          </div>
        )}
      </div>
      {!src && <div className="slot-ring" />}
    </div>
  );
}
