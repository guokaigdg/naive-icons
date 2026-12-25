import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RunningIcon = defineComponent({
  name: 'RunningIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 11H15M6 18H11M6 25H8', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M18 11Q23 16 28 13L32 25Q43 28 42 36Q40 41 29 38L11 31Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M11 27L29 34Q37 36 42 33L42 38Q38 43 26 39L10 32Z', fill: '#264653' }));
      children.push(h('path', { d: 'M25 20L30 18M27 25L31 23', fill: 'none', 'stroke-width': sw(2.7) }));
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

export default RunningIcon;
