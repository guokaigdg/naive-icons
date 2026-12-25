import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HotdogIcon = defineComponent({
  name: 'HotdogIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-30 24 24)' }, [
          h('rect', { x: '8', y: '14', width: '32', height: '20', rx: '10', fill: '#E9C46A' }),
          h('rect', { x: '10', y: '18', width: '28', height: '12', rx: '6', fill: '#E76F51', 'stroke-width': sw(2.5) }),
          h('path', { d: 'M13 24Q16 18 20 24Q24 30 28 24Q33 18 35 24', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(2.5) }),
        ]),
      );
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

export default HotdogIcon;
