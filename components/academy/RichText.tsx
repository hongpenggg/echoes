/** The curriculum's only markup: **bold** marks a term being defined. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split('**').map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-chalk">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
