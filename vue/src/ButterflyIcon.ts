import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ButterflyIcon = defineComponent({
  name: 'ButterflyIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 18Q22 8 17 6M24 18Q26 8 31 6', fill: 'none', 'stroke-width': sw(2.6) }));
      children.push(h('path', { d: 'M24 20C10 4 1 10 8 24L14 27Q6 36 16 38Q23 39 24 32Q25 39 32 38Q42 36 34 27L40 24C47 10 38 4 24 20Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M14 27L24 23L34 27Q41 36 31 38Q25 38 24 31Q23 38 17 38Q7 36 14 27Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M24 17V31', fill: 'none', 'stroke-width': sw(5) }));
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

export default ButterflyIcon;
