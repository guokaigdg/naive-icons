import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DragonflyIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 21C0 24 1 9 12 13Q18 15 24 21C48 24 47 9 36 13Q30 15 24 21Z" fill="#2A9D8F" strokeWidth={sw(3)}/>
<path d="M24 21C14 20 1 29 10 32Q17 33 24 21Q31 33 38 32C47 29 34 20 24 21Z" fill="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M20 18H28L26 39Q24 46 22 39Z" fill="#264653" stroke="none"/>
<circle cx="24" cy="11" r="5" fill="#E9C46A" strokeWidth={sw(3)}/>
<path d="M23 25H25M23 31H25" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

DragonflyIcon.displayName = 'DragonflyIcon';

export default DragonflyIcon;
