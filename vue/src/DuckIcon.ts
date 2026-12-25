import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DuckIcon = defineComponent({
  name: 'DuckIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 21L17 24Q14 9 25 8C36 6 39 19 33 24C41 30 35 40 22 40Q6 40 6 21Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M33 15L43 17Q42 23 33 22Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('circle', { cx: '28', cy: '15', r: '2.2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M15 29Q20 35 26 30', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(3) }));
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

export default DuckIcon;
