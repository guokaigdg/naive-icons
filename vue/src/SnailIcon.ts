import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SnailIcon = defineComponent({
  name: 'SnailIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 23L7 15M14 23L18 14', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '7', cy: '14', r: '2.5', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '18', cy: '13', r: '2.5', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M42 38H16Q5 38 6 27C7 19 18 18 19 27L20 30H33Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M17 32C12 18 20 7 30 8Q44 9 41 24Q40 30 35 32Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M24 28C35 33 41 16 31 15C23 13 21 23 28 23L30 22', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '11', cy: '27', r: '2', fill: '#2A2A2A', stroke: 'none' }));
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

export default SnailIcon;
