import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const JellyfishIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 23C6 30 19 33 12 38M23 23C17 31 32 34 23 42M34 23C28 29 42 33 35 38" fill="none" stroke="#2A9D8F" strokeWidth={sw(3.5)}/>
<path d="M6 23C6 0 42 0 42 23Q38 30 31 25Q24 31 17 25Q10 30 6 23Z" fill="#F4A6A4"/>
<circle cx="18" cy="20" r="2.1" fill="#2A2A2A" stroke="none"/>
<circle cx="30" cy="20" r="2.1" fill="#2A2A2A" stroke="none"/>
<path d="M14 14L18 11" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

JellyfishIcon.displayName = 'JellyfishIcon';

export default JellyfishIcon;
