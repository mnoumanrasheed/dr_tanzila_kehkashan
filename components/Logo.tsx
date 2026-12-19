/** The TK mark. Both colourways are rendered; CSS shows the one that suits the background. */
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="logo" style={{ width: size, height: size }} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo__dark" src="/logo.png" alt="" width={size} height={size} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo__light" src="/logo-light.png" alt="" width={size} height={size} />
    </span>
  );
}
