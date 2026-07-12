import type { ReactNode } from "react";

interface Config<TKey extends string> {
  key: TKey;
  label: ReactNode;
}

interface NavigationProps<TKey extends string> {
  config: readonly Config<TKey>[];
  handleNavChange: (key: TKey) => void;
}

export default function NavButtons<TKey extends string>(
  props: NavigationProps<TKey>,
) {
  return (
    <div>
      {props.config.map(({ key, label }) => (
        <button key={key} onClick={() => props.handleNavChange(key)}>
          {label}
        </button>
      ))}
    </div>
  );
}
