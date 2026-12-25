import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TruckIcon = defineComponent({
  name: 'TruckIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '12', width: '23', height: '23', rx: '3', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M29 19H36L42 26V35H29Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M12 18H24', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '14', cy: '36', r: '5', fill: '#264653' }));
      children.push(h('circle', { cx: '34', cy: '36', r: '5', fill: '#264653' }));
      children.push(h('circle', { cx: '14', cy: '36', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '34', cy: '36', r: '2', fill: '#FAEDCD', stroke: 'none' }));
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

export default TruckIcon;
