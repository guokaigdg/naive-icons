import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PrinterIcon = defineComponent({
  name: 'PrinterIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '13', y: '8', width: '22', height: '24', rx: '2', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '6', y: '17', width: '36', height: '17', rx: '5', fill: '#264653' }));
      children.push(h('circle', { cx: '35', cy: '15', r: '3', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('rect', { x: '12', y: '26', width: '24', height: '15', rx: '1', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M18 32H30M18 37H26', fill: 'none', 'stroke-width': sw(3) }));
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

export default PrinterIcon;
