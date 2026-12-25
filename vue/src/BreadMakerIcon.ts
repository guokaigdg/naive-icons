import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BreadMakerIcon = defineComponent({
  name: 'BreadMakerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '8', y: '9', width: '32', height: '31', rx: '8', fill: '#E9C46A' }));
      children.push(h('rect', { x: '13', y: '14', width: '22', height: '13', rx: '4', fill: '#264653' }));
      children.push(h('path', { d: 'M17 23Q14 14 24 18Q34 14 31 23Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M19 33H27', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '32', cy: '33', r: '2', fill: '#2A2A2A', stroke: 'none' }));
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

export default BreadMakerIcon;
