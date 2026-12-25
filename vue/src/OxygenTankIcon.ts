import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const OxygenTankIcon = defineComponent({
  name: 'OxygenTankIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '13', y: '12', width: '22', height: '29', rx: '8', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '19', y: '6', width: '10', height: '10', rx: '2', fill: '#264653' }));
      children.push(h('path', { d: 'M15 24H33', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '24', cy: '32', r: '6', fill: '#FAEDCD', stroke: 'none' }));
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

export default OxygenTankIcon;
