import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const TrafficLightIcon = defineComponent({
  name: 'TrafficLightIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '13', y: '6', width: '22', height: '36', rx: '6', fill: '#264653' }));
      children.push(h('circle', { cx: '24', cy: '13', r: '5', fill: '#E76F51', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '24', r: '4', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '35', r: '5', fill: '#588157', stroke: 'none' }));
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

export default TrafficLightIcon;
