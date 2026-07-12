import { Button } from "@/ui/button";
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
    <div className="space-y-2 space-x-4">
      {props.config.map(({ key, label }) => (
        <Button
          key={key}
          onClick={() => props.handleNavChange(key)}
          variant="secondary"
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
