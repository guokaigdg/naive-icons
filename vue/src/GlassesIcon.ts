import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GlassesIcon = defineComponent({
  name: 'GlassesIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 23L5 18M20 24Q24 19 28 24M41 23L43 18', fill: 'none', 'stroke-width': sw(3.4) }));
      children.push(h('path', { d: 'M6 20Q13 17 21 20L20 27C19 36 6 35 6 25Z', fill: '#FAEDCD', 'stroke-width': sw(3.1) }));
      children.push(h('path', { d: 'M27 20Q34 17 42 20V25C42 35 29 36 28 27Z', fill: '#FAEDCD', 'stroke-width': sw(3.1) }));
      children.push(h('path', { d: 'M10 23H14M32 23H36', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(2.3) }));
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

export default GlassesIcon;
