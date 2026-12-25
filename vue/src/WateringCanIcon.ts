import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WateringCanIcon = defineComponent({
  name: 'WateringCanIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 15C20 1 32 10 28 21', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M10 13L29 20L26 27L36 17L41 21L29 37Q27 41 21 39L10 35Q4 33 6 26Z', fill: '#588157' }));
      children.push(h('path', { d: 'M34 15Q43 13 43 23L37 24Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M12 30L21 33', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M40 28Q46 37 40 37Q34 37 40 28Z', fill: '#2A9D8F', stroke: 'none' }));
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

export default WateringCanIcon;
