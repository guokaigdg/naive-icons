import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HearingAidIcon = defineComponent({
  name: 'HearingAidIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 20C4 3 33 1 31 19Q31 25 24 32Q21 42 14 41Q7 40 8 30Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M13 18C14 11 26 11 26 19Q26 25 20 25', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(2.6) }));
      children.push(h('path', { d: 'M10 30Q9 23 15 21Q23 20 23 27Q23 33 17 33Q12 37 10 30Z', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '16.5', cy: '27.5', r: '2.5', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M36 14Q39.5 19 36 24M40 8Q46 18 40 30', fill: 'none', stroke: '#264653', 'stroke-width': sw(3) }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default HearingAidIcon;
