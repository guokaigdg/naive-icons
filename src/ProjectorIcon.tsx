import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ProjectorIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="15" width="34" height="20" rx="5" fill="#FAEDCD"/>
<path d="M11 35V38M34 35V38" fill="none" strokeWidth={sw(4)}/>
<circle cx="30" cy="25" r="11" fill="#2A9D8F"/>
<circle cx="30" cy="25" r="5" fill="#264653" stroke="none"/>
<path d="M11 22H15M11 28H15" fill="none" stroke="#8B5E3C" strokeWidth={sw(3)}/>

    </svg>
  );
});

ProjectorIcon.displayName = 'ProjectorIcon';

export default ProjectorIcon;
