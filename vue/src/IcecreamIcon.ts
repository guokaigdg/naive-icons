import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const IcecreamIcon = defineComponent({
  name: 'IcecreamIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 25L21 40Q24 44 27 40L36 25Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M18 29L26 36', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(2.6) }));
      children.push(h('path', { d: 'M13 27C7 27 7 19 13 18Q11 12 20 11Q24 10 22 6C29 6 33 11 32 15Q37 15 36 20C42 24 37 29 31 28Z', fill: '#F4A6A4' }));
      children.push(h('path', { d: 'M14 18Q22 20 28 16', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M14 27Q25 28 34 24', fill: 'none', 'stroke-width': sw(2.6) }));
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

export default IcecreamIcon;
