import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GameConsoleIcon = defineComponent({
  name: 'GameConsoleIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '13', width: '34', height: '22', rx: '6', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '14', y: '11', width: '20', height: '26', rx: '3', fill: '#264653' }));
      children.push(h('rect', { x: '33', y: '13', width: '9', height: '22', rx: '5', fill: '#F4A6A4' }));
      children.push(h('path', { d: 'M20 26L27 21', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '10', cy: '19', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '38', cy: '30', r: '2', fill: '#2A2A2A', stroke: 'none' }));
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

export default GameConsoleIcon;
