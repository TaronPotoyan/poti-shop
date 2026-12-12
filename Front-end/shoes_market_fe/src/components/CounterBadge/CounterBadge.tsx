export const CounterBadge = ({ count }: { count: number }) =>
  count > 0 ? (
    <span className="absolute -top-0.5 -right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
      {count > 99 ? '99+' : count}
    </span>
  ) : null;
