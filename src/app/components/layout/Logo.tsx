type LogoProps = {
  className?: string;
};

export default function Logo({ className = "" }: LogoProps) {
  return (
    <span
      aria-hidden="true"
      className={[
        "block bg-current",
        "mask-[url('/logotip.svg')] mask-no-repeat mask-center mask-contain",
        "[-webkit-mask-image:url('/logotip.svg')]",
        "[-webkit-mask-repeat:no-repeat] [-webkit-mask-position:center] [-webkit-mask-size:contain]",
        className,
      ].join(" ")}
    />
  );
}
