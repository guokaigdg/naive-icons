import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CupcakeIcon = defineComponent({
  name: 'CupcakeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 24L14 40Q24 43 34 40L39 24Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M10 26Q4 21 13 17Q12 12 20 11Q25 10 24 5Q33 8 32 15Q42 17 39 24Q34 28 10 26Z', fill: '#F4A6A4' }));
      children.push(h('path', { d: 'M14 17Q20 20 28 15', fill: 'none', 'stroke-width': sw(2.6) }));
      children.push(h('path', { d: 'M19 32L20 38M29 32L28 38', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(3) }));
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

export default CupcakeIcon;
