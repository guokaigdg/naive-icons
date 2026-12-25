import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const YogaIcon = defineComponent({
  name: 'YogaIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 21L26 8Q34 12 42 25L21 40L9 33Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M8 19L26 7Q33 3 37 11Q40 17 35 22L18 34C10 40 2 25 8 19Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M8 19Q16 15 20 25C25 36 14 40 9 32Q4 25 8 19Z', fill: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M11 26C11 22 17 24 16 30', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(2.6) }));
      children.push(h('path', { d: 'M23 16L29 12', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default YogaIcon;
