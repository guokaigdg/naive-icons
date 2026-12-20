import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MedalIcon = defineComponent({
  name: 'MedalIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '13', y: '7', width: '8', height: '17', rx: '3', fill: '#E76F51', transform: 'rotate(-25 17 15.5)' }));
      children.push(h('rect', { x: '27', y: '7', width: '8', height: '17', rx: '3', fill: '#2A9D8F', transform: 'rotate(25 31 15.5)' }));
      children.push(h('circle', { cx: '24', cy: '30', r: '11', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '24', cy: '30', r: '6', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }));
      children.push(h('circle', { cx: '24', cy: '30', r: '2.5', fill: '#E76F51', stroke: 'none' }));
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

export default MedalIcon;
