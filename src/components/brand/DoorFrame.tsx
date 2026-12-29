type Props = {
  outlined: boolean;
};

/** Marco curvo de los botones principales de la portada. */
export function DoorFrame({ outlined }: Props) {
  return (
    <svg aria-hidden viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute inset-0 size-full">
      <path
        d="M200 16C300 16 389.4 6.6 388 13C381 45 381 75 388 107C389.4 113.4 300 104 200 104C100 104 10.6 113.4 12 107C19 75 19 45 12 13C10.6 6.6 100 16 200 16Z"
        fill="#fff"
      />
      {outlined && (
        <path
          d="M204.5 21C299.5 21 384.4 12.8 383.1 18.4C376.5 46.4 376.5 72.6 383.1 100.6C384.4 106.2 299.5 98 204.5 98C109.5 98 24.6 106.2 25.9 100.6C32.5 72.6 32.5 46.4 25.9 18.4C24.6 12.8 109.5 21 204.5 21Z"
          fill="#000"
        />
      )}
    </svg>
  );
}
