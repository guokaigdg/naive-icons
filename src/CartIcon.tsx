import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CartIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
  const labelled = Boolean(props.title || props['aria-label'] || props['aria-labelledby'] || props.role);
  const sw = scaledStroke(props.strokeWidth);
  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={props.title ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      {...normalizeIconProps(props)}
    >
      {props.title ? <title>{props.title}</title> : null}

<path d="M6.72 8.64 L12.48 8.64 L16.32 31.68 L37.44 31.68 L41.28 16.32 L16.32 16.32" fill="#2A9D8F"/>
<circle cx="18.24" cy="39.36" r="3.84" fill="#E76F51"/>
<circle cx="33.6" cy="39.36" r="3.84" fill="#E76F51"/>

    </svg>
  );
});

CartIcon.displayName = 'CartIcon';

export default CartIcon;
