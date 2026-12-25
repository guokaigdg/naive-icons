import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FloristIcon = defineComponent({
  name: 'FloristIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 18H40V41H8Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M7 12H31L35 21H6Z', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '13', y: '27', width: '8', height: '13', rx: '1.5', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M32 17V32L26 26', fill: 'none', stroke: '#588157', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M32 29Q37 23 41 26Q39 33 32 33Z', fill: '#588157', stroke: 'none' }));
      children.push(h('path', { d: 'M25 11Q23 5 30 6Q36 4 37 10Q45 11 40 17Q41 23 33 21Q27 25 25 19Q17 15 25 11Z', fill: '#F4A6A4', 'stroke-width': sw(2.7) }));
      children.push(h('circle', { cx: '31.5', cy: '14', r: '3.6', fill: '#E9C46A', stroke: 'none' }));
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

export default FloristIcon;
