import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SmartwatchIcon = defineComponent({
  name: 'SmartwatchIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M16 14V8Q16 5 20 5H28Q32 5 32 8V40Q32 43 28 43H20Q16 43 16 40Z', fill: '#264653' }));
      children.push(h('rect', { x: '10', y: '12', width: '28', height: '24', rx: '7', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M15 25H20L23 19L27 29L30 24H33', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M40 20V25', fill: 'none', 'stroke-width': sw(4) }));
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

export default SmartwatchIcon;
