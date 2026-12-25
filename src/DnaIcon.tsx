import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DnaIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(41 24 24)">
<path d="M16 8H32M16 23H32M18 28H30M19 39H29" fill="none" strokeWidth={sw(2.6)}/>
<path d="M14 8C14 15 34 15 34 24C34 32 14 33 14 40" fill="none" stroke="#2A9D8F" strokeWidth={sw(4.2)}/>
<path d="M34 8C34 15 14 15 14 24C14 32 34 33 34 40" fill="none" stroke="#E76F51" strokeWidth={sw(4.2)}/>
</g>

    </svg>
  );
});

DnaIcon.displayName = 'DnaIcon';

export default DnaIcon;
