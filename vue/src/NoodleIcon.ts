import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NoodleIcon = defineComponent({
  name: 'NoodleIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 10L41 6M13 13L41 13', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(2.5) }));
      children.push(h('path', { d: 'M16 12C13 18 20 19 16 28M23 12C20 18 27 19 23 28M30 13C27 18 34 19 30 28', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(3.4) }));
      children.push(h('path', { d: 'M6 25Q24 27 42 25Q40 37 29 39H19Q8 36 6 25Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M18 41H30', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M12 30L17 34', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.6) }));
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

export default NoodleIcon;
