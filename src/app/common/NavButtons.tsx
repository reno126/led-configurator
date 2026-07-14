import { Button } from "@/ui/button";
import type { ReactNode } from "react";

interface Config<TKey extends string> {
  key: TKey;
  label: ReactNode;
}

interface NavigationProps<TKey extends string> {
  config: readonly Config<TKey>[];
  handleNavChange: (key: TKey) => void;
  activeKey?: TKey;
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
          variant={props.activeKey === key ? "default" : "secondary"}
          aria-current={props.activeKey === key ? "page" : undefined}
          data-testid={`nav-btn-${key}`}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
