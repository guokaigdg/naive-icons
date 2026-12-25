import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SolarPanelIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="14" cy="14" r="7.5" fill="#E9C46A"/>
<path d="M25 9L28 6M6 25L8 23" fill="none" stroke="#E76F51" strokeWidth={sw(3)}/>
<path d="M13 31V40M34 31V40" fill="none" strokeWidth={sw(4)}/>
<path d="M6 35L15 18H41L35 35Z" fill="#264653"/>
<path d="M13 26H36M23 20L17 33M32 20L27 33" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

SolarPanelIcon.displayName = 'SolarPanelIcon';

export default SolarPanelIcon;
