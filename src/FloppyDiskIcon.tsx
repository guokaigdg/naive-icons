import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FloppyDiskIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 7H32L40 15V41H8Z" fill="#264653"/>
<rect x="14" y="10" width="20" height="10" rx="1" fill="#2A9D8F" stroke="none"/>
<rect x="25" y="12" width="4" height="6" rx="1" fill="#2A2A2A" stroke="none"/>
<rect x="13" y="24" width="20" height="15" rx="2" fill="#FAEDCD" stroke="none"/>
<path d="M18 30H29" fill="none" stroke="#8B5E3C" strokeWidth={sw(3)}/>

    </svg>
  );
});

FloppyDiskIcon.displayName = 'FloppyDiskIcon';

export default FloppyDiskIcon;
