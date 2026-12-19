import Image from "next/image";

/** The TK mark. Both colourways are rendered; CSS shows the one that suits the theme. */
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="logo" style={{ width: size, height: size }} aria-hidden>
      <Image className="logo__dark" src="/brand/logo.png" alt="" width={size} height={size} loading="eager" />
      <Image className="logo__light" src="/brand/logo-light.png" alt="" width={size} height={size} loading="eager" />
    </span>
  );
}
