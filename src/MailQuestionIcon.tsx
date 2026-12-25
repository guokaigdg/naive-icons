import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MailQuestionIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="13" width="32" height="26" rx="5" fill="#E9C46A"/>
<path d="M9 16L23 27L38 16" fill="none" strokeWidth={sw(3)}/>
<circle cx="33" cy="15" r="9" fill="#264653" strokeWidth={sw(2.5)}/>
<path d="M30 12Q31 9 35 11Q37 13 33 15" fill="none" stroke="#E9C46A" strokeWidth={sw(2.5)}/>
<circle cx="33" cy="19" r="2" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

MailQuestionIcon.displayName = 'MailQuestionIcon';

export default MailQuestionIcon;
