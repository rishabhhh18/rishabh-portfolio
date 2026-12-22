
type HoverPopTextProps = {
  text: string;
};

export default function HoverPopText({
  text,
}: HoverPopTextProps) {
  return (
    <span
      className="hover-pop-heading"
      aria-label={text}
    >
      {Array.from(text).map((char, index) => (
        <span
          key={index}
          className="hover-pop-letter"
          aria-hidden="true"
          style={{
            transitionDelay: `${index * 25}ms`,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
