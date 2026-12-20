import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PauseIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="19.2" fill="#2A9D8F"/>
<path d="M19.2 16.32 L19.2 31.68" stroke="#E9C46A" strokeWidth={sw(5)}/>
<path d="M28.8 16.32 L28.8 31.68" stroke="#E9C46A" strokeWidth={sw(5)}/>

    </svg>
  );
});

PauseIcon.displayName = 'PauseIcon';

export default PauseIcon;
