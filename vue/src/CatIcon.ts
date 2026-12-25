import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CatIcon = defineComponent({
  name: 'CatIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 24L9 10L19 16Q24 14 29 16L39 9L38 25C43 29 36 39 24 39C12 39 5 29 10 24Z', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '18', cy: '25', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '30', cy: '25', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('ellipse', { cx: '24', cy: '30', rx: '3', ry: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M6 28L13 29M6 34L13 32M42 28L35 29M42 34L35 32', fill: 'none', 'stroke-width': sw(2) }));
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

export default CatIcon;
