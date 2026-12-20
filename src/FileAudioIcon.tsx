import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FileAudioIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 7 L28 7 L38 17 L38 41 L12 41 Z" fill="#FAEDCD"/>
<path d="M28 7 L28 17 L38 17" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.5)} fill="none"/>
<circle cx="22" cy="31" r="3" fill="#2A9D8F" stroke="none"/>
<path d="M25 31 L25 22 L32 24 L32 27" stroke="#264653" strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

FileAudioIcon.displayName = 'FileAudioIcon';

export default FileAudioIcon;
