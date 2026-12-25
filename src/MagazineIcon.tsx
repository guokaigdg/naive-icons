import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MagazineIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 7H39V36L34 41H8Z" fill="#FAEDCD"/>
<path d="M8 7H35V37H8Z" fill="#E76F51"/>
<path d="M14 14H29" fill="none" stroke="#FAEDCD" strokeWidth={sw(3.6)}/>
<rect x="13" y="20" width="17" height="12" rx="2" fill="#264653" stroke="none"/>
<path d="M13 30L19 24L24 28L30 23V32H13Z" fill="#2A9D8F" stroke="none"/>
<circle cx="25" cy="23" r="2" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

MagazineIcon.displayName = 'MagazineIcon';

export default MagazineIcon;
