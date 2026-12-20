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

<path d="M6 15 C16 15 16 33 26 33 C36 33 36 15 42 15" stroke="#2A9D8F" strokeWidth={sw(3.5)} fill="none"/>
<path d="M6 33 C16 33 16 15 26 15 C36 15 36 33 42 33" stroke="#E76F51" strokeWidth={sw(3.5)} fill="none"/>
<path d="M12 18 V30 M18 21 V27 M30 21 V27 M36 18 V30" stroke="#264653" strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

DnaIcon.displayName = 'DnaIcon';

export default DnaIcon;
