import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GiraffeIcon = defineComponent({
  name: 'GiraffeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M15 13L13 7M25 13L26 6', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M13 41L15 21Q8 21 7 13L16 15Q24 9 30 17L39 23Q43 31 34 32L25 29L26 41Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M15 27Q26 29 15 34Z', fill: '#8B5E3C', stroke: 'none' }));
      children.push(h('path', { d: 'M24 33Q17 37 24 39Z', fill: '#8B5E3C', stroke: 'none' }));
      children.push(h('circle', { cx: '25', cy: '19', r: '2.3', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('ellipse', { cx: '34', cy: '26', rx: '4', ry: '3', fill: '#8B5E3C', stroke: 'none' }));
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

export default GiraffeIcon;
