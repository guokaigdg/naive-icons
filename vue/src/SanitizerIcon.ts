import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SanitizerIcon = defineComponent({
  name: 'SanitizerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M11 10Q11 7 15 7H30M24 8V17', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M18 13H30V18Q38 19 38 26V37Q38 42 33 42H15Q10 42 10 37V26Q10 19 18 18Z', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '15', y: '22', width: '18', height: '16', rx: '4', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M24 26V34M20 30H28', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(3.6) }));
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

export default SanitizerIcon;
