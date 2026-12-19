import Image from "next/image";

/** Three rings turning in 3D around the logo. */
export function LoaderArt() {
  return (
    <div className="loader__stage" role="status" aria-label="Loading">
      <i />
      <i />
      <i />
      <Image src="/brand/logo-light.png" alt="" width={96} height={96} loading="eager" />
    </div>
  );
}
