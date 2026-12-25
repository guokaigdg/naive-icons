import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WalkieTalkieIcon = defineComponent({
  name: 'WalkieTalkieIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M15 7V18M27 13V18', fill: 'none', 'stroke-width': sw(5) }));
      children.push(h('rect', { x: '11', y: '16', width: '26', height: '26', rx: '5', fill: '#E9C46A' }));
      children.push(h('rect', { x: '16', y: '21', width: '16', height: '9', rx: '2', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M20 35H28', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(3) }));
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

export default WalkieTalkieIcon;
