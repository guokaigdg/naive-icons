import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PenHolderIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 20 L36 20 L34 41 L14 41 Z" fill="#264653"/>
<path d="M17 20 L15 9 M24 20 L24 6 M31 20 L33 10" stroke="#E9C46A" strokeWidth={sw(3)} fill="none"/>
<circle cx="15" cy="9" r="2" fill="#E76F51" stroke="none"/>
<circle cx="24" cy="6" r="2" fill="#2A9D8F" stroke="none"/>
<circle cx="33" cy="10" r="2" fill="#F4A6A4" stroke="none"/>

    </svg>
  );
});

PenHolderIcon.displayName = 'PenHolderIcon';

export default PenHolderIcon;
