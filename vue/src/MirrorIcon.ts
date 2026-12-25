import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MirrorIcon = defineComponent({
  name: 'MirrorIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M19 24L26 28L18 41Q16 45 11 41Q9 39 11 36Z', fill: '#8B5E3C', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M15 14C23 -2 47 8 38 26C29 43 6 32 15 14Z', fill: '#2A9D8F' }));
      children.push(h('ellipse', { cx: '27', cy: '20', rx: '9', ry: '9.5', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M20 20L29 15M24 25L33 20', fill: 'none', stroke: '#FFFFFF', 'stroke-width': sw(3) }));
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

export default MirrorIcon;
