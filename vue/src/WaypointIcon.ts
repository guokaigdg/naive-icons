import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WaypointIcon = defineComponent({
  name: 'WaypointIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M11 36L24 24L37 12', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '11', cy: '35', r: '5', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '24', cy: '24', r: '7', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '37', cy: '14', r: '5', fill: '#E76F51' }));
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

export default WaypointIcon;
