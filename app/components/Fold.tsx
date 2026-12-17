import { foldMarkup, foldViewBox } from "@/lib/fold";

interface FoldProps {
  /** Unique on the page. */
  id: string;
  className?: string;
  pad?: number;
  mono?: string;
  guides?: boolean;
  light?: boolean;
  /** After folding in, turn a quarter to read Z and back, on a loop. */
  turn?: boolean;
  label?: string;
}

// The Nozaklabs mark, rendered still on the server. Marks with an `id` are picked
// up by app/components/site-motion.ts, which folds, turns and lights the same elements.
export default function Fold({ id, className, pad = 5, mono, guides, light, turn, label }: FoldProps) {
  return (
    <svg
      className={className}
      viewBox={foldViewBox(pad)}
      data-fold={mono ? undefined : id}
      data-turn={turn ? "" : undefined}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: foldMarkup({ id, mono, guides, light }) }}
    />
  );
}
