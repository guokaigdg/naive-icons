import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CricketIcon = defineComponent({
  name: 'CricketIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(29 24 24)' }, [
          h('rect', { x: '21', y: '7', width: '8', height: '17', rx: '3', fill: '#8B5E3C' }),
          h('rect', { x: '16', y: '16', width: '16', height: '25', rx: '3', fill: '#E9C46A' }),
          h('path', { d: 'M17 23H30', fill: 'none', 'stroke-width': sw(3) }),
          h('circle', { cx: '38', cy: '27', r: '5', fill: '#E76F51' }),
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

export default CricketIcon;
