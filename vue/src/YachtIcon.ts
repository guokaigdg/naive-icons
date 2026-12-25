import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const YachtIcon = defineComponent({
  name: 'YachtIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 12H27', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M10 28L19 12H25L35 25Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M17 21L20 15H24L29 21Z', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M6 26Q26 27 42 22Q39 32 31 35H12Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M14 30H24', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }));
      children.push(h('path', { d: 'M6 40Q10 37 15 40T24 40T33 40T42 40', fill: 'none', stroke: '#264653', 'stroke-width': sw(3) }));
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

export default YachtIcon;
