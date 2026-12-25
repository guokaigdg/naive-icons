import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CrabIcon = defineComponent({
  name: 'CrabIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M17 29L10 37M31 29L38 37M17 29H7M31 29H41', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('ellipse', { cx: '24', cy: '28', rx: '12', ry: '9', fill: '#E76F51' }));
      children.push(h('path', { d: 'M7 11L12 16L16 10Q21 21 12 19Q7 19 7 11Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M41 9L36 15L32 10Q28 22 36 19Q41 18 41 9Z', fill: '#E76F51' }));
      children.push(h('circle', { cx: '19', cy: '26', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '29', cy: '26', r: '2', fill: '#2A2A2A', stroke: 'none' }));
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

export default CrabIcon;
