import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LungsIcon = defineComponent({
  name: 'LungsIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 6V16', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M20 18Q20 10 14 15C8 20 5 31 6 37C7 43 15 37 20 35Q22 33 20 18Z', fill: '#F4A6A4' }));
      children.push(h('path', { d: 'M28 18Q28 10 34 15C40 20 43 31 42 37C41 43 33 37 28 35Q26 33 28 18Z', fill: '#F4A6A4' }));
      children.push(h('path', { d: 'M24 16L13 27M24 16L35 27', fill: 'none', stroke: '#264653', 'stroke-width': sw(3) }));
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

export default LungsIcon;
