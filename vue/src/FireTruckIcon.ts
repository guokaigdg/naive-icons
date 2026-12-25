import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FireTruckIcon = defineComponent({
  name: 'FireTruckIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 7H35M12 7V15M21 7V15M30 7V15', fill: 'none', stroke: '#264653', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M6 33V18Q6 15 10 15H32Q35 15 37 19L42 25V34H6Z', fill: '#E76F51' }));
      children.push(h('rect', { x: '10', y: '19', width: '13', height: '10', rx: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M29 19H33L38 25H29Z', fill: '#FFFFFF', stroke: 'none' }));
      children.push(h('path', { d: 'M13 24H20', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(2.5) }));
      children.push(h('circle', { cx: '14', cy: '35', r: '5.2', fill: '#264653' }));
      children.push(h('circle', { cx: '34', cy: '35', r: '5.2', fill: '#264653' }));
      children.push(h('circle', { cx: '14', cy: '35', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '34', cy: '35', r: '2', fill: '#FAEDCD', stroke: 'none' }));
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

export default FireTruckIcon;
