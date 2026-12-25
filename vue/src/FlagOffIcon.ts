import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FlagOffIcon = defineComponent({
  name: 'FlagOffIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M11 8V41', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M11 10C20 4 31 16 39 9V27C30 34 21 22 11 28Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M7 7L40 40', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(7) }));
      children.push(h('path', { d: 'M7 7L40 40', fill: 'none', 'stroke-width': sw(3.5) }));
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

export default FlagOffIcon;
