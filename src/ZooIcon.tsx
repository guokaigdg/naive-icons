import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ZooIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="13" cy="15" r="4.5" fill="#E76F51"/>
<circle cx="35" cy="15" r="4.5" fill="#E76F51"/>
<circle cx="24" cy="24" r="16" fill="#E76F51"/>
<circle cx="24" cy="25" r="10.5" fill="#E9C46A" stroke="none"/>
<circle cx="20" cy="22" r="1.5" fill="#264653" stroke="none"/>
<circle cx="28" cy="22" r="1.5" fill="#264653" stroke="none"/>
<ellipse cx="24" cy="30" rx="6" ry="4.5" fill="#FAEDCD" stroke="none"/>
<rect x="21.5" y="26" width="5" height="4" rx="2" fill="#264653" stroke="none"/>
<path d="M24 30 V32 M24 32 C22 34 20 33 20 31 M24 32 C26 34 28 33 28 31" stroke="#264653" strokeWidth={sw(1.8)} fill="none"/>

    </svg>
  );
});

ZooIcon.displayName = 'ZooIcon';

export default ZooIcon;
