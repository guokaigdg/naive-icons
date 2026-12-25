import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BankIcon = defineComponent({
  name: 'BankIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 18H38V37H10Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M6 18L24 6L42 18Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M7 39H41M17 23V34M25 23V34M33 23V34', fill: 'none', stroke: '#264653', 'stroke-width': sw(5) }));
      children.push(h('circle', { cx: '24', cy: '13', r: '3', fill: '#E9C46A', stroke: 'none' }));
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

export default BankIcon;
