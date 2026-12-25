import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NetIcon = defineComponent({
  name: 'NetIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'translate(0 1)' }, [
          h('path', { d: 'M7 13V40M41 13V40', fill: 'none', 'stroke-width': sw(5) }),
          h('rect', { x: '7', y: '16', width: '34', height: '18', rx: '2', fill: '#2A9D8F' }),
          h('path', { d: 'M15 17V32M24 17V32M33 17V32M9 25H39', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }),
          h('circle', { cx: '30', cy: '10', r: '6', fill: '#E9C46A' }),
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

export default NetIcon;
