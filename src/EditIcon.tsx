import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const EditIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M20 11H11Q7 11 7 15V36Q7 41 12 41H33Q37 41 37 36V27" fill="none" strokeWidth={sw(4)}/>
<path d="M16 31L18 22L34 6L42 14L26 30L16 32Z" fill="#E9C46A"/>
<path d="M29 11L37 19M18 23L25 30" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

EditIcon.displayName = 'EditIcon';

export default EditIcon;
