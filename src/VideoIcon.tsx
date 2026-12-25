import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const VideoIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M27 21L42 12V36L27 28Z" fill="#E76F51"/>
<rect x="6" y="12" width="25" height="24" rx="5" fill="#264653"/>
<path d="M15 17L26 24L15 31Z" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

VideoIcon.displayName = 'VideoIcon';

export default VideoIcon;
