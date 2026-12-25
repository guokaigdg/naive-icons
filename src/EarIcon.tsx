import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const EarIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M11 21C8 1 40 1 38 21Q38 28 30 31C25 35 27 45 16 40Q11 37 13 31Z" fill="#E9C46A"/>
<path d="M18 21C17 12 31 12 30 20Q30 23 24 26Q20 28 21 32" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

EarIcon.displayName = 'EarIcon';

export default EarIcon;
