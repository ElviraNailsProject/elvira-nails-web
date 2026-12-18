type TitleProps = {
  subtitle: string;
  title: string;
  titleAccent?: string;
  reduced?: boolean;
  dark?: boolean;
  oneLine?: boolean;
};

export default function Title({
  subtitle,
  title,
  titleAccent,
  reduced = false,
  dark = false,
  oneLine = false,
}: TitleProps) {
  return (
    <>
      <p
        className={`mb-6 text-[12px] uppercase tracking-[0.35em] ${dark ? "text-[#d2b590]" : "text-[#815E37]"}`}
      >
        {subtitle}
      </p>
      <h2
        className={[
          `font-cormorant text-[36px] tablet:text-[48px] ${!reduced ? "desktop:text-[60px]" : " "}`,
          dark ? "text-[#fdf9fa]" : "text-[#060404]",
          "leading-[1.1] tablet:leading-none",
        ].join(" ")}
      >
        {title}
        {titleAccent && (
          <>
            {oneLine ? " " : <br />}
            <span className="italic">{titleAccent}</span>
          </>
        )}
      </h2>
    </>
  );
}
