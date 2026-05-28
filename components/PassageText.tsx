import type { Passage } from "@/data/types";

interface PassageTextProps {
  passage: Passage;
}

export default function PassageText({ passage }: PassageTextProps) {
  return (
    <div className="text-sm leading-relaxed text-gray-800">
      <h2 className="text-base font-bold text-gray-900 mb-1">{passage.title}</h2>
      {passage.subtitle && (
        <p className="text-sm italic text-gray-600 mb-4">{passage.subtitle}</p>
      )}
      {passage.body.map((para, i) => (
        <p key={i} className="mb-4">
          {para}
        </p>
      ))}
    </div>
  );
}
