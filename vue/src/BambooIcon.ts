import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BambooIcon = defineComponent({
  name: 'BambooIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '13', y: '6.5', width: '7', height: '35', rx: '3.5', fill: '#588157' }));
      children.push(h('rect', { x: '27', y: '14', width: '6.5', height: '27', rx: '3.2', fill: '#588157' }));
      children.push(h('path', { d: 'M14 11 C 10 8 6.5 7.5 6 10 C 7.5 12.5 11 13.5 14 13 Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M25.5 10 C 28 6.5 33 5.8 36 7.5 C 34 10.5 29 11.5 25.5 11 Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M13 21 C 9 18.5 6 19.5 5.5 22 C 8 24 11.5 23 13.5 21.5 Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M33 21 C 37 18.5 40.5 19 42 21.5 C 39.5 24 36 23.5 33.5 22 Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M13 15.5 L20 15.5 M13 24 L20 24 M13 32.5 L20 32.5', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(2.2), fill: 'none' }));
      children.push(h('path', { d: 'M27 22 L33.5 22 M27 29.5 L33.5 29.5 M27 37 L33.5 37', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(2.2), fill: 'none' }));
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

export default BambooIcon;
