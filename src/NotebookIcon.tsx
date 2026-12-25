import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NotebookIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="10" y="7" width="29" height="34" rx="4" fill="#2A9D8F"/>
<rect x="20" y="13" width="14" height="8" rx="2" fill="#E9C46A" stroke="none"/>
<path d="M7 15H14M7 24H14M7 33H14" fill="none" strokeWidth={sw(3)}/>
<path d="M30 31V41" fill="none" stroke="#F4A6A4" strokeWidth={sw(4)}/>

    </svg>
  );
});

NotebookIcon.displayName = 'NotebookIcon';

export default NotebookIcon;
