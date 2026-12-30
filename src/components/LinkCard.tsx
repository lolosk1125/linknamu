type LinkCardProps = {
  title: string;
  description: string;
  url: string;
};

export default function LinkCard({ title, description, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-2xl border border-zinc-300 bg-white px-6 py-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900"
    >
      <span className="block text-lg font-semibold">{title}</span>
      <span className="mt-1 block text-sm text-zinc-500 dark:text-zinc-400">
        {description}
      </span>
    </a>
  );
}
