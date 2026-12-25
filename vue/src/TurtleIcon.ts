import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TurtleIcon = defineComponent({
  name: 'TurtleIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 27H27Q28 16 35 16C45 16 45 31 34 29L31 32Q35 38 29 39L24 33H16Q12 41 9 36L11 31L6 30Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M7 28C7 7 29 6 31 28Q19 32 7 28Z', fill: '#588157' }));
      children.push(h('path', { d: 'M12 24L16 20L22 20L26 24M16 20L16 16M22 20L23 16', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '37', cy: '21', r: '2', fill: '#2A2A2A', stroke: 'none' }));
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

export default TurtleIcon;
