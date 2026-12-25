import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TrophyIcon = defineComponent({
  name: 'TrophyIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 12H6Q6 26 17 26M35 12H42Q42 26 31 26M24 29V37', fill: 'none', 'stroke-width': sw(3.5) }));
      children.push(h('path', { d: 'M13 8H35Q35 30 24 30Q13 30 13 8Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M19 13L20 19', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '15', y: '35', width: '18', height: '7', rx: '2', fill: '#264653' }));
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

export default TrophyIcon;
