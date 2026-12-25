import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RefundIcon = defineComponent({
  name: 'RefundIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '26', cy: '28', r: '13.5', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M22 24L26 28L30 24M26 28V34M22 30H30', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(2.7) }));
      children.push(h('path', { d: 'M40 17Q34 6 18 10Q11 12 8 21', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M6 10L5 26L20 22Z', fill: '#2A9D8F', stroke: 'none' }));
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

export default RefundIcon;
