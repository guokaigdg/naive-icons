import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DonutIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="15" fill="#F4A6A4"/>
<circle cx="24" cy="24" r="6" fill="#FFFFFF"/>
<rect x="16.5" y="12.8" width="5.6" height="3.6" rx="1.8" transform="rotate(25 19.3 14.6)" fill="#E76F51" stroke="none"/>
<rect x="25.6" y="12.5" width="5.6" height="3.6" rx="1.8" transform="rotate(-20 28.4 14.3)" fill="#2A9D8F" stroke="none"/>
<rect x="31.2" y="18.2" width="5.6" height="3.6" rx="1.8" transform="rotate(45 34 20)" fill="#264653" stroke="none"/>
<rect x="10.8" y="21" width="5.6" height="3.6" rx="1.8" transform="rotate(-35 13.6 22.8)" fill="#588157" stroke="none"/>
<rect x="29.1" y="29.1" width="5.6" height="3.6" rx="1.8" transform="rotate(15 31.9 30.9)" fill="#2A9D8F" stroke="none"/>
<rect x="15.7" y="31" width="5.6" height="3.6" rx="1.8" transform="rotate(60 18.5 32.8)" fill="#264653" stroke="none"/>

    </svg>
  );
});

DonutIcon.displayName = 'DonutIcon';

export default DonutIcon;
