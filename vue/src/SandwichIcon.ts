import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SandwichIcon = defineComponent({
  name: 'SandwichIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 28L33 13L41 32L12 38Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M8 26L14 31L39 30', fill: 'none', stroke: '#588157', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M7 22L32 8L41 26L12 31Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M21 20L27 17', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(3) }));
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

export default SandwichIcon;
