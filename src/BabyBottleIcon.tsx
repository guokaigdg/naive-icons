import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BabyBottleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 36V24Q12 18 18 16H30Q36 18 36 24V36Q36 42 30 42H18Q12 42 12 36Z" fill="#FAEDCD"/>
<path d="M17 14Q21 12 21 8C21 4 27 4 27 8Q27 12 31 14Z" fill="#E9C46A"/>
<rect x="13" y="13" width="22" height="6" rx="3" fill="#F4A6A4"/>
<path d="M16 25H24M16 31H21M16 37H24" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>

    </svg>
  );
});

BabyBottleIcon.displayName = 'BabyBottleIcon';

export default BabyBottleIcon;
