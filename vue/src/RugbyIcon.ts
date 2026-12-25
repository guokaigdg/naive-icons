import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RugbyIcon = defineComponent({
  name: 'RugbyIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 38C5 17 16 6 37 7Q41 7 41 12C41 33 29 42 11 41Q7 41 7 38Z', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M9 30L18 39H12Q9 39 9 36ZM30 9L39 18V12Q39 9 36 9Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M17 31L31 17M16 25L23 32M21 20L28 27M26 15L33 22', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default RugbyIcon;
