import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const KnifeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 35L16 25L23 32L12 42Q5 43 6 35Z" fill="#8B5E3C"/>
<path d="M14 24L41 6Q41 22 24 33Z" fill="#FAEDCD"/>
<path d="M26 27Q32 23 35 18" fill="none" stroke="#2A9D8F" strokeWidth={sw(2.6)}/>
<circle cx="12" cy="35" r="2" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

KnifeIcon.displayName = 'KnifeIcon';

export default KnifeIcon;
