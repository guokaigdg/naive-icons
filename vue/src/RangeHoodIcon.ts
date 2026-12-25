import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RangeHoodIcon = defineComponent({
  name: 'RangeHoodIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '17', y: '8', width: '14', height: '15', rx: '2', fill: '#264653' }));
      children.push(h('path', { d: 'M16 20H32L41 29V34H7V29Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M9 28H39', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M20 20V13', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M15 39V41M33 39V41', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(4) }));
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

export default RangeHoodIcon;
