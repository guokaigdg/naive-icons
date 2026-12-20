import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BeeIcon = defineComponent({
  name: 'BeeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('ellipse', { cx: '17', cy: '13', rx: '6', ry: '4', transform: 'rotate(-25 17 13)', fill: '#FAEDCD' }));
      children.push(h('ellipse', { cx: '31', cy: '13', rx: '6', ry: '4', transform: 'rotate(25 31 13)', fill: '#FAEDCD' }));
      children.push(h('ellipse', { cx: '24', cy: '29', rx: '12', ry: '10', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M19 20 C 17 25 17 33 19 38', stroke: props.color ?? '#2A2A2A', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M27 19.5 C 25.5 25 25.5 33 27 38.5', stroke: props.color ?? '#2A2A2A', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M36 29 L41 27 L40 32 Z', fill: '#2A2A2A' }));
      children.push(h('circle', { cx: '15', cy: '26', r: '1.6', fill: '#2A2A2A' }));
      children.push(h('path', { d: 'M13 31 Q 15 33 17.5 32', stroke: props.color ?? '#2A2A2A', fill: 'none', 'stroke-width': sw(1.8) }));
      children.push(h('path', { d: 'M20 19 C 17 13 14 11 11 12', stroke: props.color ?? '#2A2A2A', fill: 'none', 'stroke-width': sw(1.8) }));
      children.push(h('path', { d: 'M28 19 C 31 13 34 11 37 12', stroke: props.color ?? '#2A2A2A', fill: 'none', 'stroke-width': sw(1.8) }));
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

export default BeeIcon;
