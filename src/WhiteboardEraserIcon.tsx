import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WhiteboardEraserIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-19 24 24)">
<rect x="8" y="12" width="32" height="24" rx="4" fill="#264653"/>
<rect x="8" y="12" width="32" height="17" rx="5" fill="#E9C46A"/>
<path d="M14 18H30" fill="none" stroke="#8B5E3C" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

WhiteboardEraserIcon.displayName = 'WhiteboardEraserIcon';

export default WhiteboardEraserIcon;
