
import Image from "next/image";
import logo from "../../public/logo.png";

export default function Logo() {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
        <Image
          src={logo}
          alt="Rockingham Smiles"
          fill
          priority
          sizes="56px"
          placeholder="blur"
          className="rounded-full object-contain"
        />
      </div>
    </div>
  );
}
