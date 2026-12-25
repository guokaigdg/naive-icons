import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ScoreboardIcon = defineComponent({
  name: 'ScoreboardIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M16 13V7M32 13V7', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '7', y: '13', width: '34', height: '25', rx: '4', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '24', y: '13', width: '17', height: '25', rx: '4', fill: '#264653' }));
      children.push(h('path', { d: 'M12 19H19V31H12ZM30 31H36V19H30M30 25H35', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default ScoreboardIcon;
