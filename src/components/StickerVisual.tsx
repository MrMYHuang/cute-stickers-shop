type StickerVisualProps = {
  id: string;
  label: string;
  size?: "large" | "small";
};

export function StickerVisual({ id, label, size = "large" }: StickerVisualProps) {
  return (
    <div
      className={`sticker-visual sticker-visual-${size}`}
      role="img"
      aria-label={label}
    >
      <svg viewBox="0 0 160 160" aria-hidden="true">
        {renderSticker(id)}
      </svg>
    </div>
  );
}

function renderSticker(id: string) {
  switch (id) {
    case "1":
      return (
        <>
          <circle cx="80" cy="82" r="54" fill="#fff8ff" />
          <path d="M56 42 42 20 76 34Z" fill="#ffd9ef" />
          <path d="M104 42 118 20 84 34Z" fill="#ffd9ef" />
          <path d="M75 30 84 6 93 34Z" fill="#ffe57d" />
          <path d="M78 18 90 27" stroke="#ff8ed2" strokeWidth="4" strokeLinecap="round" />
          <path d="M48 98c15 25 51 31 75 2" fill="none" stroke="#b889ff" strokeWidth="12" strokeLinecap="round" />
          <circle cx="62" cy="76" r="7" fill="#4b3668" />
          <circle cx="98" cy="76" r="7" fill="#4b3668" />
          <path d="M70 96c7 7 15 7 22 0" fill="none" stroke="#ff78c7" strokeWidth="5" strokeLinecap="round" />
          <path d="M31 69c20-38 79-47 103-5" fill="none" stroke="#8cf0d2" strokeWidth="9" strokeLinecap="round" />
          <path d="M35 58c23-31 70-36 94-2" fill="none" stroke="#ff78c7" strokeWidth="7" strokeLinecap="round" />
        </>
      );
    case "2":
      return (
        <>
          <circle cx="80" cy="83" r="55" fill="#fff7ef" />
          <path d="M48 53 37 24 68 41Z" fill="#ffc8dd" />
          <path d="M112 53 123 24 92 41Z" fill="#ffc8dd" />
          <path d="M56 82c8 7 17 7 25 0" fill="none" stroke="#4b3668" strokeWidth="6" strokeLinecap="round" />
          <path d="M88 82c8 7 17 7 25 0" fill="none" stroke="#4b3668" strokeWidth="6" strokeLinecap="round" />
          <path d="M76 92h8l-4 6Z" fill="#ff78c7" />
          <path d="M80 101c-8 10-20 9-25 0" fill="none" stroke="#ff9ccf" strokeWidth="4" strokeLinecap="round" />
          <path d="M80 101c8 10 20 9 25 0" fill="none" stroke="#ff9ccf" strokeWidth="4" strokeLinecap="round" />
          <path d="M30 80h25M28 96h29M105 80h25M103 96h29" stroke="#c9a4dc" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case "3":
      return (
        <>
          <path d="M47 52h66l-8 80H55Z" fill="#ffd3a8" />
          <path d="M52 52h56l-5 24H57Z" fill="#d6a0ff" />
          <path d="M43 44h74" stroke="#4b3668" strokeWidth="8" strokeLinecap="round" />
          <path d="M96 41c5-18 14-25 29-26" fill="none" stroke="#8cf0d2" strokeWidth="7" strokeLinecap="round" />
          <circle cx="67" cy="101" r="8" fill="#8b5b44" />
          <circle cx="91" cy="110" r="8" fill="#8b5b44" />
          <circle cx="73" cy="119" r="7" fill="#8b5b44" />
          <circle cx="65" cy="67" r="5" fill="#4b3668" />
          <circle cx="95" cy="67" r="5" fill="#4b3668" />
          <path d="M73 79c5 5 10 5 15 0" fill="none" stroke="#4b3668" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case "4":
      return (
        <>
          <path d="M80 45c31-21 65 18 42 53-11 18-31 32-42 42-11-10-31-24-42-42-23-35 11-74 42-53Z" fill="#ff5f92" />
          <path d="M80 45c-6-14 6-25 23-22-1 17-11 25-23 22Z" fill="#8cf0a8" />
          <path d="M80 45c-5-14-20-20-35-11 8 15 20 18 35 11Z" fill="#7fe0b4" />
          <circle cx="62" cy="85" r="4" fill="#ffe985" />
          <circle cx="91" cy="78" r="4" fill="#ffe985" />
          <circle cx="81" cy="111" r="4" fill="#ffe985" />
          <circle cx="63" cy="68" r="5" fill="#4b3668" />
          <circle cx="96" cy="68" r="5" fill="#4b3668" />
          <path d="M72 87c6 6 13 6 19 0" fill="none" stroke="#4b3668" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    default:
      return (
        <>
          <path d="M80 15 98 58l46 4-35 30 11 45-40-24-40 24 11-45-35-30 46-4Z" fill="#ffe66d" />
          <path d="M80 29 94 63l36 3-28 24 9 35-31-19-31 19 9-35-28-24 36-3Z" fill="#fff38f" />
          <circle cx="67" cy="75" r="6" fill="#4b3668" />
          <circle cx="94" cy="75" r="6" fill="#4b3668" />
          <path d="M72 92c6 6 12 6 18 0" fill="none" stroke="#ff78c7" strokeWidth="5" strokeLinecap="round" />
        </>
      );
  }
}
