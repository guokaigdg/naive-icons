import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PowerPlantIcon = defineComponent({
  name: 'PowerPlantIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 39V26L21 20V39Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M19 14H37Q34 25 42 40H14Q22 27 19 14Z', fill: '#264653' }));
      children.push(h('path', { d: 'M28 18L22 29H27L25 36L35 25H30L32 18Z', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M23 9Q24 5 29 7T38 6', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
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

export default PowerPlantIcon;
