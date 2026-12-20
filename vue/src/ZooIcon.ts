import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ZooIcon = defineComponent({
  name: 'ZooIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '13', cy: '15', r: '4.5', fill: '#E76F51' }));
      children.push(h('circle', { cx: '35', cy: '15', r: '4.5', fill: '#E76F51' }));
      children.push(h('circle', { cx: '24', cy: '24', r: '16', fill: '#E76F51' }));
      children.push(h('circle', { cx: '24', cy: '25', r: '10.5', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '20', cy: '22', r: '1.5', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '28', cy: '22', r: '1.5', fill: '#264653', stroke: 'none' }));
      children.push(h('ellipse', { cx: '24', cy: '30', rx: '6', ry: '4.5', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('rect', { x: '21.5', y: '26', width: '5', height: '4', rx: '2', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M24 30 V32 M24 32 C22 34 20 33 20 31 M24 32 C26 34 28 33 28 31', stroke: '#264653', 'stroke-width': sw(1.8), fill: 'none' }));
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

export default ZooIcon;
