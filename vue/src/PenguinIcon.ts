import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PenguinIcon = defineComponent({
  name: 'PenguinIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M14 41L21 39M27 39L34 41', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M12 24C6 0 42 0 36 24Q43 28 42 34L35 31C34 43 14 43 13 31L6 34Q5 28 12 24Z', fill: '#264653' }));
      children.push(h('path', { d: 'M24 14C15 7 10 25 24 24C38 25 33 7 24 14Z', fill: '#FFFFFF', stroke: 'none' }));
      children.push(h('ellipse', { cx: '24', cy: '31.5', rx: '6.5', ry: '5.6', fill: '#FFFFFF', stroke: 'none' }));
      children.push(h('circle', { cx: '19.5', cy: '17', r: '1.7', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '28.5', cy: '17', r: '1.7', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M20 20Q24 17 28 20L24 23.3Z', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M13 25Q24 28 35 25M29.5 27L34 33', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4) }));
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

export default PenguinIcon;
