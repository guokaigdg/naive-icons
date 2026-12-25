import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RiceIcon = defineComponent({
  name: 'RiceIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 25Q6 18 13 17Q13 10 20 12C23 5 32 10 32 14Q41 13 40 25Z', fill: '#FFFFFF', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M6 23Q24 26 42 23C40 43 9 43 6 23Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M17 40H31', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M13 29Q15 33 19 34', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default RiceIcon;
