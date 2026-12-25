import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PharmacyIcon = defineComponent({
  name: 'PharmacyIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 16H39V40H9Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M6 18L10 8H38L42 18Q38 24 33 18Q29 24 24 18Q19 24 15 18Q10 24 6 18Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M17 10H21L20 18H15ZM27 10H31L33 18H28Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M24 25V36M18 30H30', fill: 'none', stroke: '#588157', 'stroke-width': sw(4) }));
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

export default PharmacyIcon;
