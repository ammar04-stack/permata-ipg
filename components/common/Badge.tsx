interface BadgeProps {
  children: React.ReactNode;
}

export default function Badge({
  children,
}: BadgeProps) {
  return (
    <span className="rounded-full bg-teal-500/10 px-4 py-2 text-sm font-medium text-teal-400">
      {children}
    </span>
  );
}