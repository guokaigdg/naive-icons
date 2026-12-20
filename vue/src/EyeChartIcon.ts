import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const EyeChartIcon = defineComponent({
  name: 'EyeChartIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M14 5 V11 M34 5 V11', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(2.5), fill: 'none' }));
      children.push(h('rect', { x: '7', y: '11', width: '34', height: '32', rx: '3', fill: '#FFFFFF' }));
      children.push(h('path', { d: 'M15 16 H27 V19.5 H19 V22 H25 V25 H19 V27.5 H27 V31 H15 Z', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M31 17 H37 M31 21 H37 M31 25 H37', stroke: '#264653', 'stroke-width': sw(2), fill: 'none' }));
      children.push(h('path', { d: 'M15 36 H33 M15 39.5 H27', stroke: '#E76F51', 'stroke-width': sw(2), fill: 'none' }));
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

export default EyeChartIcon;
