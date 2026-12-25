import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RailwayCrossingIcon = defineComponent({
  name: 'RailwayCrossingIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 39V25H20V39Z', fill: '#264653' }));
      children.push(h('path', { d: 'M10 22L37 7L41 14L16 30Z', fill: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M20 18L25 15L27 21L22 24M30 12L35 9L37 15L32 18Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('circle', { cx: '14', cy: '25', r: '7', fill: '#E9C46A', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '14', cy: '25', r: '2.5', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M6 40H24', fill: 'none', 'stroke-width': sw(4) }));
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

export default RailwayCrossingIcon;
