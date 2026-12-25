import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SeedlingIcon = defineComponent({
  name: 'SeedlingIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 37Q16 29 24 35Q32 29 36 37Q25 47 12 37Z', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M24 35V20', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M24 26Q9 27 7 14Q21 12 24 26Z', fill: '#588157' }));
      children.push(h('path', { d: 'M24 20Q23 6 40 6Q40 20 24 20Z', fill: '#588157' }));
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

export default SeedlingIcon;
