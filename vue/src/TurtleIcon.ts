import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TurtleIcon = defineComponent({
  name: 'TurtleIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M 14.5 21.5 C 11 21 8 19 6.5 16 C 9.5 15.5 12.5 17 15 19.5 Z', fill: '#588157', 'stroke-width': sw(2) }));
      children.push(h('path', { d: 'M 33.5 21.5 C 37 21 40 19 41.5 16 C 38.5 15.5 35.5 17 33 19.5 Z', fill: '#588157', 'stroke-width': sw(2) }));
      children.push(h('path', { d: 'M 14.5 32.5 C 11 33 8 35 6.5 38 C 9.5 38.5 12.5 37 15 34.5 Z', fill: '#588157', 'stroke-width': sw(2) }));
      children.push(h('path', { d: 'M 33.5 32.5 C 37 33 40 35 41.5 38 C 38.5 38.5 35.5 37 33 34.5 Z', fill: '#588157', 'stroke-width': sw(2) }));
      children.push(h('ellipse', { cx: '24', cy: '12.5', rx: '4.4', ry: '4.6', fill: '#588157' }));
      children.push(h('path', { d: 'M 11 27 C 11 20.5 16.5 16.5 24 16.5 C 31.5 16.5 37 20.5 37 27 C 37 33.5 31.5 37.5 24 37.5 C 16.5 37.5 11 33.5 11 27 Z', fill: '#588157' }));
      children.push(h('path', { d: 'M 24 20.5 L 29.5 24 L 29.5 30.5 L 24 34 L 18.5 30.5 L 18.5 24 Z', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(2), fill: 'none' }));
      children.push(h('path', { d: 'M 22 37 C 22.5 39.5 23.2 41 24 41 C 24.8 41 25.5 39.5 26 37 Z', fill: '#588157', 'stroke-width': sw(2) }));
      children.push(h('circle', { cx: '22.4', cy: '11.5', r: '1', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '25.6', cy: '11.5', r: '1', fill: '#2A2A2A', stroke: 'none' }));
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

export default TurtleIcon;
