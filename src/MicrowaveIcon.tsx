import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MicrowaveIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="14" width="36" height="22" rx="3" fill="#FFFFFF"/>
<rect x="10" y="18" width="22" height="14" rx="2" fill="#264653" stroke="none"/>
<circle cx="36" cy="21" r="2" fill="#E76F51" stroke="none"/>
<circle cx="36" cy="28" r="2" fill="#2A9D8F" stroke="none"/>
<path d="M14 38 L14 41 M34 38 L34 41" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>

    </svg>
  );
});

MicrowaveIcon.displayName = 'MicrowaveIcon';

export default MicrowaveIcon;
