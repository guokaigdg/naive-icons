import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PlaygroundIcon = defineComponent({
  name: 'PlaygroundIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 40L13 8H36L42 40M13 8L18 40', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M19 10L22 29M31 10L34 29', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '18', y: '27', width: '19', height: '7', rx: '3', fill: '#E76F51', 'stroke-width': sw(3), transform: 'rotate(-8 27 30)' }));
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

export default PlaygroundIcon;
