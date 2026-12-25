import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ScannerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 18L14 7H34L36 18Z" fill="#FAEDCD"/>
<rect x="6" y="16" width="36" height="17" rx="5" fill="#2A9D8F"/>
<path d="M11 26H37" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<path d="M15 26H33L36 41H12Z" fill="#FFFFFF"/>
<path d="M20 31H26M19 36H30" fill="none" stroke="#E76F51" strokeWidth={sw(3)}/>
<circle cx="35" cy="21" r="2" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

ScannerIcon.displayName = 'ScannerIcon';

export default ScannerIcon;
