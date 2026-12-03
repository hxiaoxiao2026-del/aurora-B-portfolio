import type { ElementType, MouseEvent, ReactNode } from 'react';
import { getFluidTheme, type FluidSectionTone } from '../utils/fluidThemes';

interface SpotlightCardProps<T extends ElementType = 'div'> {
  as?: T;
  active?: boolean;
  interactive?: boolean;
  tone?: FluidSectionTone;
  className?: string;
  children: ReactNode;
  [key: string]: unknown;
}

/**
 * Minimalist frosted-glass card with zero-rerender pointer-tracked chromatic specular sheen.
 * Updates CSS custom properties `--mx` and `--my` directly on the DOM node.
 */
export function SpotlightCard<T extends ElementType = 'div'>({
  as,
  active = false,
  interactive = true,
  tone = 'azure',
  className = '',
  children,
  onMouseMove,
  ...rest
}: SpotlightCardProps<T> & {
  onMouseMove?: (event: MouseEvent<HTMLElement>) => void;
}) {
  const Component = (as || 'div') as ElementType;
  const theme = getFluidTheme(tone);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (interactive) {
      const rect = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
    }
    onMouseMove?.(event);
  };

  return (
    <Component
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${theme.cardToneClass} ${
        active ? 'spotlight-card-active' : ''
      } ${interactive ? 'spotlight-card-interactive' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
