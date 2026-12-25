import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HolePunchIcon = defineComponent({
  name: 'HolePunchIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 29H39Q42 29 42 33V37H6Z', fill: '#264653' }));
      children.push(h('path', { d: 'M6 26L34 22L39 27L6 36Z', fill: '#FAEDCD', 'stroke-width': sw(2.7) }));
      children.push(h('path', { d: 'M15 20V26M26 18V24', fill: 'none', 'stroke-width': sw(2.6) }));
      children.push(h('circle', { cx: '11', cy: '30', r: '1.6', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '22', cy: '27', r: '1.6', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M7 22Q5 16 12 14L32 9Q40 7 40 17V29L34 26L33 17Z', fill: '#E76F51' }));
      children.push(h('circle', { cx: '34', cy: '13.5', r: '2', fill: '#E9C46A', stroke: 'none' }));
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

export default HolePunchIcon;
