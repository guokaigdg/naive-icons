import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GolfIcon = defineComponent({
  name: 'GolfIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 38Q14 22 36 27Q46 32 37 38Q22 45 8 38Z', fill: '#588157' }));
      children.push(h('path', { d: 'M20 29V7', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M20 7L37 14L20 20Z', fill: '#E76F51' }));
      children.push(h('ellipse', { cx: '20', cy: '30', rx: '6', ry: '3', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '34', cy: '19', r: '5', fill: '#FAEDCD' }));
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

export default GolfIcon;
