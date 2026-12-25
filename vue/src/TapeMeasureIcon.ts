import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TapeMeasureIcon = defineComponent({
  name: 'TapeMeasureIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 18V30C6 37 18 38 27 36H42V25H30V18Z', fill: '#2A9D8F' }));
      children.push(h('ellipse', { cx: '18', cy: '18', rx: '12', ry: '8', fill: '#E9C46A' }));
      children.push(h('ellipse', { cx: '18', cy: '18', rx: '5', ry: '3', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M13 28V31M20 29V32M27 28V31M34 27V30', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }));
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

export default TapeMeasureIcon;
