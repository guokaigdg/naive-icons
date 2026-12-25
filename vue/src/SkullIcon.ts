import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SkullIcon = defineComponent({
  name: 'SkullIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M17 41V34Q7 31 7 22C7 1 41 1 41 22Q41 31 31 34V41Z', fill: '#FAEDCD' }));
      children.push(h('circle', { cx: '16', cy: '22', r: '5', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '32', cy: '22', r: '5', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M24 26L20 32H28Z', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M22 37V41M27 37V41', fill: 'none', 'stroke-width': sw(3) }));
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

export default SkullIcon;
