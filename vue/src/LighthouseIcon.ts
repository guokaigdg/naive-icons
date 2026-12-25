import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LighthouseIcon = defineComponent({
  name: 'LighthouseIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 41L18 19H30L35 41Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M17 24H30L32 32H15Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('rect', { x: '15', y: '11', width: '18', height: '9', rx: '2', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M11 12L24 5L37 12Z', fill: '#264653' }));
      children.push(h('path', { d: 'M11 39H37', fill: 'none', 'stroke-width': sw(3) }));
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

export default LighthouseIcon;
