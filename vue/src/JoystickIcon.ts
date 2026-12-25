import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const JoystickIcon = defineComponent({
  name: 'JoystickIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 16V33', fill: 'none', 'stroke-width': sw(6) }));
      children.push(h('circle', { cx: '24', cy: '13', r: '8', fill: '#E76F51' }));
      children.push(h('path', { d: 'M12 28H36L41 35V41H7V35Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M8 35H40', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '32', cy: '31', r: '3', fill: '#E9C46A', stroke: 'none' }));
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

export default JoystickIcon;
