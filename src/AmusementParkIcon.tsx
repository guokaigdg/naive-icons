import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AmusementParkIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="22" r="13.5"/>
<path d="M24 22 L24 8.5 M24 22 L33.5 12.6 M24 22 L37.5 22 M24 22 L33.5 31.4 M24 22 L24 35.5 M24 22 L14.5 31.4 M24 22 L10.5 22 M24 22 L14.5 12.6" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.2)} fill="none"/>
<circle cx="24" cy="7.5" r="2.4" fill="#E9C46A" strokeWidth={sw(2.4)}/>
<circle cx="34.7" cy="11.9" r="2.4" fill="#E76F51" strokeWidth={sw(2.4)}/>
<circle cx="38.5" cy="22" r="2.4" fill="#2A9D8F" strokeWidth={sw(2.4)}/>
<circle cx="34.7" cy="32.1" r="2.4" fill="#F4A6A4" strokeWidth={sw(2.4)}/>
<circle cx="24" cy="36.5" r="2.4" fill="#E9C46A" strokeWidth={sw(2.4)}/>
<circle cx="13.3" cy="32.1" r="2.4" fill="#E76F51" strokeWidth={sw(2.4)}/>
<circle cx="9.5" cy="22" r="2.4" fill="#2A9D8F" strokeWidth={sw(2.4)}/>
<circle cx="13.3" cy="11.9" r="2.4" fill="#F4A6A4" strokeWidth={sw(2.4)}/>
<circle cx="24" cy="22" r="3" fill="#E76F51"/>
<path d="M24 22 L15 40 M24 22 L33 40" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3.2)} fill="none"/>
<path d="M12 41 H36" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>

    </svg>
  );
});

AmusementParkIcon.displayName = 'AmusementParkIcon';

export default AmusementParkIcon;
