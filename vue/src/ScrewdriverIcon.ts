import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ScrewdriverIcon = defineComponent({
  name: 'ScrewdriverIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(42 24 24)' }, [
          h('path', { d: 'M24 9V25', fill: 'none', 'stroke-width': sw(5) }),
          h('path', { d: 'M19 11L21 5H27L29 11L24 16Z', fill: '#264653' }),
          h('rect', { x: '16', y: '22', width: '16', height: '20', rx: '6', fill: '#E9C46A' }),
          h('path', { d: 'M24 28V36', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(3) }),
        ]),
      );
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

export default ScrewdriverIcon;
