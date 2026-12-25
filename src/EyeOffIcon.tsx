import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const EyeOffIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 16Q24 38 41 16" fill="none" stroke="#264653" strokeWidth={sw(5)}/>
<path d="M13 22L9 29M20 27L18 35M28 27L30 35M35 22L39 29" fill="none" strokeWidth={sw(4)}/>

    </svg>
  );
});

EyeOffIcon.displayName = 'EyeOffIcon';

export default EyeOffIcon;
