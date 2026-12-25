import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RefundIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="26" cy="28" r="13.5" fill="#E9C46A"/>
<path d="M22 24L26 28L30 24M26 28V34M22 30H30" fill="none" stroke="#8B5E3C" strokeWidth={sw(2.7)}/>
<path d="M40 17Q34 6 18 10Q11 12 8 21" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<path d="M6 10L5 26L20 22Z" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

RefundIcon.displayName = 'RefundIcon';

export default RefundIcon;
