import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TrumpetIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-35 24 24)">
<path d="M5 21V27M5 24H14" fill="none" strokeWidth={sw(3)}/>
<path d="M11 25V29Q11 36 20 36Q28 36 28 29V25" fill="none" strokeWidth={sw(3.5)}/>
<path d="M11 20H27Q34 20 39 12V36Q34 27 27 27H11Z" fill="#E9C46A"/>
<path d="M14 14V28M20 14V28M26 14V28" fill="none" stroke="#264653" strokeWidth={sw(3)}/>
<path d="M13 14H15M19 14H21M25 14H27" fill="none" stroke="#E76F51" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

TrumpetIcon.displayName = 'TrumpetIcon';

export default TrumpetIcon;
