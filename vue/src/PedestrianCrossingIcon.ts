import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PedestrianCrossingIcon = defineComponent({
  name: 'PedestrianCrossingIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '7', y: '6', width: '34', height: '36', rx: '5', fill: '#264653' }));
      children.push(h('circle', { cx: '27', cy: '13', r: '3', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M15 24L19 19L25 19L30 24H34M25 19L21 26L15 32M21 26L27 28L29 33', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3.2) }));
      children.push(h('path', { d: 'M13 37H17M22 37H26M31 37H35', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(2.5) }));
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

export default PedestrianCrossingIcon;
