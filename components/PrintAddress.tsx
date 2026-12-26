/** The address of a link in writing. Only paper needs it. See `app/recruiter.css`. */
export function PrintAddress({ url }: { url: string }) {
  return (
    <span className="print-address">
      {url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}
    </span>
  );
}
