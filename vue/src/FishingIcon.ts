import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FishingIcon = defineComponent({
  name: 'FishingIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 40Q8 8 34 7V19', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M8 40L10 29', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(5) }));
      children.push(h('circle', { cx: '15', cy: '30', r: '4', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M34 18Q22 21 27 32L21 39L34 42L33 35Q47 27 34 18Z', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '34', cy: '24', r: '1.9', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M29 29L35 31', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.6) }));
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

export default FishingIcon;
