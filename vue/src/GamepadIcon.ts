import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GamepadIcon = defineComponent({
  name: 'GamepadIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M17 12Q11 10 9 20L6 32C6 39 13 40 19 31H29C35 40 42 39 42 32L39 20Q37 10 31 12Q24 15 17 12Z', fill: '#264653' }));
      children.push(h('path', { d: 'M12 22H20M16 18V26', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '34', cy: '20', r: '3', fill: '#E76F51', stroke: 'none' }));
      children.push(h('circle', { cx: '29', cy: '25', r: '3', fill: '#E9C46A', stroke: 'none' }));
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

export default GamepadIcon;
