import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FlaskIcon = defineComponent({
  name: 'FlaskIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M18 9H30V19L41 36Q43 40 37 41H11Q5 40 7 36L18 19Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M20 11H28V20L32 26Q22 23 15 28L20 19Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M15 8H33', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M14 35H20M16 30H20', fill: 'none', stroke: '#FFFFFF', 'stroke-width': sw(2.6) }));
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

export default FlaskIcon;
