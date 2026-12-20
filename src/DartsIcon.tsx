import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DartsIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="16" fill="#264653"/>
<circle cx="24" cy="24" r="10" fill="#FAEDCD" stroke="none"/>
<circle cx="24" cy="24" r="4" fill="#E76F51" stroke="none"/>
<path d="M24 24 L40 8" strokeWidth={sw(3)}/>
<path d="M40 8 L34 9 M40 8 L39 14" strokeWidth={sw(2)} fill="none"/>

    </svg>
  );
});

DartsIcon.displayName = 'DartsIcon';

export default DartsIcon;
