import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SnowboardIcon = defineComponent({
  name: 'SnowboardIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-28 24 24)' }, [
          h('path', { d: 'M12 13Q24 16 36 13C45 10 45 38 36 35Q24 32 12 35C3 38 3 10 12 13Z', fill: '#E9C46A' }),
          h('rect', { x: '10', y: '17', width: '9', height: '14', rx: '4', fill: '#264653', 'stroke-width': sw(3), transform: 'rotate(-15 14 24)' }),
          h('rect', { x: '29', y: '17', width: '9', height: '14', rx: '4', fill: '#264653', 'stroke-width': sw(3), transform: 'rotate(15 34 24)' }),
          h('path', { d: 'M12 24H17M31 24H36', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }),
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

export default SnowboardIcon;
