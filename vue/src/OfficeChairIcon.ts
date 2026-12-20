import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const OfficeChairIcon = defineComponent({
  name: 'OfficeChairIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '13', y: '7', width: '22', height: '17', rx: '4', fill: '#264653' }));
      children.push(h('rect', { x: '9', y: '24', width: '30', height: '6', rx: '3', fill: '#E76F51' }));
      children.push(h('path', { d: 'M24 30 L24 37 M15 37 L33 37', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('circle', { cx: '12', cy: '39', r: '2.5', fill: '#2A2A2A' }));
      children.push(h('circle', { cx: '36', cy: '39', r: '2.5', fill: '#2A2A2A' }));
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

export default OfficeChairIcon;
