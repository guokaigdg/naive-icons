import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PlaylistIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 9H37M8 18H24M8 27H19" fill="none" stroke="#264653" strokeWidth={sw(3)}/>
<path d="M33 8V32M33 9L41 15" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<ellipse cx="28" cy="35" rx="7" ry="5" fill="#E76F51"/>

    </svg>
  );
});

PlaylistIcon.displayName = 'PlaylistIcon';

export default PlaylistIcon;
