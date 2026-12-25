import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PlantPotIcon = defineComponent({
  name: 'PlantPotIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M23 27C12 28 7 21 6 14Q16 12 21 20Q18 7 29 5Q33 14 27 21Q34 12 42 15Q40 27 25 27Z', fill: '#588157' }));
      children.push(h('path', { d: 'M11 27H37L34 39Q33 42 30 42H18Q15 42 14 39Z', fill: '#E76F51' }));
      children.push(h('rect', { x: '9', y: '24', width: '30', height: '7', rx: '3', fill: '#E9C46A', 'stroke-width': sw(3) }));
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

export default PlantPotIcon;
