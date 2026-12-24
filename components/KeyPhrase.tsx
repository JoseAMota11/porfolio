type KeyPhraseProps = {
  text: string;
  phrase?: string;
};

/** A text with one of its phrases in bold. */
export function KeyPhrase({ text, phrase }: KeyPhraseProps) {
  if (!phrase) return text;

  const start = text.indexOf(phrase);
  // A wrong phrase in `data/` breaks the build instead of losing its emphasis.
  if (start === -1) throw new Error(`Key phrase not found in its text: ${phrase}`);

  return (
    <>
      {text.slice(0, start)}
      <strong>{phrase}</strong>
      {text.slice(start + phrase.length)}
    </>
  );
}
