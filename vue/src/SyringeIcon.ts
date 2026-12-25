import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SyringeIcon = defineComponent({
  name: 'SyringeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(42 24 24)' }, [
          h('path', { d: 'M24 6V15M18 6H30M24 33V44', fill: 'none', 'stroke-width': sw(3) }),
          h('rect', { x: '17', y: '13', width: '14', height: '21', rx: '3', fill: '#FAEDCD', 'stroke-width': sw(3) }),
          h('path', { d: 'M19 23H29V31Q29 32 27 32H21Q19 32 19 31Z', fill: '#2A9D8F', stroke: 'none' }),
          h('path', { d: 'M13 13H35M18 19H22M18 25H22', fill: 'none', 'stroke-width': sw(3.2) }),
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

export default SyringeIcon;
