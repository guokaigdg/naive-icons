import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const HotAirBalloonIcon = defineComponent({
  name: 'HotAirBalloonIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M19 33C1 21 8 6 24 6C40 6 47 21 29 33Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M22 30C15 13 20 8 24 8C28 8 34 13 26 30Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('rect', { x: '18', y: '31', width: '12', height: '11', rx: '2', fill: '#8B5E3C' }));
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

export default HotAirBalloonIcon;
