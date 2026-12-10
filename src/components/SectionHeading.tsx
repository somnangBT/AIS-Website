import Reveal from "./Reveal";

export default function SectionHeading({
  title,
  subtitle,
  dark = false,
}: {
  title: string;
  subtitle?: string;
  dark?: boolean;
}) {
  return (
    <Reveal variant="pop">
      <div className="mx-auto max-w-2xl text-center">
      <h2
        className={`text-2xl font-bold sm:text-3xl ${
          dark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-gold-500" />
      {subtitle ? (
        <p
          className={`mt-3 text-base leading-relaxed ${
            dark ? "text-brand-100" : "text-slate-600"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
      </div>
    </Reveal>
  );
}
